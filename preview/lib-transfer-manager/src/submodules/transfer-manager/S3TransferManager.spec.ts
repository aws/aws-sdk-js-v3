import type { S3ClientConfig } from "@aws-sdk/client-s3";
import { S3, S3Client } from "@aws-sdk/client-s3";
import { HttpResponse } from "@smithy/core/protocols";
import { createReadStream, existsSync, readFileSync } from "node:fs";
import { crc32 as zlibCrc32 } from "node:zlib";
import { mkdir, mkdtemp, readdir, readFile, rm, stat, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { Readable } from "node:stream";
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, test as it, vi } from "vitest";

import { byteLength } from "./chunker";
import { S3TransferManager } from "./index";
import type { TransferCompleteEvent, TransferEvent } from "./types";
import type { CannedFailurePolicy } from "./types";
import { WorkerHttpHandler } from "./worker-http-handler";

describe("S3TransferManager Unit Tests", () => {
  const silentLogger = { trace() {}, debug() {}, info() {}, warn() {}, error() {} };
  let client: S3;
  let Bucket: string;
  let region: string;

  beforeAll(async () => {
    region = "us-west-2";
    Bucket = `S3TransferManager-test-${Date.now()}`;

    client = new S3({
      region,
      responseChecksumValidation: "WHEN_REQUIRED",
    });
  });

  describe("S3TransferManager Constructor", () => {
    it("Should create an instance of S3TransferManager with defaults given no parameters", () => {
      const tm = new S3TransferManager() as any;

      expect(tm.s3).toBeInstanceOf(S3Client);
      expect(tm.targetPartSizeBytes).toBe(8 * 1024 * 1024);
      expect(tm.multipartUploadThresholdBytes).toBe(16 * 1024 * 1024);
      expect(tm.requestChecksumCalculation).toBe("WHEN_SUPPORTED");
      expect(tm.responseChecksumValidation).toBe("WHEN_SUPPORTED");
      expect(tm.multipartDownloadType).toBe("PART");
      expect(tm.eventListeners).toEqual({
        transferInitiated: [],
        bytesTransferred: [],
        transferComplete: [],
        transferFailed: [],
      });
    });

    it("Should create an instance of S3TransferManager with all given parameters", () => {
      const eventListeners = {
        transferInitiated: [() => console.log("transferInitiated")],
        bytesTransferred: [() => console.log("bytesTransferred")],
        transferComplete: [() => console.log("transferComplete")],
        transferFailed: [() => console.log("transferFailed")],
      };
      const tm = new S3TransferManager({
        s3: client,
        targetPartSizeBytes: 8 * 1024 * 1024,
        requestChecksumCalculation: "WHEN_SUPPORTED",
        responseChecksumValidation: "WHEN_REQUIRED",
        multipartDownloadType: "RANGE",
        eventListeners: eventListeners,
      }) as any;

      expect(tm.s3).toBe(client);
      expect(tm.targetPartSizeBytes).toBe(8 * 1024 * 1024);
      expect(tm.requestChecksumCalculation).toBe("WHEN_SUPPORTED");
      expect(tm.responseChecksumValidation).toBe("WHEN_REQUIRED");
      expect(tm.multipartDownloadType).toBe("RANGE");
      expect(tm.eventListeners).toEqual(eventListeners);
    });

    it("Should create the S3 client from a config passed as s3", async () => {
      const tm = new S3TransferManager({ s3: { region: "eu-west-1" } }) as any;
      expect(tm.s3).toBeInstanceOf(S3Client);
      expect(await tm.s3.config.region()).toBe("eu-west-1");
    });

    it("Should take the client path for a client from another package copy", () => {
      const foreign = { send: vi.fn(), config: {} } as any;
      const tm = new S3TransferManager({ s3: foreign }) as any;
      expect(tm.s3).toBe(foreign);
    });

    it("Should apply the checksum options over the s3 config", async () => {
      const tm = new S3TransferManager({
        s3: { region: "eu-west-1", requestChecksumCalculation: "WHEN_REQUIRED" },
        requestChecksumCalculation: "WHEN_SUPPORTED",
      }) as any;
      expect(await tm.s3.config.requestChecksumCalculation()).toBe("WHEN_SUPPORTED");
    });

    it("Should use its own checksum options for a client it creates", async () => {
      const tm = new S3TransferManager({
        s3: { region: "eu-west-1", requestChecksumCalculation: "WHEN_REQUIRED" },
      }) as any;
      expect(tm.requestChecksumCalculation).toBe("WHEN_SUPPORTED");
      expect(await tm.s3.config.requestChecksumCalculation()).toBe("WHEN_SUPPORTED");
    });

    it("Should not read checksum options from an S3 client", () => {
      const tm = new S3TransferManager({ s3: client }) as any;
      expect(tm.requestChecksumCalculation).toBe("WHEN_SUPPORTED");
      expect(tm.responseChecksumValidation).toBe("WHEN_SUPPORTED");
    });

    it("Should accept a prebuilt S3ClientConfig", () => {
      const shared: S3ClientConfig = { region: "eu-west-1" };
      expect(() => new S3TransferManager({ s3: shared })).not.toThrow();
    });

    it("Should throw an error given targetPartSizeBytes smaller than minimum", () => {
      expect(() => {
        new S3TransferManager({
          targetPartSizeBytes: 2 * 1024 * 1024,
        });
      }).toThrow(`targetPartSizeBytes must be at least ${5 * 1024 * 1024} bytes`);
    });
  });

  describe("EventListener functions", () => {
    let tm: S3TransferManager;

    function initiated(event: TransferEvent) {
      return {
        request: event.request,
        snapshot: event.snapshot,
      };
    }
    function transferring(event: TransferEvent) {
      return {
        request: event.request,
        snapshot: event.snapshot,
      };
    }
    function completed(event: TransferCompleteEvent) {
      return {
        request: event.request,
        snapshot: event.snapshot,
        response: event.response,
      };
    }
    function failed(event: TransferEvent) {
      return {
        request: event.request,
        snapshot: event.snapshot,
      };
    }

    beforeEach(async () => {
      tm = new S3TransferManager({
        s3: client,
      });
    });

    describe("addEventListener()", () => {
      it("Should register callbacks for all supported event types", () => {
        tm.addEventListener("transferInitiated", initiated);
        tm.addEventListener("bytesTransferred", transferring);
        tm.addEventListener("transferComplete", completed);
        tm.addEventListener("transferFailed", failed);

        expect((tm as any).eventListeners).toEqual({
          transferInitiated: [initiated],
          bytesTransferred: [transferring],
          transferComplete: [completed],
          transferFailed: [failed],
        });
      });

      it("Should handle registering the same listener multiple times", () => {
        const callback1 = vi.fn();
        tm.addEventListener("transferInitiated", callback1);
        tm.addEventListener("transferInitiated", callback1);

        expect((tm as any).eventListeners.transferInitiated).toEqual([callback1, callback1]);
      });

      it("Should handle different callbacks for the same event type", () => {
        const callback1 = vi.fn();
        const callback2 = vi.fn();

        tm.addEventListener("bytesTransferred", callback1);
        tm.addEventListener("bytesTransferred", callback2);

        expect((tm as any).eventListeners.bytesTransferred).toEqual([callback1, callback2]);
      });

      it("Should handle object-style callbacks", () => {
        const objectCallback = {
          handleEvent: vi.fn(),
        };
        tm.addEventListener("transferInitiated", objectCallback as any);

        expect((tm as any).eventListeners.transferInitiated).toEqual([objectCallback]);
      });

      it("Should handle a mix of object-style callbacks and function for the same event", () => {
        const callback = vi.fn();
        const objectCallback = {
          handleEvent: vi.fn(),
        };
        tm.addEventListener("transferInitiated", objectCallback as any);
        tm.addEventListener("transferInitiated", callback);

        expect((tm as any).eventListeners.transferInitiated).toEqual([objectCallback, callback]);
      });

      it("Should throw an error for an invalid event type", () => {
        expect(() => {
          (tm as any).addEventListener("invalidEvent", initiated);
        }).toThrow("Unknown event type: invalidEvent");
      });

      it("Should handle options.once correctly, running the listener at most once.", () => {
        const mockCallback = vi.fn();
        tm.addEventListener("transferInitiated", mockCallback, { once: true });

        const event = Object.assign(new Event("transferInitiated"), {
          request: {},
          snapshot: {},
        });

        tm.dispatchEvent(event);
        tm.dispatchEvent(event);

        expect(mockCallback).toHaveBeenCalledTimes(1);
      });

      it("Should not add listener if included AbortSignal is aborted", () => {
        const controller = new AbortController();
        const callback = vi.fn();
        controller.abort();
        tm.addEventListener("transferInitiated", callback, {
          signal: controller.signal,
        });
        expect((tm as any).eventListeners.transferInitiated).toEqual([]);
      });

      it("Should remove listener after included AbortSignal was aborted", () => {
        const controller = new AbortController();
        const callback = vi.fn();
        tm.addEventListener("transferInitiated", callback, {
          signal: controller.signal,
        });

        const event = Object.assign(new Event("transferInitiated"), {
          request: {},
          snapshot: {},
        });
        tm.dispatchEvent(event);

        expect(callback).toHaveBeenCalledTimes(1);
        expect((tm as any).eventListeners.transferInitiated).toEqual([callback]);

        controller.abort();
        expect((tm as any).eventListeners.transferInitiated).toEqual([]);
      });

      it("Should clean up abort listeners and store cleanup functions in WeakMap", () => {
        const controller = new AbortController();
        const callback = vi.fn();

        tm.addEventListener("transferInitiated", callback, {
          signal: controller.signal,
        });

        expect((tm as any).eventListeners.transferInitiated).toEqual([callback]);
        expect((tm as any).abortCleanupFunctions.has(controller.signal)).toBe(true);

        const cleanupFn = (tm as any).abortCleanupFunctions.get(controller.signal);
        cleanupFn();
        (tm as any).abortCleanupFunctions.delete(controller.signal);

        expect((tm as any).abortCleanupFunctions.has(controller.signal)).toBe(false);
        controller.abort();
        expect((tm as any).eventListeners.transferInitiated).toEqual([callback]);
      });

      it("Should handle boolean options parameter", () => {
        tm.addEventListener("transferInitiated", initiated, true);
        expect((tm as any).eventListeners.transferInitiated).toContain(initiated);
      });

      it("Should handle null callback", () => {
        expect(() => {
          (tm as any).addEventListener("transferInitiated", null);
        }).not.toThrow();
      });

      it("Should handle object-style callback with handleEvent", () => {
        const objectCallback = { handleEvent: vi.fn() };
        tm.addEventListener("transferInitiated", objectCallback as any);
        expect((tm as any).eventListeners.transferInitiated).toContain(objectCallback);
      });
    });

    describe("dispatchEvent()", () => {
      it("Should dispatch an event", () => {
        const mockCallback = vi.fn();
        tm.addEventListener("bytesTransferred", mockCallback);

        const event = Object.assign(new Event("bytesTransferred"), {
          request: {},
          snapshot: {},
        });

        const result = tm.dispatchEvent(event);

        expect(mockCallback).toHaveBeenCalledTimes(1);
        expect(mockCallback).toHaveBeenCalledWith(event);
        expect(result).toBe(true);
      });

      it("Should dispatch an event with request, snapshot, and response information", () => {
        const mockCompleted = vi.fn().mockImplementation(completed);
        tm.addEventListener("transferComplete", mockCompleted);

        const event = Object.assign(new Event("transferComplete"), {
          request: { bucket: "test" },
          snapshot: { bytes: 100 },
          response: { status: "success" },
        });

        tm.dispatchEvent(event);

        expect(mockCompleted).toHaveBeenCalledWith(event);
        expect(mockCompleted).toHaveReturnedWith({
          request: { bucket: "test" },
          snapshot: { bytes: 100 },
          response: { status: "success" },
        });
      });

      it("Should call multiple listeners for the same event type", () => {
        const mockCallback = vi.fn();
        tm.addEventListener("transferInitiated", mockCallback);
        tm.addEventListener("transferInitiated", mockCallback);

        const event = Object.assign(new Event("transferInitiated"), {
          request: {},
          snapshot: {},
        });

        const result = tm.dispatchEvent(event);

        expect(mockCallback).toHaveBeenCalledTimes(2);
        expect(mockCallback).toHaveBeenCalledWith(event);
        expect(result).toBe(true);
      });

      it("Should call listeners in the order they were added", () => {
        const callOrder: number[] = [];
        const mockCallback1 = vi.fn(() => callOrder.push(1));
        const mockCallback2 = vi.fn(() => callOrder.push(2));
        const mockCallback3 = vi.fn(() => callOrder.push(3));

        tm.addEventListener("transferInitiated", mockCallback1);
        tm.addEventListener("transferInitiated", mockCallback2);
        tm.addEventListener("transferInitiated", mockCallback3);

        const event = Object.assign(new Event("transferInitiated"), {
          request: {},
          snapshot: {},
        });

        tm.dispatchEvent(event);

        expect(callOrder).toEqual([1, 2, 3]);
      });

      it("Should handle object-style callbacks with handleEvent method", () => {
        const mockCallback = vi.fn();
        const objectCallback = {
          handleEvent: mockCallback,
        };
        tm.addEventListener("transferInitiated", objectCallback as any);

        const event = Object.assign(new Event("transferInitiated"), {
          request: {},
          snapshot: {},
        });

        tm.dispatchEvent(event);

        expect(mockCallback).toHaveBeenCalledTimes(1);
        expect(mockCallback).toHaveBeenCalledWith(event);
      });

      it("Should handle events with no registered listeners", () => {
        const event = Object.assign(new Event("transferInitiated"), {
          request: {},
          snapshot: {},
        });
        const result = tm.dispatchEvent(event);

        expect(result).toBe(true);
      });

      it("Should handle unknown event types", () => {
        const event = Object.assign(new Event("unknownEvent"), {
          request: {},
          snapshot: {},
        });

        const results = tm.dispatchEvent(event);
        expect(results).toBe(true);
      });

      it("Should handle a mix of object-style callbacks and functions", () => {
        const callback = vi.fn();
        const objectCallback = {
          handleEvent: vi.fn(),
        };
        tm.addEventListener("transferInitiated", objectCallback as any);
        tm.addEventListener("transferInitiated", callback);

        const event = Object.assign(new Event("transferInitiated"), {
          request: {},
          snapshot: {},
        });

        tm.dispatchEvent(event);

        expect(objectCallback.handleEvent).toHaveBeenCalledTimes(1);
        expect(objectCallback.handleEvent).toHaveBeenCalledWith(event);
        expect(callback).toHaveBeenCalledTimes(1);
        expect(callback).toHaveBeenCalledWith(event);
      });
    });

    describe("removeEventListener()", () => {
      it("Should remove only the specified listener, leaving other intact", () => {
        const callback1 = vi.fn();
        const callback2 = vi.fn();
        tm.addEventListener("transferInitiated", callback1);
        tm.addEventListener("transferInitiated", callback2);

        tm.removeEventListener("transferInitiated", callback1);

        const event = Object.assign(new Event("transferInitiated"), {
          request: {},
          snapshot: {},
        });

        tm.dispatchEvent(event);

        expect(callback1).not.toHaveBeenCalled();
        expect(callback2).toHaveBeenCalledTimes(1);
      });

      it("Should remove object-style callback with handleEvent", () => {
        const objectCallback = { handleEvent: vi.fn() };
        tm.addEventListener("transferInitiated", objectCallback as any);
        tm.removeEventListener("transferInitiated", objectCallback as any);

        const event = Object.assign(new Event("transferInitiated"), {
          request: {},
          snapshot: {},
        });

        tm.dispatchEvent(event);
        expect(objectCallback.handleEvent).not.toHaveBeenCalled();
      });

      it("Should remove all instance of the same callback", () => {
        const callback = vi.fn();
        tm.addEventListener("transferInitiated", callback);
        tm.addEventListener("transferInitiated", callback);

        tm.removeEventListener("transferInitiated", callback);

        const event = Object.assign(new Event("transferInitiated"), {
          request: {},
          snapshot: {},
        });

        tm.dispatchEvent(event);

        expect(callback).not.toHaveBeenCalled();
      });

      it("Should handle removing non-existing listener gracefully", () => {
        const callback = vi.fn();
        expect(() => {
          tm.removeEventListener("transferInitiated", callback);
        }).not.toThrow();
      });

      it("Should handle removing from an event type with no listeners gracefully", () => {
        const callback = vi.fn();
        tm.removeEventListener("transferInitiated", callback);

        const event = Object.assign(new Event("transferInitiated"), {
          request: {},
          snapshot: {},
        });

        tm.dispatchEvent(event);

        expect(callback).not.toHaveBeenCalled();
      });

      it("Should handle null callback parameter", () => {
        expect(() => {
          tm.removeEventListener("transferInitiated", null as any);
        }).not.toThrow();
      });
    });
  });

  describe("iterateListeners()", () => {
    let tm: S3TransferManager;

    beforeEach(async () => {
      tm = new S3TransferManager({
        s3: client,
      });
    });

    it("Should iterate over all listeners given a TransferManager's object of event listeners", () => {
      const callback1 = vi.fn();
      const callback2 = vi.fn();
      const callback3 = vi.fn();

      const eventListeners = {
        transferInitiated: [callback1],
        bytesTransferred: [callback2, callback3],
        transferComplete: [],
        transferFailed: [],
      };

      const results = Array.from((tm as any).iterateListeners(eventListeners)) as any[];

      expect(results).toHaveLength(3);
      expect(results[0][0]).toEqual({
        eventType: "transferInitiated",
        callback: callback1,
      });
      expect(results[1][0]).toEqual({
        eventType: "bytesTransferred",
        callback: callback2,
      });
      expect(results[2][0]).toEqual({
        eventType: "bytesTransferred",
        callback: callback3,
      });
    });

    it("Should handle empty event listeners object", () => {
      const eventListeners = {
        transferInitiated: [],
        bytesTransferred: [],
        transferComplete: [],
        transferFailed: [],
      };

      const results = Array.from((tm as any).iterateListeners(eventListeners)) as any[];

      expect(results).toHaveLength(0);
    });

    it("Should iterate over a mix of functions and objects with handleEvent callback types.", () => {
      const callback1 = vi.fn();
      const callback2 = vi.fn();
      const objectCallback = {
        handleEvent: vi.fn(),
      };

      const eventListeners = {
        transferInitiated: [callback1],
        bytesTransferred: [],
        transferComplete: [],
        transferFailed: [callback2, objectCallback],
      };

      const results = Array.from((tm as any).iterateListeners(eventListeners)) as any[];

      expect(results).toHaveLength(3);
      expect(results[0][0]).toEqual({
        eventType: "transferInitiated",
        callback: callback1,
      });
      expect(results[1][0]).toEqual({
        eventType: "transferFailed",
        callback: callback2,
      });
      expect(results[2][0]).toEqual({
        eventType: "transferFailed",
        callback: objectCallback,
      });
    });

    it("Should handle event listeners with duplicate callbacks in the same event type", () => {
      const callback = vi.fn();

      const eventListeners = {
        transferInitiated: [callback, callback],
        bytesTransferred: [],
        transferComplete: [callback, callback],
        transferFailed: [],
      };

      const results = Array.from((tm as any).iterateListeners(eventListeners)) as any[];

      expect(results).toHaveLength(4);
      for (let i = 0; i < results.length; i++) {
        expect(results[i][0]).toEqual({
          eventType: results[i][0].eventType,
          callback,
        });
      }
    });

    it("Should return empty iterator when no callbacks are present", () => {
      const eventListeners = {};

      const results = Array.from((tm as any).iterateListeners(eventListeners)) as any[];

      expect(results).toHaveLength(0);
    });
  });

  describe("validatePartDownload()", () => {
    let tm: any;
    beforeAll(async () => {
      tm = new S3TransferManager() as any;
    }, 120_000);

    const total = 13631488;

    it("returns the next part's start for contiguous parts of equal size", () => {
      expect(tm.validatePartDownload("bytes 5242880-10485759/13631488", 2, 5242880, total, false)).toBe(10485760);
      expect(tm.validatePartDownload("bytes 10485760-13631487/13631488", 3, 10485760, total, true)).toBe(total);
    });

    it("accepts parts of different sizes", () => {
      // Parts of 5, 7 and 1 MiB.
      const MiB = 1024 * 1024;
      const size = 13 * MiB;
      expect(tm.validatePartDownload(`bytes ${5 * MiB}-${12 * MiB - 1}/${size}`, 2, 5 * MiB, size, false)).toBe(
        12 * MiB
      );
      expect(tm.validatePartDownload(`bytes ${12 * MiB}-${size - 1}/${size}`, 3, 12 * MiB, size, true)).toBe(size);
    });

    it("throws when a part doesn't start where the previous part ended", () => {
      expect(() => tm.validatePartDownload("bytes 5242881-10485759/13631488", 2, 5242880, total, false)).toThrow(
        "Expected part 2 to start at 5242880 but got 5242881"
      );
      expect(() => tm.validatePartDownload("bytes 0-5242879/13631488", 2, 5242880, total, false)).toThrow(
        "Expected part 2 to start at 5242880 but got 0"
      );
    });

    it("throws when the last part doesn't end at the last byte", () => {
      expect(() => tm.validatePartDownload("bytes 10485760-13631480/13631488", 3, 10485760, total, true)).toThrow(
        "Expected part 3 to end at 13631487 but got 13631480"
      );
    });

    it("throws when a part ends past the object", () => {
      expect(() => tm.validatePartDownload("bytes 5242880-13631488/13631488", 2, 5242880, total, false)).toThrow(
        "Expected part 2 to end before 13631487 but got 13631488"
      );
    });

    it("throws for an invalid or missing ContentRange", () => {
      expect(() => tm.validatePartDownload("invalid-format", 2, 5242880, total, false)).toThrow(
        "Invalid ContentRange format: invalid-format"
      );
      expect(() => tm.validatePartDownload(undefined, 2, 5242880, total, false)).toThrow(
        "Missing ContentRange for part 2."
      );
    });
  });

  describe("validateRangeDownload()", () => {
    let tm: any;
    beforeAll(async () => {
      tm = new S3TransferManager() as any;
    }, 120_000);

    it("Should pass when response range matches request range", () => {
      expect(() => {
        tm.validateRangeDownload("bytes=0-5242879", "bytes 0-5242879/13631488");
      }).not.toThrow();
    });

    it("Should pass when response range ends at total size", () => {
      expect(() => {
        tm.validateRangeDownload("bytes=10485760-13631500", "bytes 10485760-13631487/13631488");
      }).not.toThrow();
    });

    it("Should throw error for missing response range", () => {
      expect(() => {
        tm.validateRangeDownload("bytes=0-5242879", undefined);
      }).toThrow("Missing ContentRange for range bytes=0-5242879.");
    });

    it("Should throw error for invalid response range format", () => {
      expect(() => {
        tm.validateRangeDownload("bytes=0-5242879", "invalid-format");
      }).toThrow("Invalid ContentRange format: invalid-format");
    });

    it("Should throw error for invalid request range format", () => {
      expect(() => {
        tm.validateRangeDownload("invalid-format", "bytes 0-5242879/13631488");
      }).toThrow("Invalid Range format: invalid-format");
    });

    it("Should throw error for incorrect start position", () => {
      expect(() => {
        tm.validateRangeDownload("bytes=0-5242879", "bytes 1-5242879/13631488");
      }).toThrow("Expected range to start at 0 but got 1");
    });

    it("Should throw error for incorrect end position", () => {
      expect(() => {
        tm.validateRangeDownload("bytes=0-5242879", "bytes 0-5242878/13631488");
      }).toThrow("Expected range to end at 5242879 but got 5242878");
    });
  });

  describe("validateUploadPart()", () => {
    let tm: any;
    beforeAll(async () => {
      tm = new S3TransferManager() as any;
    });

    it("should pass for valid non-last part with correct size", () => {
      const partSize = 8 * 1024 * 1024; // 8MB
      const dataPart = {
        data: Buffer.alloc(partSize),
        partNumber: 2,
        lastPart: false,
      };

      expect(() => {
        tm.validateUploadPart(dataPart, partSize);
      }).not.toThrow();
    });

    it("should skip validation for single-part uploads", () => {
      const partSize = 8 * 1024 * 1024;
      const dataPart = {
        data: Buffer.alloc(1024), // Small size
        partNumber: 1,
        lastPart: true,
      };

      expect(() => {
        tm.validateUploadPart(dataPart, partSize);
      }).not.toThrow();
    });

    it("should allow smaller size for last part", () => {
      const partSize = 8 * 1024 * 1024;
      const dataPart = {
        data: Buffer.alloc(1024 * 1024), // 1MB (smaller than partSize)
        partNumber: 5,
        lastPart: true,
      };

      expect(() => {
        tm.validateUploadPart(dataPart, partSize);
      }).not.toThrow();
    });

    it("should throw error when part size doesn't match expected size except for last part", () => {
      const partSize = 8 * 1024 * 1024;
      const dataPart = {
        data: Buffer.alloc(7 * 1024 * 1024), // 7MB (less than expected)
        partNumber: 2,
        lastPart: false,
      };

      expect(() => {
        tm.validateUploadPart(dataPart, partSize);
      }).toThrow(`The byte size for part number 2, size ${7 * 1024 * 1024} does not match expected size ${partSize}`);
    });

    it("should throw error when part has zero content length", () => {
      const partSize = 8 * 1024 * 1024;
      const dataPart = {
        data: Buffer.alloc(0), // Empty buffer
        partNumber: 2,
        lastPart: false,
      };

      expect(() => {
        tm.validateUploadPart(dataPart, partSize);
      }).toThrow(`The byte size for part number 2, size 0 does not match expected size ${partSize}`);
    });
  });

  describe("calculatePartSize()", () => {
    let tm: any;
    beforeAll(async () => {
      tm = new S3TransferManager() as any;
    });

    it("should use targetPartSizeBytes for small files", () => {
      const contentLength = 50 * 1024 * 1024; // 50MB
      const { partSize, expectedPartsCount } = tm.calculatePartSize(contentLength);

      expect(partSize).toBe(8 * 1024 * 1024); // Default 8MB
      expect(expectedPartsCount).toBe(7); // ceil(50/8) = 7
    });

    it("should calculate larger part size for files approaching 10,000 parts limit", () => {
      const contentLength = 100 * 1024 * 1024 * 1024; // 100GB
      const { partSize, expectedPartsCount } = tm.calculatePartSize(contentLength);

      expect(partSize).toBeGreaterThan(8 * 1024 * 1024);
      expect(partSize).toBe(Math.ceil(contentLength / 10_000));
      //expectedPartsCount can be 10,001 due to Math.ceil(contentLength / partSize)
      expect(expectedPartsCount).toBeGreaterThanOrEqual(10_000);
      expect(expectedPartsCount).toBeLessThanOrEqual(10_001);
    });

    it("should handle very large files correctly", () => {
      const contentLength = 5 * 1024 * 1024 * 1024 * 1024; // 5TB
      const { partSize, expectedPartsCount } = tm.calculatePartSize(contentLength);

      expect(partSize).toBe(Math.ceil(contentLength / 10_000));
      expect(expectedPartsCount).toBe(Math.ceil(contentLength / partSize));
      // Note: expectedPartsCount can be 10,001 due to Math.ceil(contentLength / partSize)
      expect(expectedPartsCount).toBeGreaterThanOrEqual(10_000);
      expect(expectedPartsCount).toBeLessThanOrEqual(10_001);
    });

    it("should return correct values for minimum size file", () => {
      const contentLength = 8 * 1024 * 1024; // 8MB (one part)
      const { partSize, expectedPartsCount } = tm.calculatePartSize(contentLength);

      expect(partSize).toBe(8 * 1024 * 1024);
      expect(expectedPartsCount).toBe(1);
    });

    it("should calculate expectedPartsCount correctly when totalBytes is known", () => {
      const contentLength = 15 * 1024 * 1024; // 15MB
      const customPartSize = 5 * 1024 * 1024; // 5MB
      const tm = new S3TransferManager({
        targetPartSizeBytes: customPartSize,
      }) as any;

      const { partSize, expectedPartsCount } = tm.calculatePartSize(contentLength);

      expect(partSize).toBe(customPartSize);
      expect(expectedPartsCount).toBe(3); // 15MB / 5MB = 3 parts
    });
  });

  describe("createConcurrentTaskPool() concurrency", () => {
    it("should default maxConcurrentDownloads to 32 when not provided", () => {
      const tm = new S3TransferManager() as any;
      expect(tm.maxConcurrentDownloads).toBe(32);
    });

    it("should use user-provided maxConcurrentDownloads", () => {
      const tm = new S3TransferManager({ maxConcurrentDownloads: 3 }) as any;
      expect(tm.maxConcurrentDownloads).toBe(3);
    });

    it("should only launch up to maxConcurrent tasks initially", () => {
      const tm = new S3TransferManager({ maxConcurrentDownloads: 3 }) as any;
      let launched = 0;
      const tasks = Array.from({ length: 5 }, () => () => {
        launched++;
        return new Promise(() => {}); // never resolves
      });

      tm.createConcurrentTaskPool(tasks, 3);
      expect(launched).toBe(3);
    });

    it("should launch next task when onStreamConsumed is called", async () => {
      const tm = new S3TransferManager({ maxConcurrentDownloads: 2 }) as any;
      let launched = 0;
      const resolvers: ((v: string) => void)[] = [];
      const tasks = Array.from({ length: 4 }, (_, i) => () => {
        launched++;
        return new Promise<string>((resolve) => {
          resolvers[i] = resolve;
        });
      });

      const { promises, onStreamConsumed } = tm.createConcurrentTaskPool(tasks, 2);
      expect(launched).toBe(2);

      // Resolve first task and signal stream consumed
      resolvers[0]("a");
      await promises[0];
      onStreamConsumed(0);
      expect(launched).toBe(3);

      // Resolve second task and signal stream consumed
      resolvers[1]("b");
      await promises[1];
      onStreamConsumed(1);
      expect(launched).toBe(4);
    });

    it("should stop launching after a task failure", async () => {
      const tm = new S3TransferManager({ maxConcurrentDownloads: 2 }) as any;
      let launched = 0;
      const tasks: (() => Promise<string>)[] = [
        () => {
          launched++;
          return Promise.reject(new Error("fail"));
        },
        () => {
          launched++;
          return new Promise(() => {});
        },
        () => {
          launched++;
          return Promise.resolve("c");
        },
      ];

      const { promises, onStreamConsumed } = tm.createConcurrentTaskPool(tasks, 2);
      expect(launched).toBe(2);

      // Wait for the rejection to propagate
      await promises[0].catch(() => {});

      // After failure, onStreamConsumed should not launch more
      onStreamConsumed(0);
      expect(launched).toBe(2);
    });
  });

  describe("Client-level vs Request-level listeners with mocked uploads", () => {
    let tm: S3TransferManager;
    let mockSend: any;

    beforeEach(() => {
      mockSend = vi.fn().mockResolvedValue({
        ETag: '"mock-etag"',
        $metadata: { httpStatusCode: 200 },
      });

      const mockClient = {
        send: mockSend,
      } as any;

      tm = new S3TransferManager({
        s3: mockClient,
      });
    });

    it("Should fire client-level listener for every upload request", async () => {
      const clientLevelCallback = vi.fn();
      tm.addEventListener("transferComplete", clientLevelCallback);

      await tm.upload({
        Bucket: "test-bucket",
        Key: "file1.txt",
        Body: "content1",
      });
      await tm.upload({
        Bucket: "test-bucket",
        Key: "file2.txt",
        Body: "content2",
      });
      await tm.upload({
        Bucket: "test-bucket",
        Key: "file3.txt",
        Body: "content3",
      });

      expect(clientLevelCallback).toHaveBeenCalledTimes(3);
    });

    it("Should fire request-level listener only for that specific request", async () => {
      const requestLevelCallback = vi.fn();

      await tm.upload({
        Bucket: "test-bucket",
        Key: "file1.txt",
        Body: "content1",
      });

      await tm.upload(
        { Bucket: "test-bucket", Key: "file2.txt", Body: "content2" },
        { eventListeners: { transferComplete: [requestLevelCallback] } }
      );

      await tm.upload({
        Bucket: "test-bucket",
        Key: "file3.txt",
        Body: "content3",
      });

      expect(requestLevelCallback).toHaveBeenCalledTimes(1);
    });

    it("Should fire both client-level and request-level listeners when both are registered", async () => {
      const clientCallback = vi.fn();
      const requestCallback = vi.fn();

      tm.addEventListener("transferComplete", clientCallback);

      await tm.upload({ Bucket: "test-bucket", Key: "file1.txt", Body: "a" });
      await tm.upload(
        { Bucket: "test-bucket", Key: "file2.txt", Body: "b" },
        { eventListeners: { transferComplete: [requestCallback] } }
      );
      await tm.upload({ Bucket: "test-bucket", Key: "file3.txt", Body: "c" });

      expect(clientCallback).toHaveBeenCalledTimes(3);
      expect(requestCallback).toHaveBeenCalledTimes(1);
    });

    it("Should fire transferInitiated exactly once per upload", async () => {
      const initiatedCallback = vi.fn();
      tm.addEventListener("transferInitiated", initiatedCallback);

      await tm.upload({
        Bucket: "test-bucket",
        Key: "file1.txt",
        Body: "content",
      });

      expect(initiatedCallback).toHaveBeenCalledTimes(1);
    });

    it("Should fire transferComplete exactly once per successful upload", async () => {
      const completeCallback = vi.fn();
      tm.addEventListener("transferComplete", completeCallback);

      await tm.upload({
        Bucket: "test-bucket",
        Key: "file1.txt",
        Body: "content",
      });

      expect(completeCallback).toHaveBeenCalledTimes(1);
    });

    it("Should fire transferFailed exactly once when upload fails", async () => {
      const failedCallback = vi.fn();
      tm.addEventListener("transferFailed", failedCallback);

      mockSend.mockRejectedValueOnce(new Error("Upload failed"));

      await expect(tm.upload({ Bucket: "test-bucket", Key: "file1.txt", Body: "content" })).rejects.toThrow(
        "Upload failed"
      );

      expect(failedCallback).toHaveBeenCalledTimes(1);
    });

    it("Should fire bytesTransferred at least once for successful upload", async () => {
      const bytesCallback = vi.fn();
      tm.addEventListener("bytesTransferred", bytesCallback);

      await tm.upload({
        Bucket: "test-bucket",
        Key: "file1.txt",
        Body: "content",
      });

      expect(bytesCallback.mock.calls.length).toBeGreaterThanOrEqual(1);
    });
  });

  describe("Threaded multipart upload", () => {
    let sendCallCount = 0;
    let sendCalls: any[] = [];
    let mockSend: any;

    function createMockClient() {
      sendCalls = [];
      mockSend = vi.fn().mockImplementation((command: any) => {
        sendCallCount++;
        sendCalls.push(command);
        const commandName = command.constructor?.name ?? "";
        if (commandName === "CreateMultipartUploadCommand") {
          return Promise.resolve({ UploadId: "test-upload-id", $metadata: {} });
        }
        if (commandName === "UploadPartCommand") {
          return Promise.resolve({
            ETag: `"etag-${command.input?.PartNumber}"`,
            ChecksumCRC32: "abc123==",
            $metadata: {},
          });
        }
        if (commandName === "CompleteMultipartUploadCommand") {
          return Promise.resolve({ ETag: '"final-etag"', $metadata: {} });
        }
        if (commandName === "AbortMultipartUploadCommand") {
          return Promise.resolve({ $metadata: {} });
        }
        return Promise.resolve({ ETag: '"mock-etag"', $metadata: {} });
      });
      return { send: mockSend, config: { maxAttempts: () => 3 } } as any;
    }

    it("should use explicit workerThreadCount and create WorkerHttpHandler", () => {
      const tm = new S3TransferManager({ workerThreadCount: 4 }) as any;
      expect(tm.workerThreadCount).toBe(4);
      expect(tm.workerHttpHandler).toBeInstanceOf(WorkerHttpHandler);
    });

    it("should not create WorkerHttpHandler when workerThreadCount is 1", () => {
      const tm = new S3TransferManager({ workerThreadCount: 1 }) as any;
      expect(tm.workerThreadCount).toBe(1);
      expect(tm.workerHttpHandler).toBeUndefined();
    });

    it("should route in-memory Buffer body to threadedUploadInParts when workerThreadCount > 1", async () => {
      const mockClient = createMockClient();
      const tm = new S3TransferManager({
        s3: mockClient,
        workerThreadCount: 2,
        targetPartSizeBytes: 8 * 1024 * 1024,
        multipartUploadThresholdBytes: 8 * 1024 * 1024,
      });

      // 20MB buffer - above threshold, triggers multipart
      const body = Buffer.alloc(20 * 1024 * 1024, "x");

      await tm.upload({
        Bucket: "test-bucket",
        Key: "buffer-upload.bin",
        Body: body,
      });

      // Should have called CreateMPU, UploadPart (x3), CompleteMPU
      const commandNames = sendCalls.map((c: any) => c.constructor?.name);
      expect(commandNames).toContain("CreateMultipartUploadCommand");
      expect(commandNames).toContain("UploadPartCommand");
      expect(commandNames).toContain("CompleteMultipartUploadCommand");
      expect(commandNames.filter((n: string) => n === "UploadPartCommand").length).toBe(3);
    });

    it("should use a caller-supplied SharedArrayBuffer without copying and preserve its view offset", async () => {
      const tm = new S3TransferManager({
        s3: createMockClient(),
        workerThreadCount: 8,
        targetPartSizeBytes: 8 * 1024 * 1024,
        multipartUploadThresholdBytes: 8 * 1024 * 1024,
      }) as any;
      const threadedMultipartUpload = vi.spyOn(tm, "threadedMultipartUpload").mockResolvedValue({ $metadata: {} });

      const startOffset = 16;
      const bodySize = 20 * 1024 * 1024;
      const sharedBuffer = new SharedArrayBuffer(startOffset + bodySize);
      const body = Buffer.from(sharedBuffer, startOffset, bodySize);

      await tm.threadedUploadInParts(
        { Bucket: "test-bucket", Key: "shared-buffer-upload.bin", Body: body },
        body.byteLength,
        undefined,
        true
      );

      const getParts = threadedMultipartUpload.mock.calls[0][2] as (...args: any[]) => AsyncIterable<any>;
      const { value: firstPart } = await getParts()[Symbol.asyncIterator]().next();
      const dataSource = firstPart.dataSource;
      expect(dataSource).toMatchObject({
        type: "sharedBuffer",
        sharedBuffer,
        startOffset,
        totalSize: bodySize,
      });
    });

    it("should dispatch an SAB-backed body using its view offset", async () => {
      const handler = new WorkerHttpHandler({ workerThreadCount: 1 }) as any;
      vi.spyOn(handler, "ensureInitialized").mockResolvedValue(undefined);
      const dispatchToWorker = vi.spyOn(handler, "dispatchToWorker").mockResolvedValue({ response: {} });

      const startOffset = 16;
      const partSize = 8;
      const totalSize = 20;
      const sharedBuffer = new SharedArrayBuffer(startOffset + totalSize);
      await handler.handle(
        {
          method: "PUT",
          protocol: "https:",
          hostname: "s3.us-west-2.amazonaws.com",
          path: "/test-bucket/test-key",
          query: { partNumber: "3" },
          headers: {},
        },
        {
          dataSource: {
            type: "sharedBuffer",
            sharedBuffer,
            startOffset,
            partSize,
            totalSize,
          },
        }
      );

      expect(dispatchToWorker).toHaveBeenCalledWith(
        expect.any(Number),
        expect.objectContaining({
          type: "httpRequestFromRAM",
          sharedBuffer,
          offset: startOffset + 2 * partSize,
          length: totalSize - 2 * partSize,
        })
      );
    });

    it("should copy a normal Buffer into a new SharedArrayBuffer", async () => {
      const tm = new S3TransferManager({
        s3: createMockClient(),
        workerThreadCount: 2,
        targetPartSizeBytes: 8 * 1024 * 1024,
        multipartUploadThresholdBytes: 8 * 1024 * 1024,
      }) as any;
      const threadedMultipartUpload = vi.spyOn(tm, "threadedMultipartUpload").mockResolvedValue({ $metadata: {} });
      const body = Buffer.from([1, 2, 3, 4]);

      await tm.threadedUploadInParts(
        { Bucket: "test-bucket", Key: "buffer-upload.bin", Body: body },
        body.byteLength,
        undefined,
        true
      );

      const getParts = threadedMultipartUpload.mock.calls[0][2] as (...args: any[]) => AsyncIterable<any>;
      const { value: firstPart } = await getParts()[Symbol.asyncIterator]().next();
      const dataSource = firstPart.dataSource;
      expect(dataSource.sharedBuffer).not.toBe(body.buffer);
      expect(dataSource.startOffset).toBe(0);
      expect(Array.from(new Uint8Array(dataSource.sharedBuffer))).toEqual([1, 2, 3, 4]);
    });

    it("should route string body to threadedUploadInParts when workerThreadCount > 1", async () => {
      const mockClient = createMockClient();
      const tm = new S3TransferManager({
        s3: mockClient,
        workerThreadCount: 2,
        targetPartSizeBytes: 8 * 1024 * 1024,
        multipartUploadThresholdBytes: 8 * 1024 * 1024,
      }) as any;

      const body = "x".repeat(20 * 1024 * 1024);

      await tm.upload({
        Bucket: "test-bucket",
        Key: "string-upload.txt",
        Body: body,
      });

      const commandNames = sendCalls.map((c: any) => c.constructor?.name);
      expect(commandNames).toContain("CreateMultipartUploadCommand");
      expect(commandNames).toContain("UploadPartCommand");
      expect(commandNames).toContain("CompleteMultipartUploadCommand");
    });

    it("should route file body (Readable with .path) to threadedUploadInPartsFromFile when workerThreadCount > 1", async () => {
      const mockClient = createMockClient();
      const tm = new S3TransferManager({
        s3: mockClient,
        workerThreadCount: 2,
        targetPartSizeBytes: 8 * 1024 * 1024,
        multipartUploadThresholdBytes: 8 * 1024 * 1024,
      }) as any;

      // Create a Readable with .path to simulate fs.createReadStream
      const fileStream = new Readable({
        read() {
          this.push(null);
        },
      }) as Readable & { path: string };
      fileStream.path = "/tmp/test-file.bin";

      const contentLength = 20 * 1024 * 1024;

      await tm.upload({
        Bucket: "test-bucket",
        Key: "file-upload.bin",
        Body: fileStream,
        ContentLength: contentLength,
      });

      const commandNames = sendCalls.map((c: any) => c.constructor?.name);
      expect(commandNames).toContain("CreateMultipartUploadCommand");
      expect(commandNames).toContain("UploadPartCommand");
      expect(commandNames).toContain("CompleteMultipartUploadCommand");
    });

    it("should abort multipart upload when abortSignal is triggered mid-upload", async () => {
      const controller = new AbortController();
      let uploadPartCallCount = 0;

      const mockClient = {
        send: vi.fn().mockImplementation((command: any) => {
          const commandName = command.constructor?.name ?? "";
          if (commandName === "CreateMultipartUploadCommand") {
            return Promise.resolve({
              UploadId: "abort-test-id",
              $metadata: {},
            });
          }
          if (commandName === "UploadPartCommand") {
            uploadPartCallCount++;
            // Abort after first part
            if (uploadPartCallCount === 1) {
              controller.abort();
            }
            return Promise.resolve({
              ETag: `"etag-${uploadPartCallCount}"`,
              ChecksumCRC32: "abc==",
              $metadata: {},
            });
          }
          if (commandName === "AbortMultipartUploadCommand") {
            return Promise.resolve({ $metadata: {} });
          }
          return Promise.resolve({ $metadata: {} });
        }),
        config: { maxAttempts: () => 3 },
      } as any;

      const tm = new S3TransferManager({
        s3: mockClient,
        workerThreadCount: 2,
        targetPartSizeBytes: 8 * 1024 * 1024,
        multipartUploadThresholdBytes: 8 * 1024 * 1024,
      });

      const body = Buffer.alloc(24 * 1024 * 1024, "a");

      await expect(
        tm.upload({ Bucket: "test-bucket", Key: "abort-test.bin", Body: body }, { abortSignal: controller.signal })
      ).rejects.toThrow("Transfer aborted.");

      // Verify AbortMultipartUpload was called
      const abortCalls = mockClient.send.mock.calls.filter(
        (c: any) => c[0].constructor?.name === "AbortMultipartUploadCommand"
      );
      expect(abortCalls.length).toBe(1);
      expect(abortCalls[0][0].input.UploadId).toBe("abort-test-id");
    });

    it("should call AbortMultipartUpload when a part upload fails", async () => {
      const mockClient = {
        send: vi.fn().mockImplementation((command: any) => {
          const commandName = command.constructor?.name ?? "";
          if (commandName === "CreateMultipartUploadCommand") {
            return Promise.resolve({ UploadId: "fail-test-id", $metadata: {} });
          }
          if (commandName === "UploadPartCommand") {
            return Promise.reject(new Error("Network error on part upload"));
          }
          if (commandName === "AbortMultipartUploadCommand") {
            return Promise.resolve({ $metadata: {} });
          }
          return Promise.resolve({ $metadata: {} });
        }),
        config: { maxAttempts: () => 3 },
      } as any;

      const tm = new S3TransferManager({
        s3: mockClient,
        workerThreadCount: 2,
        targetPartSizeBytes: 8 * 1024 * 1024,
        multipartUploadThresholdBytes: 8 * 1024 * 1024,
      });

      const body = Buffer.alloc(20 * 1024 * 1024, "b");

      await expect(tm.upload({ Bucket: "test-bucket", Key: "fail-test.bin", Body: body })).rejects.toThrow(
        "Network error on part upload"
      );

      const abortCalls = mockClient.send.mock.calls.filter(
        (c: any) => c[0].constructor?.name === "AbortMultipartUploadCommand"
      );
      expect(abortCalls.length).toBe(1);
      expect(abortCalls[0][0].input.UploadId).toBe("fail-test-id");
    });

    it("should fire bytesTransferred event for each part in threaded upload", async () => {
      const mockClient = createMockClient();
      const tm = new S3TransferManager({
        s3: mockClient,
        workerThreadCount: 2,
        targetPartSizeBytes: 8 * 1024 * 1024,
        multipartUploadThresholdBytes: 8 * 1024 * 1024,
      });

      const bytesEvents: number[] = [];
      tm.addEventListener("bytesTransferred", (event: any) => {
        bytesEvents.push(event.snapshot.transferredBytes);
      });

      const contentLength = 24 * 1024 * 1024; // 3 parts of 8MB
      const body = Buffer.alloc(contentLength, "c");

      await tm.upload({
        Bucket: "test-bucket",
        Key: "progress-test.bin",
        Body: body,
      });

      // Should have 3 bytesTransferred events (one per part)
      expect(bytesEvents.length).toBe(3);
      // Final event should report all bytes transferred
      expect(Math.max(...bytesEvents)).toBe(contentLength);
    });

    it("should fire transferFailed event when threaded upload fails", async () => {
      const mockClient = {
        send: vi.fn().mockImplementation((command: any) => {
          const commandName = command.constructor?.name ?? "";
          if (commandName === "CreateMultipartUploadCommand") {
            return Promise.resolve({
              UploadId: "event-fail-id",
              $metadata: {},
            });
          }
          if (commandName === "UploadPartCommand") {
            return Promise.reject(new Error("Part failed"));
          }
          if (commandName === "AbortMultipartUploadCommand") {
            return Promise.resolve({ $metadata: {} });
          }
          return Promise.resolve({ $metadata: {} });
        }),
        config: { maxAttempts: () => 3 },
      } as any;

      const tm = new S3TransferManager({
        s3: mockClient,
        workerThreadCount: 2,
        targetPartSizeBytes: 8 * 1024 * 1024,
        multipartUploadThresholdBytes: 8 * 1024 * 1024,
      });

      const failedCallback = vi.fn();
      tm.addEventListener("transferFailed", failedCallback);

      const body = Buffer.alloc(20 * 1024 * 1024, "d");

      await expect(tm.upload({ Bucket: "test-bucket", Key: "event-fail.bin", Body: body })).rejects.toThrow(
        "Part failed"
      );

      expect(failedCallback).toHaveBeenCalledTimes(1);
    });

    it("should use non-threaded uploadInParts when workerThreadCount is 1", async () => {
      const mockClient = createMockClient();
      const tm = new S3TransferManager({
        s3: mockClient,
        workerThreadCount: 1,
        targetPartSizeBytes: 8 * 1024 * 1024,
        multipartUploadThresholdBytes: 8 * 1024 * 1024,
      }) as any;

      expect(tm.workerHttpHandler).toBeUndefined();

      const body = Buffer.alloc(20 * 1024 * 1024, "e");
      await tm.upload({
        Bucket: "test-bucket",
        Key: "no-thread.bin",
        Body: body,
      });

      // Still completes multipart upload successfully via non-threaded path
      const commandNames = sendCalls.map((c: any) => c.constructor?.name);
      expect(commandNames).toContain("CreateMultipartUploadCommand");
      expect(commandNames).toContain("UploadPartCommand");
      expect(commandNames).toContain("CompleteMultipartUploadCommand");
    });

    it("should respect maxConcurrentUploads for threaded upload", () => {
      const tm = new S3TransferManager({
        workerThreadCount: 4,
        maxConcurrentUploads: 16,
      }) as any;

      expect(tm.maxConcurrentUploads).toBe(16);
      expect(tm.workerThreadCount).toBe(4);
      expect(tm.workerHttpHandler).toBeInstanceOf(WorkerHttpHandler);
    });

    it("should sort completed parts by PartNumber before calling CompleteMPU", async () => {
      const mockClient = createMockClient();
      const tm = new S3TransferManager({
        s3: mockClient,
        workerThreadCount: 2,
        targetPartSizeBytes: 8 * 1024 * 1024,
        multipartUploadThresholdBytes: 8 * 1024 * 1024,
      });

      const body = Buffer.alloc(24 * 1024 * 1024, "f"); // 3 parts
      await tm.upload({
        Bucket: "test-bucket",
        Key: "sort-test.bin",
        Body: body,
      });

      const completeCalls = sendCalls.filter((c: any) => c.constructor?.name === "CompleteMultipartUploadCommand");
      expect(completeCalls.length).toBe(1);

      const parts = completeCalls[0].input.MultipartUpload.Parts;
      for (let i = 1; i < parts.length; i++) {
        expect(parts[i].PartNumber).toBeGreaterThan(parts[i - 1].PartNumber);
      }
    });

    it("should set ChecksumAlgorithm on CreateMPU when requestChecksumCalculation is WHEN_SUPPORTED", async () => {
      const mockClient = createMockClient();
      const tm = new S3TransferManager({
        s3: mockClient,
        workerThreadCount: 2,
        requestChecksumCalculation: "WHEN_SUPPORTED",
        targetPartSizeBytes: 8 * 1024 * 1024,
        multipartUploadThresholdBytes: 8 * 1024 * 1024,
      });

      const body = Buffer.alloc(20 * 1024 * 1024, "g");
      await tm.upload({
        Bucket: "test-bucket",
        Key: "checksum-test.bin",
        Body: body,
      });

      const createCalls = sendCalls.filter((c: any) => c.constructor?.name === "CreateMultipartUploadCommand");
      expect(createCalls[0].input.ChecksumAlgorithm).toBe("CRC32");
    });
  });

  describe("Threaded multipart upload of a stream body", () => {
    const MiB = 1024 * 1024;
    const PART_SIZE = 5 * MiB;

    // Byte i is i % 251. 5 MiB isn't a multiple of 251, so each part starts at a different value and a misplaced part changes the object.
    const createSourceBytes = (length: number) => {
      const bytes = new Uint8Array(length);
      for (let i = 0; i < length; i++) {
        bytes[i] = i % 251;
      }
      return bytes;
    };

    const createSource = (bytes: Uint8Array, chunkSize: number) => {
      const source = { bytesRead: 0 };
      async function* read() {
        for (let offset = 0; offset < bytes.byteLength; offset += chunkSize) {
          const chunk = bytes.subarray(offset, offset + chunkSize);
          source.bytesRead += chunk.byteLength;
          yield chunk;
        }
      }
      return Object.assign(source, { body: read() });
    };

    interface PartAttempt {
      key: string;
      partNumber: number;
      contentLength: number;
      buffer: SharedArrayBuffer;
      bytes: Uint8Array;
    }

    const createStreamClient = (onUploadPart?: (attempt: PartAttempt, attempts: PartAttempt[]) => Promise<void>) => {
      const attempts: PartAttempt[] = [];
      const received = new Map<string, Map<number, Uint8Array>>();
      const stats = { inFlight: 0, maxInFlight: 0 };
      const send = vi.fn(async (command: any, options: any) => {
        const commandName = command.constructor?.name ?? "";
        if (commandName === "CreateMultipartUploadCommand") {
          return { UploadId: `upload-${command.input.Key}`, $metadata: {} };
        }
        if (commandName === "UploadPartCommand") {
          const { sharedBuffer, length } = options.dataSource;
          // Copy now, because the buffer is reused once this part finishes.
          const attempt: PartAttempt = {
            key: command.input.Key,
            partNumber: command.input.PartNumber,
            contentLength: command.input.ContentLength,
            buffer: sharedBuffer,
            bytes: new Uint8Array(sharedBuffer, 0, length).slice(),
          };
          attempts.push(attempt);
          stats.inFlight++;
          stats.maxInFlight = Math.max(stats.maxInFlight, stats.inFlight);
          try {
            await onUploadPart?.(attempt, attempts);
          } finally {
            stats.inFlight--;
          }
          // A worker reads the buffer until the request finishes, so it must not change before then.
          expect(Buffer.from(sharedBuffer, 0, length).equals(attempt.bytes)).toBe(true);
          if (!received.has(attempt.key)) {
            received.set(attempt.key, new Map());
          }
          received.get(attempt.key)!.set(attempt.partNumber, attempt.bytes);
          return { ETag: `"etag-${attempt.partNumber}"`, ChecksumCRC32: "abc==", $metadata: {} };
        }
        if (commandName === "CompleteMultipartUploadCommand") {
          return { ETag: '"final-etag"', $metadata: {} };
        }
        return { $metadata: {} };
      });
      const commandNames = () => send.mock.calls.map(([command]: any[]) => command.constructor?.name);
      const assemble = (key: string) => {
        const parts = received.get(key) ?? new Map<number, Uint8Array>();
        const ordered = [...parts.keys()].sort((a, b) => a - b).map((partNumber) => parts.get(partNumber)!);
        return Buffer.concat(ordered);
      };
      return {
        client: { send, config: { maxAttempts: () => 3 } } as any,
        send,
        attempts,
        stats,
        commandNames,
        assemble,
      };
    };

    const createTransferManager = (client: any, config: Record<string, number> = {}) =>
      new S3TransferManager({
        s3: client,
        workerThreadCount: 2,
        targetPartSizeBytes: PART_SIZE,
        multipartUploadThresholdBytes: PART_SIZE,
        ...config,
      }) as any;

    const tick = () => new Promise((resolve) => setTimeout(resolve, 10));

    it("uploads each part's bytes under its part number when parts finish out of order", async () => {
      const bytes = createSourceBytes(21 * MiB);
      const source = createSource(bytes, 3 * MiB + 1);
      const { client, send, attempts, assemble } = createStreamClient(async ({ partNumber }) => {
        await new Promise((resolve) => setTimeout(resolve, (6 - partNumber) * 5));
      });
      const tm = createTransferManager(client, { maxConcurrentUploads: 3 });
      const threadedUploadInPartsFromStream = vi.spyOn(tm, "threadedUploadInPartsFromStream");

      await tm.upload({ Bucket: "test-bucket", Key: "stream.bin", Body: source.body, ContentLength: bytes.byteLength });

      expect(threadedUploadInPartsFromStream).toHaveBeenCalledTimes(1);
      expect(assemble("stream.bin").equals(Buffer.from(bytes))).toBe(true);
      expect(attempts.map(({ partNumber, contentLength }) => [partNumber, contentLength])).toEqual([
        [1, PART_SIZE],
        [2, PART_SIZE],
        [3, PART_SIZE],
        [4, PART_SIZE],
        [5, MiB],
      ]);
      const complete = send.mock.calls.find(
        ([command]: any[]) => command.constructor?.name === "CompleteMultipartUploadCommand"
      )![0];
      expect(complete.input.MultipartUpload.Parts.map((part: any) => part.PartNumber)).toEqual([1, 2, 3, 4, 5]);
      expect(complete.input.MpuObjectSize).toBe(bytes.byteLength);
    });

    it("holds at most maxInMemoryBytes / partSize parts and stops reading the body while they upload", async () => {
      const bytes = createSourceBytes(30 * MiB);
      const chunkSize = MiB;
      const source = createSource(bytes, chunkSize);
      let openGate!: () => void;
      const gate = new Promise<void>((resolve) => {
        openGate = resolve;
      });
      const { client, attempts, stats, assemble } = createStreamClient(() => gate);
      const tm = createTransferManager(client, { maxConcurrentUploads: 8, maxInMemoryBytes: 2 * PART_SIZE });

      const upload = tm.upload({
        Bucket: "test-bucket",
        Key: "limited.bin",
        Body: source.body,
        ContentLength: bytes.byteLength,
      });
      while (attempts.length < 2) {
        await tick();
      }
      await tick();

      expect(attempts.length).toBe(2);
      // The reader takes one more chunk before it waits for a free buffer.
      expect(source.bytesRead).toBeLessThanOrEqual(2 * PART_SIZE + chunkSize);

      openGate();
      await upload;
      expect(new Set(attempts.map(({ buffer }) => buffer)).size).toBe(2);
      expect(stats.maxInFlight).toBe(2);
      expect(assemble("limited.bin").equals(Buffer.from(bytes))).toBe(true);
    });

    it("uploads one part at a time when maxInMemoryBytes is smaller than a part", async () => {
      const bytes = createSourceBytes(12 * MiB);
      const { client, attempts, stats, assemble } = createStreamClient();
      const tm = createTransferManager(client, { maxInMemoryBytes: MiB });

      await tm.upload({
        Bucket: "test-bucket",
        Key: "one.bin",
        Body: createSource(bytes, MiB).body,
        ContentLength: bytes.byteLength,
      });

      expect(attempts.length).toBe(3);
      expect(new Set(attempts.map(({ buffer }) => buffer)).size).toBe(1);
      expect(stats.maxInFlight).toBe(1);
      expect(assemble("one.bin").equals(Buffer.from(bytes))).toBe(true);
    });

    it("retries a part from the same buffer without reading the body again", async () => {
      const bytes = createSourceBytes(15 * MiB);
      const source = createSource(bytes, MiB);
      const { client, attempts, assemble } = createStreamClient(async ({ partNumber }, all) => {
        if (partNumber === 2 && all.filter((attempt) => attempt.partNumber === 2).length === 1) {
          throw Object.assign(new Error("socket hang up"), { code: "ECONNRESET" });
        }
      });
      const tm = createTransferManager(client);
      vi.spyOn(tm, "waitForWorkerUploadRetry").mockResolvedValue(undefined);

      await tm.upload({ Bucket: "test-bucket", Key: "retry.bin", Body: source.body, ContentLength: bytes.byteLength });

      const [first, second] = attempts.filter(({ partNumber }) => partNumber === 2);
      expect(second.buffer).toBe(first.buffer);
      expect(Buffer.from(second.bytes).equals(first.bytes)).toBe(true);
      expect(source.bytesRead).toBe(bytes.byteLength);
      expect(assemble("retry.bin").equals(Buffer.from(bytes))).toBe(true);
    });

    it("stops reading the body, closes it and aborts the upload when a part fails", async () => {
      const bytes = createSourceBytes(50 * MiB);
      const body = Readable.from(createSource(bytes, MiB).body);
      const { client, commandNames } = createStreamClient(async ({ partNumber }) => {
        if (partNumber === 2) {
          throw new Error("part 2 failed");
        }
      });
      const tm = createTransferManager(client, { maxConcurrentUploads: 2 });

      await expect(
        tm.upload({ Bucket: "test-bucket", Key: "fail.bin", Body: body, ContentLength: bytes.byteLength })
      ).rejects.toThrow("part 2 failed");

      expect(body.destroyed).toBe(true);
      expect(commandNames().filter((name: string) => name === "UploadPartCommand").length).toBeLessThan(10);
      expect(commandNames()).toContain("AbortMultipartUploadCommand");
      expect(commandNames()).not.toContain("CompleteMultipartUploadCommand");
    });

    it("aborts the upload when the caller's abortSignal fires", async () => {
      const bytes = createSourceBytes(50 * MiB);
      const body = Readable.from(createSource(bytes, MiB).body);
      const controller = new AbortController();
      const { client, commandNames } = createStreamClient(async ({ partNumber }) => {
        if (partNumber === 1) {
          controller.abort();
        }
      });
      const tm = createTransferManager(client, { maxConcurrentUploads: 2 });

      await expect(
        tm.upload(
          { Bucket: "test-bucket", Key: "abort.bin", Body: body, ContentLength: bytes.byteLength },
          { abortSignal: controller.signal }
        )
      ).rejects.toThrow("Transfer aborted.");

      expect(body.destroyed).toBe(true);
      expect(commandNames()).toContain("AbortMultipartUploadCommand");
      expect(commandNames()).not.toContain("CompleteMultipartUploadCommand");
    });

    describe("while the body is waiting for data", () => {
      // Yields one part, then never yields again.
      async function* stalledSource() {
        yield createSourceBytes(PART_SIZE);
        await new Promise(() => {});
      }
      const stalledReadableStream = (cancel: () => void) => {
        let pulled = false;
        return new ReadableStream<Uint8Array>({
          pull(controller) {
            if (!pulled) {
              pulled = true;
              controller.enqueue(createSourceBytes(PART_SIZE));
            }
          },
          cancel,
        });
      };
      const failingClient = () =>
        createStreamClient(async () => {
          throw new Error("part 1 failed");
        });
      const upload = (tm: any, Body: unknown, options?: unknown) =>
        tm.upload({ Bucket: "test-bucket", Key: "stalled.bin", Body, ContentLength: 3 * PART_SIZE }, options);

      it("fails the upload when a part fails, for an async iterable body", async () => {
        const { client, commandNames } = failingClient();

        await expect(upload(createTransferManager(client), stalledSource())).rejects.toThrow("part 1 failed");

        expect(commandNames()).toContain("AbortMultipartUploadCommand");
      });

      it("destroys a Readable body when a part fails", async () => {
        const body = Readable.from(stalledSource());
        const { client } = failingClient();

        await expect(upload(createTransferManager(client), body)).rejects.toThrow("part 1 failed");

        expect(body.destroyed).toBe(true);
      });

      it("cancels a ReadableStream body when a part fails", async () => {
        const cancel = vi.fn();
        const { client } = failingClient();

        await expect(upload(createTransferManager(client), stalledReadableStream(cancel))).rejects.toThrow(
          "part 1 failed"
        );

        expect(cancel).toHaveBeenCalledTimes(1);
      });

      it("aborts the upload when the caller's abortSignal fires", async () => {
        const controller = new AbortController();
        const { client, attempts, commandNames } = createStreamClient();
        const result = upload(createTransferManager(client), stalledSource(), { abortSignal: controller.signal });
        while (attempts.length < 1) {
          await tick();
        }

        controller.abort();

        await expect(result).rejects.toThrow("Transfer aborted.");
        expect(commandNames()).toContain("AbortMultipartUploadCommand");
        expect(commandNames()).not.toContain("CompleteMultipartUploadCommand");
      });
    });

    it("aborts the upload when the body is shorter than ContentLength", async () => {
      const bytes = createSourceBytes(10 * MiB);
      const { client, commandNames } = createStreamClient();
      const tm = createTransferManager(client);

      await expect(
        tm.upload({
          Bucket: "test-bucket",
          Key: "short.bin",
          Body: createSource(bytes, MiB).body,
          ContentLength: 12 * MiB,
        })
      ).rejects.toThrow(`Body ended after ${10 * MiB} bytes, expected ContentLength ${12 * MiB}.`);

      expect(commandNames()).toContain("AbortMultipartUploadCommand");
      expect(commandNames()).not.toContain("CompleteMultipartUploadCommand");
    });

    it.each([
      ["Readable", (bytes: Uint8Array<ArrayBuffer>) => Readable.from(createSource(bytes, 64 * 1024).body)],
      ["ReadableStream", (bytes: Uint8Array<ArrayBuffer>) => new Blob([bytes]).stream()],
      ["Blob", (bytes: Uint8Array<ArrayBuffer>) => new Blob([bytes])],
    ])("uploads a %s body", async (_name, createBody) => {
      const bytes = createSourceBytes(11 * MiB);
      const { client, assemble } = createStreamClient();
      const tm = createTransferManager(client);

      await tm.upload({
        Bucket: "test-bucket",
        Key: "body.bin",
        Body: createBody(bytes),
        ContentLength: bytes.byteLength,
      });

      expect(assemble("body.bin").equals(Buffer.from(bytes))).toBe(true);
    });

    it("keeps the parts of concurrent uploads apart", async () => {
      const first = createSourceBytes(16 * MiB);
      const second = createSourceBytes(13 * MiB).map((byte) => byte ^ 0xff);
      const { client, assemble } = createStreamClient(async () => {
        await tick();
      });
      const tm = createTransferManager(client, { maxConcurrentUploads: 2 });

      await Promise.all([
        tm.upload({
          Bucket: "test-bucket",
          Key: "first.bin",
          Body: createSource(first, MiB).body,
          ContentLength: first.byteLength,
        }),
        tm.upload({
          Bucket: "test-bucket",
          Key: "second.bin",
          Body: createSource(second, MiB).body,
          ContentLength: second.byteLength,
        }),
      ]);

      expect(assemble("first.bin").equals(Buffer.from(first))).toBe(true);
      expect(assemble("second.bin").equals(Buffer.from(second))).toBe(true);
    });

    it("fails the upload when a part's offset doesn't match its part number", async () => {
      const { client, commandNames } = createStreamClient();
      const tm = createTransferManager(client);
      const release = vi.fn();
      const sharedBuffer = new SharedArrayBuffer(PART_SIZE);
      async function* getParts() {
        yield {
          partNumber: 1,
          offset: 0,
          length: PART_SIZE,
          dataSource: { type: "sharedPart", sharedBuffer, length: PART_SIZE },
        };
        yield {
          partNumber: 2,
          offset: 2 * PART_SIZE,
          length: PART_SIZE,
          dataSource: { type: "sharedPart", sharedBuffer, length: PART_SIZE },
          release,
        };
      }

      await expect(
        tm.threadedMultipartUpload(
          { Bucket: "test-bucket", Key: "guard.bin" },
          3 * PART_SIZE,
          getParts,
          undefined,
          false
        )
      ).rejects.toThrow(`Part 2 starts at byte ${2 * PART_SIZE}, expected part 2 at byte ${PART_SIZE}.`);

      expect(release).toHaveBeenCalledTimes(1);
      expect(commandNames()).toContain("AbortMultipartUploadCommand");
    });

    it("uses the main-thread upload when workerThreadCount is 1", async () => {
      const bytes = createSourceBytes(11 * MiB);
      const tm = createTransferManager(
        { send: vi.fn().mockResolvedValue({ UploadId: "id", $metadata: {} }) },
        {
          workerThreadCount: 1,
        }
      );
      const uploadInParts = vi.spyOn(tm, "uploadInParts").mockResolvedValue({ $metadata: {} });
      const threadedUploadInPartsFromStream = vi.spyOn(tm, "threadedUploadInPartsFromStream");

      await tm.upload({
        Bucket: "test-bucket",
        Key: "main.bin",
        Body: createSource(bytes, MiB).body,
        ContentLength: bytes.byteLength,
      });

      expect(uploadInParts).toHaveBeenCalledTimes(1);
      expect(threadedUploadInPartsFromStream).not.toHaveBeenCalled();
    });
  });

  describe("Upload with a ranged file read stream Body", () => {
    let tmpDir: string;
    let filePath: string;
    const contents = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

    beforeAll(async () => {
      tmpDir = await mkdtemp(join(tmpdir(), "tm-byte-range-"));
      filePath = join(tmpDir, "alphabet.bin");
      await writeFile(filePath, contents);
    });

    afterAll(async () => {
      await rm(tmpDir, { recursive: true, force: true });
    });

    it("should upload only the stream's byte range", () => {
      // Upload bytes 10-19 of the file, i.e. "KLMNOPQRST".
      const stream = createReadStream(filePath, { start: 10, end: 19 });
      stream.on("error", () => {});
      const { start } = stream as typeof stream & { start?: number };
      stream.destroy();
      const length = byteLength(stream)!;
      expect(length).toBe(10);
      expect(start).toBe(10);

      const uploaded = readFileSync(filePath)
        .subarray(start!, start! + length)
        .toString();
      expect(uploaded).toBe("KLMNOPQRST");
    });

    it("should upload the whole file when no byte range is given", () => {
      const stream = createReadStream(filePath);
      stream.on("error", () => {});
      const { start } = stream as typeof stream & { start?: number };
      stream.destroy();

      expect(byteLength(stream)).toBe(contents.length);
      expect(start).toBeUndefined();
    });

    it("should read to EOF when only start is given", () => {
      const stream = createReadStream(filePath, { start: 10 });
      stream.on("error", () => {});
      const { start } = stream as typeof stream & { start?: number };
      stream.destroy();

      const length = byteLength(stream)!;
      expect(length).toBe(16);
      expect(start).toBe(10);

      const uploaded = readFileSync(filePath)
        .subarray(start!, start! + length)
        .toString();
      expect(uploaded).toBe("KLMNOPQRSTUVWXYZ");
    });

    it("should read from byte 0 when only end is given", () => {
      const stream = createReadStream(filePath, { end: 19 });
      stream.on("error", () => {});
      const { start } = stream as typeof stream & { start?: number };
      stream.destroy();

      const length = byteLength(stream)!;
      expect(length).toBe(20);
      expect(start).toBeUndefined();

      const uploaded = readFileSync(filePath).subarray(0, length).toString();
      expect(uploaded).toBe("ABCDEFGHIJKLMNOPQRST");
    });
  });

  describe("uploadDirectory", () => {
    let mockSend: any;
    let sendCalls: any[];

    function createMockClient() {
      sendCalls = [];
      mockSend = vi.fn().mockImplementation((command: any) => {
        sendCalls.push(command);
        return Promise.resolve({ ETag: '"mock-etag"', $metadata: {} });
      });
      return { send: mockSend, config: { maxAttempts: () => 3 } } as any;
    }

    it("should upload only root-level files when recursive is false", async () => {
      const tmpDir = await mkdtemp(join(tmpdir(), "tm-uploadDir-test-"));
      await writeFile(join(tmpDir, "file1.txt"), "hello");
      await writeFile(join(tmpDir, "file2.txt"), "world");
      await mkdir(join(tmpDir, "subdir"));
      await writeFile(join(tmpDir, "subdir", "nested1.txt"), "nested1");
      await writeFile(join(tmpDir, "subdir", "nested2.txt"), "nested2");

      try {
        const mockClient = createMockClient();
        const tm = new S3TransferManager({ s3: mockClient });

        const result = await tm.uploadDirectory({
          bucket: "test-bucket",
          source: tmpDir,
          recursive: false,
        });

        expect(result.objectsUploaded).toBe(2);
      } finally {
        await rm(tmpDir, { recursive: true });
      }
    });

    it("should upload all files including nested directories when recursive is true", async () => {
      const tmpDir = await mkdtemp(join(tmpdir(), "tm-uploadDir-test-"));
      await writeFile(join(tmpDir, "file1.txt"), "hello");
      await writeFile(join(tmpDir, "file2.txt"), "world");
      await mkdir(join(tmpDir, "subdir"));
      await writeFile(join(tmpDir, "subdir", "nested1.txt"), "nested1");
      await writeFile(join(tmpDir, "subdir", "nested2.txt"), "nested2");

      try {
        const mockClient = createMockClient();
        const tm = new S3TransferManager({ s3: mockClient });

        const result = await tm.uploadDirectory({
          bucket: "test-bucket",
          source: tmpDir,
          recursive: true,
        });

        expect(result.objectsUploaded).toBe(4);
      } finally {
        await rm(tmpDir, { recursive: true });
      }
    });

    it("should apply filter to skip files", async () => {
      const tmpDir = await mkdtemp(join(tmpdir(), "tm-uploadDir-test-"));
      await writeFile(join(tmpDir, "file1.txt"), "file to include 1");
      await writeFile(join(tmpDir, "file2.log"), "don't include this file");
      await writeFile(join(tmpDir, "file3.txt"), "file to include 2");
      try {
        const mockClient = createMockClient();
        const tm = new S3TransferManager({ s3: mockClient });

        const result = await tm.uploadDirectory({
          bucket: "test-bucket",
          source: tmpDir,
          filter: (filePath: string) => filePath.endsWith(".txt"),
        });

        expect(result.objectsUploaded).toBe(2);
      } finally {
        await rm(tmpDir, { recursive: true });
      }
    });

    it("should apply RegExp filter to skip files", async () => {
      const tmpDir = await mkdtemp(join(tmpdir(), "tm-uploadDir-test-"));
      await writeFile(join(tmpDir, "hello.txt"), "hello");
      await writeFile(join(tmpDir, "world.txt"), "world");
      await writeFile(join(tmpDir, "file123.txt"), "this is file123");
      await writeFile(join(tmpDir, "data-file.txt"), "this is a data file");
      try {
        const mockClient = createMockClient();
        const tm = new S3TransferManager({ s3: mockClient });

        const result = await tm.uploadDirectory({
          bucket: "test-bucket",
          source: tmpDir,
          filter: /\/[a-zA-Z]+\.txt$/,
        });

        expect(result.objectsUploaded).toBe(2);
      } finally {
        await rm(tmpDir, { recursive: true });
      }
    });

    it("should prepend s3Prefix to keys", async () => {
      const tmpDir = await mkdtemp(join(tmpdir(), "tm-uploadDir-test-"));
      await writeFile(join(tmpDir, "root.txt"), "root content");
      await mkdir(join(tmpDir, "subdir"));
      await writeFile(join(tmpDir, "subdir", "nested.txt"), "nested content");

      try {
        const mockClient = createMockClient();
        const tm = new S3TransferManager({ s3: mockClient });

        const result = await tm.uploadDirectory({
          bucket: "test-bucket",
          source: tmpDir,
          s3Prefix: "uploadAll-prefix",
          recursive: true,
        });

        expect(result.objectsUploaded).toBe(2);
        const keys = sendCalls.map((c: any) => c.input.Key);
        expect(keys).toContain("uploadAll-prefix/root.txt");
        expect(keys).toContain("uploadAll-prefix/subdir/nested.txt");
      } finally {
        await rm(tmpDir, { recursive: true });
      }
    });

    it("should terminate on failure with terminate policy", async () => {
      const tmpDir = await mkdtemp(join(tmpdir(), "tm-uploadDir-test-"));
      await writeFile(join(tmpDir, "file1.txt"), "content1");
      await writeFile(join(tmpDir, "file2.txt"), "content2");
      await writeFile(join(tmpDir, "file3.txt"), "content3");
      await writeFile(join(tmpDir, "file3.txt"), "content4");

      try {
        const mockClient = {
          send: vi.fn().mockRejectedValue(new Error("S3 error")),
          config: { maxAttempts: () => 3 },
        } as any;
        const tm = new S3TransferManager({ s3: mockClient });

        await expect(
          tm.uploadDirectory({
            bucket: "test-bucket",
            source: tmpDir,
            failurePolicy: "terminate" as CannedFailurePolicy,
          })
        ).rejects.toThrow("S3 error");

        expect(mockClient.send.mock.calls.length).toBeLessThanOrEqual(1);
      } finally {
        await rm(tmpDir, { recursive: true });
      }
    });

    it("should continue on failure with continue policy", async () => {
      const tmpDir = await mkdtemp(join(tmpdir(), "tm-test-"));
      await writeFile(join(tmpDir, "file1.txt"), "content1");
      await writeFile(join(tmpDir, "file2.txt"), "content2");

      try {
        let callCount = 0;
        const mockClient = {
          send: vi.fn().mockImplementation(() => {
            callCount++;
            if (callCount === 1) {
              return Promise.reject(new Error("S3 error"));
            }
            return Promise.resolve({ ETag: '"mock-etag"', $metadata: {} });
          }),
          config: { maxAttempts: () => 3 },
        } as any;
        const tm = new S3TransferManager({ s3: mockClient });

        const result = await tm.uploadDirectory({
          bucket: "test-bucket",
          source: tmpDir,
          failurePolicy: "continue" as CannedFailurePolicy,
        });

        expect(result.objectsFailed).toBe(1);
        expect(result.objectsUploaded).toBe(1);
      } finally {
        await rm(tmpDir, { recursive: true });
      }
    });

    it("should continue on transient errors and terminate on non-retryable errors with custom policy", async () => {
      const tmpDir = await mkdtemp(join(tmpdir(), "tm-uploadDir-test-"));
      await writeFile(join(tmpDir, "file1.txt"), "content1");
      await writeFile(join(tmpDir, "file2.txt"), "content2");
      await writeFile(join(tmpDir, "file3.txt"), "content3");
      await writeFile(join(tmpDir, "file4.txt"), "content4");

      try {
        let callCount = 0;
        const mockClient = {
          send: vi.fn().mockImplementation(() => {
            callCount++;
            if (callCount === 1) {
              const err = new Error("Request timed out");
              err.name = "TimeoutError";
              return Promise.reject(err);
            }
            if (callCount === 2) {
              return Promise.resolve({ ETag: '"mock-etag"', $metadata: {} });
            }
            if (callCount === 3) {
              const err = new Error("Service unavailable");
              err.name = "ServiceUnavailable";
              return Promise.reject(err);
            }
            return Promise.resolve({ ETag: '"mock-etag"', $metadata: {} });
          }),
          config: { maxAttempts: () => 3 },
        } as any;
        const tm = new S3TransferManager({ s3: mockClient });

        const customPolicy = async (context: any) => {
          const errorName = context.error?.name;
          if (
            errorName === "TimeoutError" ||
            errorName === "ServiceUnavailable" ||
            errorName === "ThrottlingException"
          ) {
            return "continue" as const;
          }
          return "terminate" as const;
        };

        const result = await tm.uploadDirectory({
          bucket: "test-bucket",
          source: tmpDir,
          failurePolicy: customPolicy,
          maxConcurrency: 1,
        });

        expect(result.objectsFailed).toBe(2);
        expect(result.objectsUploaded).toBe(2);
      } finally {
        await rm(tmpDir, { recursive: true });
      }
    });

    it("should terminate when custom policy encounters non-retryable error", async () => {
      const tmpDir = await mkdtemp(join(tmpdir(), "tm-uploadDir-test-"));
      await writeFile(join(tmpDir, "file1.txt"), "content1");
      await writeFile(join(tmpDir, "file2.txt"), "content2");
      await writeFile(join(tmpDir, "file3.txt"), "content3");
      await writeFile(join(tmpDir, "file4.txt"), "content4");
      await writeFile(join(tmpDir, "file5.txt"), "content5");

      try {
        let callCount = 0;
        const mockClient = {
          send: vi.fn().mockImplementation(() => {
            callCount++;
            if (callCount === 1) {
              return Promise.resolve({ ETag: '"mock-etag"', $metadata: {} });
            }
            if (callCount === 2) {
              return Promise.resolve({ ETag: '"mock-etag"', $metadata: {} });
            }
            if (callCount === 3) {
              const err = new Error("Access Denied");
              err.name = "AccessDenied";
              return Promise.reject(err);
            }
            return Promise.resolve({ ETag: '"mock-etag"', $metadata: {} });
          }),
          config: { maxAttempts: () => 3 },
        } as any;
        const tm = new S3TransferManager({ s3: mockClient });

        const customPolicy = async (context: any) => {
          const errorName = context.error?.name;
          if (
            errorName === "TimeoutError" ||
            errorName === "ServiceUnavailable" ||
            errorName === "ThrottlingException"
          ) {
            return "continue" as const;
          }
          return "terminate" as const;
        };

        await expect(
          tm.uploadDirectory({
            bucket: "test-bucket",
            source: tmpDir,
            failurePolicy: customPolicy,
            maxConcurrency: 1,
          })
        ).rejects.toThrow("Access Denied");

        // file1 and file2 succeeded, file3 failed with AccessDenied → terminate
        // file4 and file5 should not have been attempted
        expect(mockClient.send.mock.calls.length).toBeLessThanOrEqual(3);
      } finally {
        await rm(tmpDir, { recursive: true });
      }
    });

    it("should apply uploadObjectRequestModifier to override request fields", async () => {
      const tmpDir = await mkdtemp(join(tmpdir(), "tm-uploadDir-test-"));
      await writeFile(join(tmpDir, "file1.txt"), "content1");
      await writeFile(join(tmpDir, "file2.txt"), "content2");

      try {
        const mockClient = createMockClient();
        const tm = new S3TransferManager({ s3: mockClient });

        await tm.uploadDirectory({
          bucket: "test-bucket",
          source: tmpDir,
          uploadObjectRequestModifier: (req) => ({
            ...req,
            Bucket: "override-bucket",
          }),
        });

        for (const call of sendCalls) {
          expect(call.input.Bucket).toBe("override-bucket");
        }
      } finally {
        await rm(tmpDir, { recursive: true });
      }
    });

    it("should propagate exceptions thrown in uploadObjectRequestModifier", async () => {
      const tmpDir = await mkdtemp(join(tmpdir(), "tm-uploadDir-test-"));
      await writeFile(join(tmpDir, "file1.txt"), "content1");

      try {
        const mockClient = createMockClient();
        const tm = new S3TransferManager({ s3: mockClient });

        await expect(
          tm.uploadDirectory({
            bucket: "test-bucket",
            source: tmpDir,
            uploadObjectRequestModifier: () => {
              throw new Error("uploadObjectRequestModifier failed");
            },
          })
        ).rejects.toThrow("uploadObjectRequestModifier failed");

        expect(mockClient.send).not.toHaveBeenCalled();
      } finally {
        await rm(tmpDir, { recursive: true });
      }
    });

    it("should throw when source directory does not exist", async () => {
      const mockClient = createMockClient();
      const tm = new S3TransferManager({ s3: mockClient });

      await expect(
        tm.uploadDirectory({
          bucket: "test-bucket",
          source: "/nonexistent/path/abc123",
        })
      ).rejects.toThrow("Cannot access directory at");
    });

    it("should abort when transferOptions.abortSignal is triggered", async () => {
      const tmpDir = await mkdtemp(join(tmpdir(), "tm-uploadDir-test-"));
      await writeFile(join(tmpDir, "file.txt"), "content");

      try {
        const ac = new AbortController();
        ac.abort();

        const mockClient = createMockClient();
        const tm = new S3TransferManager({ s3: mockClient });

        await expect(
          tm.uploadDirectory(
            {
              bucket: "test-bucket",
              source: tmpDir,
            },
            { abortSignal: ac.signal }
          )
        ).rejects.toThrow("Transfer aborted");
      } finally {
        await rm(tmpDir, { recursive: true });
      }
    });

    it("should return zero counts for empty directory", async () => {
      const tmpDir = await mkdtemp(join(tmpdir(), "tm-uploadDir-test-"));

      try {
        const mockClient = createMockClient();
        const tm = new S3TransferManager({ s3: mockClient });

        const result = await tm.uploadDirectory({
          bucket: "test-bucket",
          source: tmpDir,
          recursive: true,
        });

        expect(result.objectsUploaded).toBe(0);
        expect(result.objectsFailed).toBe(0);
        expect(mockClient.send).not.toHaveBeenCalled();
      } finally {
        await rm(tmpDir, { recursive: true });
      }
    });

    describe("symbolic link cycles", () => {
      /**
       * A mock client that aborts the transfer after maxSends calls, so a
       * traversal that never ends fails fast instead of hanging the test.
       */
      function createGuardedClient(maxSends = 50) {
        const controller = new AbortController();
        const calls: any[] = [];
        const client = {
          send: vi.fn().mockImplementation((command: any) => {
            calls.push(command);
            if (calls.length >= maxSends) {
              controller.abort();
            }
            return Promise.resolve({ ETag: '"mock-etag"', $metadata: {} });
          }),
          config: { maxAttempts: () => 3 },
        } as any;
        return { client, calls, signal: controller.signal };
      }

      it("should reject when a link points at the source root", async () => {
        const tmpDir = await mkdtemp(join(tmpdir(), "tm-uploadDir-test-"));
        await writeFile(join(tmpDir, "a.txt"), "a");
        await mkdir(join(tmpDir, "sub"));
        await symlink(tmpDir, join(tmpDir, "sub", "loop"));

        try {
          const { client, calls, signal } = createGuardedClient();
          const tm = new S3TransferManager({ s3: client });

          await expect(
            tm.uploadDirectory(
              { bucket: "test-bucket", source: tmpDir, recursive: true, followSymbolicLinks: true },
              { abortSignal: signal }
            )
          ).rejects.toThrow(/Circular symbolic link detected/);
          expect(calls.length).toBeLessThanOrEqual(1);
        } finally {
          await rm(tmpDir, { recursive: true });
        }
      });

      it("should reject when a link points at an ancestor of the source", async () => {
        const tmpDir = await mkdtemp(join(tmpdir(), "tm-uploadDir-test-"));
        const src = join(tmpDir, "src");
        await mkdir(join(src, "sub"), { recursive: true });
        await writeFile(join(src, "a.txt"), "a");
        await symlink(tmpDir, join(src, "sub", "up"));

        try {
          const { client, calls, signal } = createGuardedClient();
          const tm = new S3TransferManager({ s3: client });

          await expect(
            tm.uploadDirectory(
              { bucket: "test-bucket", source: src, recursive: true, followSymbolicLinks: true },
              { abortSignal: signal }
            )
          ).rejects.toThrow(/Circular symbolic link detected/);
          expect(calls.length).toBeLessThanOrEqual(1);
        } finally {
          await rm(tmpDir, { recursive: true });
        }
      });

      it("should reject a cycle that runs through several followed links", async () => {
        const tmpDir = await mkdtemp(join(tmpdir(), "tm-uploadDir-test-"));
        const root = join(tmpDir, "root");
        const o1 = join(tmpDir, "o1");
        const o2 = join(tmpDir, "o2");
        await mkdir(root);
        await mkdir(o1);
        await mkdir(o2);
        await writeFile(join(o1, "f.txt"), "f");
        await symlink(o1, join(root, "l"));
        await symlink(o2, join(o1, "l"));
        await symlink(o1, join(o2, "l"));

        try {
          const { client, calls, signal } = createGuardedClient();
          const tm = new S3TransferManager({ s3: client });

          await expect(
            tm.uploadDirectory(
              { bucket: "test-bucket", source: root, recursive: true, followSymbolicLinks: true },
              { abortSignal: signal }
            )
          ).rejects.toThrow(/Circular symbolic link detected/);
          expect(calls.length).toBeLessThanOrEqual(1);
        } finally {
          await rm(tmpDir, { recursive: true });
        }
      });

      it("should follow a link to a directory outside the source once", async () => {
        const tmpDir = await mkdtemp(join(tmpdir(), "tm-uploadDir-test-"));
        const root = join(tmpDir, "root");
        const outside = join(tmpDir, "outside");
        await mkdir(root);
        await mkdir(outside);
        await writeFile(join(root, "c.txt"), "c");
        await writeFile(join(outside, "o.txt"), "o");
        await symlink(outside, join(root, "side"));

        try {
          const { client, calls, signal } = createGuardedClient();
          const tm = new S3TransferManager({ s3: client });

          const result = await tm.uploadDirectory(
            { bucket: "test-bucket", source: root, recursive: true, followSymbolicLinks: true },
            { abortSignal: signal }
          );

          expect(result.objectsUploaded).toBe(2);
          const keys = calls.map((c: any) => c.input.Key).sort();
          expect(keys).toEqual(["../outside/o.txt", "c.txt"]);
        } finally {
          await rm(tmpDir, { recursive: true });
        }
      });

      it("should skip a looping link when followSymbolicLinks is false", async () => {
        const tmpDir = await mkdtemp(join(tmpdir(), "tm-uploadDir-test-"));
        await writeFile(join(tmpDir, "a.txt"), "a");
        await mkdir(join(tmpDir, "sub"));
        await writeFile(join(tmpDir, "sub", "b.txt"), "b");
        await symlink(tmpDir, join(tmpDir, "sub", "loop"));

        try {
          const { client, calls, signal } = createGuardedClient();
          const tm = new S3TransferManager({ s3: client });

          const result = await tm.uploadDirectory(
            { bucket: "test-bucket", source: tmpDir, recursive: true },
            { abortSignal: signal }
          );

          expect(result.objectsUploaded).toBe(2);
          const keys = calls.map((c: any) => c.input.Key).sort();
          expect(keys).toEqual(["a.txt", "sub/b.txt"]);
        } finally {
          await rm(tmpDir, { recursive: true });
        }
      });

      it("should keep keys relative to a source given through a symlink", async () => {
        const tmpDir = await mkdtemp(join(tmpdir(), "tm-uploadDir-test-"));
        const realRoot = join(tmpDir, "realRoot");
        const alias = join(tmpDir, "alias");
        await mkdir(join(realRoot, "sub"), { recursive: true });
        await writeFile(join(realRoot, "a.txt"), "a");
        await writeFile(join(realRoot, "sub", "b.txt"), "b");
        await symlink(realRoot, alias);

        try {
          const { client, calls, signal } = createGuardedClient();
          const tm = new S3TransferManager({ s3: client });

          const result = await tm.uploadDirectory(
            { bucket: "test-bucket", source: alias, recursive: true, followSymbolicLinks: true },
            { abortSignal: signal }
          );

          expect(result.objectsUploaded).toBe(2);
          const keys = calls.map((c: any) => c.input.Key).sort();
          expect(keys).toEqual(["a.txt", "sub/b.txt"]);

          await symlink(realRoot, join(realRoot, "sub", "loop"));
          const guarded = createGuardedClient();
          const tm2 = new S3TransferManager({ s3: guarded.client });
          await expect(
            tm2.uploadDirectory(
              { bucket: "test-bucket", source: alias, recursive: true, followSymbolicLinks: true },
              { abortSignal: guarded.signal }
            )
          ).rejects.toThrow(/Circular symbolic link detected/);
          expect(guarded.calls.length).toBeLessThanOrEqual(2);
        } finally {
          await rm(tmpDir, { recursive: true });
        }
      });
    });
  });

  /**
   * Conformance tests derived from the shared S3 Transfer Manager spec:
   * AwsDrSeps .../s3-transfer-manager/test-cases/download-directory.json
   *
   * Each test mirrors one scenario from that file: it seeds the objects the
   * ListObjectsV2 mock returns, lets GetObject return a correctly-sized body,
   * and asserts the resulting objectsDownloaded/objectsFailed and on-disk files.
   *
   * Note on local paths: the spec's case 2 states s3Prefix is NOT stripped
   * ("full key is preserved"), which is what this implementation does. A couple
   * of the spec's older cases still show prefix-stripped expectedFiles; those
   * assertions here follow the authoritative full-key behavior and are called
   * out inline.
   */
  describe("downloadDirectory (download-directory.json conformance)", () => {
    let tmpDir: string;
    let sendCalls: any[];

    /**
     * Mock S3 client for directory downloads.
     * - ListObjectsV2Command → returns { Contents } from the provided objects.
     * - GetObjectCommand → returns a single-part body sized per `sizeByKey`, or
     *   rejects with the mapped error when `errorByKey` has an entry.
     */
    function createMockClient(
      objects: Array<{ key: string; size: number }>,
      errorByKey: Record<string, { status: number; name: string }> = {}
    ) {
      sendCalls = [];
      const sizeByKey = new Map(objects.map((o) => [o.key, o.size]));
      const mockSend = vi.fn().mockImplementation((command: any) => {
        sendCalls.push(command);
        const name = command.constructor.name;
        if (name === "ListObjectsV2Command") {
          return Promise.resolve({
            Contents: objects.map((o) => ({ Key: o.key, Size: o.size })),
            IsTruncated: false,
            $metadata: {},
          });
        }
        // GetObjectCommand
        const key = command.input.Key as string;
        const err = errorByKey[key];
        if (err) {
          return Promise.reject(
            Object.assign(new Error(err.name), { name: err.name, $metadata: { httpStatusCode: err.status } })
          );
        }
        const size = sizeByKey.get(key) ?? 0;
        return Promise.resolve({
          Body: Readable.from(Buffer.alloc(size, 1)),
          ContentLength: size,
          ContentRange: `bytes 0-${Math.max(size - 1, 0)}/${size}`,
          PartsCount: 1,
          ETag: '"mock-etag"',
          $metadata: { httpStatusCode: 200 },
        });
      });
      return { send: mockSend, config: { maxAttempts: () => 3 } } as any;
    }

    const listCalls = () => sendCalls.filter((c: any) => c.constructor.name === "ListObjectsV2Command");
    const getCalls = () => sendCalls.filter((c: any) => c.constructor.name === "GetObjectCommand");

    beforeEach(async () => {
      tmpDir = await mkdtemp(join(tmpdir(), "tm-downloadDir-conf-"));
    });

    afterEach(async () => {
      await rm(tmpDir, { recursive: true, force: true });
    });

    it("downloads every listed object to the destination", async () => {
      const objects = [
        { key: "photo1.jpg", size: 2048576 },
        { key: "photo2.jpg", size: 1048576 },
        { key: "readme.txt", size: 1024 },
      ];
      const destination = join(tmpDir, "downloads");
      const mockClient = createMockClient(objects);
      const tm = new S3TransferManager({
        s3: mockClient,
        targetPartSizeBytes: 8388608,
        multipartDownloadType: "PART",
        maxConcurrentDownloads: 10,
      });

      const result = await tm.downloadDirectory({ bucket: "example-bucket", destination });

      expect(result.objectsDownloaded).toBe(3);
      expect(result.objectsFailed).toBe(0);
      expect((await stat(join(destination, "photo1.jpg"))).size).toBe(2048576);
      expect((await stat(join(destination, "photo2.jpg"))).size).toBe(1048576);
      expect((await stat(join(destination, "readme.txt"))).size).toBe(1024);
    });

    it("preserves the full key in the local path (prefix not stripped)", async () => {
      const objects = [
        { key: "photos/2023/jan/photo1.jpg", size: 1048576 },
        { key: "photos/2023/jan/photo2.jpg", size: 1048576 },
        { key: "photos/readme.txt", size: 1024 },
      ];
      const destination = join(tmpDir, "downloads");
      const mockClient = createMockClient(objects);
      const tm = new S3TransferManager({ s3: mockClient });

      const result = await tm.downloadDirectory({ bucket: "example-bucket", destination, s3Prefix: "photos/" });

      expect(result.objectsDownloaded).toBe(3);
      expect(result.objectsFailed).toBe(0);
      expect(listCalls()[0].input.Prefix).toBe("photos/");
      expect((await stat(join(destination, "photos/2023/jan/photo1.jpg"))).size).toBe(1048576);
      expect((await stat(join(destination, "photos/2023/jan/photo2.jpg"))).size).toBe(1048576);
      expect((await stat(join(destination, "photos/readme.txt"))).size).toBe(1024);
    });

    it("with filter callback: only downloads matching objects", async () => {
      const objects = [
        { key: "mixed/image.jpg", size: 1048576 },
        { key: "mixed/document.txt", size: 2048 },
      ];
      const destination = join(tmpDir, "downloads");
      const mockClient = createMockClient(objects);
      const tm = new S3TransferManager({ s3: mockClient });

      const result = await tm.downloadDirectory({
        bucket: "example-bucket",
        destination,
        s3Prefix: "mixed/",
        filter: (object) => object.Key!.endsWith(".jpg"),
      });

      expect(result.objectsDownloaded).toBe(1);
      expect(result.objectsFailed).toBe(0);
      expect(existsSync(join(destination, "mixed/image.jpg"))).toBe(true);
      expect(existsSync(join(destination, "mixed/document.txt"))).toBe(false);
    });

    it("with filter RegExp: only downloads objects whose key matches", async () => {
      const objects = [
        { key: "mixed/image.jpg", size: 1048576 },
        { key: "mixed/document.txt", size: 2048 },
        { key: "mixed/image2.jpg2", size: 1048576 },
      ];
      const destination = join(tmpDir, "downloads");
      const mockClient = createMockClient(objects);
      const tm = new S3TransferManager({ s3: mockClient });

      const result = await tm.downloadDirectory({
        bucket: "example-bucket",
        destination,
        s3Prefix: "mixed/",
        filter: /\.jpg$/,
      });

      expect(result.objectsDownloaded).toBe(1);
      expect(result.objectsFailed).toBe(0);
      expect(existsSync(join(destination, "mixed/image.jpg"))).toBe(true);
      expect(existsSync(join(destination, "mixed/document.txt"))).toBe(false);
      expect(existsSync(join(destination, "mixed/image2.jpg2"))).toBe(false);
    });

    it("with a global filter RegExp: matches every key (no lastIndex carryover)", async () => {
      const objects = [
        { key: "logs/a.log", size: 10 },
        { key: "logs/b.log", size: 20 },
        { key: "logs/c.log", size: 30 },
      ];
      const destination = join(tmpDir, "downloads");
      const mockClient = createMockClient(objects);
      const tm = new S3TransferManager({ s3: mockClient });

      const result = await tm.downloadDirectory({
        bucket: "example-bucket",
        destination,
        s3Prefix: "logs/",
        filter: /\.log$/g,
      });
      expect(result.objectsDownloaded).toBe(3);
      expect(result.objectsFailed).toBe(0);
      expect(
        getCalls()
          .map((c: any) => c.input.Key)
          .sort()
      ).toEqual(["logs/a.log", "logs/b.log", "logs/c.log"]);
    });

    it("skip folder objects, zero-byte keys ending in / are not downloaded", async () => {
      const objects = [
        { key: "data/folder1/", size: 0 },
        { key: "data/file1.txt", size: 1024 },
        { key: "data/folder2/", size: 0 },
      ];
      const destination = join(tmpDir, "downloads");
      const mockClient = createMockClient(objects);
      const tm = new S3TransferManager({ s3: mockClient, targetPartSizeBytes: 8388608, multipartDownloadType: "PART" });

      const result = await tm.downloadDirectory({ bucket: "example-bucket", destination, s3Prefix: "data/" });

      expect(result.objectsDownloaded).toBe(1);
      expect(result.objectsFailed).toBe(0);
      expect(existsSync(join(destination, "data/file1.txt"))).toBe(true);
      // Only the file was fetched; folder placeholders were skipped.
      expect(getCalls().map((c: any) => c.input.Key)).toEqual(["data/file1.txt"]);
    });

    it("path traversal (../../../etc/passwd) is rejected", async () => {
      const objects = [
        { key: "../../../etc/passwd", size: 1024 },
        { key: "safe-file.txt", size: 2048 },
      ];
      const destination = join(tmpDir, "downloads");
      const mockClient = createMockClient(objects);
      const tm = new S3TransferManager({ s3: mockClient });

      const failures: Array<{ key: unknown; message: string }> = [];
      const result = await tm.downloadDirectory({
        bucket: "example-bucket",
        destination,
        failurePolicy: async (context) => {
          failures.push({
            key: (context.objectRequest as any).Key,
            message: (context.error as Error).message,
          });
          return "continue";
        },
      });

      expect(result.objectsDownloaded).toBe(1);
      expect(result.objectsFailed).toBe(1);

      // Exactly one object was rejected, and it was the traversal key — rejected
      // for path traversal, before any download to disk.
      expect(failures).toHaveLength(1);
      expect(failures[0].key).toBe("../../../etc/passwd");
      expect(failures[0].message).toMatch(/traversal/i);

      expect(existsSync(join(destination, "safe-file.txt"))).toBe(true);
    });

    it("path traversal with a single relative parent (../2023/Jan/1.png) is rejected", async () => {
      const objects = [
        { key: "../2023/Jan/1.png", size: 1024 },
        { key: "safe-file.txt", size: 2048 },
      ];
      const destination = join(tmpDir, "downloads");
      const mockClient = createMockClient(objects);
      const tm = new S3TransferManager({ s3: mockClient });

      const result = await tm.downloadDirectory({
        bucket: "example-bucket",
        destination,
        failurePolicy: "continue" as CannedFailurePolicy,
      });

      expect(result.objectsDownloaded).toBe(1);
      expect(result.objectsFailed).toBe(1);
      expect(existsSync(join(destination, "safe-file.txt"))).toBe(true);
    });

    it("complex multi-level traversal (foo/../2023/../../Jan/1.png) is rejected", async () => {
      const objects = [
        { key: "foo/../2023/../../Jan/1.png", size: 1024 },
        { key: "normal/file.txt", size: 512 },
      ];
      const destination = join(tmpDir, "downloads");
      const mockClient = createMockClient(objects);
      const tm = new S3TransferManager({ s3: mockClient });

      const result = await tm.downloadDirectory({
        bucket: "example-bucket",
        destination,
        failurePolicy: "continue" as CannedFailurePolicy,
      });

      expect(result.objectsDownloaded).toBe(1);
      expect(result.objectsFailed).toBe(1);
      expect(existsSync(join(destination, "normal/file.txt"))).toBe(true);
    });

    it("descendant symlink escaping the destination is rejected (linked/escaped.txt)", async () => {
      // Set up: destination/linked -> outsideDirectory (a real symlink whose
      // target is outside the destination). deriveLocalPath's lexical check
      // passes for "linked/escaped.txt" (it looks contained), so this exercises
      // the canonical (realpath) check in createLocalParentDirectories.
      const destination = join(tmpDir, "downloads");
      const outsideDirectory = join(tmpDir, "outside");
      await mkdir(destination, { recursive: true });
      await mkdir(outsideDirectory, { recursive: true });
      await symlink(outsideDirectory, join(destination, "linked"));

      const objects = [
        { key: "linked/escaped.txt", size: 1024 },
        { key: "safe-file.txt", size: 2048 },
      ];
      const mockClient = createMockClient(objects);
      const tm = new S3TransferManager({ s3: mockClient });

      const failures: Array<{ key: unknown; message: string }> = [];
      const result = await tm.downloadDirectory({
        bucket: "example-bucket",
        destination,
        failurePolicy: async (context) => {
          failures.push({
            key: (context.objectRequest as any).Key,
            message: (context.error as Error).message,
          });
          return "continue";
        },
      });

      // The escaping object failed; the safe one succeeded.
      expect(result.objectsFailed).toBe(1);
      expect(result.objectsDownloaded).toBe(1);
      expect(failures).toHaveLength(1);
      expect(failures[0].key).toBe("linked/escaped.txt");
      expect(failures[0].message).toMatch(/symbolic link/i);

      // The file was NOT written through the symlink to the outside directory.
      expect(existsSync(join(outsideDirectory, "escaped.txt"))).toBe(false);
      expect(existsSync(join(destination, "safe-file.txt"))).toBe(true);
    });

    it("should reject maxConcurrency of 0 before sending S3 request", async () => {
      // Empty listing so the test never hangs even if validation regressed.
      const destination = join(tmpDir, "downloads");
      const mockClient = createMockClient([]);
      const tm = new S3TransferManager({ s3: mockClient });

      await expect(tm.downloadDirectory({ bucket: "example-bucket", destination, maxConcurrency: 0 })).rejects.toThrow(
        /maxConcurrency must be a positive integer/
      );

      // Rejected before making any S3 request (validation precedes listing).
      expect(listCalls()).toHaveLength(0);
      expect(getCalls()).toHaveLength(0);
    });

    it("user abort should rejects with AbortError instead of resolving", async () => {
      const destination = join(tmpDir, "downloads");
      const controller = new AbortController();
      let signalGetObjectStarted!: () => void;
      const getObjectStarted = new Promise<void>((resolve) => {
        signalGetObjectStarted = resolve;
      });

      // Abort-aware mock: ListObjectsV2 returns one object; GetObject stays
      // pending until its abortSignal fires, then rejects with an AbortError.
      const mockSend = vi.fn().mockImplementation((command: any, options: any) => {
        const name = command.constructor.name;
        if (name === "ListObjectsV2Command") {
          return Promise.resolve({
            Contents: [{ Key: "file1.txt", Size: 1024 }],
            IsTruncated: false,
            $metadata: {},
          });
        }
        // GetObjectCommand: never resolves; rejects only when aborted.
        return new Promise((_resolve, reject) => {
          const signal = options?.abortSignal as AbortSignal | undefined;
          const onAbort = () => reject(Object.assign(new Error("Aborted"), { name: "AbortError" }));
          if (signal?.aborted) {
            onAbort();
            return;
          }
          signal?.addEventListener("abort", onAbort, { once: true });
          signalGetObjectStarted();
        });
      });
      const mockClient = { send: mockSend, config: { maxAttempts: () => 3 } } as any;
      const tm = new S3TransferManager({ s3: mockClient });

      const download = tm.downloadDirectory(
        { bucket: "example-bucket", destination },
        { abortSignal: controller.signal }
      );

      await getObjectStarted;
      controller.abort();

      await expect(download).rejects.toMatchObject({ name: "AbortError" });
    });

    it("verify continue policy, a failed object does not stop the rest", async () => {
      const objects = [
        { key: "file1.txt", size: 1024 },
        { key: "file2.txt", size: 2048 },
      ];
      const destination = join(tmpDir, "downloads");
      const mockClient = createMockClient(objects, {
        "file1.txt": { status: 404, name: "NoSuchKey" },
      });
      const tm = new S3TransferManager({ s3: mockClient });

      const result = await tm.downloadDirectory({
        bucket: "example-bucket",
        destination,
        failurePolicy: "continue" as CannedFailurePolicy,
        maxConcurrency: 10,
      });

      expect(result.objectsDownloaded).toBe(1);
      expect(result.objectsFailed).toBe(1);
      expect(existsSync(join(destination, "file2.txt"))).toBe(true);
      expect(existsSync(join(destination, "file1.txt"))).toBe(false);
    });

    it("verify default terminate policy, operation stops and throws after the first failure", async () => {
      const objects = [
        { key: "file1.txt", size: 1024 },
        { key: "file2.txt", size: 2048 },
      ];
      const destination = join(tmpDir, "downloads");
      const mockClient = createMockClient(objects, {
        "file1.txt": { status: 404, name: "NoSuchKey" },
      });
      const tm = new S3TransferManager({ s3: mockClient });

      await expect(tm.downloadDirectory({ bucket: "example-bucket", destination, maxConcurrency: 1 })).rejects.toThrow(
        "NoSuchKey"
      );
    });

    it("S3 directory bucket: downloads objects including nested keys", async () => {
      const objects = [
        { key: "report.pdf", size: 1048576 },
        { key: "data/metrics.csv", size: 2048576 },
      ];
      const destination = join(tmpDir, "downloads");
      const mockClient = createMockClient(objects);
      const tm = new S3TransferManager({
        s3: mockClient,
        targetPartSizeBytes: 8388608,
        multipartDownloadType: "PART",
        maxConcurrentDownloads: 10,
      });

      const result = await tm.downloadDirectory({
        bucket: "example-directory-bucket--use1-az1--x-s3",
        destination,
      });

      expect(result.objectsDownloaded).toBe(2);
      expect(result.objectsFailed).toBe(0);
      expect((await stat(join(destination, "report.pdf"))).size).toBe(1048576);
      expect((await stat(join(destination, "data/metrics.csv"))).size).toBe(2048576);
    });
  });

  describe("S3 directory buckets (upload-single-object, download-single-object, upload-directory conformance)", () => {
    const Bucket = "example-directory-bucket--use1-az1--x-s3";
    let tmpDir: string;
    let sendCalls: any[];

    function createMockClient() {
      sendCalls = [];
      const send = vi.fn().mockImplementation((command: any) => {
        sendCalls.push(command);
        if (command.constructor.name === "GetObjectCommand") {
          return Promise.resolve({
            Body: Readable.from(Buffer.alloc(5242880, 1)),
            ContentLength: 5242880,
            ContentRange: "bytes 0-5242879/5242880",
            PartsCount: 1,
            ETag: '"dir789abc"',
            $metadata: { httpStatusCode: 200 },
          });
        }
        if (command.constructor.name === "CreateMultipartUploadCommand") {
          return Promise.resolve({ UploadId: "dir-upload-id", $metadata: { httpStatusCode: 200 } });
        }
        if (command.constructor.name === "UploadPartCommand") {
          return Promise.resolve({
            ETag: `"dir-etag-${command.input.PartNumber}"`,
            ChecksumCRC32: "abc123==",
            $metadata: { httpStatusCode: 200 },
          });
        }
        return Promise.resolve({ ETag: '"dir789abc"', $metadata: { httpStatusCode: 200 } });
      });
      return { send, config: { maxAttempts: () => 3 } } as any;
    }

    const commandNames = () => sendCalls.map((c: any) => c.constructor.name);

    beforeEach(async () => {
      tmpDir = await mkdtemp(join(tmpdir(), "tm-directory-bucket-"));
    });

    afterEach(async () => {
      await rm(tmpDir, { recursive: true, force: true });
    });

    it("uploads a single object below the multipart threshold with one PutObject", async () => {
      const source = join(tmpDir, "document.pdf");
      await writeFile(source, Buffer.alloc(5242880, 1));
      const tm = new S3TransferManager({
        s3: createMockClient(),
        targetPartSizeBytes: 8388608,
        multipartUploadThresholdBytes: 16777216,
        maxConcurrentUploads: 10,
      });

      await tm.upload({ Bucket, Key: "document.pdf", Body: createReadStream(source) });

      expect(commandNames()).toEqual(["PutObjectCommand"]);
      expect(sendCalls[0].input).toMatchObject({ Bucket, Key: "document.pdf" });
    });

    it("uploads a single object above the multipart threshold with a multipart upload", async () => {
      const source = join(tmpDir, "large-file.bin");
      await writeFile(source, Buffer.alloc(20971520, 1));
      const tm = new S3TransferManager({
        s3: createMockClient(),
        targetPartSizeBytes: 8388608,
        multipartUploadThresholdBytes: 16777216,
        maxConcurrentUploads: 10,
        workerThreadCount: 8,
      });

      await tm.upload({ Bucket, Key: "large-file.bin", Body: createReadStream(source) });

      const uploadParts = sendCalls.filter((c: any) => c.constructor.name === "UploadPartCommand");
      const complete = sendCalls.find((c: any) => c.constructor.name === "CompleteMultipartUploadCommand");
      expect(commandNames()[0]).toBe("CreateMultipartUploadCommand");
      expect(commandNames().at(-1)).toBe("CompleteMultipartUploadCommand");
      expect(uploadParts.map((c: any) => c.input.PartNumber).sort()).toEqual([1, 2, 3]);
      expect(sendCalls.map((c: any) => c.input.Bucket)).toEqual(Array(5).fill(Bucket));
      expect(complete.input).toMatchObject({ Key: "large-file.bin", UploadId: "dir-upload-id" });
      expect(complete.input.MultipartUpload.Parts.map((p: any) => [p.PartNumber, p.ETag])).toEqual([
        [1, '"dir-etag-1"'],
        [2, '"dir-etag-2"'],
        [3, '"dir-etag-3"'],
      ]);
    });

    it("downloads a single object to a file with one GetObject", async () => {
      const destination = join(tmpDir, "document.pdf");
      const tm = new S3TransferManager({
        s3: createMockClient(),
        targetPartSizeBytes: 8388608,
        multipartDownloadType: "PART",
        maxConcurrentDownloads: 10,
      });

      const response = await tm.downloadToFile({ Bucket, Key: "document.pdf", destination });

      expect(commandNames()).toEqual(["GetObjectCommand"]);
      expect(sendCalls[0].input).toMatchObject({ Bucket, Key: "document.pdf" });
      expect(response.bytesWritten).toBe(5242880);
      expect((await stat(destination)).size).toBe(5242880);
    });

    it("uploads a directory recursively, including nested keys", async () => {
      const source = join(tmpDir, "docs");
      await mkdir(join(source, "data"), { recursive: true });
      await writeFile(join(source, "report.pdf"), Buffer.alloc(1048576, 1));
      await writeFile(join(source, "data", "metrics.csv"), Buffer.alloc(2048576, 1));
      const tm = new S3TransferManager({
        s3: createMockClient(),
        targetPartSizeBytes: 8388608,
        multipartUploadThresholdBytes: 16777216,
        maxConcurrentUploads: 10,
      });

      const result = await tm.uploadDirectory({ bucket: Bucket, source, recursive: true, followSymbolicLinks: false });

      expect(result).toMatchObject({ objectsUploaded: 2, objectsFailed: 0 });
      expect(commandNames()).toEqual(["PutObjectCommand", "PutObjectCommand"]);
      expect(sendCalls.map((c: any) => c.input.Bucket)).toEqual([Bucket, Bucket]);
      expect(sendCalls.map((c: any) => c.input.Key).sort()).toEqual(["data/metrics.csv", "report.pdf"]);
    });
  });

  describe("PART downloads of objects with unequal part sizes", () => {
    let tmpDir: string;

    // Each part has its own byte value, so a part placed at the wrong offset changes the object.
    const createObject = (sizes: number[]) => {
      const parts = sizes.map((size, i) => Buffer.alloc(size, 0x41 + i));
      return { parts, body: Buffer.concat(parts) };
    };

    // Answers part requests with each part's real ContentRange. `delays` makes later parts finish first.
    const createClient = (
      parts: Buffer[],
      { delays = [] as number[], badRange = {} as Record<number, string> } = {}
    ) => {
      const total = parts.reduce((sum, part) => sum + part.length, 0);
      const starts = parts.map((_, i) => parts.slice(0, i).reduce((sum, part) => sum + part.length, 0));
      const send = vi.fn(async (command: any) => {
        const partNumber = command.input.PartNumber ?? 1;
        const index = partNumber - 1;
        await new Promise((resolve) => setTimeout(resolve, delays[index] ?? 0));
        const start = starts[index];
        return {
          Body: Readable.from(parts[index]),
          ContentLength: parts[index].length,
          ContentRange: badRange[partNumber] ?? `bytes ${start}-${start + parts[index].length - 1}/${total}`,
          PartsCount: parts.length,
          ETag: '"etag"',
          $metadata: { httpStatusCode: 206 },
        };
      });
      return { send, config: { maxAttempts: () => 3 } } as any;
    };

    beforeEach(async () => {
      tmpDir = await mkdtemp(join(tmpdir(), "tm-unequal-parts-"));
    });

    afterEach(async () => {
      await rm(tmpDir, { recursive: true, force: true });
    });

    const cases = [
      { name: "a smaller middle part", sizes: [2048, 1024, 3072] },
      { name: "the largest part in the middle", sizes: [2048, 9216, 1024, 4096] },
    ];

    for (const { name, sizes } of cases) {
      it(`streams an object with ${name}, with later parts finishing first`, async () => {
        const { parts, body } = createObject(sizes);
        const tm = new S3TransferManager({
          s3: createClient(parts, { delays: sizes.map((_, i) => (sizes.length - i) * 5) }),
          workerThreadCount: 1,
          multipartDownloadType: "PART",
        });

        const download = await tm.download({ Bucket: "test-bucket", Key: "unequal" });

        expect(Buffer.from(await download.Body!.transformToByteArray()).equals(body)).toBe(true);
      });

      it(`downloads an object with ${name} to a file, with later parts finishing first`, async () => {
        const { parts, body } = createObject(sizes);
        const destination = join(tmpDir, "unequal.bin");
        const tm = new S3TransferManager({
          s3: createClient(parts, { delays: sizes.map((_, i) => (sizes.length - i) * 5) }),
          workerThreadCount: 1,
          multipartDownloadType: "PART",
        });

        const transferred: number[] = [];

        await tm.downloadToFile(
          { Bucket: "test-bucket", Key: "unequal", destination },
          { eventListeners: { bytesTransferred: [({ snapshot }) => transferred.push(snapshot.transferredBytes)] } }
        );

        expect((await readFile(destination)).equals(body)).toBe(true);
        expect(transferred).toHaveLength(sizes.length);
        expect(transferred.at(-1)).toBe(body.length);
      });
    }

    it("fails a stream download when a part doesn't start where the previous part ended", async () => {
      const { parts } = createObject([2048, 1024, 3072]);
      const tm = new S3TransferManager({
        s3: createClient(parts, { badRange: { 3: "bytes 3000-6143/6144" } }),
        workerThreadCount: 1,
        multipartDownloadType: "PART",
      });

      await expect(
        tm.download({ Bucket: "test-bucket", Key: "unequal" }).then((d) => d.Body!.transformToByteArray())
      ).rejects.toThrow("Expected part 3 to start at 3072 but got 3000");
    });

    it("fails a file download when the last part doesn't reach the end of the object", async () => {
      const { parts } = createObject([2048, 1024, 3072]);
      const tm = new S3TransferManager({
        s3: createClient(parts, { badRange: { 3: "bytes 3072-6000/6144" } }),
        workerThreadCount: 1,
        multipartDownloadType: "PART",
      });

      await expect(
        tm.downloadToFile({ Bucket: "test-bucket", Key: "unequal", destination: join(tmpDir, "bad.bin") })
      ).rejects.toThrow("Expected part 3 to end at 6143 but got 6000");
    });
  });

  describe("O_DIRECT for downloadToFile", () => {
    const GiB = 1024 * 1024 * 1024;
    const MiB = 1024 * 1024;

    describe("useODirectFor()", () => {
      const cases: Array<{ name: string; config: Record<string, unknown>; totalSize: number; expected: boolean }> = [
        { name: "unset, RANGE, 1 GiB", config: { multipartDownloadType: "RANGE" }, totalSize: GiB, expected: true },
        {
          name: "unset, RANGE, below 1 GiB",
          config: { multipartDownloadType: "RANGE" },
          totalSize: GiB - 1,
          expected: false,
        },
        { name: "unset, PART, 1 GiB", config: { multipartDownloadType: "PART" }, totalSize: GiB, expected: false },
        {
          name: "unset, RANGE, 1 GiB, part size not a multiple of 4096",
          config: { multipartDownloadType: "RANGE", targetPartSizeBytes: 8 * MiB + 1 },
          totalSize: GiB,
          expected: false,
        },
        {
          name: "unset, RANGE, 1 GiB, one worker thread",
          config: { multipartDownloadType: "RANGE", workerThreadCount: 1 },
          totalSize: GiB,
          expected: false,
        },
        {
          name: "true, RANGE, small object",
          config: { multipartDownloadType: "RANGE", useODirect: true },
          totalSize: 1,
          expected: true,
        },
        {
          name: "true, one worker thread",
          config: { multipartDownloadType: "RANGE", useODirect: true, workerThreadCount: 1 },
          totalSize: GiB,
          expected: false,
        },
        {
          name: "false, RANGE, 1 GiB",
          config: { multipartDownloadType: "RANGE", useODirect: false },
          totalSize: GiB,
          expected: false,
        },
      ];

      for (const { name, config, totalSize, expected } of cases) {
        it(`returns ${expected} for useODirect ${name}`, () => {
          const logger = { trace() {}, debug() {}, info() {}, warn() {}, error() {} };
          const tm = new S3TransferManager({ workerThreadCount: 5, logger, ...config }) as any;

          expect(tm.useODirectFor(totalSize)).toBe(expected);
        });
      }
    });

    describe("warnings when useODirect is true but can't be used", () => {
      const createLogger = () => ({ trace: vi.fn(), debug: vi.fn(), info: vi.fn(), warn: vi.fn(), error: vi.fn() });

      it("warns without worker threads", () => {
        const logger = createLogger();

        new S3TransferManager({ useODirect: true, workerThreadCount: 1, logger });

        expect(logger.warn).toHaveBeenCalledWith("useODirect is ignored without worker threads.");
      });

      it("warns for PART downloads", () => {
        const logger = createLogger();

        new S3TransferManager({ useODirect: true, workerThreadCount: 5, multipartDownloadType: "PART", logger });

        expect(logger.warn).toHaveBeenCalledWith("useODirect only applies to RANGE downloads.");
      });

      it("warns when targetPartSizeBytes isn't a multiple of 4096", () => {
        const logger = createLogger();

        new S3TransferManager({
          useODirect: true,
          workerThreadCount: 5,
          multipartDownloadType: "RANGE",
          targetPartSizeBytes: 8 * MiB + 1,
          logger,
        });

        expect(logger.warn).toHaveBeenCalledWith("useODirect needs targetPartSizeBytes to be a multiple of 4096.");
      });

      for (const useODirect of [true, undefined]) {
        it(`doesn't warn with useODirect ${useODirect} and valid settings`, () => {
          const logger = createLogger();

          new S3TransferManager({ useODirect, workerThreadCount: 5, multipartDownloadType: "RANGE", logger });

          expect(logger.warn).not.toHaveBeenCalled();
        });
      }

      it("doesn't warn with useODirect unset and settings O_DIRECT can't use", () => {
        const logger = createLogger();

        new S3TransferManager({ workerThreadCount: 1, targetPartSizeBytes: 8 * MiB + 1, logger });

        expect(logger.warn).not.toHaveBeenCalled();
      });
    });

    describe("per-part flag sent to the workers", () => {
      let tmpDir: string;

      beforeEach(async () => {
        tmpDir = await mkdtemp(join(tmpdir(), "tm-odirect-"));
      });

      afterEach(async () => {
        await rm(tmpDir, { recursive: true, force: true });
      });

      // Answers the first request with a body, and every later part as if a worker wrote it to the file.
      const createClient = (totalSize: number, partSize: number) => {
        const send = vi.fn(async (command: any) => {
          const { Range, PartNumber } = command.input;
          const start = Range ? Number(Range.split("=")[1].split("-")[0]) : ((PartNumber ?? 1) - 1) * partSize;
          const length = Math.min(partSize, totalSize - start);
          return {
            Body: start === 0 ? Readable.from(Buffer.alloc(length)) : undefined,
            ContentLength: length,
            ContentRange: `bytes ${start}-${start + length - 1}/${totalSize}`,
            PartsCount: Math.ceil(totalSize / partSize),
            ETag: '"etag"',
            $metadata: { httpStatusCode: 206 },
          };
        });
        return { send, config: { maxAttempts: () => 3 } } as any;
      };

      // Returns the useODirect flag of every part request sent to the workers.
      const download = async (config: Record<string, unknown>, totalSize: number, partSize: number) => {
        const client = createClient(totalSize, partSize);
        const tm = new S3TransferManager({
          s3: client,
          workerThreadCount: 5,
          targetPartSizeBytes: partSize,
          logger: { trace() {}, debug() {}, info() {}, warn() {}, error() {} },
          ...config,
        }) as any;
        vi.spyOn(tm.workerHttpHandler, "getDownloadResult").mockImplementation(() => ({ bytesWritten: partSize }));

        await tm.downloadToFile({ Bucket: "bucket", Key: "key", destination: join(tmpDir, "object.bin") });

        return client.send.mock.calls
          .map(([, options]: any[]) => options?.downloadDataToFile)
          .filter(Boolean)
          .map((options: any) => options.useODirect);
      };

      it("asks for O_DIRECT on every part of a RANGE download of 1 GiB", async () => {
        const flags = await download({ multipartDownloadType: "RANGE" }, GiB, 8 * MiB);

        expect(flags).toHaveLength(127);
        expect(flags.every((flag: boolean) => flag)).toBe(true);
      });

      it("asks for buffered writes on a RANGE download below 1 GiB", async () => {
        expect(await download({ multipartDownloadType: "RANGE" }, 24 * MiB, 8 * MiB)).toEqual([false, false]);
      });

      it("never asks for O_DIRECT on a PART download, even when useODirect is true", async () => {
        expect(await download({ multipartDownloadType: "PART" }, 24 * MiB, 8 * MiB)).toEqual([undefined, undefined]);
        expect(await download({ multipartDownloadType: "PART", useODirect: true }, 24 * MiB, 8 * MiB)).toEqual([
          undefined,
          undefined,
        ]);
      });
    });
  });

  describe("download() checks the Body length against the object size", () => {
    const partSize = 5 * 1024 * 1024;
    const totalSize = 2 * partSize + 100;

    // Answers every part or range request with its real Content-Range. `shortBy` drops bytes from the last part's body.
    const createClient = (shortBy: number) => {
      const send = vi.fn(async (command: any) => {
        const { Range, PartNumber } = command.input;
        const start = Range ? Number(Range.split("=")[1].split("-")[0]) : ((PartNumber ?? 1) - 1) * partSize;
        const length = Math.min(partSize, totalSize - start);
        const isLast = start + length === totalSize;
        return {
          Body: Readable.from(Buffer.alloc(isLast ? length - shortBy : length, 1)),
          ContentLength: length,
          ContentRange: `bytes ${start}-${start + length - 1}/${totalSize}`,
          PartsCount: 3,
          ETag: '"etag"',
          $metadata: { httpStatusCode: 206 },
        };
      });
      return { send, config: { maxAttempts: () => 3 } } as any;
    };

    for (const multipartDownloadType of ["PART", "RANGE"] as const) {
      it(`fails a ${multipartDownloadType} download whose parts add up to fewer bytes than the object`, async () => {
        const transferFailed = vi.fn();
        const transferComplete = vi.fn();
        const tm = new S3TransferManager({
          s3: createClient(10),
          workerThreadCount: 1,
          multipartDownloadType,
          targetPartSizeBytes: partSize,
        });

        const download = await tm.download(
          { Bucket: "bucket", Key: "key" },
          { eventListeners: { transferFailed: [transferFailed], transferComplete: [transferComplete] } }
        );

        await expect(download.Body!.transformToByteArray()).rejects.toThrow(
          `Bytes downloaded (${totalSize - 10}) does not match the object size (${totalSize})`
        );
        expect(transferFailed).toHaveBeenCalledTimes(1);
        expect(transferComplete).not.toHaveBeenCalled();
      });

      it(`completes a ${multipartDownloadType} download whose parts add up to the object size`, async () => {
        const tm = new S3TransferManager({
          s3: createClient(0),
          workerThreadCount: 1,
          multipartDownloadType,
          targetPartSizeBytes: partSize,
        });

        const download = await tm.download({ Bucket: "bucket", Key: "key" });

        expect((await download.Body!.transformToByteArray()).length).toBe(totalSize);
      });
    }
  });

  describe("downloadToFile retries a request whose body fails checksum validation", () => {
    let tmpDir: string;

    beforeEach(async () => {
      tmpDir = await mkdtemp(join(tmpdir(), "tm-checksum-retry-"));
    });

    afterEach(async () => {
      await rm(tmpDir, { recursive: true, force: true });
    });

    const crc32 = (bytes: Buffer) => {
      const value = Buffer.alloc(4);
      value.writeUInt32BE(zlibCrc32(bytes));
      return value.toString("base64");
    };

    // A real S3 client, so its checksum validation runs. `corrupt` returns the body to send for each request.
    const createClient = (
      parts: Buffer[],
      corrupt: (request: { partNumber?: number; start: number; attempt: number }) => Buffer | undefined
    ) => {
      const total = parts.reduce((sum, part) => sum + part.length, 0);
      const starts = parts.map((_, i) => parts.slice(0, i).reduce((sum, part) => sum + part.length, 0));
      const body = Buffer.concat(parts);
      const attempts = new Map<string, number>();
      const requests: Array<{ partNumber?: number; range?: string; ifMatch?: string }> = [];
      const s3 = new S3Client({
        region: "us-west-2",
        credentials: { accessKeyId: "access-key-id", secretAccessKey: "secret-access-key" },
        requestHandler: {
          async handle(request: any) {
            const partNumber = request.query?.partNumber ? Number(request.query.partNumber) : undefined;
            const range: string | undefined = request.headers.range;
            requests.push({ partNumber, range, ifMatch: request.headers["if-match"] });
            let start: number;
            let bytes: Buffer;
            if (range) {
              const [first, last] = range.replace("bytes=", "").split("-").map(Number);
              start = first;
              bytes = body.subarray(first, Math.min(last, total - 1) + 1);
            } else {
              const index = (partNumber ?? 1) - 1;
              start = starts[index];
              bytes = parts[index];
            }
            const key = `${partNumber}:${start}`;
            const attempt = (attempts.get(key) ?? 0) + 1;
            attempts.set(key, attempt);
            return {
              response: new HttpResponse({
                statusCode: 206,
                headers: {
                  "content-length": String(bytes.length),
                  "content-range": `bytes ${start}-${start + bytes.length - 1}/${total}`,
                  "x-amz-mp-parts-count": String(parts.length),
                  etag: '"a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6"',
                  "x-amz-checksum-crc32": crc32(bytes),
                },
                body: Readable.from(corrupt({ partNumber, start, attempt }) ?? bytes),
              }),
            };
          },
        } as any,
      });
      return { s3, requests };
    };

    // download-single-object.json: "Test download with part GET - retry on checksum validation failure when downloading to a file"
    it("retries a single-part object and writes only the retried body", async () => {
      const { s3, requests } = createClient([Buffer.from("VALIDATED_DATA")], ({ attempt }) =>
        attempt === 1 ? Buffer.from("CORRUPTED_DATA") : undefined
      );
      const tm = new S3TransferManager({
        s3,
        workerThreadCount: 1,
        multipartDownloadType: "PART",
        logger: silentLogger,
      });
      const destination = join(tmpDir, "example-object");

      const response = await tm.downloadToFile({
        Bucket: "example-bucket",
        Key: "example-object",
        ChecksumMode: "ENABLED",
        destination,
      });

      expect(response.bytesWritten).toBe(14);
      expect((await readFile(destination)).toString()).toBe("VALIDATED_DATA");
      expect(requests.map((r) => r.partNumber)).toEqual([1, 1]);
      expect(requests[1].ifMatch).toBe('"a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6"');
    });

    for (const multipartDownloadType of ["PART", "RANGE"] as const) {
      it(`retries only the failed ${multipartDownloadType} request and counts its bytes once`, async () => {
        const MiB = 1024 * 1024;
        const parts = [Buffer.alloc(5 * MiB, 0x41), Buffer.alloc(5 * MiB, 0x42), Buffer.alloc(100, 0x43)];
        // The second part or range is corrupted on its first attempt.
        const { s3, requests } = createClient(parts, ({ start, attempt }) =>
          start === 5 * MiB && attempt === 1 ? Buffer.alloc(5 * MiB, 0x58) : undefined
        );
        const tm = new S3TransferManager({
          s3,
          workerThreadCount: 1,
          multipartDownloadType,
          targetPartSizeBytes: 5 * MiB,
          logger: silentLogger,
        });
        const destination = join(tmpDir, "object.bin");
        const transferred: number[] = [];

        await tm.downloadToFile(
          { Bucket: "bucket", Key: "key", destination },
          { eventListeners: { bytesTransferred: [({ snapshot }) => transferred.push(snapshot.transferredBytes)] } }
        );

        expect((await readFile(destination)).equals(Buffer.concat(parts))).toBe(true);
        expect(requests).toHaveLength(4);
        expect(transferred.at(-1)).toBe(10 * MiB + 100);
        expect(Math.max(...transferred)).toBe(10 * MiB + 100);
      });
    }

    it("fails after maxAttempts when every attempt fails checksum validation", async () => {
      const { s3, requests } = createClient([Buffer.from("VALIDATED_DATA")], () => Buffer.from("CORRUPTED_DATA"));
      const tm = new S3TransferManager({
        s3,
        workerThreadCount: 1,
        multipartDownloadType: "PART",
        logger: silentLogger,
      });
      const destination = join(tmpDir, "example-object");

      await expect(tm.downloadToFile({ Bucket: "bucket", Key: "key", destination })).rejects.toThrow(
        "Checksum mismatch"
      );
      expect(requests).toHaveLength(3);
      expect(existsSync(destination)).toBe(false);
    });

    it("retries a part that a worker reports as failing checksum validation", async () => {
      const MiB = 1024 * 1024;
      const totalSize = 10 * MiB;
      let part2Attempts = 0;
      const send = vi.fn(async (command: any) => {
        const partNumber = command.input.PartNumber;
        const start = (partNumber - 1) * 5 * MiB;
        const length = Math.min(5 * MiB, totalSize - start);
        if (partNumber === 2 && ++part2Attempts === 1) {
          throw Object.assign(
            new Error(
              "Checksum mismatch detected. Algorithm: CRC32, expected checksum: BBBB, calculated checksum: AAAA."
            ),
            {
              name: "ChecksumValidationError",
              code: "CHECKSUM_MISMATCH",
            }
          );
        }
        return {
          Body: partNumber === 1 ? Readable.from(Buffer.alloc(length)) : undefined,
          ContentLength: length,
          ContentRange: `bytes ${start}-${start + length - 1}/${totalSize}`,
          PartsCount: 2,
          ETag: '"etag"',
          $metadata: { httpStatusCode: 206 },
        };
      });
      const tm = new S3TransferManager({
        s3: { send, config: { maxAttempts: () => 3 } } as any,
        workerThreadCount: 5,
        multipartDownloadType: "PART",
        logger: silentLogger,
      }) as any;
      vi.spyOn(tm.workerHttpHandler, "getDownloadResult").mockImplementation(() => ({ bytesWritten: 5 * MiB }));

      await tm.downloadToFile({ Bucket: "bucket", Key: "key", destination: join(tmpDir, "object.bin") });

      expect(part2Attempts).toBe(2);
    });
  });

  describe("downloadToFile", () => {
    let mockSend: any;
    let tmpDir: string;

    function createMockClient() {
      mockSend = vi.fn();
      return { send: mockSend, config: { maxAttempts: () => 3 } } as any;
    }

    beforeEach(async () => {
      tmpDir = await mkdtemp(join(tmpdir(), "tm-downloadToFile-test-"));
    });

    afterEach(async () => {
      await rm(tmpDir, { recursive: true, force: true });
    });

    it("should throw when destination is an empty string", async () => {
      const mockClient = createMockClient();
      const tm = new S3TransferManager({
        s3: mockClient,
      });

      await expect(
        tm.downloadToFile({
          Bucket: "test-bucket",
          Key: "test-key",
          destination: "",
        })
      ).rejects.toThrow("destination must be a non-empty string");
    });

    it("should throw when failIfExists is true and destination file already exists", async () => {
      const destination = join(tmpDir, "existing-file.txt");
      await writeFile(destination, "existing content");

      const mockClient = createMockClient();
      const tm = new S3TransferManager({
        s3: mockClient,
      });

      await expect(
        tm.downloadToFile({
          Bucket: "test-bucket",
          Key: "test-key",
          destination,
          failIfExists: true,
        })
      ).rejects.toThrow(/File already exists at destination/);
    });

    it("should overwrite existing file when failIfExists is false", async () => {
      const destination = join(tmpDir, "existing-file.txt");
      await writeFile(destination, "old content");

      const mockClient = createMockClient();
      const tm = new S3TransferManager({
        s3: mockClient,
      });

      const body = Readable.from(Buffer.from("new content"));
      mockSend.mockResolvedValueOnce({
        Body: body,
        ContentLength: 11,
        ContentRange: "bytes 0-10/11",
        PartsCount: 1,
        ETag: '"mock-etag"',
        $metadata: { httpStatusCode: 200 },
      });

      const response = await tm.downloadToFile({
        Bucket: "test-bucket",
        Key: "test-key",
        destination,
        failIfExists: false,
      });

      expect(response.bytesWritten).toBe(11);
      expect(existsSync(destination)).toBe(true);
      expect(mockSend).toHaveBeenCalledTimes(1);
    });

    describe("Temp File Lifecycle (Multipart/Part-Based Download)", () => {
      it("should delete temp file and unregister cleanup handler on part failure", async () => {
        const destination = join(tmpDir, "failed-multipart.bin");
        const partSize = 10;
        const totalSize = 20;

        const mockClient = createMockClient();
        const tm = new S3TransferManager({
          s3: mockClient,
          workerThreadCount: 1,
        });

        const exitListenersBefore = process.listenerCount("exit");
        const sigintListenersBefore = process.listenerCount("SIGINT");

        let tempFileExistedDuringDownload = false;
        let exitListenersDuringDownload = 0;

        // Part 1: succeeds
        mockSend.mockResolvedValueOnce({
          Body: Readable.from(Buffer.alloc(partSize, "A")),
          ContentLength: partSize,
          ContentRange: `bytes 0-9/${totalSize}`,
          PartsCount: 2,
          ETag: '"mock-etag"',
          $metadata: { httpStatusCode: 200 },
        });
        // Part 2: observe temp file exists and cleanup handler is registered, then fail
        mockSend.mockImplementationOnce(async () => {
          const files = await readdir(tmpDir);
          tempFileExistedDuringDownload = files.some((f) => f.includes(".s3tmp."));
          exitListenersDuringDownload = process.listenerCount("exit");
          throw new Error("S3 service error");
        });

        await expect(
          tm.downloadToFile({
            Bucket: "test-bucket",
            Key: "fail-key",
            destination,
          })
        ).rejects.toThrow("S3 service error");

        // Verify temp file DID exist before failure
        expect(tempFileExistedDuringDownload).toBe(true);
        expect(exitListenersDuringDownload).toBeGreaterThan(exitListenersBefore);

        // Verify temp file was cleaned up after failure
        const files = await readdir(tmpDir);
        expect(files.filter((f) => f.includes(".s3tmp."))).toHaveLength(0);

        // Verify no final file was written
        expect(existsSync(destination)).toBe(false);

        // Verify cleanup handlers were unregistered
        expect(process.listenerCount("exit")).toBe(exitListenersBefore);
        expect(process.listenerCount("SIGINT")).toBe(sigintListenersBefore);
      });
    });
  });

  describe("user agent features", () => {
    const getFeatures = async (command: any): Promise<Record<string, string>> => {
      const context: Record<string, any> = {};
      const handler = command.middlewareStack.resolve(async () => ({ output: {} }), context);
      await handler({ input: command.input });
      return context.__aws_sdk_context.features;
    };

    it("adds the S3 Transfer Manager feature to the user agent", async () => {
      let userAgent = "";
      const s3 = new S3Client({
        region: "us-west-2",
        credentials: {
          accessKeyId: "access-key-id",
          secretAccessKey: "secret-access-key",
        },
        requestHandler: {
          async handle(request: any) {
            userAgent = request.headers["user-agent"] ?? "";
            return {
              response: {
                statusCode: 200,
                headers: {},
                body: Readable.from(""),
              },
            };
          },
        } as any,
      });
      const tm = new S3TransferManager({ s3, workerThreadCount: 1 });

      await tm.upload({ Bucket: "test-bucket", Key: "file.txt", Body: "content", ContentLength: 7 });

      expect(userAgent).toContain("m/G");
    });

    it("adds the user agent feature ID to requests dispatched through the WorkerHttpHandler", async () => {
      let capturedHeaders: Record<string, string> = {};
      const handleSpy = vi.spyOn(WorkerHttpHandler.prototype, "handle").mockImplementation(async (request: any) => {
        capturedHeaders = request.headers ?? {};
        return {
          response: {
            statusCode: 200,
            headers: {},
            body: Readable.from(""),
          },
        };
      });

      try {
        const s3 = new S3Client({
          region: "us-west-2",
          credentials: {
            accessKeyId: "access-key-id",
            secretAccessKey: "secret-access-key",
          },
        });
        const tm = new S3TransferManager({ s3, workerThreadCount: 8 });

        await tm.upload({ Bucket: "test-bucket", Key: "file.txt", Body: "content", ContentLength: 7 });

        expect(capturedHeaders["user-agent"]).toContain("m/G");
      } finally {
        handleSpy.mockRestore();
      }
    });

    it("tags requests generated by uploadDirectory with the directory feature", async () => {
      const sentFeatures: Record<string, string>[] = [];
      const mockClient = {
        send: vi.fn(async (command: any) => {
          sentFeatures.push(await getFeatures(command));
          return { ETag: '"mock-etag"', $metadata: {} };
        }),
        config: { maxAttempts: () => 3 },
      } as any;
      const tm = new S3TransferManager({ s3: mockClient, workerThreadCount: 1 });

      const source = await mkdtemp(join(tmpdir(), "tm-feature-upload-dir-"));
      try {
        await writeFile(join(source, "file.txt"), "content");
        await tm.uploadDirectory({ bucket: "test-bucket", source });
      } finally {
        await rm(source, { recursive: true, force: true });
      }

      expect(sentFeatures).toContainEqual({ S3_TRANSFER: "G", S3_TRANSFER_UPLOAD_DIRECTORY: "9" });
      // A plain, non-directory upload must not carry the directory feature.
      await tm.upload({ Bucket: "test-bucket", Key: "solo.txt", Body: "content", ContentLength: 7 });
      expect(sentFeatures).toContainEqual({ S3_TRANSFER: "G" });
    });

    it("tags requests generated by downloadDirectory with the directory feature", async () => {
      const sentFeatures: Record<string, string>[] = [];
      const mockClient = {
        send: vi.fn(async (command: any) => {
          sentFeatures.push(await getFeatures(command));
          if (command.constructor.name === "ListObjectsV2Command") {
            return {
              Contents: [{ Key: "file.txt", Size: 7 }],
              IsTruncated: false,
              $metadata: {},
            };
          }
          return {
            Body: Readable.from(Buffer.from("content")),
            ContentLength: 7,
            ContentRange: "bytes 0-6/7",
            PartsCount: 1,
            ETag: '"mock-etag"',
            $metadata: { httpStatusCode: 200 },
          };
        }),
        config: { maxAttempts: () => 3 },
      } as any;
      const tm = new S3TransferManager({ s3: mockClient, workerThreadCount: 1 });

      const destination = await mkdtemp(join(tmpdir(), "tm-feature-download-dir-"));
      try {
        await tm.downloadDirectory({ bucket: "test-bucket", destination });
      } finally {
        await rm(destination, { recursive: true, force: true });
      }

      // ListObjectsV2 and the per-file GetObject both originate from the directory operation.
      expect(sentFeatures).toContainEqual({ S3_TRANSFER: "G", S3_TRANSFER_DOWNLOAD_DIRECTORY: "+" });
      expect(sentFeatures.every((f) => f.S3_TRANSFER === "G" && f.S3_TRANSFER_DOWNLOAD_DIRECTORY === "+")).toBe(true);
    });
  });
});

describe.each(["RANGE", "PART"] as const)("S3TransferManager maxInMemoryBytes (worker %s download)", (mode) => {
  const partSize = 10;
  const totalParts = 5;
  const totalSize = partSize * totalParts;

  /**
   * Mocks the S3 client so each worker GetObject stays pending until the test
   * calls `finish(rangeIndex)`. Each part's bytes are filled with its part index.
   */
  const setup = (maxInMemoryBytes: number) => {
    const tm = new S3TransferManager({ maxInMemoryBytes, multipartDownloadType: mode }) as any;
    tm.targetPartSizeBytes = partSize;

    const started: number[] = [];
    const finishers = new Map<number, () => void>();
    const results = new Map<string, any>();
    // In PART mode Part 1 comes from the initial request, so the queue starts at Part 2.
    const firstQueuedPart = mode === "PART" ? 1 : 0;
    const contentRange = (part: number) => `bytes ${part * partSize}-${(part + 1) * partSize - 1}/${totalSize}`;

    tm.s3 = {
      config: { requestHandler: { getStreamDownloadResult: (token: string) => results.get(token) } },
      send: (command: { constructor: { name: string }; input: any }, options: any) => {
        if (command.constructor.name === "HeadObjectCommand") {
          return Promise.resolve({ ContentLength: totalSize, ETag: '"etag"', $metadata: {} });
        }
        if (!options?.downloadStream) {
          return Promise.resolve({
            Body: Readable.from([Buffer.alloc(partSize, 0)]),
            ContentLength: partSize,
            ContentRange: contentRange(0),
            PartsCount: totalParts,
            ETag: '"etag"',
            $metadata: {},
          });
        }
        const rangeIndex = options.downloadStream.rangeIndex as number;
        const part = rangeIndex + firstQueuedPart;
        started.push(rangeIndex);
        return new Promise<void>((resolve) => {
          finishers.set(rangeIndex, () => {
            const buffer = new ArrayBuffer(partSize);
            new Uint8Array(buffer).fill(part);
            results.set(options.downloadStream.resultToken, {
              buffer,
              byteLength: partSize,
              headers: { "content-range": contentRange(part) },
            });
            resolve();
          });
        });
      },
    };

    const run = async (transferOptions: object = {}) => {
      const promises: Promise<any>[] = [];
      const request = { Bucket: "b", Key: "k" };
      if (mode === "PART") {
        await tm.downloadByPartWithWorkers(request, transferOptions, promises, [], {}, false);
      } else {
        await tm.downloadByRangeWithWorkers(request, transferOptions, promises, [], {}, false);
      }
      const streams = (await Promise.all(promises)) as Readable[];
      // The last stream reads from the OrderedPartQueue.
      return { body: streams[streams.length - 1], streams };
    };
    const tick = () => new Promise((resolve) => setTimeout(resolve, 10));
    return { tm, run, started, finishers, finish: (i: number) => finishers.get(i)!(), tick };
  };

  it("sends only as many requests as fit in maxInMemoryBytes", async () => {
    const { run, started, tick } = setup(2 * partSize);
    const { body } = await run();
    await tick();

    expect(started).toEqual([0, 1]);
    body.destroy();
  });

  it("sends the next request when the application reads a part", async () => {
    const { run, started, finish, tick } = setup(2 * partSize);
    const { body } = await run();
    await tick();
    finish(0);
    finish(1);
    await tick();
    // Finished parts keep their reservation until they are read.
    expect(started).toEqual([0, 1]);

    const iterator = body[Symbol.asyncIterator]();
    await iterator.next();
    await tick();

    // The output stream reads ahead one more part, so one or two requests are released.
    expect(started.slice(0, 3)).toEqual([0, 1, 2]);
    expect(started.length).toBeLessThanOrEqual(4);
    body.destroy();
  });

  it("stops waiting requests when the body is destroyed before it is read", async () => {
    const { run, started, tick } = setup(partSize);
    const { body } = await run();
    await tick();
    expect(started).toEqual([0]);

    body.destroy();
    await tick();

    expect(started).toEqual([0]);
  });

  it("stops the download when the download() Body is destroyed before it is read", async () => {
    const { tm, started, tick } = setup(partSize);
    tm.workerHttpHandler = {};
    const controller = new AbortController();
    const removeListener = vi.spyOn(controller.signal, "removeEventListener");
    const { Body } = await tm.download({ Bucket: "b", Key: "k" }, { abortSignal: controller.signal });
    await tick();
    expect(started).toEqual([0]);

    (Body as Readable).destroy();
    await tick();

    // The queue's stream was destroyed, so the dispatch loop stopped and removed its abort listener.
    expect(removeListener).toHaveBeenCalledWith("abort", expect.any(Function));
    expect(started).toEqual([0]);
  });

  it("fails the body and stops waiting requests when the user aborts", async () => {
    const { run, started, tick } = setup(partSize);
    const controller = new AbortController();
    const { body } = await run({ abortSignal: controller.signal });
    await tick();
    expect(started).toEqual([0]);

    controller.abort();
    await tick();

    await expect(body[Symbol.asyncIterator]().next()).rejects.toMatchObject({ name: "AbortError" });
    expect(started).toEqual([0]);
  });

  it("delivers every part in order when parts finish out of order and the first one is slow", async () => {
    const { run, started, finishers, finish, tick } = setup(3 * partSize);
    const { streams } = await run();
    await tick();
    expect(started).toEqual([0, 1, 2]);

    // The first queued part is slow. Later parts finish but keep their reservation.
    finish(2);
    finish(1);
    await tick();
    expect(started).toEqual([0, 1, 2]);

    const chunks: Buffer[] = [];
    let done = false;
    const read = (async () => {
      for (const stream of streams) {
        for await (const chunk of stream) {
          chunks.push(chunk);
        }
      }
      done = true;
    })();

    finish(0);
    const finished = new Set([0, 1, 2]);
    for (let i = 0; i < 50 && !done; i++) {
      await tick();
      // Finish newly started parts in reverse order.
      for (const rangeIndex of [...started].reverse()) {
        if (!finished.has(rangeIndex)) {
          finished.add(rangeIndex);
          finishers.get(rangeIndex)!();
        }
      }
    }
    await read;

    const expected = Buffer.concat(Array.from({ length: totalParts }, (_, part) => Buffer.alloc(partSize, part)));
    expect(Buffer.concat(chunks)).toEqual(expected);
    expect([...started].sort()).toEqual([...finished].sort());
  });
});
