import type { AwsCredentialIdentity } from "@aws-sdk/types";
import type { HttpRequest } from "@smithy/types";

import { AwsSignatureV4MultiRegion } from "./AwsSignatureV4MultiRegion";
import type {
  SignatureV4MultiRegionPresigningArguments,
  SignatureV4MultiRegionSigningArguments,
} from "./SignatureV4MultiRegion";
import { isSigV4a } from "./SignatureV4MultiRegion";
import { SESSION_TOKEN_HEADER, SESSION_TOKEN_QUERY_PARAM } from "./SignatureV4SignWithCredentials";

/**
 * Multi-region SigV4 signer with the S3 Express methods that sign with credentials given per call.
 *
 * @internal
 */
export class AwsSignatureV4S3 extends AwsSignatureV4MultiRegion {
  public async signWithCredentials(
    requestToSign: HttpRequest,
    credentials: AwsCredentialIdentity,
    options: SignatureV4MultiRegionSigningArguments = {}
  ): Promise<HttpRequest> {
    if (isSigV4a(options)) {
      return this.getCrtSigner("signWithCredentials").signWithCredentials(requestToSign, credentials, options);
    }
    requestToSign.headers[SESSION_TOKEN_HEADER] = credentials.sessionToken!;
    return this.signRequest(requestToSign, options, withoutSessionToken(credentials));
  }

  public async presignWithCredentials(
    originalRequest: HttpRequest,
    credentials: AwsCredentialIdentity,
    options: SignatureV4MultiRegionPresigningArguments = {}
  ): Promise<HttpRequest> {
    if (isSigV4a(options)) {
      throw new Error("Method presignWithCredentials is not supported for [signingRegion=*].");
    }
    delete originalRequest.headers[SESSION_TOKEN_HEADER];
    originalRequest.headers[SESSION_TOKEN_QUERY_PARAM] = credentials.sessionToken!;
    originalRequest.query = originalRequest.query ?? {};
    originalRequest.query[SESSION_TOKEN_QUERY_PARAM] = credentials.sessionToken!;
    return this.presignWith(originalRequest, options, withoutSessionToken(credentials));
  }
}

const withoutSessionToken = (credentials: AwsCredentialIdentity): AwsCredentialIdentity => ({
  accessKeyId: credentials.accessKeyId,
  secretAccessKey: credentials.secretAccessKey,
  expiration: credentials.expiration,
});
