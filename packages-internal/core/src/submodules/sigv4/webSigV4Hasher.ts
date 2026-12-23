import { Sha256 } from "@smithy/core/checksum";
import { fromUtf8, toHex } from "@smithy/core/serde";

import type { SigV4Hasher } from "./bindAwsSignatureV4";

const hmac = async (secret: string | Uint8Array, data: string): Promise<Uint8Array> => {
  const hash = new Sha256(secret);
  hash.update(fromUtf8(data));
  return hash.digest();
};

/**
 * @internal
 */
export const webSigV4Hasher: SigV4Hasher<Uint8Array> = {
  sha256Hex: async (data) => {
    const hash = new Sha256();
    hash.update(typeof data === "string" ? fromUtf8(data) : data);
    return toHex(await hash.digest());
  },

  deriveKey: async (secretAccessKey, shortDate, region, service) => {
    let key = await hmac(`AWS4${secretAccessKey}`, shortDate);
    key = await hmac(key, region);
    key = await hmac(key, service);
    return hmac(key, "aws4_request");
  },

  hmacHex: async (key, data) => toHex(await hmac(key, data)),
};
