// eslint-disable-next-line n/prefer-node-protocol
import { Buffer } from "buffer";
import { lstatSync, ReadStream } from "node:fs";

export interface RawDataPart {
  partNumber: number;
  data: Uint8Array;
  lastPart?: boolean;
}

export const byteLength = (input: any): number | undefined => {
  if (input == null) {
    return 0;
  }
  if (typeof input === "string") {
    return Buffer.byteLength(input);
  }
  if (typeof input.byteLength === "number") {
    return input.byteLength;
  } else if (typeof input.length === "number") {
    return input.length;
  } else if (typeof input.size === "number") {
    return input.size;
  } else if (input instanceof ReadStream) {
    const { start: rangeStart, end: rangeEnd } = input as ReadStream & { start?: number; end?: number };
    let size: number;
    try {
      size = lstatSync(input.path).size;
    } catch {
      return undefined;
    }
    const start = typeof rangeStart === "number" ? rangeStart : 0;
    const endExclusive = Number.isFinite(rangeEnd) ? Math.min(rangeEnd! + 1, size) : size;
    return Math.max(0, endExclusive - start);
  } else if (typeof input.start === "number" && typeof input.end === "number") {
    return input.end + 1 - input.start;
  }
  return undefined;
};

interface Buffers {
  chunks: Uint8Array[];
  length: number;
}

async function* getChunkStream(
  data: AsyncIterable<Uint8Array>,
  partSize: number
): AsyncGenerator<RawDataPart, void, undefined> {
  let partNumber = 1;
  const currentBuffer: Buffers = { chunks: [], length: 0 };

  for await (const datum of data) {
    currentBuffer.chunks.push(datum);
    currentBuffer.length += datum.byteLength;

    while (currentBuffer.length > partSize) {
      const dataChunk = currentBuffer.chunks.length > 1 ? Buffer.concat(currentBuffer.chunks) : currentBuffer.chunks[0];
      yield { partNumber, data: dataChunk.subarray(0, partSize) };
      currentBuffer.chunks = [dataChunk.subarray(partSize)];
      currentBuffer.length = currentBuffer.chunks[0].byteLength;
      partNumber += 1;
    }
  }

  yield {
    partNumber,
    data: currentBuffer.chunks.length !== 1 ? Buffer.concat(currentBuffer.chunks) : currentBuffer.chunks[0],
    lastPart: true,
  };
}

async function* getChunkUint8Array(data: Uint8Array, partSize: number): AsyncGenerator<RawDataPart, void, undefined> {
  let partNumber = 1;
  let startByte = 0;
  let endByte = partSize;

  while (endByte < data.byteLength) {
    yield { partNumber, data: data.subarray(startByte, endByte) };
    partNumber += 1;
    startByte = endByte;
    endByte = startByte + partSize;
  }

  yield { partNumber, data: data.subarray(startByte), lastPart: true };
}

async function* getDataReadable(data: AsyncIterable<any>, signal?: AbortSignal): AsyncGenerator<Uint8Array> {
  const destroy = () => (data as { destroy?: () => void }).destroy?.();
  signal?.addEventListener("abort", destroy, { once: true });
  try {
    for await (const chunk of data) {
      if (Buffer.isBuffer(chunk) || chunk instanceof Uint8Array) {
        yield chunk;
      } else {
        yield Buffer.from(chunk);
      }
    }
  } finally {
    signal?.removeEventListener("abort", destroy);
  }
}

async function* getDataReadableStream(data: ReadableStream, signal?: AbortSignal): AsyncGenerator<Uint8Array> {
  const reader = data.getReader();
  // Cancelling ends a read that is waiting for data.
  const cancel = () => reader.cancel(signal?.reason).catch(() => {});
  signal?.addEventListener("abort", cancel, { once: true });
  let finished = false;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) {
        finished = true;
        return;
      }
      if (Buffer.isBuffer(value) || value instanceof Uint8Array) {
        yield value;
      } else {
        yield Buffer.from(value);
      }
    }
  } finally {
    signal?.removeEventListener("abort", cancel);
    // Unlike a Readable, a ReadableStream stays open when its reader is released, so cancel it.
    if (!finished) {
      cancel();
    }
    reader.releaseLock();
  }
}

/**
 * Returns a stream body's data as Uint8Array chunks in source order.
 */
const getStreamData = (data: unknown, signal?: AbortSignal): AsyncGenerator<Uint8Array> => {
  if (data instanceof ReadableStream) {
    return getDataReadableStream(data, signal);
  }
  if (typeof data === "object" && data !== null) {
    if ("stream" in data && typeof data.stream === "function") {
      return getDataReadableStream(data.stream() as ReadableStream, signal);
    }
    if (Symbol.asyncIterator in data) {
      return getDataReadable(data as AsyncIterable<unknown>, signal);
    }
  }
  throw new Error(
    "Body Data is unsupported format, expected data to be one of: string | Uint8Array | Buffer | Readable | ReadableStream | Blob;."
  );
};

export const getChunk = (data: any, partSize: number): AsyncGenerator<RawDataPart, void, undefined> => {
  if (data instanceof Uint8Array) {
    return getChunkUint8Array(data, partSize);
  }
  if (data instanceof String || typeof data === "string") {
    return getChunkUint8Array(Buffer.from(data), partSize);
  }
  return getChunkStream(getStreamData(data), partSize);
};

/**
 * A part read from a stream body into a buffer from `SharedPartBufferPool`.
 * @internal
 */
export interface SharedDataPart {
  partNumber: number;
  /**
   * Position of the part's first byte in the object.
   */
  offset: number;
  /**
   * Holds the part's bytes from index 0 to `length`.
   */
  buffer: SharedArrayBuffer;
  length: number;
}

/**
 * Reusable `SharedArrayBuffer`s of one part size. At most `maxBuffers` exist, and `acquire()` waits
 * when all of them are in use.
 * @internal
 */
export class SharedPartBufferPool {
  private readonly partSize: number;
  /**
   * Max buffers this pool creates.
   */
  private readonly max: number;
  /**
   * Released buffers, ready for reuse.
   */
  private readonly free: SharedArrayBuffer[] = [];
  /**
   * Resolvers of `acquire()` calls waiting for a released buffer.
   */
  private readonly waiters: Array<() => void> = [];
  /**
   * Buffers created count.
   */
  private created = 0;

  public constructor({ partSize, maxBuffers }: { partSize: number; maxBuffers: number }) {
    this.partSize = partSize;
    this.max = maxBuffers;
  }

  /**
   * @returns a free buffer, creates one if fewer than `max` exist, or waits for `release()`.
   */
  public async acquire(): Promise<SharedArrayBuffer> {
    while (true) {
      const buffer = this.free.pop();
      if (buffer) {
        return buffer;
      }
      if (this.created < this.max) {
        this.created++;
        return new SharedArrayBuffer(this.partSize);
      }
      await new Promise<void>((resolve) => this.waiters.push(resolve));
    }
  }

  /**
   * Puts a buffer back in the pool and wakes one waiting `acquire()`.
   */
  public release(buffer: SharedArrayBuffer): void {
    this.free.push(buffer);
    this.waiters.shift()?.();
  }
}

/**
 * Must be the only reader of the body, so each part number matches the bytes read for it.
 * The caller must release every yielded buffer, or reading stops once every buffer is in use.
 * Aborting `signal` closes the body, which ends a read that is waiting for data.
 * @internal
 */
export async function* getSharedChunkStream(
  data: unknown,
  {
    partSize,
    contentLength,
    pool,
    signal,
  }: { partSize: number; contentLength: number; pool: SharedPartBufferPool; signal?: AbortSignal }
): AsyncGenerator<SharedDataPart, void, undefined> {
  let partNumber = 1;
  let offset = 0;
  let buffer: SharedArrayBuffer | undefined;
  let filled = 0;

  try {
    for await (const chunk of getStreamData(data, signal)) {
      let position = 0;
      while (position < chunk.byteLength) {
        const partLength = Math.min(partSize, contentLength - offset);
        if (partLength <= 0) {
          throw new Error(`Body has more bytes than ContentLength ${contentLength}.`);
        }
        if (!buffer) {
          buffer = await pool.acquire();
        }
        const copyLength = Math.min(chunk.byteLength - position, partLength - filled);
        new Uint8Array(buffer, filled, copyLength).set(chunk.subarray(position, position + copyLength));
        filled += copyLength;
        position += copyLength;

        if (filled === partLength) {
          const part: SharedDataPart = { partNumber, offset, buffer, length: partLength };
          buffer = undefined;
          filled = 0;
          partNumber++;
          offset += partLength;
          yield part;
        }
      }
    }
    if (offset !== contentLength) {
      throw new Error(`Body ended after ${offset + filled} bytes, expected ContentLength ${contentLength}.`);
    }
  } finally {
    if (buffer) {
      pool.release(buffer);
    }
  }
}
