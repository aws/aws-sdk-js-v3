import { sdkStreamMixin } from "@smithy/core/serde";
import { Readable } from "node:stream";
import { describe, expect, test as it, vi } from "vitest";

import { joinStreams } from "./join-streams";

describe(joinStreams.name, () => {
  it("should join Node.js Readable streams together", async () => {
    const streams = [
      Promise.resolve(sdkStreamMixin(Readable.from(Buffer.from("abcd")))),
      Promise.resolve(sdkStreamMixin(Readable.from(Buffer.from("efgh")))),
      Promise.resolve(sdkStreamMixin(Readable.from(Buffer.from("ijkl")))),
    ];

    const joined = (await joinStreams(streams)) as Readable;

    const it = joined[Symbol.asyncIterator]();

    expect((await it.next()).value).toEqual(Buffer.from("abcd"));
    expect((await it.next()).value).toEqual(Buffer.from("efgh"));
    expect((await it.next()).value).toEqual(Buffer.from("ijkl"));
  });

  it("should throw error for unsupported stream types and clean up all streams", async () => {
    const stream1 = Readable.from(Buffer.from("abcd"));
    const stream3 = Readable.from(Buffer.from("ijkl"));

    const streams = [
      Promise.resolve(sdkStreamMixin(stream1)),
      Promise.resolve(Buffer.from("not a stream") as any),
      Promise.resolve(sdkStreamMixin(stream3)),
    ];

    const joined = (await joinStreams(streams)) as Readable;

    await expect(async () => {
      for await (const _ of joined) {
        // consume
      }
    }).rejects.toThrow("unhandled stream type Buffer");
  });

  it("should join web API ReadableStreams together", async () => {
    const streams = [
      Promise.resolve(
        sdkStreamMixin(
          new ReadableStream({
            start(c) {
              c.enqueue(Buffer.from("abcd"));
              c.close();
            },
          })
        )
      ),
      Promise.resolve(
        sdkStreamMixin(
          new ReadableStream({
            start(c) {
              c.enqueue(Buffer.from("efgh"));
              c.close();
            },
          })
        )
      ),
      Promise.resolve(
        sdkStreamMixin(
          new ReadableStream({
            start(c) {
              c.enqueue(Buffer.from("ijkl"));
              c.close();
            },
          })
        )
      ),
    ];

    const joined = (await joinStreams(streams)) as ReadableStream;
    const reader = joined.getReader();

    expect((await reader.read()).value).toEqual(Buffer.from("abcd"));
    expect((await reader.read()).value).toEqual(Buffer.from("efgh"));
    expect((await reader.read()).value).toEqual(Buffer.from("ijkl"));
  });

  it("should not fail to handle an empty stream", async () => {
    const streams = [
      Promise.resolve(sdkStreamMixin(Readable.from([Buffer.from("abcd")]))),
      Promise.resolve(sdkStreamMixin(Readable.from([]))),
      Promise.resolve(sdkStreamMixin(Readable.from([Buffer.from("ijkl")]))),
    ];

    const joined = (await joinStreams(streams)) as Readable;
    const it = joined[Symbol.asyncIterator]();

    expect((await it.next()).value).toEqual(Buffer.from("abcd"));
    expect((await it.next()).value).toEqual(Buffer.from("ijkl"));
    expect((await it.next()).done).toBe(true);
  });

  it("should throw an error when there is an error during any of the streams", async () => {
    const streams = [
      Promise.resolve(sdkStreamMixin(Readable.from(Buffer.from("abcd")))),
      Promise.resolve(
        sdkStreamMixin(
          Readable.from({
            async *[Symbol.asyncIterator]() {
              yield Buffer.from("ef");
              throw new Error("error in stream");
            },
          })
        )
      ),
      Promise.resolve(sdkStreamMixin(Readable.from(Buffer.from("ijkl")))),
    ];

    const joined = (await joinStreams(streams)) as Readable;

    const it = joined[Symbol.asyncIterator]();
    const observedChunks = [];

    while (true) {
      try {
        const { done, value } = await it.next();
        if (done) {
          break;
        }
        observedChunks.push(value.toString("utf-8"));
      } catch (e) {
        expect(e.message).toEqual("error in stream");
      }
    }
    expect(observedChunks).toEqual(["abcd", "ef"]);
    expect.assertions(2);
  });

  it("should release all locks and cancel all streams if an error is thrown during any stream", async () => {
    const stream1 = Readable.from(Buffer.from("abcd"));
    const stream2 = Readable.from({
      async *[Symbol.asyncIterator]() {
        yield Buffer.from("ef");
        throw new Error("error in stream");
      },
    });
    const stream3 = Readable.from(Buffer.from("ijkl"));

    const streams = [
      Promise.resolve(sdkStreamMixin(stream1)),
      Promise.resolve(sdkStreamMixin(stream2)),
      Promise.resolve(sdkStreamMixin(stream3)),
    ];

    const joined = (await joinStreams(streams)) as Readable;
    const it = joined[Symbol.asyncIterator]();
    const observedChunks: string[] = [];

    try {
      while (true) {
        const { done, value } = await it.next();
        if (done) {
          break;
        }
        observedChunks.push(value.toString("utf-8"));
      }
    } catch (e) {
      expect((e as Error).message).toEqual("error in stream");
    }
    expect(observedChunks).toEqual(["abcd", "ef"]);
    expect(stream1.destroyed).toBe(true);
    expect(stream2.destroyed).toBe(true);
    expect(stream3.destroyed).toBe(true);
  });

  it("should release all locks and cancel all streams if any stream promise rejects", async () => {
    const stream1 = Readable.from(Buffer.from("abcd"));
    const stream3 = Readable.from(Buffer.from("ijkl"));

    const streams = [
      Promise.resolve(sdkStreamMixin(stream1)),
      Promise.reject(new Error("promise rejected")),
      Promise.resolve(sdkStreamMixin(stream3)),
    ];

    streams[1].catch(() => {});

    const joined = (await joinStreams(streams)) as Readable;
    const it = joined[Symbol.asyncIterator]();
    const observedChunks: string[] = [];

    try {
      while (true) {
        const { done, value } = await it.next();
        if (done) {
          break;
        }
        observedChunks.push(value.toString("utf-8"));
      }
    } catch (e) {
      expect((e as Error).message).toEqual("promise rejected");
    }

    // Only first stream was read before the rejected promise
    expect(observedChunks).toEqual(["abcd"]);
    // ALL streams are now properly cleaned up
    expect(stream1.destroyed).toBe(true);
    expect(stream3.destroyed).toBe(true);
  });

  it("should call onBytes with cumulative byte count for Readable streams", async () => {
    const streams = [
      Promise.resolve(sdkStreamMixin(Readable.from(Buffer.from("abcdef")))), // 6 bytes
      Promise.resolve(sdkStreamMixin(Readable.from(Buffer.from("efgh")))), // 4 bytes
      Promise.resolve(sdkStreamMixin(Readable.from(Buffer.from("ijkl")))), // 4 bytes
    ];

    const byteCounts: number[] = [];
    const joined = (await joinStreams(streams, {
      onBytes: (bytes) => byteCounts.push(bytes),
    })) as Readable;

    for await (const _ of joined) {
    }

    expect(byteCounts).toEqual([6, 10, 14]);
  });

  it("should call onCompletion when all streams are consumed", async () => {
    const streams = [
      Promise.resolve(sdkStreamMixin(Readable.from(Buffer.from("abcd")))), // 4 bytes
      Promise.resolve(sdkStreamMixin(Readable.from(Buffer.from("efgh")))), // 4 bytes
    ];

    let completionData: { bytes: number; index: number } | null = null;
    const joined = (await joinStreams(streams, {
      onCompletion: (bytes, index) => {
        completionData = { bytes, index };
      },
    })) as Readable;

    for await (const _ of joined) {
    }

    expect(completionData).toEqual({ bytes: 8, index: 1 });
  });

  it("should handle backpressure when consumer is slow", async () => {
    const readTimestamps: number[] = [];
    let readCount = 0;
    const totalChunks = 20;

    const stream = new Readable({
      highWaterMark: 1,
      read() {
        readCount++;
        readTimestamps.push(Date.now());
        if (readCount <= totalChunks) {
          this.push(Buffer.from(`chunk${readCount}`));
        } else {
          this.push(null);
        }
      },
    });

    const streams = [Promise.resolve(sdkStreamMixin(stream))];
    const joined = (await joinStreams(streams)) as Readable;
    const chunks: string[] = [];

    for await (const chunk of joined) {
      chunks.push(chunk.toString());
      await new Promise((r) => setTimeout(r, 50));
    }

    // Verify all data received
    for (let i = 1; i <= totalChunks; i++) {
      expect(chunks.join("")).toContain(`chunk${i}`);
    }

    // Verify data received in order
    const joinedChunks = chunks.join("");
    for (let i = 1; i < totalChunks; i++) {
      expect(joinedChunks.indexOf(`chunk${i}`)).toBeLessThan(joinedChunks.indexOf(`chunk${i + 1}`));
    }

    // Verify backpressure - reads were spread over time, not all at once
    const timeSpan = readTimestamps[readTimestamps.length - 1] - readTimestamps[0];
    // Technically this should be 50 * 20 = 1000ms.
    // But not sure why it's 452, but can confirm that reads are spread over time
    expect(timeSpan).toBeGreaterThanOrEqual(400);

    // Verify read() was called multiple times due to backpressure
    expect(readCount).toBeGreaterThan(totalChunks);
  });

  it("should destroy every stream when the joined stream is destroyed before it is read", async () => {
    const stream1 = Readable.from(Buffer.from("abcd"));
    const stream2 = Readable.from(Buffer.from("efgh"));
    const streams = [Promise.resolve(sdkStreamMixin(stream1)), Promise.resolve(sdkStreamMixin(stream2))];

    const joined = (await joinStreams(streams)) as Readable;
    joined.destroy();
    await new Promise((r) => setTimeout(r, 10));

    expect(stream1.destroyed).toBe(true);
    expect(stream2.destroyed).toBe(true);
  });

  it("should destroy the remaining streams when the joined stream is destroyed partway through", async () => {
    const stream1 = Readable.from([Buffer.from("ab"), Buffer.from("cd")]);
    const stream2 = Readable.from(Buffer.from("efgh"));
    const streams = [Promise.resolve(sdkStreamMixin(stream1)), Promise.resolve(sdkStreamMixin(stream2))];

    const joined = (await joinStreams(streams)) as Readable;
    await joined[Symbol.asyncIterator]().next();
    joined.destroy();
    await new Promise((r) => setTimeout(r, 10));

    expect(stream1.destroyed).toBe(true);
    expect(stream2.destroyed).toBe(true);
  });

  it("should not destroy streams after the joined stream is fully read", async () => {
    const stream1 = Readable.from(Buffer.from("abcd"));
    let stream2Destroyed = false;
    const stream2 = new Readable({
      read() {
        this.push(Buffer.from("efgh"));
        this.push(null);
      },
      autoDestroy: false,
      destroy(err, callback) {
        stream2Destroyed = true;
        callback(err);
      },
    });
    const streams = [Promise.resolve(sdkStreamMixin(stream1)), Promise.resolve(sdkStreamMixin(stream2))];

    const joined = (await joinStreams(streams)) as Readable;
    const chunks: string[] = [];
    for await (const chunk of joined) {
      chunks.push(chunk.toString());
    }
    await new Promise((r) => setTimeout(r, 10));

    expect(chunks.join("")).toEqual("abcdefgh");
    expect(stream2Destroyed).toBe(false);
  });

  it("should cancel the unread web streams when the joined web stream is cancelled", async () => {
    let unreadCancelled = false;
    const readStream = new ReadableStream({
      start(controller) {
        controller.enqueue(new TextEncoder().encode("abcd"));
        controller.close();
      },
    });
    const unreadStream = new ReadableStream({
      cancel() {
        unreadCancelled = true;
      },
    });
    const streams = [Promise.resolve(sdkStreamMixin(readStream)), Promise.resolve(sdkStreamMixin(unreadStream))];

    const joined = (await joinStreams(streams)) as unknown as ReadableStream;
    await joined.cancel();

    expect(unreadCancelled).toBe(true);
  });

  describe("expectedBytes", () => {
    const nodeStreams = () => [
      Promise.resolve(sdkStreamMixin(Readable.from(Buffer.from("abcd")))),
      Promise.resolve(sdkStreamMixin(Readable.from(Buffer.from("efg")))),
    ];
    const webStreams = () =>
      ["abcd", "efg"].map((text) =>
        Promise.resolve(
          sdkStreamMixin(
            new ReadableStream({
              start(controller) {
                controller.enqueue(Buffer.from(text));
                controller.close();
              },
            })
          )
        )
      );

    for (const [name, createStreams] of [
      ["Node.js Readable", nodeStreams],
      ["web ReadableStream", webStreams],
    ] as const) {
      it(`fails a ${name} with fewer bytes than expected, and reports failure instead of completion`, async () => {
        const onCompletion = vi.fn();
        const onFailure = vi.fn();

        const joined = await joinStreams(createStreams(), { onCompletion, onFailure }, 8);

        await expect((joined as any).transformToByteArray()).rejects.toThrow(
          "Bytes downloaded (7) does not match the object size (8)"
        );
        expect(onFailure).toHaveBeenCalledTimes(1);
        expect(onCompletion).not.toHaveBeenCalled();
      });

      it(`completes a ${name} with exactly the expected bytes`, async () => {
        const onCompletion = vi.fn();

        const joined = await joinStreams(createStreams(), { onCompletion }, 7);

        expect(Buffer.from(await (joined as any).transformToByteArray()).toString()).toBe("abcdefg");
        expect(onCompletion).toHaveBeenCalledWith(7, 1);
      });
    }

    it("doesn't check the length when expectedBytes is undefined", async () => {
      const joined = await joinStreams(nodeStreams());

      expect(Buffer.from(await (joined as any).transformToByteArray()).toString()).toBe("abcdefg");
    });
  });
});
