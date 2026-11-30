import { Buffer } from "node:buffer";
import { describe, expect, test as it } from "vitest";

import type { RawDataPart as DataPart } from "../Upload";
import { getChunkStream } from "./getChunkStream";

describe(getChunkStream.name, () => {
  const view = (backingSize: number, offset: number, length: number, fill: number) =>
    new Uint8Array(backingSize).fill(fill, offset, offset + length).subarray(offset, offset + length);

  const getParts = async (chunks: Uint8Array[], partSize: number, onConsumed?: (chunk: Uint8Array) => void) => {
    const parts: DataPart[] = [];
    const getNextData = async function* () {
      for (const chunk of chunks) {
        yield chunk;
        // Resuming here means the chunker has finished with this chunk.
        onConsumed?.(chunk);
      }
    };
    for await (const part of getChunkStream(undefined, partSize, getNextData)) {
      parts.push(part);
    }
    return parts;
  };

  it("does not reference the backing store of small views after consuming them", async () => {
    const chunks = [
      view(65_536, 10, 100, 1),
      view(65_536, 0, 3_000, 2),
      new Uint8Array(500).fill(3),
      view(65_536, 200, 4_000, 4),
      view(100_000, 5, 20_000, 5),
      view(65_536, 4_096, 1, 6),
      Buffer.from(new ArrayBuffer(65_536), 64, 2_048).fill(7),
    ];
    const isSparse = (chunk: Uint8Array) => chunk.buffer.byteLength > chunk.byteLength * 2;
    const expected = Buffer.concat(chunks);

    const parts = await getParts(chunks, 8_192, (chunk) => {
      if (isSparse(chunk)) {
        // Detaching the backing store empties any view the chunker kept instead of copying.
        structuredClone(chunk.buffer, { transfer: [chunk.buffer] });
        expect(chunk.byteLength).toBe(0);
      }
    });

    expect(parts.map(({ partNumber, lastPart }) => ({ partNumber, lastPart }))).toEqual([
      { partNumber: 1, lastPart: undefined },
      { partNumber: 2, lastPart: undefined },
      { partNumber: 3, lastPart: undefined },
      { partNumber: 4, lastPart: true },
    ]);
    expect(parts.map((part) => (part.data as Uint8Array).byteLength)).toEqual([8_192, 8_192, 8_192, 5_073]);
    expect(Buffer.concat(parts.map((part) => part.data as Uint8Array))).toEqual(expected);
  });

  it("copies a small view of a larger backing store in the final part", async () => {
    const chunk = view(65_536, 32, 64, 9);

    const [part] = await getParts([chunk], 1_024);

    expect(part.lastPart).toBe(true);
    expect(part.data).toEqual(new Uint8Array(64).fill(9));
    expect((part.data as Uint8Array).buffer).not.toBe(chunk.buffer);
  });

  it("preserves the Buffer or Uint8Array representation of copied views", async () => {
    const smallBuffer = Buffer.from(new ArrayBuffer(65_536), 8, 16);
    const largeBuffer = Buffer.from(new ArrayBuffer(65_536), 8, 8_192);
    const smallView = view(65_536, 8, 16, 1);

    for (const chunk of [smallBuffer, largeBuffer, smallView]) {
      const [part] = await getParts([chunk], 16_384);
      expect((part.data as Uint8Array).buffer).not.toBe(chunk.buffer);
      expect(Buffer.isBuffer(part.data)).toBe(Buffer.isBuffer(chunk));
    }
  });

  it("does not copy views that use most of their backing store", async () => {
    const compactChunk = new Uint8Array(512).fill(1);
    const halfUsedView = view(1_024, 0, 512, 2);

    const [compactPart] = await getParts([compactChunk], 1_024);
    const [halfUsedPart] = await getParts([halfUsedView], 1_024);

    expect(compactPart.data).toBe(compactChunk);
    expect(halfUsedPart.data).toBe(halfUsedView);
  });
});
