import { HttpRequest } from "@smithy/core/protocols";
import type { AwsCredentialIdentity, HttpRequest as IHttpRequest } from "@smithy/types";

import { getSkewCorrectedDate } from "../utils";
import { AwsSdkSigV4Signer, validateSigningProperties } from "./AwsSdkSigV4Signer";
import { getSigningAccessKeyId } from "./invalidateRejectedCredentials";

/**
 * @internal
 * Note: this is not a signing algorithm implementation. The sign method
 * accepts the real signer as an input parameter.
 */
export class AwsSdkSigV4ASigner extends AwsSdkSigV4Signer {
  async sign(
    httpRequest: IHttpRequest,
    identity: AwsCredentialIdentity,
    signingProperties: Record<string, unknown>
  ): Promise<IHttpRequest> {
    if (!HttpRequest.isInstance(httpRequest)) {
      throw new Error("The request is not an instance of `HttpRequest` and cannot be signed");
    }

    const { config, signer, signingRegion, signingRegionSet, signingName } =
      await validateSigningProperties(signingProperties);

    const configResolvedSigningRegionSet = await config.sigv4aSigningRegionSet?.();

    const multiRegionOverride: string | undefined = (
      configResolvedSigningRegionSet ??
      signingRegionSet ??
      (signingRegion ? [signingRegion] : undefined)
    )?.join(",");

    const noSkewCorrection = (await config.disableClockSkewCorrection?.()) === true;
    signingProperties._disableClockSkewCorrection = noSkewCorrection;

    if (!noSkewCorrection) {
      signingProperties._preRequestSystemClockOffset = config.systemClockOffset;
      // Capture the raw send time (no skew applied) for the request duration guard.
      signingProperties._requestSentAt = Date.now();
    }

    const signingArguments = {
      signingDate: noSkewCorrection ? new Date() : getSkewCorrectedDate(config.systemClockOffset),
      signingRegion: multiRegionOverride,
      signingService: signingName,
      signingAlgorithm: "sigv4a",
    };
    const signedRequest = await signer.sign(httpRequest, signingArguments);
    // Saved per attempt, so errorHandler can invalidate the credentials that signed this request.
    signingProperties._signingAccessKeyId = getSigningAccessKeyId(signedRequest);
    return signedRequest;
  }
}
