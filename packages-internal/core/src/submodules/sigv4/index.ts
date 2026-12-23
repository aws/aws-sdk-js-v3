import type { AwsSignatureV4Constructor, AwsSignatureV4Signer } from "./bindAwsSignatureV4";
import { bindAwsSignatureV4 } from "./bindAwsSignatureV4";
import { nodeSigV4Hasher } from "./nodeSigV4Hasher";

/**
 * SigV4 signer for Node.js.
 *
 * @public
 */
export type AwsSignatureV4 = AwsSignatureV4Signer;

/**
 * @public
 */
export const AwsSignatureV4: AwsSignatureV4Constructor = bindAwsSignatureV4(nodeSigV4Hasher);

export type { AwsSignatureV4Constructor, AwsSignatureV4Init, AwsSignatureV4Signer } from "./bindAwsSignatureV4";
