import type { OptionalSigV4aSigner, SignatureV4CryptoInit, SignatureV4Init } from "@smithy/signature-v4";
import { signatureV4aContainer } from "@smithy/signature-v4";
import type {
  AwsCredentialIdentity,
  HttpRequest,
  RequestPresigner,
  RequestPresigningArguments,
  RequestSigner,
  RequestSigningArguments,
} from "@smithy/types";

import type { OptionalCrtSignerV4 } from "./signature-v4-crt-container";
import { signatureV4CrtContainer } from "./signature-v4-crt-container";
import { SignatureV4SignWithCredentials } from "./SignatureV4SignWithCredentials";

/**
 * @internal
 */
export type SignatureV4MultiRegionInit = SignatureV4Init &
  SignatureV4CryptoInit & {
    runtime?: string;
  };

/**
 * @internal
 */
export type SignatureV4MultiRegionSigningArguments = RequestSigningArguments & {
  /**
   * This field instructs the signer to use sigv4a because the signingRegion is ambiguous when it isn't `*`, and is for example a single region.
   */
  signingAlgorithm?: "sigv4a";
};

/**
 * @internal
 */
export type SignatureV4MultiRegionPresigningArguments = RequestPresigningArguments &
  Pick<SignatureV4MultiRegionSigningArguments, "signingAlgorithm">;

/**
 * A SigV4-compatible signer for Sigv4a.
 * @internal
 */
export class SignatureV4MultiRegion implements RequestPresigner, RequestSigner {
  private sigv4aSigner?: InstanceType<OptionalCrtSignerV4> | InstanceType<OptionalSigV4aSigner>;
  private readonly sigv4Signer: SignatureV4SignWithCredentials;
  private readonly signerOptions: SignatureV4MultiRegionInit;

  public static sigv4aDependency(): "none" | "js" | "crt" {
    if (typeof signatureV4CrtContainer.CrtSignerV4 === "function") {
      return "crt";
    } else if (typeof signatureV4aContainer.SignatureV4a === "function") {
      return "js";
    }
    return "none";
  }

  constructor(options: SignatureV4MultiRegionInit) {
    this.sigv4Signer = new SignatureV4SignWithCredentials(options);
    this.signerOptions = options;
  }

  public async sign(
    requestToSign: HttpRequest,
    options: SignatureV4MultiRegionSigningArguments = {}
  ): Promise<HttpRequest> {
    if (isSigV4a(options)) {
      return this.getSigv4aSigner().sign(requestToSign, options);
    }
    return this.sigv4Signer.sign(requestToSign, options);
  }

  /**
   * Sign with alternate credentials to the ones provided in the constructor.
   * Note: This is only supported for SigV4a when using the CRT implementation.
   */
  public async signWithCredentials(
    requestToSign: HttpRequest,
    credentials: AwsCredentialIdentity,
    options: SignatureV4MultiRegionSigningArguments = {}
  ): Promise<HttpRequest> {
    if (isSigV4a(options)) {
      const signer = this.getSigv4aSigner();
      const CrtSignerV4 = signatureV4CrtContainer.CrtSignerV4;
      // Check if the SigV4a signer is the CRT implementation, as JS doesn't support signWithCredentials
      if (CrtSignerV4 && signer instanceof CrtSignerV4) {
        return signer.signWithCredentials(requestToSign, credentials, options);
      } else {
        throw new Error(
          `signWithCredentials with signingRegion '*' is only supported when using the CRT dependency @aws-sdk/signature-v4-crt. ` +
            `Please check whether you have installed the "@aws-sdk/signature-v4-crt" package explicitly. ` +
            `You must also register the package by calling [require("@aws-sdk/signature-v4-crt");] ` +
            `or an ESM equivalent such as [import "@aws-sdk/signature-v4-crt";]. ` +
            `For more information please go to https://github.com/aws/aws-sdk-js-v3#functionality-requiring-aws-common-runtime-crt`
        );
      }
    }
    return this.sigv4Signer.signWithCredentials(requestToSign, credentials, options);
  }

  /**
   * Presign a request.
   * Note: This is only supported for SigV4a when using the CRT implementation.
   */
  public async presign(
    originalRequest: HttpRequest,
    options: SignatureV4MultiRegionPresigningArguments = {}
  ): Promise<HttpRequest> {
    if (isSigV4a(options)) {
      const signer = this.getSigv4aSigner();
      const CrtSignerV4 = signatureV4CrtContainer.CrtSignerV4;
      // Check if the SigV4a signer is the CRT implementation, as JS doesn't support presign
      if (CrtSignerV4 && signer instanceof CrtSignerV4) {
        return signer.presign(originalRequest, options);
      } else {
        throw new Error(
          `presign with signingRegion '*' is only supported when using the CRT dependency @aws-sdk/signature-v4-crt. ` +
            `Please check whether you have installed the "@aws-sdk/signature-v4-crt" package explicitly. ` +
            `You must also register the package by calling [require("@aws-sdk/signature-v4-crt");] ` +
            `or an ESM equivalent such as [import "@aws-sdk/signature-v4-crt";]. ` +
            `For more information please go to https://github.com/aws/aws-sdk-js-v3#functionality-requiring-aws-common-runtime-crt`
        );
      }
    }
    return this.sigv4Signer.presign(originalRequest, options);
  }

  public async presignWithCredentials(
    originalRequest: HttpRequest,
    credentials: AwsCredentialIdentity,
    options: SignatureV4MultiRegionPresigningArguments = {}
  ): Promise<HttpRequest> {
    if (isSigV4a(options)) {
      throw new Error("Method presignWithCredentials is not supported for [signingRegion=*].");
    }
    return this.sigv4Signer.presignWithCredentials(originalRequest, credentials, options);
  }

  private getSigv4aSigner(): InstanceType<OptionalCrtSignerV4> | InstanceType<OptionalSigV4aSigner> {
    if (!this.sigv4aSigner) {
      const CrtSignerV4 = signatureV4CrtContainer.CrtSignerV4;
      const JsSigV4aSigner = signatureV4aContainer.SignatureV4a;

      if (this.signerOptions.runtime === "node") {
        if (!CrtSignerV4 && !JsSigV4aSigner) {
          throw new Error(
            "Neither CRT nor JS SigV4a implementation is available. " +
              "Please load either @aws-sdk/signature-v4-crt or @aws-sdk/signature-v4a. " +
              "For more information please go to " +
              "https://github.com/aws/aws-sdk-js-v3#functionality-requiring-aws-common-runtime-crt"
          );
        }

        if (CrtSignerV4 && typeof CrtSignerV4 === "function") {
          this.sigv4aSigner = new CrtSignerV4({
            ...this.signerOptions,
            signingAlgorithm: 1,
          });
        } else if (JsSigV4aSigner && typeof JsSigV4aSigner === "function") {
          this.sigv4aSigner = new JsSigV4aSigner({
            ...this.signerOptions,
          });
        } else {
          throw new Error(
            "Available SigV4a implementation is not a valid constructor. " +
              "Please ensure you've properly imported @aws-sdk/signature-v4-crt or @aws-sdk/signature-v4a." +
              "For more information please go to " +
              "https://github.com/aws/aws-sdk-js-v3#functionality-requiring-aws-common-runtime-crt"
          );
        }
      } else {
        if (!JsSigV4aSigner || typeof JsSigV4aSigner !== "function") {
          throw new Error(
            "JS SigV4a implementation is not available or not a valid constructor. " +
              "Please check whether you have installed the @aws-sdk/signature-v4a package explicitly. The CRT implementation is not available for browsers. " +
              "You must also register the package by calling [require('@aws-sdk/signature-v4a');] " +
              "or an ESM equivalent such as [import '@aws-sdk/signature-v4a';]. " +
              "For more information please go to " +
              "https://github.com/aws/aws-sdk-js-v3#using-javascript-non-crt-implementation-of-sigv4a"
          );
        }

        this.sigv4aSigner = new JsSigV4aSigner({
          ...this.signerOptions,
        });
      }
    }
    return this.sigv4aSigner;
  }
}

/**
 * @internal
 */
export function isSigV4a(options: SignatureV4MultiRegionSigningArguments = {}): boolean {
  return options.signingAlgorithm === "sigv4a" || options.signingRegion === "*";
}
