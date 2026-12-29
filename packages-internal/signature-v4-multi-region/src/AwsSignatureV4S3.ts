import type { AwsCredentialIdentity } from "@aws-sdk/types";
import type { HttpRequest, RequestPresigningArguments, RequestSigningArguments } from "@smithy/types";

import { AwsSignatureV4MultiRegion } from "./AwsSignatureV4MultiRegion";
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
    options: RequestSigningArguments = {}
  ): Promise<HttpRequest> {
    if (options.signingRegion === "*") {
      return this.getCrtSigner("signWithCredentials").signWithCredentials(requestToSign, credentials, options);
    }
    requestToSign.headers[SESSION_TOKEN_HEADER] = credentials.sessionToken!;
    return this.signRequest(requestToSign, options, withoutSessionToken(credentials));
  }

  public async presignWithCredentials(
    originalRequest: HttpRequest,
    credentials: AwsCredentialIdentity,
    options: RequestPresigningArguments = {}
  ): Promise<HttpRequest> {
    if (options.signingRegion === "*") {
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
