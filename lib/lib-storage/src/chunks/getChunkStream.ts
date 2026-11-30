// eslint-disable-next-line n/prefer-node-protocol
import { Buffer } from "buffer"; // do not remove this import: Node.js buffer or buffer NPM module for browser.

import type { RawDataPart } from "../Upload";

/**
 * Size of the blocks that small copied views are packed into.
 */
const COPY_BLOCK_SIZE = 64 * 1024;

/**
 * Views larger than this are copied into their own allocation instead of a shared block,
 * which bounds the unused space left at the end of each block.
 */
const MAX_PACKED_COPY_SIZE = 4 * 1024;

interface Buffers {
  chunks: Uint8Array[];
  length: number;
}

interface CopyBlock {
  block?: ArrayBuffer;
  offset: number;
}

export async function* getChunkStream<T>(
  data: T,
  partSize: number,
  getNextData: (data: T) => AsyncGenerator<Uint8Array>
): AsyncGenerator<RawDataPart, void, undefined> {
  let partNumber = 1;
  const currentBuffer: Buffers = { chunks: [], length: 0 };
  const copyBlock: CopyBlock = { offset: 0 };

  for await (const datum of getNextData(data)) {
    currentBuffer.chunks.push(compact(datum, copyBlock));
    currentBuffer.length += datum.byteLength;

    while (currentBuffer.length > partSize) {
      /**
       * Concat all the buffers together once if there is more than one to concat. Attempt
       * to minimize concats as Buffer.Concat is an extremely expensive operation.
       */
      const dataChunk = currentBuffer.chunks.length > 1 ? Buffer.concat(currentBuffer.chunks) : currentBuffer.chunks[0];

      yield {
        partNumber,
        data: dataChunk.subarray(0, partSize),
      };

      // Reset the buffer.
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

/**
 * Streams may yield small views into much larger allocations, such as Buffers sliced from the
 * Node.js allocation pool or from a socket read. Buffering such a view until a part is complete
 * keeps its entire backing allocation alive, so a part can retain far more memory than its size.
 *
 * Views that use at least half of their backing store are kept as-is. Smaller views are copied,
 * and small copies are packed together to avoid an allocation per chunk.
 */
function compact(view: Uint8Array, copyBlock: CopyBlock): Uint8Array {
  if (view.buffer.byteLength <= view.byteLength * 2) {
    return view;
  }
  let copy: Uint8Array;
  if (view.byteLength > MAX_PACKED_COPY_SIZE) {
    copy = new Uint8Array(view.byteLength);
  } else {
    if (!copyBlock.block || copyBlock.block.byteLength - copyBlock.offset < view.byteLength) {
      copyBlock.block = new ArrayBuffer(COPY_BLOCK_SIZE);
      copyBlock.offset = 0;
    }
    copy = new Uint8Array(copyBlock.block, copyBlock.offset, view.byteLength);
    copyBlock.offset += view.byteLength;
  }
  copy.set(view);
  // Preserve the input representation; Buffer.from does not copy an ArrayBuffer range.
  return Buffer.isBuffer(view) ? Buffer.from(copy.buffer, copy.byteOffset, copy.byteLength) : copy;
}
