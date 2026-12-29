import type { AwsSignatureV4Constructor, AwsSignatureV4Signer } from "./bindAwsSignatureV4";
import { bindAwsSignatureV4 } from "./bindAwsSignatureV4";
import { webSigV4Hasher } from "./webSigV4Hasher";

/**
 * SigV4 signer for browsers and React Native.
 *
 * @public
 */
export type AwsSignatureV4 = AwsSignatureV4Signer;

/**
 * @public
 */
export const AwsSignatureV4: AwsSignatureV4Constructor = bindAwsSignatureV4(webSigV4Hasher);

export type { AwsSignatureV4Constructor, AwsSignatureV4Init, AwsSignatureV4Signer } from "./bindAwsSignatureV4";
