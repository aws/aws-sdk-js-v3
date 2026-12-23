import type { KeyObject } from "node:crypto";
import { createHash, createHmac, createSecretKey } from "node:crypto";
import * as nodeCrypto from "node:crypto";

import type { SigV4Hasher } from "./bindAwsSignatureV4";

// crypto.hash is missing before Node 20.12 and a named import would fail to link in ESM.
const oneShotHash: typeof nodeCrypto.hash | undefined = nodeCrypto.hash;

/**
 * @internal
 */
export const nodeSigV4Hasher: SigV4Hasher<KeyObject> = {
  sha256Hex: (data) =>
    oneShotHash ? oneShotHash("sha256", data, "hex") : createHash("sha256").update(data).digest("hex"),

  deriveKey: (secretAccessKey, shortDate, region, service) => {
    let key: Buffer = createHmac("sha256", `AWS4${secretAccessKey}`).update(shortDate).digest();
    key = createHmac("sha256", key).update(region).digest();
    key = createHmac("sha256", key).update(service).digest();
    key = createHmac("sha256", key).update("aws4_request").digest();
    // Node 24 createHmac with a Buffer key costs about 6x a KeyObject.
    return createSecretKey(key);
  },

  hmacHex: (key, data) => createHmac("sha256", key).update(data, "utf8").digest("hex"),
};
