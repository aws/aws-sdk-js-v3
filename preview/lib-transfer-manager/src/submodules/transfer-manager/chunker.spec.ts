import { describe, expect, test as it, vi } from "vitest";

import { getSharedChunkStream, SharedPartBufferPool } from "./chunker";

async function* chunks(...values: number[][]): AsyncGenerator<Uint8Array> {
  for (const value of values) {
    yield Uint8Array.from(value);
  }
}

describe(SharedPartBufferPool.name, () => {
  it("creates up to maxBuffers buffers, then waits for a release", async () => {
    const pool = new SharedPartBufferPool({ partSize: 4, maxBuffers: 2 });
    const first = await pool.acquire();
    const second = await pool.acquire();
    expect(first).not.toBe(second);
    expect(first.byteLength).toBe(4);

    let third: SharedArrayBuffer | undefined;
    const pending = pool.acquire().then((buffer) => {
      third = buffer;
    });
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(third).toBeUndefined();

    pool.release(first);
    await pending;
    expect(third).toBe(first);
  });
});

describe(getSharedChunkStream.name, () => {
  it("splits source chunks across parts and gives each part its number and offset", async () => {
    const pool = new SharedPartBufferPool({ partSize: 4, maxBuffers: 3 });
    const parts = [];
    for await (const part of getSharedChunkStream(chunks([0, 1, 2], [3, 4, 5], [6, 7, 8], [9]), {
      partSize: 4,
      contentLength: 10,
      pool,
    })) {
      parts.push({
        partNumber: part.partNumber,
        offset: part.offset,
        bytes: Array.from(new Uint8Array(part.buffer, 0, part.length)),
      });
      pool.release(part.buffer);
    }

    expect(parts).toEqual([
      { partNumber: 1, offset: 0, bytes: [0, 1, 2, 3] },
      { partNumber: 2, offset: 4, bytes: [4, 5, 6, 7] },
      { partNumber: 3, offset: 8, bytes: [8, 9] },
    ]);
  });

  it("doesn't read the next part until a buffer is released", async () => {
    let bytesRead = 0;
    async function* source() {
      for (let i = 0; i < 8; i++) {
        bytesRead++;
        yield Uint8Array.from([i]);
      }
    }
    const pool = new SharedPartBufferPool({ partSize: 4, maxBuffers: 1 });
    const parts = getSharedChunkStream(source(), { partSize: 4, contentLength: 8, pool });

    const { value: first } = await parts.next();
    let second: unknown;
    const pending = parts.next().then((result) => {
      second = result.value;
    });
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(second).toBeUndefined();
    // One chunk is read before the reader asks for a buffer.
    expect(bytesRead).toBe(5);

    pool.release(first!.buffer);
    await pending;
    expect(second).toMatchObject({ partNumber: 2, offset: 4, buffer: first!.buffer });
    expect(Array.from(new Uint8Array(first!.buffer))).toEqual([4, 5, 6, 7]);
  });

  it("throws when the body is shorter than ContentLength, and releases the partly filled buffer", async () => {
    const pool = new SharedPartBufferPool({ partSize: 4, maxBuffers: 1 });
    const parts = getSharedChunkStream(chunks([0, 1, 2, 3], [4, 5]), { partSize: 4, contentLength: 10, pool });

    const { value: first } = await parts.next();
    pool.release(first!.buffer);
    await expect(parts.next()).rejects.toThrow("Body ended after 6 bytes, expected ContentLength 10.");
    expect(await pool.acquire()).toBe(first!.buffer);
  });

  it("throws when the body is longer than ContentLength", async () => {
    const pool = new SharedPartBufferPool({ partSize: 4, maxBuffers: 2 });
    const parts = getSharedChunkStream(chunks([0, 1, 2, 3], [4]), { partSize: 4, contentLength: 4, pool });

    await parts.next();
    await expect(parts.next()).rejects.toThrow("Body has more bytes than ContentLength 4.");
  });

  it("closes the source when the caller stops early", async () => {
    let closed = false;
    async function* source() {
      try {
        for (let i = 0; i < 8; i++) {
          yield Uint8Array.from([i]);
        }
      } finally {
        closed = true;
      }
    }
    const pool = new SharedPartBufferPool({ partSize: 4, maxBuffers: 2 });
    for await (const part of getSharedChunkStream(source(), { partSize: 4, contentLength: 8, pool })) {
      pool.release(part.buffer);
      break;
    }
    expect(closed).toBe(true);
  });

  describe("with a ReadableStream body", () => {
    const readableStream = (values: number[][], cancel: () => void) =>
      new ReadableStream<Uint8Array>({
        start(controller) {
          for (const value of values) {
            controller.enqueue(Uint8Array.from(value));
          }
          controller.close();
        },
        cancel,
      });
    // Never ends, like a source with more data still to send.
    const endlessReadableStream = (cancel: () => void) =>
      new ReadableStream<Uint8Array>({
        pull(controller) {
          controller.enqueue(Uint8Array.from([0, 1, 2, 3]));
        },
        cancel,
      });

    it("cancels the stream when the body is longer than ContentLength", async () => {
      const cancel = vi.fn();
      const pool = new SharedPartBufferPool({ partSize: 4, maxBuffers: 2 });
      const parts = getSharedChunkStream(endlessReadableStream(cancel), {
        partSize: 4,
        contentLength: 4,
        pool,
      });

      await parts.next();
      await expect(parts.next()).rejects.toThrow("Body has more bytes than ContentLength 4.");
      expect(cancel).toHaveBeenCalledTimes(1);
    });

    it("cancels the stream when the caller stops early", async () => {
      const cancel = vi.fn();
      const pool = new SharedPartBufferPool({ partSize: 4, maxBuffers: 2 });
      const body = endlessReadableStream(cancel);
      for await (const part of getSharedChunkStream(body, { partSize: 4, contentLength: 8, pool })) {
        pool.release(part.buffer);
        break;
      }
      expect(cancel).toHaveBeenCalledTimes(1);
    });

    it("doesn't cancel the stream when it is read to the end", async () => {
      const cancel = vi.fn();
      const pool = new SharedPartBufferPool({ partSize: 4, maxBuffers: 2 });
      const body = readableStream(
        [
          [0, 1, 2, 3],
          [4, 5, 6, 7],
        ],
        cancel
      );
      for await (const part of getSharedChunkStream(body, { partSize: 4, contentLength: 8, pool })) {
        pool.release(part.buffer);
      }
      expect(cancel).not.toHaveBeenCalled();
    });
  });
});
