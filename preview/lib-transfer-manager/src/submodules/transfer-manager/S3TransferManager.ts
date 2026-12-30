import type {
  AbortMultipartUploadCommandInput,
  ChecksumAlgorithm,
  CompletedPart,
  CompleteMultipartUploadCommandInput,
  CompleteMultipartUploadCommandOutput,
  CreateMultipartUploadCommandInput,
  GetObjectCommandInput,
  ListObjectsV2CommandInput,
  PutObjectCommandInput,
  PutObjectCommandOutput,
  S3ClientConfig,
  UploadPartCommandInput,
} from "@aws-sdk/client-s3";
import {
  AbortMultipartUploadCommand,
  CompleteMultipartUploadCommand,
  CreateMultipartUploadCommand,
  GetObjectCommand,
  HeadObjectCommand,
  ListObjectsV2Command,
  PutObjectCommand,
  S3Client,
  UploadPartCommand,
} from "@aws-sdk/client-s3";
import { setFeature } from "@aws-sdk/core/client";
import type { Command as $Command } from "@smithy/core/client";
import type { Logger } from "@smithy/types";
import type { StreamingBlobPayloadOutputTypes } from "@smithy/types";
import type { SdkError } from "@smithy/types";
import { isThrottlingError, isTransientError, StandardRetryStrategy } from "@smithy/core/retry";
import { createReadStream, existsSync } from "node:fs";
import { open, opendir, realpath, stat } from "node:fs/promises";
import { isAbsolute, join, relative, resolve, sep } from "node:path";
import { Readable } from "node:stream";

import { type RawDataPart, byteLength, getChunk, getSharedChunkStream, SharedPartBufferPool } from "./chunker";
import {
  createDestinationDirectory,
  createLocalParentDirectories,
  deriveLocalPath,
  handleFailure,
  isFolderObject,
  Semaphore,
  validateDirectory,
} from "./directory-transfer-utils";
import type { AddEventListenerOptions, EventListener, RemoveEventListenerOptions } from "./event-listener-types";
import { FileManager } from "./file-manager";
import { LogLevel } from "./log-level";
import type {
  CannedFailurePolicy,
  DirectoryTransferFailureContext,
  DownloadDirectoryRequest,
  DownloadDirectoryResponse,
  DownloadRequest,
  DownloadResponse,
  DownloadToFileRequest,
  DownloadToFileResponse,
  IS3TransferManager,
  S3TransferManagerConfig,
  TransferCompleteEvent,
  TransferEvent,
  TransferEventListeners,
  TransferOptions,
  UploadDirectoryRequest,
  UploadDirectoryResponse,
  UploadRequest,
  UploadResponse,
} from "./types";
import type {
  DataSource,
  DownloadDataToFile,
  DownloadStreamOptions,
  DownloadStreamResult,
} from "./worker-http-handler";
import type { destroyStreams, joinStreams } from "./join-streams";
import { OrderedPartQueue } from "./ordered-part-queue";

/**
 * Internal marker tagging requests from a directory transfer with the matching feature ID.
 */
const TRANSFER_MANAGER_DIRECTORY_FEATURE = Symbol("transferManagerDirectoryFeature");

type TransferManagerDirectoryFeature = "S3_TRANSFER_UPLOAD_DIRECTORY" | "S3_TRANSFER_DOWNLOAD_DIRECTORY";

/**
 * Smallest object that gets O_DIRECT writes when `useODirect` is unset. Below it, buffered writes were fast in benchmarks.
 */
const O_DIRECT_MIN_OBJECT_SIZE = 1024 * 1024 * 1024;

/**
 * O_DIRECT needs offsets and lengths aligned to this block size.
 */
const O_DIRECT_ALIGN = 4096;

/**
 * @internal
 */
type TransferManagerRequestOptions = TransferOptions & {
  [TRANSFER_MANAGER_DIRECTORY_FEATURE]?: TransferManagerDirectoryFeature;
};

/**
 * Structural contract for the worker HTTP handler. Both the Node.js
 * `WorkerHttpHandler` and the browser stub satisfy this shape, keeping the
 * shared implementation environment-agnostic.
 *
 * @internal
 */
export interface IWorkerHttpHandler {
  getDownloadResult(token: string): { bytesWritten: number; checksum?: string } | undefined;
  getStreamDownloadResult(token: string): DownloadStreamResult | undefined;
}

/**
 * @internal
 */
export interface WorkerHttpHandlerConstructor {
  new (options?: {
    workerThreadCount?: number;
    maxConcurrentUploads?: number;
    maxConcurrentDownloads?: number;
    useODirect?: boolean;
    logger?: Logger;
  }): IWorkerHttpHandler;
}

/**
 * @internal
 */
export interface S3TransferManagerRuntimeDependencies {
  joinStreams: typeof joinStreams;
  destroyStreams: typeof destroyStreams;
  WorkerHttpHandler: WorkerHttpHandlerConstructor;
  createEmptyReadable: () => any;
  defaultWorkerCount: () => number;
}

/**
 * @internal
 */
export interface S3TransferManagerConstructor {
  new (config?: S3TransferManagerConfig): IS3TransferManager;
}

/**
 * One part of a worker-thread multipart upload.
 */
interface ThreadedUploadPart {
  partNumber: number;
  /**
   * Position of the part's first byte in the object.
   */
  offset: number;
  length: number;
  dataSource: DataSource;
  /**
   * Called once the part has finished uploading or failed for good.
   */
  release?: () => void;
}

/**
 * @internal
 */
abstract class S3TransferManagerBase implements IS3TransferManager {
  protected static MIN_PART_SIZE = 5 * 1024 * 1024; // 5MB

  private readonly s3: S3Client;
  private readonly targetPartSizeBytes: number;
  private readonly multipartUploadThresholdBytes: number;
  private readonly requestChecksumCalculation: "WHEN_SUPPORTED" | "WHEN_REQUIRED";
  private readonly responseChecksumValidation: "WHEN_SUPPORTED" | "WHEN_REQUIRED";
  private readonly multipartDownloadType: "PART" | "RANGE";
  private readonly eventListeners: TransferEventListeners;
  private readonly abortCleanupFunctions = new WeakMap<AbortSignal, () => void>();
  private readonly maxConcurrentDownloads: number;
  private readonly maxInMemoryBytes: number;
  private readonly maxConcurrentUploads: number;
  private readonly workerThreadCount: number;
  private readonly workerHttpHandler: IWorkerHttpHandler | undefined;
  private readonly useODirect: boolean | undefined;
  private readonly logger: Logger;
  // Retries file download requests whose body fails checksum validation, with the standard retry strategy and its own retry quota, separate from the S3 client's retries.
  private readonly downloadRetryStrategy = new StandardRetryStrategy(() => this.getClientMaxAttempts());

  /**
   * @internal
   */
  protected readonly deps: S3TransferManagerRuntimeDependencies;

  protected constructor(config: S3TransferManagerConfig, deps: S3TransferManagerRuntimeDependencies) {
    this.deps = deps;
    // Duck-typed so a client from another package copy still takes the client path.
    const s3Config = typeof (config.s3 as S3Client | undefined)?.send === "function" ? undefined : config.s3;
    this.requestChecksumCalculation = config.requestChecksumCalculation ?? "WHEN_SUPPORTED";
    this.responseChecksumValidation = config.responseChecksumValidation ?? "WHEN_SUPPORTED";
    this.maxConcurrentUploads = config.maxConcurrentUploads ?? 32;
    this.maxConcurrentDownloads = config.maxConcurrentDownloads ?? 32;
    this.maxInMemoryBytes = config.maxInMemoryBytes ?? 8 * 1024 * 1024 * 1024; // 8 GB
    this.workerThreadCount = config.workerThreadCount ?? this.deps.defaultWorkerCount();
    this.useODirect = config.useODirect;
    this.logger = config.logger ?? new LogLevel("warn");

    this.s3 =
      config.s3 && !s3Config
        ? (config.s3 as S3Client)
        : new S3Client({
            ...(s3Config as S3ClientConfig | undefined),
            requestChecksumCalculation: this.requestChecksumCalculation,
            responseChecksumValidation: this.responseChecksumValidation,
          });

    if (this.workerThreadCount > 1) {
      this.workerHttpHandler = new this.deps.WorkerHttpHandler({
        workerThreadCount: this.workerThreadCount,
        maxConcurrentUploads: this.maxConcurrentUploads,
        maxConcurrentDownloads: this.maxConcurrentDownloads,
        useODirect: config.useODirect,
        logger: this.logger,
      });
      if (this.s3.config) {
        this.s3.config.requestHandler = this.workerHttpHandler as any;
      }
    }

    this.targetPartSizeBytes = config.targetPartSizeBytes ?? 8 * 1024 * 1024; // 8 MB
    this.multipartUploadThresholdBytes = config.multipartUploadThresholdBytes ?? 16 * 1024 * 1024; // 16 MB

    this.multipartDownloadType = config.multipartDownloadType ?? "PART";
    this.eventListeners = {
      transferInitiated: config.eventListeners?.transferInitiated ?? [],
      bytesTransferred: config.eventListeners?.bytesTransferred ?? [],
      transferComplete: config.eventListeners?.transferComplete ?? [],
      transferFailed: config.eventListeners?.transferFailed ?? [],
    };

    this.validateConfig();

    if (config.useODirect === true) {
      if (this.workerThreadCount <= 1) {
        this.logger.warn?.("useODirect is ignored without worker threads.");
      } else if (this.multipartDownloadType !== "RANGE") {
        this.logger.warn?.("useODirect only applies to RANGE downloads.");
      } else if (this.targetPartSizeBytes % O_DIRECT_ALIGN !== 0) {
        this.logger.warn?.(`useODirect needs targetPartSizeBytes to be a multiple of ${O_DIRECT_ALIGN}.`);
      }
    }
  }

  private send<Input extends object, Output extends object>(
    command: $Command<Input, Output, any>,
    options?: TransferManagerRequestOptions
  ): Promise<Output> {
    const directoryFeature = options?.[TRANSFER_MANAGER_DIRECTORY_FEATURE];

    command.middlewareStack.add(
      (next: any, context: any) => async (args: any) => {
        setFeature(context, "S3_TRANSFER", "G");
        if (directoryFeature) {
          setFeature(context, directoryFeature, directoryFeature === "S3_TRANSFER_UPLOAD_DIRECTORY" ? "9" : "+");
        }
        return next(args);
      },
      {
        name: "s3TransferManagerFeature",
        step: "initialize",
        override: true,
      }
    );
    return this.s3.send(command as any, (options ?? {}) as any) as Promise<Output>;
  }

  /**
   * Registers a callback function to be executed when a specific transfer event occurs.
   * Supports monitoring the full lifecycle of transfers.
   *
   * @param type - The type of event to listen for.
   * @param callback - Function to execute when the specified event occurs.
   * @param options - Optional configuration for event listener behavior.
   *
   * @alpha
   */
  public addEventListener(
    type: "transferInitiated",
    callback: EventListener<TransferEvent>,
    options?: AddEventListenerOptions | boolean
  ): void;
  public addEventListener(
    type: "bytesTransferred",
    callback: EventListener<TransferEvent>,
    options?: AddEventListenerOptions | boolean
  ): void;
  public addEventListener(
    type: "transferComplete",
    callback: EventListener<TransferCompleteEvent>,
    options?: AddEventListenerOptions | boolean
  ): void;
  public addEventListener(
    type: "transferFailed",
    callback: EventListener<TransferEvent>,
    options?: AddEventListenerOptions | boolean
  ): void;
  public addEventListener(type: string, callback: EventListener, options?: AddEventListenerOptions | boolean): void;
  public addEventListener(type: string, callback: EventListener, options?: AddEventListenerOptions | boolean): void {
    const eventType = type as keyof TransferEventListeners;
    const listeners = this.eventListeners[eventType];

    if (!listeners) {
      throw new Error(`Unknown event type: ${eventType}`);
    }

    const once = typeof options !== "boolean" && options?.once;
    const signal = typeof options !== "boolean" ? options?.signal : undefined;
    let updatedCallback = callback;

    if (signal?.aborted) {
      return;
    }

    if (signal) {
      const removeListenerAfterAbort = () => {
        this.removeEventListener(eventType, updatedCallback);
        this.abortCleanupFunctions.delete(signal);
      };

      this.abortCleanupFunctions.set(signal, () => signal.removeEventListener("abort", removeListenerAfterAbort));
      signal.addEventListener("abort", removeListenerAfterAbort, {
        once: true,
      });
    }

    if (once) {
      updatedCallback = (event: Event) => {
        if (typeof callback === "function") {
          callback(event);
        } else {
          callback.handleEvent(event);
        }
        this.removeEventListener(eventType, updatedCallback);
      };
    }
    listeners.push(updatedCallback);
  }

  /**
   * Dispatches an event to the registered event listeners.
   * Triggers callbacks registered via addEventListener with matching event types.
   *
   * @param event - The event object to dispatch.
   * @returns whether the event ran to completion
   *
   * @alpha
   */
  public dispatchEvent(event: Event & TransferEvent): boolean;
  public dispatchEvent(event: Event & TransferCompleteEvent): boolean;
  public dispatchEvent(event: Event): boolean;
  public dispatchEvent(event: Event): boolean {
    const eventType = event.type;
    const listeners = this.eventListeners[eventType as keyof TransferEventListeners] as EventListener[];

    if (listeners) {
      for (const listener of listeners) {
        if (typeof listener === "function") {
          listener(event);
        } else {
          listener.handleEvent(event);
        }
      }
    }
    return true;
  }

  /**
   * Removes a previously registered event listener from the specified event type.
   * Stops the callback from being invoked when the event occurs.
   *
   * @param type - The type of event to stop listening for.
   * @param callback - The function that was previously registered.
   * @param options - Optional configuration for the event listener.
   *
   * @alpha
   */
  public removeEventListener(
    type: "transferInitiated",
    callback: EventListener<TransferEvent>,
    options?: RemoveEventListenerOptions | boolean
  ): void;
  public removeEventListener(
    type: "bytesTransferred",
    callback: EventListener<TransferEvent>,
    options?: RemoveEventListenerOptions | boolean
  ): void;
  public removeEventListener(
    type: "transferComplete",
    callback: EventListener<TransferCompleteEvent>,
    options?: RemoveEventListenerOptions | boolean
  ): void;
  public removeEventListener(
    type: "transferFailed",
    callback: EventListener<TransferEvent>,
    options?: RemoveEventListenerOptions | boolean
  ): void;
  public removeEventListener(
    type: string,
    callback: EventListener,
    options?: RemoveEventListenerOptions | boolean
  ): void;
  public removeEventListener(
    type: string,
    callback: EventListener,
    options?: RemoveEventListenerOptions | boolean
  ): void {
    const eventType = type as keyof TransferEventListeners;
    const listeners = this.eventListeners[eventType];

    if (listeners) {
      if (
        eventType === "transferInitiated" ||
        eventType === "bytesTransferred" ||
        eventType === "transferFailed" ||
        eventType === "transferComplete"
      ) {
        const eventListener = callback as EventListener<TransferEvent>;
        let index = listeners.indexOf(eventListener);
        while (index !== -1) {
          listeners.splice(index, 1);
          index = listeners.indexOf(eventListener);
        }
      } else {
        throw new Error(`Unknown event type: ${type}`);
      }
    }
  }

  /**
   * Uploads objects to S3 with automatic multipart upload handling.
   * Automatically chooses between single object upload or multipart upload based on content length threshold.
   *
   * @param request - PutObjectCommandInput and CreateMultipartUploadCommandInput parameters for single or multipart uploads.
   * @param transferOptions - Optional abort signal and event listeners for transfer lifecycle monitoring.
   *
   * @returns S3 PutObject or CompleteMultipartUpload response with transfer event dispatching.
   *
   */
  public async upload(request: UploadRequest, transferOptions?: TransferOptions): Promise<UploadResponse> {
    return this.uploadInternal(request, transferOptions, true);
  }

  /**
   * Internal implementation of {@link upload}.
   *
   * @param emitEvents - When `false`, single-object transfer events are suppressed.
   *   {@link uploadDirectory} passes `false` so only aggregated directory-level
   *   snapshots are emitted instead of per-file events.
   *
   * @internal
   */
  private async uploadInternal(
    request: UploadRequest,
    transferOptions?: TransferManagerRequestOptions,
    emitEvents = true
  ): Promise<UploadResponse> {
    const totalContentLength = request.ContentLength ?? byteLength(request.Body);

    if (totalContentLength === undefined) {
      throw new Error("Unable to determine content length for upload");
    }

    this.checkAborted(transferOptions);
    if (emitEvents) {
      this.addEventListeners(transferOptions?.eventListeners);
      this.dispatchTransferInitiatedEvent(request, totalContentLength);
    }

    const removeLocalEventListeners = () => {
      this.removeEventListeners(transferOptions?.eventListeners);
      if (transferOptions?.abortSignal) {
        this.abortCleanupFunctions.get(transferOptions.abortSignal as AbortSignal)?.();
        this.abortCleanupFunctions.delete(transferOptions.abortSignal as AbortSignal);
      }
    };

    try {
      let response: UploadResponse;

      if (totalContentLength < this.multipartUploadThresholdBytes) {
        response = await this.uploadSinglePart(request, totalContentLength, transferOptions, emitEvents);
      } else if (this.workerThreadCount > 1 && this.isFileBody(request.Body)) {
        response = await this.threadedUploadInPartsFromFile(request, totalContentLength, transferOptions, emitEvents);
      } else if (this.workerThreadCount > 1 && this.isInMemoryBody(request.Body)) {
        if (typeof request.Body === "string") {
          request = {
            ...request,
            Body: new TextEncoder().encode(request.Body),
          };
        }
        response = await this.threadedUploadInParts(request, totalContentLength, transferOptions, emitEvents);
      } else if (this.workerThreadCount > 1) {
        response = await this.threadedUploadInPartsFromStream(request, totalContentLength, transferOptions, emitEvents);
      } else {
        response = await this.uploadInParts(request, totalContentLength, transferOptions, emitEvents);
      }

      if (emitEvents) {
        this.dispatchEvent(
          Object.assign(new Event("transferComplete"), {
            request,
            response,
            snapshot: {
              transferredBytes: totalContentLength,
              totalBytes: totalContentLength,
            },
          })
        );
      }
      removeLocalEventListeners();
      return response;
    } catch (error) {
      if (emitEvents) {
        this.dispatchTransferFailedEvent(request, totalContentLength, error as Error);
      }
      removeLocalEventListeners();
      throw error;
    }
  }

  /**
   * Downloads single objects from S3 with automatic multipart handling.
   * Automatically chooses between PART or RANGE download strategies and joins streams into a single response.
   *
   * @param request - GetObjectCommandInput parameters. PartNumber is not supported - use GetObjectCommand directly for specific parts.
   * @param transferOptions - Optional abort signal and event listeners for transfer lifecycle monitoring.
   *
   * @returns S3 GetObject response with joined Body stream and transfer event dispatching.
   *
   * @alpha
   */
  public async download(request: DownloadRequest, transferOptions?: TransferOptions): Promise<DownloadResponse> {
    const partNumber = request.PartNumber;
    if (typeof partNumber === "number") {
      throw new Error(
        "partNumber included: S3 Transfer Manager does not support downloads for specific parts. Use GetObjectCommand instead"
      );
    }

    const metadata = {} as Omit<DownloadResponse, "Body">;
    const streams = [] as Promise<StreamingBlobPayloadOutputTypes>[];
    const requests = [] as GetObjectCommandInput[];

    let totalSize: number | undefined;

    this.checkAborted(transferOptions);
    this.addEventListeners(transferOptions?.eventListeners);

    const checksumValidationEnabled =
      request.ChecksumMode === "ENABLED" || this.responseChecksumValidation === "WHEN_SUPPORTED";

    let onStreamConsumed: ((index: number) => void) | undefined;

    const removeLocalEventListeners = () => {
      this.removeEventListeners(transferOptions?.eventListeners);
      if (transferOptions?.abortSignal) {
        this.abortCleanupFunctions.get(transferOptions.abortSignal as AbortSignal)?.();
        this.abortCleanupFunctions.delete(transferOptions.abortSignal as AbortSignal);
      }
    };

    const resolvedTransferOptions = transferOptions ?? {};
    const downloadArgs = [
      request,
      resolvedTransferOptions,
      streams,
      requests,
      metadata,
      checksumValidationEnabled,
    ] as const;

    try {
      let responseMetadata: { totalSize: number | undefined; onStreamConsumed?: (index: number) => void };

      if (this.multipartDownloadType === "PART") {
        if (this.workerHttpHandler) {
          responseMetadata = await this.downloadByPartWithWorkers(...downloadArgs);
        } else {
          responseMetadata = await this.downloadByPart(...downloadArgs);
        }
      } else if (this.multipartDownloadType === "RANGE") {
        if (this.workerHttpHandler && !request.Range) {
          responseMetadata = await this.downloadByRangeWithWorkers(...downloadArgs);
        } else {
          responseMetadata = await this.downloadByRange(...downloadArgs);
        }
      }

      totalSize = responseMetadata!.totalSize;
      onStreamConsumed = responseMetadata!.onStreamConsumed;
    } catch (error) {
      // On failure or abort, response bodies that were already received but not
      // yet handed to joinStreams are orphaned. Destroy them (attaching a no-op
      // error handler) so their underlying sockets don't raise an uncaught
      // "aborted"/ECONNRESET error when torn down.
      await this.deps.destroyStreams(streams);
      removeLocalEventListeners();
      throw error;
    }

    const response = {
      ...metadata,
      Body: await this.deps.joinStreams(
        streams,
        {
          onBytes: (byteLength: number, index) => {
            this.dispatchEvent(
              Object.assign(new Event("bytesTransferred"), {
                request: requests[index],
                snapshot: {
                  transferredBytes: byteLength,
                  totalBytes: totalSize,
                },
              })
            );
          },
          onCompletion: (byteLength: number, index) => {
            this.dispatchEvent(
              Object.assign(new Event("transferComplete"), {
                request: requests[index],
                response,
                snapshot: {
                  transferredBytes: byteLength,
                  totalBytes: totalSize,
                },
              })
            );
            removeLocalEventListeners();
          },
          onFailure: (error: unknown, index) => {
            this.dispatchEvent(
              Object.assign(new Event("transferFailed"), {
                request: requests[index],
                snapshot: {
                  transferredBytes: error,
                  totalBytes: totalSize,
                },
              })
            );
            removeLocalEventListeners();
          },
          onStreamConsumed,
        },
        // Checks the Body's length only for whole-object downloads, where totalSize is the object size.
        request.Range == null && totalSize ? totalSize : undefined
      ),
    };

    return response;
  }

  /**
   * Downloads an S3 object to a local file.
   *
   * @param request - Download request including the local file destination path.
   * @param transferOptions - Allows users to specify cancel functions for the request and a collection of callbacks for monitoring transfer lifecycle events.
   *
   * @returns the response containing bytes written, and object metadata.
   *
   * @alpha
   */
  public async downloadToFile(
    request: DownloadToFileRequest,
    transferOptions?: TransferOptions
  ): Promise<DownloadToFileResponse> {
    return this.downloadToFileInternal(request, transferOptions, true);
  }

  /**
   * Internal implementation of {@link downloadToFile}.
   *
   * @param emitEvents - When `false`, single-object transfer events are suppressed.
   *   {@link downloadDirectory} passes `false` so only aggregated directory-level
   *   snapshots are emitted instead of per-file events.
   *
   * @internal
   */
  private async downloadToFileInternal(
    request: DownloadToFileRequest,
    transferOptions?: TransferManagerRequestOptions,
    emitEvents = true
  ): Promise<DownloadToFileResponse> {
    if (!request.destination || request.destination === "") {
      throw new Error("destination must be a non-empty string");
    }

    const resolvedDestination = resolve(request.destination);

    if (request.failIfExists && existsSync(resolvedDestination)) {
      throw new Error(`File already exists at destination: ${resolvedDestination}`);
    }

    this.checkAborted(transferOptions);
    if (emitEvents) {
      this.addEventListeners(transferOptions?.eventListeners);
    }

    const removeLocalEventListeners = () => {
      this.removeEventListeners(transferOptions?.eventListeners);
      if (transferOptions?.abortSignal) {
        this.abortCleanupFunctions.get(transferOptions.abortSignal as AbortSignal)?.();
        this.abortCleanupFunctions.delete(transferOptions.abortSignal as AbortSignal);
      }
    };

    const checksumValidationEnabled =
      request.ChecksumMode === "ENABLED" || this.responseChecksumValidation === "WHEN_SUPPORTED";

    const { destination, failIfExists, ...getObjectFields } = request;

    if (this.multipartDownloadType === "RANGE") {
      try {
        const result = await this.downloadToFileByRange(request, resolvedDestination, transferOptions, emitEvents);
        removeLocalEventListeners();
        return result;
      } catch (error) {
        removeLocalEventListeners();
        throw error;
      }
    }

    const initialPartRequest: GetObjectCommandInput = {
      ...getObjectFields,
      PartNumber: 1,
      ...(checksumValidationEnabled && { ChecksumMode: "ENABLED" as const }),
    };

    let initialResponse: DownloadResponse;
    try {
      initialResponse = await this.send(new GetObjectCommand(initialPartRequest), transferOptions);
    } catch (error) {
      removeLocalEventListeners();
      throw error;
    }

    // Attach a no-op error handler to the initial response body to prevent
    // uncaught socket teardown errors if abort fires before the body is consumed.
    if (initialResponse.Body && initialResponse.Body instanceof Readable) {
      initialResponse.Body.on("error", () => {});
    }

    const totalSize = initialResponse.ContentRange
      ? Number.parseInt(initialResponse.ContentRange.split("/")[1])
      : (initialResponse.ContentLength ?? 0);
    const partsCount = initialResponse.PartsCount ?? 1;
    const eTag = initialResponse.ETag ?? undefined;

    if (emitEvents) {
      this.dispatchTransferInitiatedEvent(request, totalSize);
    }

    const fileManager = new FileManager();
    let tempFilePath: string | undefined;

    try {
      if (partsCount === 1) {
        tempFilePath = await fileManager.createTempFile(resolvedDestination, totalSize);
        fileManager.registerCleanupHandler(tempFilePath);

        // Write the whole object body, which starts at byte 0.
        await this.retryOnChecksumMismatch(`GetObject for ${request.Key}`, async (isRetry) => {
          const response = isRetry
            ? await this.resendInitialRequest(initialPartRequest, eTag, transferOptions)
            : initialResponse;
          await this.writeResponseBodyToFile(response.Body, tempFilePath!, response.ContentRange, 0);
        });

        if (emitEvents) {
          this.dispatchEvent(
            Object.assign(new Event("bytesTransferred"), {
              request,
              snapshot: {
                transferredBytes: totalSize,
                totalBytes: totalSize,
              },
            })
          );
        }

        // Atomic rename
        await fileManager.atomicRename(tempFilePath, resolvedDestination);
        fileManager.unregisterCleanupHandler(tempFilePath);

        const response = this.buildDownloadToFileResponse(initialResponse, totalSize, request, emitEvents);
        removeLocalEventListeners();
        return response;
      }

      // Multipart download path when PartsCount > 1.
      tempFilePath = await fileManager.createTempFile(resolvedDestination, totalSize);
      fileManager.registerCleanupHandler(tempFilePath);

      let transferredBytes = 0;

      // Write Part 1 body, which starts at byte 0.
      const partSize = initialResponse.ContentLength ?? 0;
      await this.retryOnChecksumMismatch(`part 1 of ${request.Key}`, async (isRetry) => {
        const response = isRetry
          ? await this.resendInitialRequest(initialPartRequest, eTag, transferOptions)
          : initialResponse;
        await this.writeResponseBodyToFile(response.Body, tempFilePath!, response.ContentRange, 0);
      });

      transferredBytes += partSize;
      if (emitEvents) {
        this.dispatchEvent(
          Object.assign(new Event("bytesTransferred"), {
            request,
            snapshot: {
              transferredBytes,
              totalBytes: totalSize,
            },
          })
        );
      }

      // TODO: Full-object CRC validation via CRC combination.
      // S3 currently only returns full-object checksums in part GET responses for objects
      // uploaded via single PutObject, making this path effectively unreachable for multipart
      // downloads. Once S3 ships support for returning full-object checksums on MPU-uploaded
      // objects (tracking: P320750170), implement CRC combination here to validate the
      // combined per-part CRCs against the full-object checksum.

      const partResults: Array<{ partNumber: number; bytesWritten: number }> = [];
      partResults.push({ partNumber: 1, bytesWritten: partSize });

      // Dispatch remaining Part GET requests with concurrency bounding
      const semaphore = new Semaphore(this.maxConcurrentDownloads);
      const abortController = new AbortController();
      let failed = false;
      let failureError: unknown;

      // Listen to user abort
      const userSignal = transferOptions?.abortSignal as AbortSignal | undefined;
      if (userSignal) {
        const onUserAbort = () => abortController.abort();
        userSignal.addEventListener("abort", onUserAbort, { once: true });
      }

      const remainingPartTasks: Promise<void>[] = [];
      const validatePart = this.createPartRangeValidator(partSize, totalSize, partsCount);

      for (let part = 2; part <= partsCount; part++) {
        if (failed || abortController.signal.aborted) {
          break;
        }
        this.checkAborted(transferOptions);

        await semaphore.acquire();

        if (failed || abortController.signal.aborted) {
          semaphore.release();
          break;
        }

        const partNumber = part;
        // Calculate the expected offset and length from part boundaries
        const partOffset = (partNumber - 1) * partSize;
        // Last part might be smaller
        const expectedLength = Math.min(partSize, totalSize - partOffset);

        const partGetRequest: GetObjectCommandInput = {
          ...getObjectFields,
          PartNumber: partNumber,
          IfMatch: eTag,
          ...(checksumValidationEnabled && {
            ChecksumMode: "ENABLED" as const,
          }),
        };

        const task = (async () => {
          try {
            const bytesWritten = await this.retryOnChecksumMismatch(
              `part ${partNumber} of ${request.Key}`,
              async () => {
                if (this.workerHttpHandler) {
                  // Worker-thread path: dispatch via WorkerHttpHandler for direct file-offset write
                  const resultToken = `download-${partNumber}-${Date.now()}`;
                  const downloadOptions: DownloadDataToFile = {
                    filePath: tempFilePath!,
                    offset: partOffset,
                    expectedLength,
                    resultToken,
                  };

                  // Send through S3Client with downloadDataToFile options.
                  // The WorkerHttpHandler intercepts requests with downloadDataToFile
                  // and dispatches them to worker threads for direct file writes.
                  // The handler returns a proper HttpResponse (with body omitted since
                  // it was written to disk) so the SDK middleware pipeline processes
                  // the response normally.
                  await this.send(new GetObjectCommand(partGetRequest), {
                    ...transferOptions,
                    downloadDataToFile: downloadOptions,
                  } as any);

                  // Retrieve the download result from the WorkerHttpHandler's side-channel.
                  const downloadResult = (
                    this.s3.config.requestHandler as unknown as IWorkerHttpHandler
                  ).getDownloadResult(resultToken);
                  if (!downloadResult) {
                    throw new Error(`Missing download result for part ${partNumber}`);
                  }

                  return downloadResult.bytesWritten;
                } else {
                  // Main-thread fallback (workerThreadCount === 1)
                  const partResponse = await this.send(new GetObjectCommand(partGetRequest), transferOptions);
                  if (partResponse.Body && partResponse.Body instanceof Readable) {
                    partResponse.Body.on("error", () => {});
                  }
                  await validatePart(partNumber, Promise.resolve(partResponse.ContentRange));
                  await this.writeResponseBodyToFile(
                    partResponse.Body,
                    tempFilePath!,
                    partResponse.ContentRange,
                    partOffset
                  );

                  return partResponse.ContentLength ?? expectedLength;
                }
              }
            );
            partResults.push({ partNumber, bytesWritten });

            // Dispatch cumulative bytesTransferred event
            transferredBytes += bytesWritten;
            if (emitEvents) {
              this.dispatchEvent(
                Object.assign(new Event("bytesTransferred"), {
                  request: partGetRequest,
                  snapshot: {
                    transferredBytes,
                    totalBytes: totalSize,
                  },
                })
              );
            }
          } catch (error) {
            if (!failed) {
              failed = true;
              failureError = error;
              abortController.abort();
            }
          } finally {
            semaphore.release();
          }
        })();

        remainingPartTasks.push(task);
      }

      await Promise.allSettled(remainingPartTasks);

      // Handle abort: if the abort signal was triggered (either user or internal),
      // reject with AbortError regardless of whether tasks have already failed.
      if (abortController.signal.aborted && !failed) {
        const abortError = Object.assign(new Error("Transfer aborted."), {
          name: "AbortError",
        });
        await this.handleDownloadCleanup(fileManager, tempFilePath, request, totalSize, abortError, emitEvents);
        removeLocalEventListeners();
        throw abortError;
      }

      // Handle failure
      if (failed) {
        await this.handleDownloadCleanup(fileManager, tempFilePath, request, totalSize, failureError, emitEvents);
        removeLocalEventListeners();
        throw failureError;
      }

      // Verify request count
      if (partResults.length !== partsCount) {
        const error = new Error(
          `The number of parts downloaded (${partResults.length}) does not match the expected number (${partsCount})`
        );
        await this.handleDownloadCleanup(fileManager, tempFilePath, request, totalSize, error, emitEvents);
        removeLocalEventListeners();
        throw error;
      }

      // Verify total bytes written matches expected object size
      const totalBytesWritten = partResults.reduce((sum, p) => sum + p.bytesWritten, 0);
      if (totalBytesWritten !== totalSize) {
        const error = new Error(
          `Total bytes written (${totalBytesWritten}) does not match expected object size (${totalSize})`
        );
        await this.handleDownloadCleanup(fileManager, tempFilePath, request, totalSize, error, emitEvents);
        removeLocalEventListeners();
        throw error;
      }

      // Atomic rename
      await fileManager.atomicRename(tempFilePath, resolvedDestination);
      fileManager.unregisterCleanupHandler(tempFilePath);

      const response = this.buildDownloadToFileResponse(initialResponse, totalSize, request, emitEvents);
      removeLocalEventListeners();
      return response;
    } catch (error) {
      // Ensure temp file cleanup on any unexpected error
      if (tempFilePath) {
        await fileManager.deleteTempFile(tempFilePath).catch(() => {});
        fileManager.unregisterCleanupHandler(tempFilePath);
      }
      removeLocalEventListeners();
      throw error;
    }
  }

  /**
   * Checks whether O_DIRECT should be used for a `downloadToFile()` of `totalSize` bytes.
   * Uses `useODirect` if set, otherwise checks the default conditions.
   * @internal
   */
  private useODirectFor(totalSize: number): boolean {
    if (!this.workerHttpHandler || this.multipartDownloadType !== "RANGE") {
      return false;
    }
    if (this.useODirect !== undefined) {
      return this.useODirect;
    }
    return totalSize >= O_DIRECT_MIN_OBJECT_SIZE && this.targetPartSizeBytes % O_DIRECT_ALIGN === 0;
  }

  /**
   * Downloads an S3 object to a local file using Range-based GET requests.
   */
  private async downloadToFileByRange(
    request: DownloadToFileRequest,
    resolvedDestination: string,
    transferOptions: TransferManagerRequestOptions | undefined,
    emitEvents: boolean
  ): Promise<DownloadToFileResponse> {
    const { destination, failIfExists, ...getObjectFields } = request;
    const checksumValidationEnabled =
      request.ChecksumMode === "ENABLED" || this.responseChecksumValidation === "WHEN_SUPPORTED";

    const fileManager = new FileManager();
    let tempFilePath: string | undefined;

    try {
      // Create initial GetObject request with Range bytes=0-{targetPartSizeBytes-1}
      const rangeSize = this.targetPartSizeBytes;
      const initialRangeRequest: GetObjectCommandInput = {
        ...getObjectFields,
        Range: `bytes=0-${rangeSize - 1}`,
        ...(checksumValidationEnabled && { ChecksumMode: "ENABLED" as const }),
      };

      const initialResponse = await this.send(new GetObjectCommand(initialRangeRequest), transferOptions);

      // Attach a no-op error handler to the initial response body to prevent
      // uncaught socket teardown errors if abort fires before the body is consumed.
      if (initialResponse.Body && initialResponse.Body instanceof Readable) {
        initialResponse.Body.on("error", () => {});
      }

      // Validate ContentRange matches the requested range (also validates presence and format)
      this.validateRangeDownload(`bytes=0-${rangeSize - 1}`, initialResponse.ContentRange);

      // Parse total content length from ContentRange: "bytes 0-N/TOTAL"
      const totalContentLength = Number.parseInt(initialResponse.ContentRange!.split("/")[1]);
      const responseContentLength = initialResponse.ContentLength ?? 0;

      // Compare parsed total content length with ContentLength
      if (responseContentLength === totalContentLength) {
        // Single-part object — this response contains all the data
        tempFilePath = await fileManager.createTempFile(resolvedDestination, totalContentLength);
        fileManager.registerCleanupHandler(tempFilePath);

        await this.retryOnChecksumMismatch(`GetObject for ${request.Key}`, async (isRetry) => {
          const response = isRetry
            ? await this.resendInitialRequest(initialRangeRequest, initialResponse.ETag ?? undefined, transferOptions)
            : initialResponse;
          await this.writeResponseBodyToFile(response.Body, tempFilePath!, response.ContentRange, 0);
        });

        await fileManager.atomicRename(tempFilePath, resolvedDestination);
        fileManager.unregisterCleanupHandler(tempFilePath);

        if (emitEvents) {
          this.dispatchTransferInitiatedEvent(request, totalContentLength);
          this.dispatchEvent(
            Object.assign(new Event("bytesTransferred"), {
              request,
              snapshot: {
                transferredBytes: totalContentLength,
                totalBytes: totalContentLength,
              },
            })
          );
        }
        return this.buildDownloadToFileResponse(initialResponse, totalContentLength, request, emitEvents);
      }

      // Save ETag and calculate expected number of ranged GET requests
      const eTag = initialResponse.ETag ?? undefined;
      const expectedRequestCount = Math.ceil(totalContentLength / rangeSize);

      if (emitEvents) {
        this.dispatchTransferInitiatedEvent(request, totalContentLength);
      }

      // Create temp file and write initial part
      tempFilePath = await fileManager.createTempFile(resolvedDestination, totalContentLength);
      fileManager.registerCleanupHandler(tempFilePath);

      await this.retryOnChecksumMismatch(`range bytes=0-${rangeSize - 1} of ${request.Key}`, async (isRetry) => {
        const response = isRetry
          ? await this.resendInitialRequest(initialRangeRequest, eTag, transferOptions)
          : initialResponse;
        this.validateRangeDownload(`bytes=0-${rangeSize - 1}`, response.ContentRange);
        await this.writeResponseBodyToFile(response.Body, tempFilePath!, response.ContentRange, 0);
      });

      const rangeResults: Array<{ index: number; bytesWritten: number }> = [];
      rangeResults.push({ index: 0, bytesWritten: responseContentLength });

      // Cumulative bytes written, for monotonic progress.
      let transferredBytes = responseContentLength;

      if (emitEvents) {
        this.dispatchEvent(
          Object.assign(new Event("bytesTransferred"), {
            request: initialRangeRequest,
            snapshot: {
              transferredBytes,
              totalBytes: totalContentLength,
            },
          })
        );
      }

      // Construct and dispatch remaining range GET requests concurrently
      const semaphore = new Semaphore(this.maxConcurrentDownloads);
      const abortController = new AbortController();
      let failed = false;
      let failureError: unknown;

      const userSignal = transferOptions?.abortSignal as AbortSignal | undefined;
      if (userSignal) {
        userSignal.addEventListener("abort", () => abortController.abort(), {
          once: true,
        });
      }

      const rangeTasks: Promise<void>[] = [];
      let rangeIndex = 1;
      const useODirect = this.useODirectFor(totalContentLength);

      for (let offset = rangeSize; offset < totalContentLength; offset += rangeSize) {
        if (failed || abortController.signal.aborted) {
          break;
        }
        this.checkAborted(transferOptions);

        await semaphore.acquire();

        if (failed || abortController.signal.aborted) {
          semaphore.release();
          break;
        }

        const start = offset;
        const end = Math.min(offset + rangeSize - 1, totalContentLength - 1);
        const currentIndex = rangeIndex++;

        const rangeGetRequest: GetObjectCommandInput = {
          ...getObjectFields,
          Range: `bytes=${start}-${end}`,
          IfMatch: eTag,
          ...(checksumValidationEnabled && {
            ChecksumMode: "ENABLED" as const,
          }),
        };

        const task = (async () => {
          try {
            const expectedLength = end - start + 1;

            await this.retryOnChecksumMismatch(`range bytes=${start}-${end} of ${request.Key}`, async () => {
              if (this.workerHttpHandler) {
                // Worker-thread path: dispatch via WorkerHttpHandler for direct file-offset write
                const resultToken = `download-range-${currentIndex}-${Date.now()}`;
                const downloadOptions: DownloadDataToFile = {
                  filePath: tempFilePath!,
                  offset: start,
                  expectedLength,
                  resultToken,
                  useODirect,
                };

                const rangeResponse = await this.send(new GetObjectCommand(rangeGetRequest), {
                  ...transferOptions,
                  downloadDataToFile: downloadOptions,
                } as any);

                // Validate ContentRange matches the requested range
                this.validateRangeDownload(`bytes=${start}-${end}`, rangeResponse.ContentRange);

                // Retrieve the download result from the WorkerHttpHandler's side-channel.
                const downloadResult = (
                  this.s3.config.requestHandler as unknown as IWorkerHttpHandler
                ).getDownloadResult(resultToken);
                if (!downloadResult) {
                  throw new Error(`Missing download result for range ${start}-${end}`);
                }

                rangeResults.push({
                  index: currentIndex,
                  bytesWritten: downloadResult.bytesWritten,
                });
              } else {
                // Main-thread fallback (workerThreadCount === 1)
                const rangeResponse = await this.send(new GetObjectCommand(rangeGetRequest), transferOptions);

                // Validate ContentRange matches the requested range
                this.validateRangeDownload(`bytes=${start}-${end}`, rangeResponse.ContentRange);

                if (rangeResponse.Body && rangeResponse.Body instanceof Readable) {
                  rangeResponse.Body.on("error", () => {});
                }
                await this.writeResponseBodyToFile(
                  rangeResponse.Body,
                  tempFilePath!,
                  rangeResponse.ContentRange,
                  start
                );

                rangeResults.push({
                  index: currentIndex,
                  bytesWritten: rangeResponse.ContentLength ?? expectedLength,
                });
              }
            });

            transferredBytes += end - start + 1;
            if (emitEvents) {
              this.dispatchEvent(
                Object.assign(new Event("bytesTransferred"), {
                  request: rangeGetRequest,
                  snapshot: {
                    transferredBytes,
                    totalBytes: totalContentLength,
                  },
                })
              );
            }
          } catch (error) {
            if (!failed) {
              failed = true;
              failureError = error;
              abortController.abort();
            }
          } finally {
            semaphore.release();
          }
        })();

        rangeTasks.push(task);
      }

      await Promise.allSettled(rangeTasks);

      if (abortController.signal.aborted && !failed) {
        const abortError = Object.assign(new Error("Transfer aborted."), {
          name: "AbortError",
        });
        await this.handleDownloadCleanup(
          fileManager,
          tempFilePath,
          request,
          totalContentLength,
          abortError,
          emitEvents
        );
        throw abortError;
      }

      if (failed) {
        await this.handleDownloadCleanup(
          fileManager,
          tempFilePath,
          request,
          totalContentLength,
          failureError,
          emitEvents
        );
        throw failureError;
      }

      // Validate total number of ranged GET requests matches expected count
      const actualRequestCount = rangeResults.length; // includes initial request
      if (actualRequestCount !== expectedRequestCount) {
        const error = new Error(`Expected ${expectedRequestCount} ranged GET requests but sent ${actualRequestCount}`);
        await this.handleDownloadCleanup(fileManager, tempFilePath, request, totalContentLength, error, emitEvents);
        throw error;
      }

      // Verify total bytes written matches expected object size
      const totalBytesWritten = rangeResults.reduce((sum, r) => sum + r.bytesWritten, 0);
      if (totalBytesWritten !== totalContentLength) {
        const error = new Error(
          `Total bytes written (${totalBytesWritten}) does not match expected object size (${totalContentLength})`
        );
        await this.handleDownloadCleanup(fileManager, tempFilePath, request, totalContentLength, error, emitEvents);
        throw error;
      }

      await fileManager.atomicRename(tempFilePath, resolvedDestination);
      fileManager.unregisterCleanupHandler(tempFilePath);

      return this.buildDownloadToFileResponse(initialResponse, totalContentLength, request, emitEvents);
    } catch (error) {
      if (tempFilePath) {
        await fileManager.deleteTempFile(tempFilePath).catch(() => {});
        fileManager.unregisterCleanupHandler(tempFilePath);
      }
      throw error;
    }
  }

  /**
   * Streams a GetObject response body into an already-created file, positioning
   * each write explicitly at the offsets.
   *
   * The starting offset comes from the response's ContentRange header, which is
   * authoritative: S3 permits multipart objects whose parts differ in size, so a
   * caller-computed offset is only usable as a fallback when the header is
   * absent or unparseable.
   *
   * @param body - The response body. A no-op when absent.
   * @param filePath - Path to the existing file to write into.
   * @param contentRange - The response's ContentRange header value, if any.
   * @param fallbackOffset - Offset to use when ContentRange is unavailable.
   * @returns The number of bytes written.
   *
   */
  /**
   * Sends the first GetObject request of a file download again, pinned to the object's ETag, for a retry.
   * @internal
   */
  private async resendInitialRequest(
    initialRequest: GetObjectCommandInput,
    eTag: string | undefined,
    transferOptions: TransferManagerRequestOptions | undefined
  ): Promise<DownloadResponse> {
    const response = await this.send(new GetObjectCommand({ ...initialRequest, IfMatch: eTag }), transferOptions);
    if (response.Body instanceof Readable) {
      response.Body.on("error", () => {});
    }
    return response;
  }

  private async writeResponseBodyToFile(
    body: DownloadResponse["Body"],
    filePath: string,
    contentRange: string | undefined,
    fallbackOffset: number
  ): Promise<number> {
    const start = parseContentRangeStart(contentRange) ?? fallbackOffset;
    const fd = await open(filePath, "r+");
    try {
      let offset = start;
      if (typeof (body as any)[Symbol.asyncIterator] === "function") {
        for await (const chunk of body as AsyncIterable<Uint8Array>) {
          await fd.write(chunk, 0, chunk.length, offset);
          offset += chunk.length;
        }
      } else if (typeof (body as any).transformToByteArray === "function") {
        const bytes: Uint8Array = await (body as any).transformToByteArray();
        await fd.write(bytes, 0, bytes.length, offset);
        offset += bytes.length;
      }
      return offset - start;
    } finally {
      await fd.close();
    }
  }

  /**
   * Uploads files in a directory to an S3 bucket.
   * By default, it does not recurse into subdirectories. To upload recursively, set recursive: true.
   *
   * @param request - Configuration including bucket, source directory, filtering, failure handling, and transfer settings.
   * @param transferOptions - Allows users to specify cancel functions for the request and a collection of callbacks for monitoring transfer lifecycle events.
   *
   * @returns the number of objects that have been uploaded and the number of objects that have failed.
   *
   * @alpha
   */
  public async uploadDirectory(
    request: UploadDirectoryRequest,
    transferOptions?: TransferOptions
  ): Promise<UploadDirectoryResponse> {
    const maxConcurrency = request.maxConcurrency ?? 100;
    if (!Number.isInteger(maxConcurrency) || maxConcurrency < 1) {
      throw new Error("maxConcurrency must be a positive integer");
    }
    const absoluteSource = await validateDirectory(request.source);
    const failurePolicy = request.failurePolicy ?? ("terminate" as CannedFailurePolicy);
    const semaphore = new Semaphore(maxConcurrency);
    const abortController = new AbortController();
    const inFlight = new Set<Promise<void>>();

    let objectsUploaded = 0;
    let objectsFailed = 0;
    let terminated = false;
    let terminationError: unknown;

    this.checkAborted(transferOptions);
    this.addEventListeners(transferOptions?.eventListeners);

    let transferredBytes = 0;
    let transferredFiles = 0;
    let totalFiles: number | undefined = undefined;
    let totalBytes: number | undefined = undefined;
    let traversalComplete = false;

    const userSignal = transferOptions?.abortSignal as AbortSignal | undefined;
    const onUserAbort = () => {
      if (!terminated) {
        terminated = true;
        terminationError = Object.assign(new Error("Transfer aborted."), { name: "AbortError" });
      }
      abortController.abort();
    };

    const removeLocalEventListeners = () => {
      this.removeEventListeners(transferOptions?.eventListeners);
      userSignal?.removeEventListener("abort", onUserAbort);
    };

    this.dispatchEvent(
      Object.assign(new Event("transferInitiated"), {
        request,
        snapshot: {
          transferredBytes: 0,
          totalBytes: undefined,
          transferredFiles: 0,
          totalFiles: undefined,
        },
      })
    );

    userSignal?.addEventListener("abort", onUserAbort, { once: true });

    let discoveredFiles = 0;
    let discoveredBytes = 0;

    for await (const filePath of this.traverseDirectory(absoluteSource, {
      recursive: request.recursive ?? false,
      followSymbolicLinks: request.followSymbolicLinks ?? false,
    })) {
      if (terminated || abortController.signal.aborted) {
        break;
      }
      this.checkAborted(transferOptions);

      if (request.filter) {
        const include =
          request.filter instanceof RegExp ? matchesFilterRegExp(request.filter, filePath) : request.filter(filePath);
        if (!include) {
          continue;
        }
      }

      const fileStat = await stat(filePath);
      discoveredFiles++;
      discoveredBytes += fileStat.size;

      const count =
        fileStat.size >= this.multipartUploadThresholdBytes
          ? Math.min(Math.ceil(fileStat.size / this.targetPartSizeBytes), this.maxConcurrentUploads)
          : 1;

      await semaphore.acquire(count);

      if (terminated || abortController.signal.aborted) {
        semaphore.release(count);
        break;
      }

      const task = (async () => {
        try {
          const key = this.deriveS3Key(absoluteSource, filePath, request.s3Prefix);

          let putRequest: PutObjectCommandInput = {
            Bucket: request.bucket,
            Key: key,
            Body: createReadStream(filePath),
            ContentLength: fileStat.size,
          };

          if (request.uploadObjectRequestModifier) {
            putRequest = request.uploadObjectRequestModifier(putRequest);
          }

          await this.uploadInternal(
            putRequest,
            {
              abortSignal: abortController.signal,
              [TRANSFER_MANAGER_DIRECTORY_FEATURE]: "S3_TRANSFER_UPLOAD_DIRECTORY",
            },
            /* emitEvents */ false
          );
          objectsUploaded++;
          transferredFiles++;
          transferredBytes += fileStat.size;

          this.dispatchEvent(
            Object.assign(new Event("bytesTransferred"), {
              request,
              snapshot: {
                transferredBytes,
                totalBytes: traversalComplete ? totalBytes : undefined,
                transferredFiles,
                totalFiles: traversalComplete ? totalFiles : undefined,
              },
            })
          );
        } catch (error) {
          if (terminated || abortController.signal.aborted) {
            objectsFailed++;
            return;
          }
          const context: DirectoryTransferFailureContext = {
            request,
            objectRequest: {
              Bucket: request.bucket,
              Key: this.deriveS3Key(absoluteSource, filePath, request.s3Prefix),
            },
            error,
          };
          const result = await handleFailure(failurePolicy, context, abortController);
          if (result === "terminate") {
            terminated = true;
            if (!terminationError) {
              terminationError = error;
            }
          }
          objectsFailed++;
        } finally {
          semaphore.release(count);
        }
      })();

      inFlight.add(task);
      task.finally(() => inFlight.delete(task));
    }

    traversalComplete = true;
    totalFiles = discoveredFiles;
    totalBytes = discoveredBytes;

    await Promise.allSettled([...inFlight]);

    if (terminated && terminationError) {
      this.dispatchEvent(
        Object.assign(new Event("transferFailed"), {
          request,
          snapshot: {
            transferredBytes,
            totalBytes,
            transferredFiles,
            totalFiles,
          },
        })
      );
      removeLocalEventListeners();
      throw terminationError;
    }

    this.dispatchEvent(
      Object.assign(new Event("transferComplete"), {
        request,
        response: { objectsUploaded, objectsFailed },
        snapshot: {
          transferredBytes,
          totalBytes,
          transferredFiles,
          totalFiles,
        },
      })
    );
    removeLocalEventListeners();
    return { objectsUploaded, objectsFailed };
  }

  /**
   * Downloads all objects in a bucket to a local directory.
   * Uses ListObjectsV2 to retrieve objects and automatically maps S3 object keys to local file paths.
   *
   * @param options - Configuration including bucket, destination directory, filtering, failure handling, and transfer settings.
   *
   * @returns The number of objects that have been downloaded and the number of objects that have failed.
   *
   * @alpha
   */
  public async downloadDirectory(
    request: DownloadDirectoryRequest,
    transferOptions?: TransferOptions
  ): Promise<DownloadDirectoryResponse> {
    const maxConcurrency = request.maxConcurrency ?? 100;
    if (!Number.isInteger(maxConcurrency) || maxConcurrency < 1) {
      throw new Error("maxConcurrency must be a positive integer");
    }
    const destination = await createDestinationDirectory(request.destination);
    const failurePolicy = request.failurePolicy ?? ("terminate" as CannedFailurePolicy);
    const semaphore = new Semaphore(maxConcurrency);
    const abortController = new AbortController();
    const inFlight = new Set<Promise<void>>();

    let objectsDownloaded = 0;
    let objectsFailed = 0;
    let terminated = false;
    let terminationError: unknown;

    this.checkAborted(transferOptions);
    this.addEventListeners(transferOptions?.eventListeners);

    let transferredBytes = 0;
    let transferredFiles = 0;
    let discoveredFiles = 0;
    let discoveredBytes = 0;
    let totalFiles: number | undefined = undefined;
    let totalBytes: number | undefined = undefined;
    let traversalComplete = false;

    const userSignal = transferOptions?.abortSignal as AbortSignal | undefined;
    const onUserAbort = () => {
      if (!terminated) {
        terminated = true;
        terminationError = Object.assign(new Error("Transfer aborted."), { name: "AbortError" });
      }
      abortController.abort();
    };

    const removeLocalEventListeners = () => {
      this.removeEventListeners(transferOptions?.eventListeners);
      userSignal?.removeEventListener("abort", onUserAbort);
      if (transferOptions?.abortSignal) {
        this.abortCleanupFunctions.get(transferOptions.abortSignal as AbortSignal)?.();
        this.abortCleanupFunctions.delete(transferOptions.abortSignal as AbortSignal);
      }
    };

    this.dispatchEvent(
      Object.assign(new Event("transferInitiated"), {
        request,
        snapshot: {
          transferredBytes: 0,
          totalBytes: undefined,
          transferredFiles: 0,
          totalFiles: undefined,
        },
      })
    );

    userSignal?.addEventListener("abort", onUserAbort, { once: true });

    try {
      // Stream objects page by page. Using null delimiter so that
      // ListObjectsV2 returns every object under the prefix, including those in
      // "sub directories", rather than collapsing them into CommonPrefixes.
      let continuationToken: string | undefined;

      do {
        if (terminated || abortController.signal.aborted) {
          break;
        }
        this.checkAborted(transferOptions);

        const listRequest: ListObjectsV2CommandInput = {
          Bucket: request.bucket,
          Prefix: request.s3Prefix,
          Delimiter: undefined,
          ContinuationToken: continuationToken,
        };

        const listResponse = await this.send(new ListObjectsV2Command(listRequest), {
          abortSignal: abortController.signal,
          [TRANSFER_MANAGER_DIRECTORY_FEATURE]: "S3_TRANSFER_DOWNLOAD_DIRECTORY",
        });

        continuationToken = listResponse.IsTruncated ? listResponse.NextContinuationToken : undefined;

        for (const object of listResponse.Contents ?? []) {
          if (terminated || abortController.signal.aborted) {
            break;
          }
          this.checkAborted(transferOptions);

          // Skip folder placeholder objects (key ends with "/" and zero bytes).
          if (isFolderObject(object)) {
            continue;
          }

          if (!object.Key) {
            continue;
          }

          // Apply user filter. A RegExp is matched against the object key;
          // a callback receives the full S3 object.
          if (request.filter) {
            const include =
              request.filter instanceof RegExp
                ? matchesFilterRegExp(request.filter, object.Key!)
                : request.filter(object);
            if (!include) {
              continue;
            }
          }

          const currentObject = object;
          const key = currentObject.Key!;

          await semaphore.acquire();

          if (terminated || abortController.signal.aborted) {
            semaphore.release();
            break;
          }

          const task = (async () => {
            let objectRequest: GetObjectCommandInput = {
              Bucket: request.bucket,
              Key: key,
            };
            try {
              // Derive and validate the local destination path.
              const localPath = deriveLocalPath(destination, key);

              // Create parent directories, verifying each resolves inside the
              // destination (blocks descendant-symlink escapes).
              await createLocalParentDirectories(destination, localPath);

              if (request.downloadObjectRequestModifier) {
                objectRequest = request.downloadObjectRequestModifier(objectRequest);
              }

              await this.downloadToFileInternal(
                {
                  ...objectRequest,
                  destination: localPath,
                },
                {
                  abortSignal: abortController.signal,
                  [TRANSFER_MANAGER_DIRECTORY_FEATURE]: "S3_TRANSFER_DOWNLOAD_DIRECTORY",
                },
                /* emitEvents */ false
              );

              objectsDownloaded++;
              transferredFiles++;
              transferredBytes += currentObject.Size ?? 0;

              this.dispatchEvent(
                Object.assign(new Event("bytesTransferred"), {
                  request,
                  snapshot: {
                    transferredBytes,
                    totalBytes: traversalComplete ? totalBytes : undefined,
                    transferredFiles,
                    totalFiles: traversalComplete ? totalFiles : undefined,
                  },
                })
              );
            } catch (error) {
              if (terminated || abortController.signal.aborted) {
                objectsFailed++;
                return;
              }
              const context: DirectoryTransferFailureContext = {
                request,
                objectRequest,
                error,
              };
              const result = await handleFailure(failurePolicy, context, abortController);
              if (result === "terminate") {
                terminated = true;
                if (!terminationError) {
                  terminationError = error;
                }
              }
              objectsFailed++;
            } finally {
              semaphore.release();
            }
          })();

          inFlight.add(task);
          task.finally(() => inFlight.delete(task));

          discoveredFiles++;
          discoveredBytes += currentObject.Size ?? 0;
        }
      } while (continuationToken);
    } catch (error) {
      // A failure while listing objects (not an individual download) terminates
      // the whole operation.
      if (!terminated) {
        terminated = true;
        terminationError = error;
      }
      abortController.abort();
    }

    traversalComplete = true;
    totalFiles = discoveredFiles;
    totalBytes = discoveredBytes;

    await Promise.allSettled([...inFlight]);

    if (terminated && terminationError) {
      this.dispatchEvent(
        Object.assign(new Event("transferFailed"), {
          request,
          snapshot: {
            transferredBytes,
            totalBytes,
            transferredFiles,
            totalFiles,
          },
        })
      );
      removeLocalEventListeners();
      throw terminationError;
    }

    this.dispatchEvent(
      Object.assign(new Event("transferComplete"), {
        request,
        response: { objectsDownloaded, objectsFailed },
        snapshot: {
          transferredBytes,
          totalBytes,
          transferredFiles,
          totalFiles,
        },
      })
    );
    removeLocalEventListeners();
    return { objectsDownloaded, objectsFailed };
  }

  /**
   * Downloads object using part-based strategy with concurrent part requests.
   * Only initiates up to maxConcurrentDownloads requests in-flight, with new
   * requests triggered as previous ones complete.
   *
   * @internal
   */
  protected async downloadByPart(
    request: DownloadRequest,
    transferOptions: TransferOptions,
    streams: Promise<StreamingBlobPayloadOutputTypes>[],
    requests: GetObjectCommandInput[],
    metadata: Omit<DownloadResponse, "Body">,
    checksumValidationEnabled: boolean
  ): Promise<{
    totalSize: number | undefined;
    onStreamConsumed?: (index: number) => void;
  }> {
    let totalSize: number | undefined;
    let streamConsumedCallback: ((index: number) => void) | undefined;
    this.checkAborted(transferOptions);

    if (request.Range == null) {
      const initialPartRequest = {
        ...request,
        PartNumber: 1,
        ...(checksumValidationEnabled && { ChecksumMode: "ENABLED" as const }),
      };
      try {
        const initialPart = await this.send(new GetObjectCommand(initialPartRequest), transferOptions);
        await internalEventHandler.afterInitialGetObject();
        const partSize = initialPart.ContentLength;
        const initialETag = initialPart.ETag ?? undefined;
        totalSize = initialPart.ContentRange ? Number.parseInt(initialPart.ContentRange.split("/")[1]) : 0;
        this.dispatchTransferInitiatedEvent(request, totalSize);
        if (initialPart.Body) {
          if (initialPart.Body && typeof (initialPart.Body as any).getReader === "function") {
            const reader = (initialPart.Body as any).getReader();
            (initialPart.Body as any).getReader = function () {
              return reader;
            };
          }
          streams.push(Promise.resolve(initialPart.Body));
          requests.push(initialPartRequest);
        }

        this.processResponseMetadata(initialPart, metadata, totalSize);

        let partCount = 1;
        if (initialPart.PartsCount! > 1) {
          const partTasks: (() => Promise<StreamingBlobPayloadOutputTypes>)[] = [];
          const partRequests: GetObjectCommandInput[] = [];
          const validatePart = this.createPartRangeValidator(partSize ?? 0, totalSize, initialPart.PartsCount!);

          for (let part = 2; part <= initialPart.PartsCount!; part++) {
            const getObjectRequest = {
              ...request,
              PartNumber: part,
              IfMatch: initialETag,
              ...(checksumValidationEnabled && {
                ChecksumMode: "ENABLED" as const,
              }),
            };
            partRequests.push(getObjectRequest);

            partTasks.push(() => {
              this.checkAborted(transferOptions);
              const sent = this.send(new GetObjectCommand(getObjectRequest), transferOptions);
              return validatePart(
                part,
                sent.then((response) => response.ContentRange)
              )
                .then(() => sent)
                .then((response) => {
                  if (response.Body && typeof (response.Body as any).getReader === "function") {
                    const reader = (response.Body as any).getReader();
                    (response.Body as any).getReader = function () {
                      return reader;
                    };
                  }
                  return response.Body!;
                })
                .catch((error) => {
                  this.dispatchTransferFailedEvent(getObjectRequest, totalSize, error as Error);
                  throw error;
                });
            });
          }

          // Lazily prefetch streams — only maxConcurrentDownloads requests in-flight.
          // New requests fire as previous ones complete, and joinStreams can start
          // consuming immediately without waiting for all parts to be fetched.
          const { promises: pendingStreams, onStreamConsumed } = this.createConcurrentTaskPool(
            partTasks,
            this.maxConcurrentDownloads
          );
          streams.push(...pendingStreams);
          requests.push(...partRequests);
          streamConsumedCallback = onStreamConsumed;
          partCount += partTasks.length;

          if (partCount !== initialPart.PartsCount) {
            throw new Error(
              `The number of parts downloaded (${partCount}) does not match the expected number (${initialPart.PartsCount})`
            );
          }
        }
      } catch (error) {
        this.dispatchTransferFailedEvent(request, totalSize, error);
        throw error;
      }
    } else {
      this.checkAborted(transferOptions);

      try {
        const getObjectRequest = {
          ...request,
          ...(checksumValidationEnabled && {
            ChecksumMode: "ENABLED" as const,
          }),
        };

        const getObject = await this.send(new GetObjectCommand(getObjectRequest), transferOptions);
        totalSize = getObject.ContentRange ? Number.parseInt(getObject.ContentRange.split("/")[1]) : 0;

        this.dispatchTransferInitiatedEvent(request, totalSize);
        if (getObject.Body) {
          streams.push(Promise.resolve(getObject.Body));
          requests.push(getObjectRequest);
        }
        this.processResponseMetadata(getObject, metadata, totalSize);
      } catch (error) {
        this.dispatchTransferFailedEvent(request, undefined, error);
        throw error;
      }
    }

    return {
      totalSize,
      onStreamConsumed: streamConsumedCallback,
    };
  }

  /**
   * Downloads object using range-based strategy with lazy concurrent range requests.
   * Only initiates up to maxConcurrentDownloads requests in-flight, with new
   * requests triggered as previous ones complete — preventing idle connection timeouts.
   *
   * @internal
   */
  protected async downloadByRange(
    request: DownloadRequest,
    transferOptions: TransferOptions,
    streams: Promise<StreamingBlobPayloadOutputTypes>[],
    requests: GetObjectCommandInput[],
    metadata: Omit<DownloadResponse, "Body">,
    checksumValidationEnabled: boolean
  ): Promise<{
    totalSize: number | undefined;
    onStreamConsumed?: (index: number) => void;
  }> {
    let streamConsumedCallback: ((index: number) => void) | undefined;
    this.checkAborted(transferOptions);

    const headResponse = await this.send(
      new HeadObjectCommand({ Bucket: request.Bucket, Key: request.Key }),
      transferOptions
    );

    if (headResponse.ContentLength === 0) {
      const getObjectRequest = {
        ...request,
        ...(checksumValidationEnabled && { ChecksumMode: "ENABLED" as const }),
      };
      const response = await this.send(new GetObjectCommand(getObjectRequest), transferOptions);

      this.dispatchTransferInitiatedEvent(request, 0);
      if (response.Body) {
        streams.push(Promise.resolve(response.Body));
      }
      requests.push(getObjectRequest);

      this.processResponseMetadata(response, metadata, 0);
      return { totalSize: 0 };
    }

    let left = 0;
    let right = this.targetPartSizeBytes - 1;
    let maxRange = Number.POSITIVE_INFINITY;
    let remainingLength = 1;
    let totalSize: number | undefined;
    let initialETag: string | undefined;

    if (request.Range != null) {
      const [userRangeLeft, userRangeRight] = request.Range.replace("bytes=", "").split("-").map(Number);
      maxRange = userRangeRight;
      left = userRangeLeft;
      right = Math.min(userRangeRight, left + S3TransferManagerBase.MIN_PART_SIZE - 1);
      totalSize = userRangeRight + 1;
    }

    try {
      const getObjectRequest: GetObjectCommandInput = {
        ...request,
        Range: `bytes=${left}-${right}`,
        ...(checksumValidationEnabled && { ChecksumMode: "ENABLED" as const }),
      };
      const initialRangeGet = await this.send(new GetObjectCommand(getObjectRequest), transferOptions);
      await internalEventHandler.afterInitialGetObject();
      this.validateRangeDownload(`bytes=${left}-${right}`, initialRangeGet.ContentRange);
      initialETag = initialRangeGet.ETag ?? undefined;
      if (!totalSize) {
        totalSize = initialRangeGet.ContentRange
          ? Number.parseInt(initialRangeGet.ContentRange.split("/")[1])
          : undefined;
      }

      if (initialRangeGet.Body && typeof (initialRangeGet.Body as any).getReader === "function") {
        const reader = (initialRangeGet.Body as any).getReader();
        (initialRangeGet.Body as any).getReader = function () {
          return reader;
        };
      }

      this.dispatchTransferInitiatedEvent(request, totalSize);
      streams.push(Promise.resolve(initialRangeGet.Body!));
      requests.push(getObjectRequest);
      this.processResponseMetadata(initialRangeGet, metadata, totalSize);
    } catch (error) {
      this.dispatchTransferFailedEvent(request, totalSize, error as Error);
      throw error;
    }

    let expectedRequestCount = 1;
    if (totalSize) {
      const contentLength = totalSize;
      const remainingBytes = Math.max(0, contentLength - (right - left + 1));
      const additionalRequests = Math.ceil(remainingBytes / S3TransferManagerBase.MIN_PART_SIZE);
      expectedRequestCount += additionalRequests;
    }

    left = right + 1;
    right = Math.min(left + S3TransferManagerBase.MIN_PART_SIZE - 1, maxRange);
    remainingLength = totalSize ? Math.min(right - left + 1, Math.max(0, totalSize - left)) : 0;
    const rangeTasks: (() => Promise<StreamingBlobPayloadOutputTypes>)[] = [];
    const rangeRequests: GetObjectCommandInput[] = [];

    while (remainingLength > 0) {
      const range = `bytes=${left}-${right}`;
      const getObjectRequest: GetObjectCommandInput = {
        ...request,
        Range: range,
        IfMatch: initialETag,
        ...(checksumValidationEnabled && { ChecksumMode: "ENABLED" as const }),
      };
      rangeRequests.push(getObjectRequest);

      rangeTasks.push(() => {
        this.checkAborted(transferOptions);
        return this.send(new GetObjectCommand(getObjectRequest), transferOptions)
          .then((response) => {
            this.validateRangeDownload(range, response.ContentRange);
            if (response.Body && typeof (response.Body as any).getReader === "function") {
              const reader = (response.Body as any).getReader();
              (response.Body as any).getReader = function () {
                return reader;
              };
            }
            return response.Body!;
          })
          .catch((error) => {
            this.dispatchTransferFailedEvent(getObjectRequest, totalSize, error);
            throw error;
          });
      });

      left = right + 1;
      right = Math.min(left + S3TransferManagerBase.MIN_PART_SIZE - 1, maxRange);
      remainingLength = totalSize ? Math.min(right - left + 1, Math.max(0, totalSize - left)) : 0;
    }

    if (rangeTasks.length > 0) {
      // Lazily prefetch streams — only maxConcurrentDownloads requests in-flight.
      // New requests fire as previous ones complete, and joinStreams can start
      // consuming immediately without waiting for all ranges to be fetched.
      const { promises: pendingStreams, onStreamConsumed } = this.createConcurrentTaskPool(
        rangeTasks,
        this.maxConcurrentDownloads
      );
      streams.push(...pendingStreams);
      requests.push(...rangeRequests);
      streamConsumedCallback = onStreamConsumed;
    }

    const actualRequestCount = 1 + rangeTasks.length;
    if (expectedRequestCount !== actualRequestCount) {
      throw new Error(
        `The number of ranged GET requests sent (${actualRequestCount}) does not match the expected number (${expectedRequestCount})`
      );
    }

    return {
      totalSize,
      onStreamConsumed: streamConsumedCallback,
    };
  }

  /**
   * Downloads object using part-based strategy with worker threads and ArrayBuffer transfer.
   *
   * Fetches PartNumber=1 on the main thread to discover object metadata (PartsCount,
   * part size, ETag, total size); its body is returned directly as the first stream.
   * Remaining parts are sent through the SDK pipeline where WorkerHttpHandler routes
   * them to worker threads, which assemble response bytes into dedicated ArrayBuffers
   * and transfer ownership back to main (zero-copy). The OrderedPartQueue delivers
   * parts sequentially to the consumer stream regardless of arrival order.
   *
   * Request concurrency is limited by maxConcurrentDownloads. Memory is limited by
   * maxInMemoryBytes, which is reserved per part before the request is sent.
   */
  private async downloadByPartWithWorkers(
    request: DownloadRequest,
    transferOptions: TransferOptions,
    streams: Promise<StreamingBlobPayloadOutputTypes>[],
    requests: GetObjectCommandInput[],
    metadata: Omit<DownloadResponse, "Body">,
    checksumValidationEnabled: boolean
  ): Promise<{
    totalSize: number | undefined;
    onStreamConsumed?: (index: number) => void;
  }> {
    this.checkAborted(transferOptions);

    // Fetch Part 1 to discover metadata: PartsCount, part size, ETag, total object size.
    // Strip Range — S3 doesn't allow both Range and PartNumber in the same request.
    const { Range: _range, ...requestWithoutRange } = request;
    const initialPartRequest: GetObjectCommandInput = {
      ...requestWithoutRange,
      PartNumber: 1,
      ...(checksumValidationEnabled && { ChecksumMode: "ENABLED" as const }),
    };

    const initialPart = await this.send(new GetObjectCommand(initialPartRequest), transferOptions);
    await internalEventHandler.afterInitialGetObject();

    const partSize = initialPart.ContentLength!;
    const initialETag = initialPart.ETag ?? undefined;
    const totalSize = initialPart.ContentRange
      ? Number.parseInt(initialPart.ContentRange.split("/")[1])
      : (initialPart.ContentLength ?? 0);
    const partsCount = initialPart.PartsCount ?? 1;

    this.dispatchTransferInitiatedEvent(request, totalSize);

    // Stream part 1 body directly (no buffer copy needed for the first part).
    if (initialPart.Body) {
      if (typeof (initialPart.Body as any).getReader === "function") {
        const reader = (initialPart.Body as any).getReader();
        (initialPart.Body as any).getReader = function () {
          return reader;
        };
      }
      streams.push(Promise.resolve(initialPart.Body));
      requests.push(initialPartRequest);
    }

    this.processResponseMetadata(initialPart, metadata, totalSize);

    // Single-part object: nothing more to do.
    if (partsCount <= 1) {
      return { totalSize };
    }

    // Check abort after events have fired (listeners may trigger abort).
    this.checkAborted(transferOptions);

    // Multipart: dispatch remaining parts (2..N) via ArrayBuffer transfer + worker threads.
    // Workers assemble each part into a dedicated ArrayBuffer and transfer ownership to main
    // (zero-copy). The OrderedPartQueue delivers parts sequentially to the consumer stream.
    const remainingParts = partsCount - 1;
    const queue = new OrderedPartQueue(remainingParts, this.maxInMemoryBytes);
    const validatePart = this.createPartRangeValidator(partSize, totalSize, partsCount);

    const abortController = new AbortController();
    const userSignal = transferOptions?.abortSignal as AbortSignal | undefined;
    // Signal the queue as well, so a dispatch loop waiting in reserveCapacity() wakes up.
    const onUserAbort = () => {
      queue.setError(Object.assign(new Error("Transfer aborted."), { name: "AbortError" }));
      abortController.abort();
    };
    userSignal?.addEventListener("abort", onUserAbort, { once: true });

    // Concurrency limiter: bound in-flight requests to maxConcurrentDownloads.
    // This provides backpressure — waitForSlot blocks when all slots are in use.
    let inFlight = 0;
    let nextDispatchResolve: (() => void) | null = null;

    const waitForSlot = (): Promise<void> => {
      if (inFlight < this.maxConcurrentDownloads) {
        return Promise.resolve();
      }
      return new Promise<void>((resolve) => {
        nextDispatchResolve = resolve;
      });
    };

    const releaseSlot = (): void => {
      if (inFlight <= 0) {
        throw new Error("releaseSlot called with no in-flight requests");
      }
      inFlight--;
      if (nextDispatchResolve && inFlight < this.maxConcurrentDownloads) {
        const resolve = nextDispatchResolve;
        nextDispatchResolve = null;
        resolve();
      }
    };
    const dispatchPromise = (async () => {
      for (let partNumber = 2; partNumber <= partsCount; partNumber++) {
        if (abortController.signal.aborted || queue.hasError()) {
          break;
        }
        this.checkAborted(transferOptions);

        // Wait for a slot — blocks if all slots are in use (backpressure)
        await waitForSlot();
        if (abortController.signal.aborted || queue.hasError()) {
          break;
        }

        // Reserve memory before sending. Part 1's size estimates later parts and
        // enqueue() corrects it to the real buffer size.
        await queue.reserveCapacity(partSize);
        if (abortController.signal.aborted || queue.hasError()) {
          break;
        }

        inFlight++;
        const rangeIndex = partNumber - 2;
        const partGetRequest: GetObjectCommandInput = {
          ...requestWithoutRange,
          PartNumber: partNumber,
          IfMatch: initialETag,
          ...(checksumValidationEnabled && {
            ChecksumMode: "ENABLED" as const,
          }),
        };

        requests.push(partGetRequest);

        const resultToken = `download-transfer-part-${rangeIndex}-${Date.now()}`;
        const transferOptions_: DownloadStreamOptions = {
          expectedSize: partSize,
          rangeIndex,
          checksumAlgorithm: checksumValidationEnabled ? "CRC32" : undefined,
          resultToken,
        };

        // Send through SDK pipeline — WorkerHttpHandler.handle() intercepts downloadStream
        // and dispatches to a worker. The worker assembles data into an ArrayBuffer and transfers
        // ownership back to main (zero-copy). Fire-and-forget; completion tracked via queue.
        const sent = this.send(new GetObjectCommand(partGetRequest), {
          ...transferOptions,
          downloadStream: transferOptions_,
        } as any).then(() => {
          const transferResult = (
            this.s3.config.requestHandler as unknown as IWorkerHttpHandler
          ).getStreamDownloadResult(resultToken);
          if (!transferResult) {
            throw new Error(`Missing download result for part ${partNumber}`);
          }
          return transferResult;
        });
        validatePart(
          partNumber,
          sent.then((transferResult) => transferResult.headers["content-range"])
        )
          .then(() => sent)
          .then((transferResult) => {
            queue.enqueue(rangeIndex, transferResult.buffer, transferResult.byteLength, partSize);

            // No per-part bytesTransferred here: download() reports cumulative
            // progress from joinStreams as the caller consumes the Body.
          })
          .catch((error) => {
            queue.setError(error);
            abortController.abort();
          })
          .finally(() => {
            releaseSlot();
          });
      }
    })().catch((err) => {
      // Dispatch loop threw (e.g. abort signal triggered checkAborted).
      // Signal the queue so the consumer stream surfaces the error.
      if (!queue.hasError()) {
        queue.setError(err);
      }
    });

    // Create a Readable stream that pulls parts sequentially from the ordered queue.
    // Each chunk is a zero-copy Buffer view into the transferred ArrayBuffer.
    let reading = false;
    let ended = false;
    const transferStream = new Readable({
      read() {
        if (reading) {
          return;
        }
        reading = true;
        queue
          .dequeue()
          .then((item) => {
            reading = false;
            if (item === null) {
              // null means either all parts delivered OR an error was set.
              // If an error was set, destroy the stream with that error so
              // joinStreams calls onFailure instead of onCompletion.
              if (queue.hasError()) {
                this.destroy(queue.getError() as Error);
                return;
              }
              ended = true;
              this.push(null); // EOF — all parts delivered
              return;
            }

            // Buffer.from(ArrayBuffer, offset, length) creates a VIEW — no copy.
            // The consumer reads directly from the transferred memory.
            const buf = Buffer.from(item.buffer, 0, item.byteLength);
            this.push(buf);
          })
          .catch((err) => {
            reading = false;
            this.destroy(err as Error);
          });
      },
      destroy(err, callback) {
        userSignal?.removeEventListener("abort", onUserAbort);
        // Destroyed before all parts were read: stop sending requests.
        if (err || !ended) {
          if (!queue.hasError()) {
            queue.setError(err ?? new Error("Download stream destroyed before all parts were delivered."));
          }
          abortController.abort();
        }
        callback(err);
      },
    });

    streams.push(Promise.resolve(transferStream as unknown as StreamingBlobPayloadOutputTypes));

    return { totalSize };
  }

  /**
   * Downloads an S3 object using Range GETs dispatched to worker threads.
   * Workers download each range into a dedicated ArrayBuffer and transfer
   * ownership to main (zero-copy). The OrderedPartQueue delivers ranges
   * sequentially to the consumer Readable stream regardless of arrival order.
   *
   * Request concurrency is limited by maxConcurrentDownloads. Memory is limited by
   * maxInMemoryBytes, which is reserved per range before the request is sent.
   */
  private async downloadByRangeWithWorkers(
    request: DownloadRequest,
    transferOptions: TransferOptions,
    streams: Promise<StreamingBlobPayloadOutputTypes>[],
    requests: GetObjectCommandInput[],
    metadata: Omit<DownloadResponse, "Body">,
    checksumValidationEnabled: boolean
  ): Promise<{
    totalSize: number | undefined;
    onStreamConsumed?: (index: number) => void;
  }> {
    this.checkAborted(transferOptions);

    const headResponse = await this.send(
      new HeadObjectCommand({ Bucket: request.Bucket, Key: request.Key }),
      transferOptions
    );
    await internalEventHandler.afterInitialGetObject();

    if (headResponse.ContentLength === 0) {
      const getObjectRequest = {
        ...request,
        ...(checksumValidationEnabled && { ChecksumMode: "ENABLED" as const }),
      };
      const response = await this.send(new GetObjectCommand(getObjectRequest), transferOptions);

      this.dispatchTransferInitiatedEvent(request, 0);
      if (response.Body) {
        streams.push(Promise.resolve(response.Body));
      }
      requests.push(getObjectRequest);

      this.processResponseMetadata(response, metadata, 0);
      return { totalSize: 0 };
    }

    const totalSize = headResponse.ContentLength!;
    const partSize = this.targetPartSizeBytes;
    const totalParts = Math.ceil(totalSize / partSize);

    // Use the initial HeadObject to extract metadata (ETag, etc.)
    const eTag = headResponse.ETag ?? undefined;
    this.dispatchTransferInitiatedEvent(request, totalSize);

    // Assign metadata from HeadObject response
    Object.assign(metadata, {
      ContentLength: totalSize,
      ContentRange: `bytes 0-${totalSize - 1}/${totalSize}`,
      ContentType: headResponse.ContentType,
      ETag: headResponse.ETag,
      LastModified: headResponse.LastModified,
      $metadata: headResponse.$metadata,
    });

    // OrderedPartQueue delivers parts sequentially regardless of arrival order.
    const queue = new OrderedPartQueue(totalParts, this.maxInMemoryBytes);

    const abortController = new AbortController();
    const userSignal = transferOptions?.abortSignal as AbortSignal | undefined;
    // Signal the queue as well, so a dispatch loop waiting in reserveCapacity() wakes up.
    const onUserAbort = () => {
      queue.setError(Object.assign(new Error("Transfer aborted."), { name: "AbortError" }));
      abortController.abort();
    };
    userSignal?.addEventListener("abort", onUserAbort, { once: true });

    // Concurrency limiter: bound in-flight requests to maxConcurrentDownloads.
    let inFlight = 0;
    let nextDispatchResolve: (() => void) | null = null;

    const waitForSlot = (): Promise<void> => {
      if (inFlight < this.maxConcurrentDownloads) {
        return Promise.resolve();
      }
      return new Promise<void>((resolve) => {
        nextDispatchResolve = resolve;
      });
    };

    const releaseSlot = (): void => {
      if (inFlight <= 0) {
        throw new Error("releaseSlot called with no in-flight requests");
      }
      inFlight--;
      if (nextDispatchResolve && inFlight < this.maxConcurrentDownloads) {
        const resolve = nextDispatchResolve;
        nextDispatchResolve = null;
        resolve();
      }
    };

    // Dispatch remaining range requests via the SDK pipeline (WorkerHttpHandler intercepts them).
    // Concurrency limiter provides backpressure — waitForSlot blocks when all slots are in use.
    const dispatchPromise = (async () => {
      for (let rangeIndex = 0; rangeIndex < totalParts; rangeIndex++) {
        if (abortController.signal.aborted || queue.hasError()) {
          break;
        }
        this.checkAborted(transferOptions);

        // Wait for a slot — blocks if all slots are in use (backpressure)
        await waitForSlot();
        if (abortController.signal.aborted || queue.hasError()) {
          break;
        }

        const start = rangeIndex * partSize;
        const end = Math.min(start + partSize - 1, totalSize - 1);
        const expectedLength = end - start + 1;

        // Reserve memory before sending. The range size is exact.
        await queue.reserveCapacity(expectedLength);
        if (abortController.signal.aborted || queue.hasError()) {
          break;
        }

        inFlight++;

        const rangeGetRequest: GetObjectCommandInput = {
          ...request,
          Range: `bytes=${start}-${end}`,
          IfMatch: eTag,
          ...(checksumValidationEnabled && {
            ChecksumMode: "ENABLED" as const,
          }),
        };

        requests.push(rangeGetRequest);

        const resultToken = `download-transfer-range-${rangeIndex}-${Date.now()}`;
        const transferOpts: DownloadStreamOptions = {
          expectedSize: expectedLength,
          rangeIndex,
          checksumAlgorithm: checksumValidationEnabled ? "CRC32" : undefined,
          resultToken,
        };

        // Send through SDK pipeline — WorkerHttpHandler.handle() intercepts downloadStream
        // and dispatches to a worker. The worker assembles data into an ArrayBuffer and transfers
        // ownership back to main (zero-copy). Fire-and-forget; completion tracked via queue.
        this.send(new GetObjectCommand(rangeGetRequest), {
          ...transferOptions,
          downloadStream: transferOpts,
        } as any)
          .then(() => {
            const transferResult = (
              this.s3.config.requestHandler as unknown as IWorkerHttpHandler
            ).getStreamDownloadResult(resultToken);
            if (!transferResult) {
              queue.setError(new Error(`Missing download result for range ${start}-${end}`));
              abortController.abort();
              return;
            }

            // Validate ContentRange matches the requested byte range
            this.validateRangeDownload(`bytes=${start}-${end}`, transferResult.headers["content-range"]);

            queue.enqueue(rangeIndex, transferResult.buffer, transferResult.byteLength, expectedLength);

            // No per-range bytesTransferred here: download() reports cumulative
            // progress from joinStreams as the caller consumes the Body.
          })
          .catch((error) => {
            queue.setError(error);
            abortController.abort();
          })
          .finally(() => {
            releaseSlot();
          });
      }
    })().catch((err) => {
      if (!queue.hasError()) {
        queue.setError(err);
      }
    });

    // Create a Readable stream that pulls ranges sequentially from the ordered queue.
    // Each chunk is a zero-copy Buffer view into the transferred ArrayBuffer.
    let reading = false;
    let ended = false;
    const transferStream = new Readable({
      read() {
        if (reading) {
          return;
        }
        reading = true;
        queue
          .dequeue()
          .then((item) => {
            reading = false;
            if (item === null) {
              if (queue.hasError()) {
                this.destroy(queue.getError() as Error);
                return;
              }
              ended = true;
              this.push(null); // EOF — all ranges delivered
              return;
            }

            // Buffer.from(ArrayBuffer, offset, length) creates a VIEW — no copy.
            // The consumer reads directly from the transferred memory.
            const buf = Buffer.from(item.buffer, 0, item.byteLength);
            this.push(buf);
          })
          .catch((err) => {
            reading = false;
            this.destroy(err as Error);
          });
      },
      destroy(err, callback) {
        userSignal?.removeEventListener("abort", onUserAbort);
        // Destroyed before all parts were read: stop sending requests.
        if (err || !ended) {
          if (!queue.hasError()) {
            queue.setError(err ?? new Error("Download stream destroyed before all parts were delivered."));
          }
          abortController.abort();
        }
        callback(err);
      },
    });

    streams.push(Promise.resolve(transferStream as unknown as StreamingBlobPayloadOutputTypes));

    return { totalSize };
  }

  /**
   * Adds all event listeners from provided collection to the transfer manager.
   */
  private addEventListeners(eventListeners?: TransferEventListeners): void {
    for (const listeners of this.iterateListeners(eventListeners)) {
      for (const listener of listeners) {
        this.addEventListener(listener.eventType, listener.callback as EventListener);
      }
    }
  }

  /**
   *
   */
  private removeEventListeners(eventListeners?: TransferEventListeners): void {
    for (const listeners of this.iterateListeners(eventListeners)) {
      for (const listener of listeners) {
        this.removeEventListener(listener.eventType, listener.callback as EventListener);
      }
    }
  }

  /**
   * Copies all response properties except Body to the container object.
   */
  private assignMetadata(container: any, response: any) {
    for (const key in response) {
      if (key === "Body") {
        continue;
      }
      container[key] = response[key];
    }
  }

  /**
   * Builds the final DownloadToFileResponse from the initial response metadata.
   * nulls checksum fields for COMPOSITE types, and dispatches the transferComplete event.
   *
   */
  private buildDownloadToFileResponse(
    initialResponse: DownloadResponse,
    totalSize: number,
    request: DownloadToFileRequest,
    emitEvents: boolean
  ): DownloadToFileResponse {
    const metadata: Record<string, any> = {};
    this.assignMetadata(metadata, initialResponse);
    metadata.ContentLength = totalSize;
    metadata.ContentRange = `bytes 0-${totalSize - 1}/${totalSize}`;

    if (initialResponse.ChecksumType === "COMPOSITE") {
      metadata.ChecksumCRC32 = undefined;
      metadata.ChecksumCRC32C = undefined;
      metadata.ChecksumSHA1 = undefined;
      metadata.ChecksumSHA256 = undefined;
    }

    const response: DownloadToFileResponse = {
      ...metadata,
      bytesWritten: totalSize,
    } as DownloadToFileResponse;

    if (emitEvents) {
      this.dispatchEvent(
        Object.assign(new Event("transferComplete"), {
          request,
          response,
          snapshot: {
            transferredBytes: totalSize,
            totalBytes: totalSize,
          },
        })
      );
    }

    return response;
  }

  /**
   * unregisters process handlers, and dispatches transferFailed event.
   *
   */
  private async handleDownloadCleanup(
    fileManager: FileManager,
    tempFilePath: string,
    request: DownloadToFileRequest,
    totalSize: number,
    error: unknown,
    emitEvents: boolean
  ): Promise<void> {
    await fileManager.deleteTempFile(tempFilePath);
    fileManager.unregisterCleanupHandler(tempFilePath);
    if (emitEvents) {
      this.dispatchTransferFailedEvent(request, totalSize, error as Error);
    }
  }

  /**
   * Updates response ContentLength and ContentRange based on total object size.
   *
   */
  private updateResponseLengthAndRange(response: DownloadResponse, totalSize: number | undefined): void {
    if (totalSize !== undefined) {
      response.ContentLength = totalSize;
      response.ContentRange = `bytes 0-${totalSize - 1}/${totalSize}`;
    }
  }

  /**
   * Clears checksum values for composite multipart downloads.
   *
   */
  private updateChecksumValues(initialPart: DownloadResponse, metadata: Omit<DownloadResponse, "Body">) {
    if (initialPart.ChecksumType === "COMPOSITE") {
      metadata.ChecksumCRC32 = undefined;
      metadata.ChecksumCRC32C = undefined;
      metadata.ChecksumSHA1 = undefined;
      metadata.ChecksumSHA256 = undefined;
    }
  }

  /**
   * Processes response metadata by updating length, copying properties, and handling checksums.
   *
   */
  private processResponseMetadata(
    response: DownloadResponse,
    metadata: Omit<DownloadResponse, "Body">,
    totalSize: number | undefined
  ): void {
    this.updateResponseLengthAndRange(response, totalSize);
    this.assignMetadata(metadata, response);
    this.updateChecksumValues(response, metadata);
  }

  /**
   * Throws AbortError if the transfer has been aborted via signal.
   *
   */
  private checkAborted(transferOptions?: TransferOptions): void {
    if (transferOptions?.abortSignal?.aborted) {
      throw Object.assign(new Error("Transfer aborted."), {
        name: "AbortError",
      });
    }
  }

  /**
   * Validates if configuration parameters meets minimum requirements.
   *
   */
  private validateConfig(): void {
    if (this.targetPartSizeBytes < S3TransferManagerBase.MIN_PART_SIZE) {
      throw new Error(`targetPartSizeBytes must be at least ${S3TransferManagerBase.MIN_PART_SIZE} bytes`);
    }
  }

  /**
   * Dispatches transferInitiated event with initial progress snapshot.
   *
   */
  private dispatchTransferInitiatedEvent(request: DownloadRequest | UploadRequest, totalSize?: number): boolean {
    this.dispatchEvent(
      Object.assign(new Event("transferInitiated"), {
        request,
        snapshot: {
          transferredBytes: 0,
          totalBytes: totalSize,
        },
      })
    );
    return true;
  }

  /**
   * Dispatches transferFailed event with error details and progress snapshot.
   *
   */
  private dispatchTransferFailedEvent(
    request: DownloadRequest | UploadRequest,
    totalSize?: number,
    error?: Error
  ): boolean {
    this.dispatchEvent(
      Object.assign(new Event("transferFailed"), {
        request,
        error,
        snapshot: {
          transferredBytes: 0,
          totalBytes: totalSize,
        },
      })
    );
    return true;
  }

  /**
   * Generator that yields event listeners from the provided collection for iteration.
   *
   */
  private *iterateListeners(eventListeners: TransferEventListeners = {}) {
    for (const key in eventListeners) {
      const eventType = key as keyof TransferEventListeners;
      const listeners = eventListeners[eventType as keyof TransferEventListeners];
      if (Array.isArray(listeners)) {
        for (const callback of listeners) {
          yield [
            {
              eventType: eventType,
              callback: callback,
            },
          ];
        }
      }
    }
  }

  /**
   * Creates a concurrent task pool using a sliding window concurrency model.
   * Each task is a deferred S3 request (e.g., GetObject for part/range downloads) that returns a promise.
   * It seeds up to `maxConcurrent` tasks initially. When a stream is fully consumed by the caller,
   * the `onStreamConsumed` callback launches the next pending task, keeping at most `maxConcurrent`
   * requests in-flight at any time.
   *
   * @param tasks - Array of deferred task functions, each returning a promise.
   * @param maxConcurrent - Maximum number of HTTP requests in-flight at any time.
   *          to signal that a stream has been consumed and the next task can be launched.
   *
   */
  private createConcurrentTaskPool<T>(
    tasks: (() => Promise<T>)[],
    maxConcurrent: number
  ): {
    promises: Promise<T>[];
    onStreamConsumed: (index: number) => void;
  } {
    if (tasks.length === 0) {
      return { promises: [], onStreamConsumed: () => {} };
    }

    const resolvers: Array<{
      resolve: (value: T) => void;
      reject: (error: unknown) => void;
    }> = [];
    const promises: Promise<T>[] = tasks.map(() => {
      let resolve!: (value: T) => void;
      let reject!: (error: unknown) => void;
      const promise = new Promise<T>((res, rej) => {
        resolve = res;
        reject = rej;
      });
      resolvers.push({ resolve, reject });
      return promise;
    });

    let nextToLaunch = 0;
    let failed = false;

    const launchTask = (index: number): void => {
      tasks[index]().then(
        (result) => {
          resolvers[index].resolve(result);
        },
        (error) => {
          failed = true;
          resolvers[index].reject(error);
        }
      );
    };

    // Seed initial batch
    const initialBatch = Math.min(maxConcurrent, tasks.length);
    for (let i = 0; i < initialBatch; i++) {
      launchTask(nextToLaunch++);
    }

    const onStreamConsumed = (_index: number): void => {
      if (failed || nextToLaunch >= tasks.length) {
        return;
      }
      launchTask(nextToLaunch++);
    };

    return { promises, onStreamConsumed };
  }

  /**
   * Validates part download ContentRange matches expected part boundaries.
   *
   */
  private validatePartDownload(
    contentRange: string | undefined,
    partNumber: number,
    expectedStart: number,
    totalSize: number,
    isLastPart: boolean
  ): number {
    if (!contentRange) {
      throw new Error(`Missing ContentRange for part ${partNumber}.`);
    }

    const match = contentRange.match(/bytes (\d+)-(\d+)\/(\d+)/);
    if (!match) {
      throw new Error(`Invalid ContentRange format: ${contentRange}`);
    }

    const start = Number.parseInt(match[1]);
    const end = Number.parseInt(match[2]);
    const lastByte = totalSize - 1;

    // Parts can have different sizes, so each part must start where the previous one ended.
    if (start !== expectedStart) {
      throw new Error(`Expected part ${partNumber} to start at ${expectedStart} but got ${start}`);
    }
    if (end < start || end > lastByte || (isLastPart && end !== lastByte)) {
      throw new Error(`Expected part ${partNumber} to end ${isLastPart ? "at" : "before"} ${lastByte} but got ${end}`);
    }
    return end + 1;
  }

  /**
   * Returns a function that validates each part's ContentRange once the previous part's is known.
   * Parts can arrive in any order, so a part waits for the previous part's end before it is checked.
   * A part fails if its own response fails or an earlier part fails validation.
   */
  private createPartRangeValidator(
    firstPartLength: number,
    totalSize: number,
    partsCount: number
  ): (partNumber: number, contentRange: Promise<string | undefined>) => Promise<void> {
    const ends = new Map<
      number,
      { promise: Promise<number>; resolve: (end: number) => void; reject: (e: unknown) => void }
    >();
    const endOf = (partNumber: number) => {
      let entry = ends.get(partNumber);
      if (!entry) {
        let resolve!: (end: number) => void;
        let reject!: (e: unknown) => void;
        const promise = new Promise<number>((res, rej) => {
          resolve = res;
          reject = rej;
        });
        promise.catch(() => {});
        entry = { promise, resolve, reject };
        ends.set(partNumber, entry);
      }
      return entry;
    };
    endOf(1).resolve(firstPartLength);

    return async (partNumber, contentRange) => {
      const end = endOf(partNumber);
      try {
        const [range, start] = await Promise.all([contentRange, endOf(partNumber - 1).promise]);
        end.resolve(this.validatePartDownload(range, partNumber, start, totalSize, partNumber === partsCount));
      } catch (error) {
        end.reject(error);
        throw error;
      }
    };
  }

  /**
   * Validates range download ContentRange matches requested byte range.
   *
   */
  private validateRangeDownload(requestRange: string, responseRange: string | undefined) {
    if (!responseRange) {
      throw new Error(`Missing ContentRange for range ${requestRange}.`);
    }

    const match = responseRange.match(/bytes (\d+)-(\d+)\/(\d+)/);
    if (!match) {
      throw new Error(`Invalid ContentRange format: ${responseRange}`);
    }

    const start = Number.parseInt(match[1]);
    const end = Number.parseInt(match[2]);
    const total = Number.parseInt(match[3]) - 1;

    const rangeMatch = requestRange.match(/bytes=(\d+)-(\d+)/);
    if (!rangeMatch) {
      throw new Error(`Invalid Range format: ${requestRange}`);
    }

    const expectedStart = Number.parseInt(rangeMatch[1]);
    const expectedEnd = Number.parseInt(rangeMatch[2]);

    if (start !== expectedStart) {
      throw new Error(`Expected range to start at ${expectedStart} but got ${start}`);
    }

    if (end === expectedEnd) {
      return;
    }

    if (end === total) {
      return;
    }

    throw new Error(`Expected range to end at ${expectedEnd} but got ${end}`);
  }

  /**
   * Used when content length is below the multipart upload threshold.
   *
   */
  private async uploadSinglePart(
    request: UploadRequest,
    contentLength: number,
    transferOptions: TransferOptions | undefined,
    emitEvents: boolean
  ): Promise<PutObjectCommandOutput> {
    const putObjectRequest: PutObjectCommandInput = { ...request };

    this.checkAborted(transferOptions);
    const response = await this.send(new PutObjectCommand(putObjectRequest), transferOptions);

    if (emitEvents) {
      this.dispatchEvent(
        Object.assign(new Event("bytesTransferred"), {
          request,
          snapshot: {
            transferredBytes: contentLength,
            totalBytes: contentLength,
          },
        })
      );
    }

    return response;
  }

  /**
   * Calculates part size and expected parts count.
   *
   */
  private calculatePartSize(contentLength: number): {
    partSize: number;
    expectedPartsCount: number;
  } {
    const partSize = Math.max(this.targetPartSizeBytes, Math.ceil(contentLength / 10_000));
    const expectedPartsCount = Math.ceil(contentLength / partSize);
    return { partSize, expectedPartsCount };
  }
  /**
   * Checks if the body is a file read stream with a .path property.
   */
  private isFileBody(body: any): boolean {
    return typeof body?.pipe === "function" && typeof (body as any).path === "string";
  }
  /**
   * Checks if the body is fully in memory (Buffer, Uint8Array, or string).
   */
  private isInMemoryBody(body: any): body is Uint8Array | string {
    return body instanceof Uint8Array || typeof body === "string";
  }

  /**
   * Uploads using worker threads from a file source. Workers read file slices
   * with trailing checksums.
   *
   */
  private async threadedUploadInPartsFromFile(
    request: UploadRequest,
    contentLength: number,
    transferOptions: TransferOptions | undefined,
    emitEvents: boolean
  ): Promise<CompleteMultipartUploadCommandOutput> {
    const { partSize } = this.calculatePartSize(contentLength);
    const body = request.Body as any;
    const filePath = body.path as string;
    const startOffset = typeof body.start === "number" ? body.start : 0;

    const buildDataSource = (checksumAlgorithm?: ChecksumAlgorithm, checksumHeader?: string): DataSource => ({
      type: "file",
      filePath,
      partSize,
      totalFileSize: contentLength,
      startOffset,
      checksumAlgorithm,
      checksumHeader,
    });

    return this.threadedMultipartUpload(
      request,
      contentLength,
      (checksumAlgorithm, checksumHeader) =>
        this.getFixedSizeParts(contentLength, partSize, buildDataSource(checksumAlgorithm, checksumHeader)),
      transferOptions,
      emitEvents
    );
  }

  /**
   * Uploads in-memory data with worker threads.
   * To avoid copying the whole input, pass a Buffer or Uint8Array created from
   * a SharedArrayBuffer. Other input is copied to shared memory before workers
   * upload it in parts.
   */
  private async threadedUploadInParts(
    request: UploadRequest,
    contentLength: number,
    transferOptions: TransferOptions | undefined,
    emitEvents: boolean
  ): Promise<CompleteMultipartUploadCommandOutput> {
    const { partSize } = this.calculatePartSize(contentLength);
    const body = request.Body as Uint8Array;
    const isSharedBufferBody = body.buffer instanceof SharedArrayBuffer;
    const sharedBuffer = isSharedBufferBody ? body.buffer : new SharedArrayBuffer(body.byteLength);
    if (!isSharedBufferBody) {
      new Uint8Array(sharedBuffer).set(body);
    }
    const startOffset = isSharedBufferBody ? body.byteOffset : 0;

    const buildDataSource = (checksumAlgorithm?: ChecksumAlgorithm, checksumHeader?: string): DataSource => ({
      type: "sharedBuffer",
      sharedBuffer,
      startOffset,
      partSize,
      totalSize: contentLength,
      checksumAlgorithm,
      checksumHeader,
    });

    return this.threadedMultipartUpload(
      request,
      contentLength,
      (checksumAlgorithm, checksumHeader) =>
        this.getFixedSizeParts(contentLength, partSize, buildDataSource(checksumAlgorithm, checksumHeader)),
      transferOptions,
      emitEvents
    );
  }

  /**
   * Uploads a stream body with worker threads. The main thread reads the body in order into reusable
   * shared part buffers, and workers upload the full parts.
   */
  private async threadedUploadInPartsFromStream(
    request: UploadRequest,
    contentLength: number,
    transferOptions: TransferOptions | undefined,
    emitEvents: boolean
  ): Promise<CompleteMultipartUploadCommandOutput> {
    const { partSize } = this.calculatePartSize(contentLength);
    // One buffer more than maxConcurrentUploads lets the next part be read while every request slot is busy.
    const maxBuffers = Math.max(
      1,
      Math.min(this.maxConcurrentUploads + 1, Math.floor(this.maxInMemoryBytes / partSize))
    );

    async function* getParts(
      checksumAlgorithm: ChecksumAlgorithm | undefined,
      checksumHeader: string | undefined,
      signal: AbortSignal
    ): AsyncGenerator<ThreadedUploadPart, void, undefined> {
      const pool = new SharedPartBufferPool({ partSize, maxBuffers });
      for await (const part of getSharedChunkStream(request.Body, { partSize, contentLength, pool, signal })) {
        yield {
          partNumber: part.partNumber,
          offset: part.offset,
          length: part.length,
          dataSource: {
            type: "sharedPart",
            sharedBuffer: part.buffer,
            length: part.length,
            checksumAlgorithm,
            checksumHeader,
          },
          release: () => pool.release(part.buffer),
        };
      }
    }

    return this.threadedMultipartUpload(request, contentLength, getParts, transferOptions, emitEvents);
  }

  /**
   * Yields every part of a source that workers read by part number, such as a file or shared buffer.
   */
  private async *getFixedSizeParts(
    contentLength: number,
    partSize: number,
    dataSource: DataSource
  ): AsyncGenerator<ThreadedUploadPart, void, undefined> {
    for (let partNumber = 1, offset = 0; offset < contentLength; partNumber++, offset += partSize) {
      yield { partNumber, offset, length: Math.min(partSize, contentLength - offset), dataSource };
    }
  }

  private async getClientMaxAttempts(): Promise<number> {
    const maxAttemptsProvider = (this.s3.config as { maxAttempts: () => Promise<number> | number }).maxAttempts;
    return maxAttemptsProvider();
  }

  private isRetryableWorkerUploadError(error: unknown): boolean {
    const sdkError = error as SdkError;
    return isThrottlingError(sdkError) || isTransientError(sdkError);
  }

  private async waitForWorkerUploadRetry(attempt: number): Promise<void> {
    const maxDelayMs = 1_000;
    const baseDelayMs = 100;
    const exponentialDelayMs = Math.min(maxDelayMs, baseDelayMs * 2 ** (attempt - 1));
    const jitteredDelayMs = Math.round(exponentialDelayMs * (0.5 + Math.random()));
    await new Promise<void>((resolve) => setTimeout(resolve, jitteredDelayMs));
  }

  /**
   * Runs `send`, which sends one GetObject request of a file download and writes its body, and runs it
   * again with `isRetry` true while its body fails checksum validation, following the standard retry strategy.
   * @internal
   */
  private async retryOnChecksumMismatch<T>(description: string, send: (isRetry: boolean) => Promise<T>): Promise<T> {
    let token = await this.downloadRetryStrategy.acquireInitialRetryToken("downloadToFile");
    let isRetry = false;
    while (true) {
      try {
        const result = await send(isRetry);
        this.downloadRetryStrategy.recordSuccess(token);
        return result;
      } catch (error) {
        if (!isChecksumMismatch(error)) {
          throw error;
        }
        try {
          token = await this.downloadRetryStrategy.refreshRetryTokenForRetry(token, { errorType: "TRANSIENT" });
        } catch {
          throw error;
        }
        isRetry = true;
        this.logger.warn?.(`Retrying ${description} after a checksum mismatch (retry ${token.getRetryCount()}).`);
      }
    }
  }

  /**
   * Common implementation for threaded multipart uploads.
   * Handles CreateMPU, concurrent UploadPart dispatch, and CompleteMPU/AbortMPU.
   * `getParts` yields the parts in order, each with the data source the WorkerHttpHandler reads it from.
   *
   */
  private async threadedMultipartUpload(
    request: UploadRequest,
    contentLength: number,
    getParts: (
      checksumAlgorithm: ChecksumAlgorithm | undefined,
      checksumHeader: string | undefined,
      signal: AbortSignal
    ) => AsyncIterable<ThreadedUploadPart>,
    transferOptions: TransferOptions | undefined,
    emitEvents: boolean
  ): Promise<CompleteMultipartUploadCommandOutput> {
    const { partSize, expectedPartsCount } = this.calculatePartSize(contentLength);

    this.checkAborted(transferOptions);

    const createMpuRequest: CreateMultipartUploadCommandInput = { ...request };
    const hasFullObjectChecksum =
      request.ContentMD5 ||
      request.ChecksumCRC32 ||
      request.ChecksumCRC32C ||
      request.ChecksumCRC64NVME ||
      request.ChecksumSHA1 ||
      request.ChecksumSHA256;

    if (hasFullObjectChecksum) {
      createMpuRequest.ChecksumType = "FULL_OBJECT";
    }
    if (!createMpuRequest.ChecksumAlgorithm && this.requestChecksumCalculation === "WHEN_SUPPORTED") {
      createMpuRequest.ChecksumAlgorithm = request.ChecksumAlgorithm ?? "CRC32";
    }

    const createMpuResponse = await this.send(new CreateMultipartUploadCommand(createMpuRequest), transferOptions);
    const uploadId = createMpuResponse.UploadId!;

    const checksumAlgorithm = createMpuRequest.ChecksumAlgorithm;
    const checksumHeader = checksumAlgorithm ? `x-amz-checksum-${checksumAlgorithm.toLowerCase()}` : undefined;

    const abortController = new AbortController();
    const uploadAbortSignal = abortController.signal;
    const maxWorkerUploadAttempts = await this.getClientMaxAttempts();

    const sendUploadPart = async (partNumber: number, length: number, dataSource: DataSource) => {
      for (let attempt = 1; ; attempt++) {
        if (uploadAbortSignal.aborted) {
          throw Object.assign(new Error("Upload aborted due to part failure."), { name: "AbortError" });
        }
        this.checkAborted(transferOptions);

        // The SDK's retry middleware doesn't retry a streamed body, so this loop retries instead.
        // Each attempt gets a new empty Body. The worker reads the part's bytes from `dataSource`.
        const partRequest: UploadPartCommandInput = {
          ...request,
          Body: this.deps.createEmptyReadable(),
          UploadId: uploadId,
          PartNumber: partNumber,
          ContentLength: length,
          ...(checksumAlgorithm && {
            ChecksumAlgorithm: checksumAlgorithm as any,
          }),
        };

        try {
          return await this.send(new UploadPartCommand(partRequest), {
            ...transferOptions,
            dataSource,
          } as any);
        } catch (error) {
          if (attempt >= maxWorkerUploadAttempts || !this.isRetryableWorkerUploadError(error)) {
            throw error;
          }

          const errorName = (error as { name?: string }).name ?? "unknown error";
          this.logger.warn(
            `Retrying UploadPart ${partNumber} for ${request.Key} after ${errorName} ` +
              `(attempt ${attempt + 1}/${maxWorkerUploadAttempts}).`
          );
          await this.waitForWorkerUploadRetry(attempt);
        }
      }
    };

    try {
      const completedParts: CompletedPart[] = [];
      let bytesUploaded = 0;
      let failure: { error: unknown } | undefined;
      const requestSlots = new Semaphore(this.maxConcurrentUploads);
      const partUploads = new Set<Promise<void>>();

      const fail = (error: unknown) => {
        if (!failure) {
          failure = { error };
        }
        abortController.abort();
      };

      // Never rejects: a failure is recorded and stops the upload.
      const uploadPart = async ({ partNumber, length, dataSource, release }: ThreadedUploadPart): Promise<void> => {
        try {
          const partResponse = await sendUploadPart(partNumber, length, dataSource);

          const completedPart: CompletedPart = {
            PartNumber: partNumber,
            ETag: partResponse.ETag,
          };
          if (partResponse.ChecksumCRC32) {
            completedPart.ChecksumCRC32 = partResponse.ChecksumCRC32;
          }
          if (partResponse.ChecksumCRC32C) {
            completedPart.ChecksumCRC32C = partResponse.ChecksumCRC32C;
          }
          if (partResponse.ChecksumCRC64NVME) {
            completedPart.ChecksumCRC64NVME = partResponse.ChecksumCRC64NVME;
          }
          if (partResponse.ChecksumSHA1) {
            completedPart.ChecksumSHA1 = partResponse.ChecksumSHA1;
          }
          if (partResponse.ChecksumSHA256) {
            completedPart.ChecksumSHA256 = partResponse.ChecksumSHA256;
          }

          completedParts.push(completedPart);
          bytesUploaded += length;

          if (emitEvents) {
            this.dispatchEvent(
              Object.assign(new Event("bytesTransferred"), {
                request,
                snapshot: {
                  transferredBytes: bytesUploaded,
                  totalBytes: contentLength,
                },
              })
            );
          }
        } catch (error) {
          fail(error);
        } finally {
          // After the last attempt only, because retries resend the same buffer.
          release?.();
          requestSlots.release();
        }
      };

      // The caller's abort stops the upload even while the loop below waits for the body.
      const transferAbortSignal = transferOptions?.abortSignal as AbortSignal | undefined;
      const onTransferAbort = () => fail(Object.assign(new Error("Transfer aborted."), { name: "AbortError" }));
      transferAbortSignal?.addEventListener("abort", onTransferAbort, { once: true });
      const uploadStopped = new Promise<undefined>((resolve) => {
        uploadAbortSignal.addEventListener("abort", () => resolve(undefined), { once: true });
      });

      let nextPartNumber = 1;
      let bytesQueued = 0;
      const parts = getParts(checksumAlgorithm, checksumHeader, uploadAbortSignal)[Symbol.asyncIterator]();
      try {
        while (true) {
          // A body read can wait for data indefinitely, so stop waiting for it once the upload stops.
          const nextPart = parts.next();
          nextPart.then(
            (result) => {
              if (uploadAbortSignal.aborted && !result.done) {
                result.value.release?.();
              }
            },
            () => {}
          );
          const result = await Promise.race([nextPart, uploadStopped]);
          if (!result || result.done) {
            break;
          }
          const part = result.value;
          let started = false;
          try {
            // parts are assembled by part number, so bytes sent under the wrong number corrupt the object.
            if (
              part.partNumber !== nextPartNumber ||
              part.offset !== bytesQueued ||
              part.offset !== (part.partNumber - 1) * partSize
            ) {
              throw new Error(
                `Part ${part.partNumber} starts at byte ${part.offset}, expected part ${nextPartNumber} at byte ${bytesQueued}.`
              );
            }
            nextPartNumber++;
            bytesQueued += part.length;

            await requestSlots.acquire();
            if (!uploadAbortSignal.aborted) {
              this.checkAborted(transferOptions);
              const partUpload: Promise<void> = uploadPart(part).then(() => {
                partUploads.delete(partUpload);
              });
              partUploads.add(partUpload);
              started = true;
            }
          } finally {
            if (!started) {
              part.release?.();
            }
          }
          if (!started) {
            break;
          }
        }
      } catch (error) {
        fail(error);
      } finally {
        transferAbortSignal?.removeEventListener("abort", onTransferAbort);
        // Not awaited: return() waits for a pending read, which the abort signal interrupts where it can.
        parts.return?.().catch(() => {});
      }

      await Promise.all(partUploads);
      if (failure) {
        throw failure.error;
      }

      if (completedParts.length !== expectedPartsCount) {
        throw new Error(`Expected ${expectedPartsCount} parts but uploaded ${completedParts.length} parts`);
      }

      completedParts.sort((a, b) => a.PartNumber! - b.PartNumber!);
      this.checkAborted(transferOptions);

      const { Body: _body, ...completeRequestFields } = request;
      const completeRequest: CompleteMultipartUploadCommandInput = {
        ...completeRequestFields,
        UploadId: uploadId,
        MultipartUpload: { Parts: completedParts },
        MpuObjectSize: contentLength,
      };

      if (hasFullObjectChecksum) {
        completeRequest.ChecksumType = "FULL_OBJECT";
        if (request.ChecksumCRC32) {
          completeRequest.ChecksumCRC32 = request.ChecksumCRC32;
        }
        if (request.ChecksumCRC32C) {
          completeRequest.ChecksumCRC32C = request.ChecksumCRC32C;
        }
        if (request.ChecksumCRC64NVME) {
          completeRequest.ChecksumCRC64NVME = request.ChecksumCRC64NVME;
        }
      }

      try {
        return await this.send(new CompleteMultipartUploadCommand(completeRequest), transferOptions);
      } catch (completeMpuError) {
        this.logger.warn(
          `CompleteMultipartUpload failed for upload ID ${uploadId}: ${(completeMpuError as Error).message}`
        );
        throw completeMpuError;
      }
    } catch (error) {
      const { Body: _abortBody, ...abortRequestFields } = request;
      const abortRequest: AbortMultipartUploadCommandInput = {
        ...abortRequestFields,
        UploadId: uploadId,
      };

      try {
        await this.send(new AbortMultipartUploadCommand(abortRequest), transferOptions);
      } catch (abortError) {
        this.logger.warn(`Failed to abort multipart upload ${uploadId}:`, abortError);
      }
      throw error;
    }
  }

  /**
   * Uploads an object to S3 using multipart upload operation.
   * Used when content length exceeds the multipart upload threshold.
   * the entire content into memory.
   *
   */
  private async uploadInParts(
    request: UploadRequest,
    contentLength: number,
    transferOptions: TransferOptions | undefined,
    emitEvents: boolean
  ): Promise<CompleteMultipartUploadCommandOutput> {
    const { partSize, expectedPartsCount } = this.calculatePartSize(contentLength);

    this.checkAborted(transferOptions);

    const createMpuRequest: CreateMultipartUploadCommandInput = { ...request };

    const hasFullObjectChecksum =
      request.ContentMD5 ||
      request.ChecksumCRC32 ||
      request.ChecksumCRC32C ||
      request.ChecksumCRC64NVME ||
      request.ChecksumSHA1 ||
      request.ChecksumSHA256;

    if (hasFullObjectChecksum) {
      createMpuRequest.ChecksumType = "FULL_OBJECT";
    }
    if (!createMpuRequest.ChecksumAlgorithm && this.requestChecksumCalculation === "WHEN_SUPPORTED") {
      createMpuRequest.ChecksumAlgorithm = request.ChecksumAlgorithm ?? "CRC32";
    }
    const createMpuResponse = await this.send(new CreateMultipartUploadCommand(createMpuRequest), transferOptions);
    const uploadId = createMpuResponse.UploadId!;

    const abortController = new AbortController();
    const uploadAbortSignal = abortController.signal;

    try {
      const completedParts: CompletedPart[] = [];
      const dataFeeder = getChunk(request.Body, partSize);
      let bytesUploaded = 0;

      const uploadPart = async (dataFeeder: AsyncGenerator<RawDataPart, void, undefined>) => {
        for await (const dataPart of dataFeeder) {
          if (uploadAbortSignal.aborted) {
            throw Object.assign(new Error("Upload aborted due to part failure."), { name: "AbortError" });
          }
          this.checkAborted(transferOptions);

          this.validateUploadPart(dataPart, partSize);

          const partRequest: UploadPartCommandInput = {
            ...request,
            Body: dataPart.data,
            UploadId: uploadId,
            PartNumber: dataPart.partNumber,
            ContentLength: byteLength(dataPart.data),
            ...(this.requestChecksumCalculation === "WHEN_SUPPORTED" && {
              ChecksumAlgorithm: request.ChecksumAlgorithm,
            }),
          };

          const partResponse = await this.send(new UploadPartCommand(partRequest), transferOptions);

          const checksumAlgorithm = partRequest.ChecksumAlgorithm;
          if (
            checksumAlgorithm &&
            !partResponse.ChecksumCRC32 &&
            !partResponse.ChecksumCRC32C &&
            !partResponse.ChecksumCRC64NVME &&
            !partResponse.ChecksumSHA1 &&
            !partResponse.ChecksumSHA256
          ) {
            throw new Error(
              `Checksum was requested for part ${dataPart.partNumber} using ${checksumAlgorithm}, but no checksum was returned in the response. ` +
                `If running in a browser, ensure your S3 bucket CORS configuration is enabled. `
            );
          }

          const completedPart: CompletedPart = {
            PartNumber: dataPart.partNumber,
            ETag: partResponse.ETag,
          };
          if (partResponse.ChecksumCRC32) {
            completedPart.ChecksumCRC32 = partResponse.ChecksumCRC32;
          }
          if (partResponse.ChecksumCRC32C) {
            completedPart.ChecksumCRC32C = partResponse.ChecksumCRC32C;
          }
          if (partResponse.ChecksumCRC64NVME) {
            completedPart.ChecksumCRC64NVME = partResponse.ChecksumCRC64NVME;
          }
          if (partResponse.ChecksumSHA1) {
            completedPart.ChecksumSHA1 = partResponse.ChecksumSHA1;
          }
          if (partResponse.ChecksumSHA256) {
            completedPart.ChecksumSHA256 = partResponse.ChecksumSHA256;
          }

          completedParts.push(completedPart);

          const partLength = byteLength(dataPart.data)!;
          bytesUploaded += partLength;

          if (emitEvents) {
            this.dispatchEvent(
              Object.assign(new Event("bytesTransferred"), {
                request,
                snapshot: {
                  transferredBytes: bytesUploaded,
                  totalBytes: contentLength,
                },
              })
            );
          }
        }
      };

      const partUploads: Promise<void>[] = [];
      for (let i = 0; i < this.maxConcurrentUploads; i++) {
        partUploads.push(
          uploadPart(dataFeeder).catch((error) => {
            abortController.abort();
            throw error;
          })
        );
      }

      await Promise.all(partUploads);

      if (completedParts.length !== expectedPartsCount) {
        throw new Error(`Expected ${expectedPartsCount} parts but uploaded ${completedParts.length} parts`);
      }

      completedParts.sort((a, b) => a.PartNumber! - b.PartNumber!);

      this.checkAborted(transferOptions);
      const { Body: _body, ...completeRequestFields } = request;
      const completeRequest: CompleteMultipartUploadCommandInput = {
        ...completeRequestFields,
        UploadId: uploadId,
        MultipartUpload: { Parts: completedParts },
        MpuObjectSize: contentLength,
      };

      if (hasFullObjectChecksum) {
        completeRequest.ChecksumType = "FULL_OBJECT";
        if (request.ChecksumCRC32) {
          completeRequest.ChecksumCRC32 = request.ChecksumCRC32;
        }
        if (request.ChecksumCRC32C) {
          completeRequest.ChecksumCRC32C = request.ChecksumCRC32C;
        }
        if (request.ChecksumCRC64NVME) {
          completeRequest.ChecksumCRC64NVME = request.ChecksumCRC64NVME;
        }
      }

      try {
        return await this.send(new CompleteMultipartUploadCommand(completeRequest), transferOptions);
      } catch (completeMpuError) {
        this.logger.warn(
          `CompleteMultipartUpload failed for upload ID ${uploadId}: ${(completeMpuError as Error).message}`
        );
        throw completeMpuError;
      }
    } catch (error) {
      const { Body: _abortBody, ...abortRequestFields } = request;
      const abortRequest: AbortMultipartUploadCommandInput = {
        ...abortRequestFields,
        UploadId: uploadId,
      };

      try {
        await this.send(new AbortMultipartUploadCommand(abortRequest), transferOptions);
      } catch (abortError) {
        this.logger.warn(`Failed to abort multipart upload ${uploadId}:`, abortError);
      }
      throw error;
    }
  }

  /**
   * Async generator that yields file paths from the source directory.
   * Handles symlink cycle detection when followSymbolicLinks is true.
   * The set of visited real directory paths is shared across the whole walk
   * and seeded with the source root, and a link whose target is the directory
   * containing it or one of its ancestors is reported as circular.
   *
   */
  private async *traverseDirectory(
    source: string,
    options: { recursive: boolean; followSymbolicLinks: boolean },
    visited?: Set<string>
  ): AsyncGenerator<string> {
    if (!visited) {
      visited = new Set<string>();
      if (options.followSymbolicLinks) {
        visited.add(await realpath(source));
      }
    }
    const dir = await opendir(source, { recursive: options.recursive });
    for await (const entry of dir) {
      const parentPath = (entry as any).parentPath ?? (entry as any).path ?? source;
      const fullPath = join(parentPath, entry.name);

      if (entry.isSymbolicLink()) {
        if (!options.followSymbolicLinks) {
          continue;
        }
        const realPath = await realpath(fullPath);
        const linkStat = await stat(realPath);
        if (linkStat.isDirectory()) {
          const realParent = await realpath(parentPath);
          if (isSameOrAncestor(realPath, realParent) || visited.has(realPath)) {
            throw new Error(`Circular symbolic link detected: ${fullPath} -> ${realPath}`);
          }
          visited.add(realPath);
          yield* this.traverseDirectory(realPath, options, visited);
          continue;
        }
        if (!linkStat.isFile()) {
          continue;
        }
      } else if (!entry.isFile()) {
        continue;
      }

      yield fullPath;
    }
  }

  /**
   * Derives the S3 object key from local file path.
   * and prepends s3Prefix if provided.
   *
   */
  private deriveS3Key(source: string, filePath: string, s3Prefix?: string): string {
    let relativePath = relative(source, filePath);
    if (sep !== "/") {
      relativePath = relativePath.split(sep).join("/");
    }
    if (!s3Prefix) {
      return relativePath;
    }
    const normalizedPrefix = s3Prefix.endsWith("/") ? s3Prefix : s3Prefix + "/";
    return normalizedPrefix + relativePath;
  }

  /**
   * Validates that a data part has a measurable size and matches the expected part size.
   *
   */
  private validateUploadPart(dataPart: RawDataPart, partSize: number): void {
    const actualPartSize = byteLength(dataPart.data);

    if (actualPartSize === undefined) {
      throw new Error(
        `A dataPart was generated without a measurable data chunk size for part number ${dataPart.partNumber}`
      );
    }

    if (dataPart.partNumber === 1 && dataPart.lastPart) {
      return;
    }

    if (!dataPart.lastPart && actualPartSize !== partSize) {
      throw new Error(
        `The byte size for part number ${dataPart.partNumber}, size ${actualPartSize} does not match expected size ${partSize}`
      );
    }
  }
}

/**
 * Binds environment runtime dependencies.
 *
 * @internal
 */
export const bindS3TransferManager = (deps: S3TransferManagerRuntimeDependencies): S3TransferManagerConstructor =>
  class S3TransferManager extends S3TransferManagerBase {
    public constructor(config: S3TransferManagerConfig = {}) {
      super(config, deps);
    }
  };

/**
 * Tests a value against a filter RegExp without leaking state. A `g`/`y` flag
 * makes `RegExp.test()` stateful via `lastIndex`, which would yield inconsistent
 * results across repeated calls; reset it so each test is independent.
 *
 * @internal
 */
function matchesFilterRegExp(filter: RegExp, value: string): boolean {
  filter.lastIndex = 0;
  return filter.test(value);
}

/**
 * Returns true when `path` is `ancestor` itself or lies inside it.
 *
 * @internal
 */
function isSameOrAncestor(ancestor: string, path: string): boolean {
  const rel = relative(ancestor, path);
  return rel === "" || (!isAbsolute(rel) && rel.split(sep)[0] !== "..");
}

/**
 * Parses the starting byte offset from a ContentRange header value.
 * Expected format: "bytes START-END/TOTAL".
 *
 * @param contentRange - The ContentRange header value.
 * @returns The numeric START value, or undefined if absent or unparseable.
 *
 * @internal
 */
function parseContentRangeStart(contentRange: string | undefined): number | undefined {
  if (!contentRange) {
    return undefined;
  }
  const match = contentRange.match(/^bytes\s+(\d+)-/);
  return match ? Number(match[1]) : undefined;
}

/**
 * True if a GetObject response body failed checksum validation, in the S3 client or in a worker.
 * Both report it as an Error whose message starts with "Checksum mismatch".
 *
 * @internal
 */
function isChecksumMismatch(error: unknown): boolean {
  return error instanceof Error && error.message.startsWith("Checksum mismatch");
}

/**
 * Internal event handler for download lifecycle hooks.
 *
 * @internal
 */
export const internalEventHandler = {
  async afterInitialGetObject() {},
};
