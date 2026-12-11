import { TreeHash } from "@aws-sdk/sha256-tree-hash";
import { blobReader } from "@smithy/core/checksum";
import { isArrayBuffer, toHex, toUint8Array } from "@smithy/core/serde";
import type { ChecksumConstructor, Decoder, HashConstructor, HttpRequest } from "@smithy/types";

const MiB = 1024 * 1024;

/**
 * @internal
 */
export async function bodyChecksumGenerator(
  request: HttpRequest,
  options: {
    sha256: ChecksumConstructor | HashConstructor;
    utf8Decoder: Decoder;
  }
): Promise<[string, string]> {
  const contentHash = new options.sha256();
  const treeHash = new TreeHash(options.sha256, options.utf8Decoder);
  const { body } = request;
  if (typeof body === "string" || ArrayBuffer.isView(body) || isArrayBuffer(body)) {
    contentHash.update(toUint8Array(body));
    treeHash.update(toUint8Array(body));
  } else {
    if (
      Boolean(body) &&
      (Object.prototype.toString.call(body) === "[object Blob]" || body.constructor?.name === "Blob")
    ) {
      await blobReader(
        body,
        (chunk: any) => {
          treeHash?.update(chunk);
          contentHash?.update(chunk);
        },
        MiB
      );
    } else {
      throw new Error("Unable to calculate checksum for a stream, buffer into a Blob, Uint8Array, or string first.");
    }
  }

  return [toHex(await contentHash.digest()), toHex(await treeHash.digest())];
}
