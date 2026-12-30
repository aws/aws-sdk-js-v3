import { isReadableStream, sdkStreamMixin } from "@smithy/core/serde";
import type { StreamingBlobPayloadOutputTypes } from "@smithy/types";

import type { JoinStreamIterationEvents } from "./types";

/**
 * Joins multiple stream promises into a single stream with event callbacks.
 *
 * @internal
 */
export async function joinStreams(
  streams: Promise<StreamingBlobPayloadOutputTypes>[],
  eventListeners?: JoinStreamIterationEvents,
  expectedBytes?: number
): Promise<StreamingBlobPayloadOutputTypes> {
  const firstStream = await streams[0];
  if (isReadableStream(firstStream) || firstStream instanceof Blob) {
    const newReadableStream = new ReadableStream({
      async start(controller) {
        for await (const chunk of iterateStreams(streams, eventListeners, expectedBytes)) {
          controller.enqueue(chunk);
        }
        controller.close();
      },
    });
    return sdkStreamMixin(newReadableStream);
  } else {
    throw new Error("Unsupported Stream Type");
  }
}

/**
 * Iterates through stream promises sequentially, yielding chunks with progress tracking.
 *
 * @internal
 */
export async function* iterateStreams(
  promises: Promise<StreamingBlobPayloadOutputTypes>[],
  eventListeners?: JoinStreamIterationEvents,
  expectedBytes?: number
): AsyncIterable<Uint8Array, void, void> {
  let bytesTransferred = 0;
  let index = 0;
  for (const streamPromise of promises) {
    let stream: Awaited<(typeof promises)[0]>;
    try {
      stream = await streamPromise;
    } catch (e) {
      await destroyStreams(promises);
      eventListeners?.onFailure?.(e, index);
      throw e;
    }

    if (isReadableStream(stream)) {
      const reader = stream.getReader();
      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) {
            break;
          }
          yield value;
          bytesTransferred += value.byteLength;
          eventListeners?.onBytes?.(bytesTransferred, index);
        }
      } catch (e) {
        reader.releaseLock();
        await destroyStreams(promises);
        eventListeners?.onFailure?.(e, index);
        throw e;
      } finally {
        reader.releaseLock();
      }
    } else if (stream instanceof Blob) {
      // Blob response body when using XMLHttpRequest handler & receiving arraybuffer response type
      const blobStream = stream.stream();
      const reader = blobStream.getReader();
      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) {
            break;
          }
          yield value;
          bytesTransferred += value.byteLength;
          eventListeners?.onBytes?.(bytesTransferred, index);
        }
      } catch (e) {
        await destroyStreams(promises);
        eventListeners?.onFailure?.(e, index);
        throw e;
      } finally {
        reader.releaseLock();
      }
    } else {
      await destroyStreams(promises);
      const failure = new Error(`unhandled stream type ${(stream as any)?.constructor?.name}`);
      eventListeners?.onFailure?.(failure, index);
      throw failure;
    }
    // Signal that this stream has been fully consumed, triggering next prefetch
    eventListeners?.onStreamConsumed?.(index);
    index++;
  }
  if (expectedBytes !== undefined && bytesTransferred !== expectedBytes) {
    const error = new Error(`Bytes downloaded (${bytesTransferred}) does not match the object size (${expectedBytes})`);
    eventListeners?.onFailure?.(error, index - 1);
    throw error;
  }
  eventListeners?.onCompletion?.(bytesTransferred, index - 1);
}

/**
 * Browser equivalent of the Node.js `destroyStreams`. Cancels any
 * still-unconsumed response bodies so their underlying resources are released.
 *
 * @internal
 */
export async function destroyStreams(promises: Promise<StreamingBlobPayloadOutputTypes>[]): Promise<void> {
  await Promise.all(
    promises.map(async (streamPromise) => {
      if (!streamPromise) {
        return;
      }
      return streamPromise
        .then((stream) => {
          if (isReadableStream(stream)) {
            return stream.cancel();
          }
        })
        .catch((e: unknown) => {});
    })
  );
}
