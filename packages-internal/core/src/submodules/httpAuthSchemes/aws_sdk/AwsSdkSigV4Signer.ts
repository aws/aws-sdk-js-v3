import type { ServiceException } from "@smithy/core/client";
import { HttpRequest } from "@smithy/core/protocols";
import type {
  AuthScheme,
  AwsCredentialIdentity,
  HandlerExecutionContext,
  HttpRequest as IHttpRequest,
  HttpResponse,
  HttpSigner,
  Provider,
  RequestSigner,
} from "@smithy/types";
import { SMITHY_CONTEXT_KEY } from "@smithy/types";

import { getAgeHeader, getDateHeader, getSkewCorrectedDate, getUpdatedSystemClockOffset } from "../utils";
import { getSigningAccessKeyId, invalidateRejectedCredentials } from "./invalidateRejectedCredentials";
import type { AwsSdkSigV4AAuthResolvedConfig } from "./resolveAwsSdkSigV4AConfig";

/**
 * @internal
 */
const throwSigningPropertyError = <T>(name: string, property: T | undefined): T | never => {
  if (!property) {
    throw new Error(`Property \`${name}\` is not resolved for AWS SDK SigV4Auth`);
  }
  return property;
};

/**
 * @internal
 */
const hasEventStreamOutput = (signingProperties: Record<string, unknown>): boolean => {
  const context = signingProperties.context as HandlerExecutionContext | undefined;
  const eventStream = (context?.[SMITHY_CONTEXT_KEY] as { eventStream?: { output?: boolean } } | undefined)
    ?.eventStream;
  return eventStream?.output === true;
};

/**
 * @internal
 */
interface AwsSdkSigV4Config extends AwsSdkSigV4AAuthResolvedConfig {
  systemClockOffset: number;
  signer: (authScheme?: AuthScheme) => Promise<RequestSigner>;
  disableClockSkewCorrection?: Provider<boolean>;
}

/**
 * @internal
 */
interface AwsSdkSigV4AuthSigningProperties {
  config: AwsSdkSigV4Config;
  signer: RequestSigner;
  signingRegion?: string;
  signingRegionSet?: string[];
  signingName?: string;
}

/**
 * @internal
 */
interface AwsSdkSigV4Exception extends ServiceException {
  ServerTime?: string;
  $metadata: ServiceException["$metadata"] & {
    clockSkewCorrected?: boolean;
    credentialsInvalidated?: true;
  };
}

/**
 * @internal
 */
export const validateSigningProperties = async (
  signingProperties: Record<string, unknown>
): Promise<AwsSdkSigV4AuthSigningProperties> => {
  const context = throwSigningPropertyError(
    "context",
    signingProperties.context as HandlerExecutionContext | undefined
  );
  const config = throwSigningPropertyError("config", signingProperties.config as AwsSdkSigV4Config | undefined);
  const authScheme = context.endpointV2?.properties?.authSchemes?.[0];
  const signerFunction = throwSigningPropertyError(
    "signer",
    config.signer as ((authScheme?: AuthScheme) => Promise<RequestSigner>) | undefined
  );
  const signer = await signerFunction(authScheme);
  const signingRegion: string | undefined = signingProperties?.signingRegion as string | undefined;
  const signingRegionSet: string[] | undefined = signingProperties?.signingRegionSet as string[] | undefined;
  const signingName = signingProperties?.signingName as string | undefined;
  return {
    config,
    signer,
    signingRegion,
    signingRegionSet,
    signingName,
  };
};

/**
 * Note: this is not a signing algorithm implementation. The sign method
 * accepts the real signer as an input parameter.
 * @internal
 */
export class AwsSdkSigV4Signer implements HttpSigner {
  async sign(
    httpRequest: IHttpRequest,
    /**
     * `identity` is bound in {@link resolveAWSSDKSigV4Config}
     */
    identity: AwsCredentialIdentity,
    signingProperties: Record<string, unknown>
  ): Promise<IHttpRequest> {
    if (!HttpRequest.isInstance(httpRequest)) {
      throw new Error("The request is not an instance of `HttpRequest` and cannot be signed");
    }

    const validatedProps = await validateSigningProperties(signingProperties);

    const { config, signer } = validatedProps;
    let { signingRegion, signingName } = validatedProps;

    const handlerExecutionContext = signingProperties.context as HandlerExecutionContext;

    if (handlerExecutionContext?.authSchemes?.length ?? 0 > 1) {
      const [first, second] = handlerExecutionContext.authSchemes!;
      // since this is not the sigv4a signer, we accept the secondary authscheme's signing data
      // if the first authscheme is sigv4a and second is sigv4.
      if (first?.name === "sigv4a" && second?.name === "sigv4") {
        signingRegion = second?.signingRegion ?? signingRegion;
        signingName = second?.signingName ?? signingName;
      }
    }

    const noSkewCorrection = (await config.disableClockSkewCorrection?.()) === true;
    signingProperties._disableClockSkewCorrection = noSkewCorrection;

    // For event-stream outputs the signing middleware does not resolve until the
    // first stream event is deserialized, so the sampled response-received time is
    // the first-event arrival time, not the HTTP response time. On a delayed first
    // event this yields a bogus offset of ~-(delay)/2 and makes the event signer
    // stamp stale `:date` values the service rejects as `Signature expired`.
    const skipSkewSampling = noSkewCorrection || hasEventStreamOutput(signingProperties);
    signingProperties._skipClockSkewSampling = skipSkewSampling;

    if (!skipSkewSampling) {
      // Capture the clock offset before signing so errorHandler can detect concurrent corrections.
      signingProperties._preRequestSystemClockOffset = config.systemClockOffset;
      // Capture the raw send time (no skew applied) for the request duration guard.
      signingProperties._requestSentAt = Date.now();
    }

    const signedRequest = await signer.sign(httpRequest, {
      signingDate: noSkewCorrection ? new Date() : getSkewCorrectedDate(config.systemClockOffset),
      signingRegion: signingRegion,
      signingService: signingName,
    });
    // Saved per attempt, so errorHandler can invalidate the credentials that signed this request.
    signingProperties._signingAccessKeyId = getSigningAccessKeyId(signedRequest);
    return signedRequest;
  }

  errorHandler(signingProperties: Record<string, unknown>): (error: Error) => never {
    return (error: Error) => {
      const errorException = error as AwsSdkSigV4Exception;
      if (!signingProperties._skipClockSkewSampling && !signingProperties._disableClockSkewCorrection) {
        const serverTime: string | undefined = errorException.ServerTime ?? getDateHeader(errorException.$response);
        if (serverTime) {
          const config = throwSigningPropertyError("config", signingProperties.config as AwsSdkSigV4Config | undefined);
          const preRequestOffset = signingProperties._preRequestSystemClockOffset as number | undefined;
          const timeRequestSent = signingProperties._requestSentAt as number | undefined;
          const ageHeader = getAgeHeader(errorException.$response);
          const newOffset = getUpdatedSystemClockOffset(
            serverTime,
            config.systemClockOffset,
            timeRequestSent,
            ageHeader
          );

          // Unconditionally record the offset to heal clock drift over time,
          // even when the skew doesn't breach the retry threshold.
          config.systemClockOffset = newOffset;

          // Only mark as clockSkewCorrected (enabling retry) if the skew
          // exceeds the 4-minute detection threshold.
          const skewExceedsThreshold = Math.abs(newOffset) >= 240_000;
          const isLocalCorrection = newOffset !== preRequestOffset;
          const isConcurrentCorrection = preRequestOffset !== undefined && preRequestOffset !== newOffset;

          if (skewExceedsThreshold && (isLocalCorrection || isConcurrentCorrection) && errorException.$metadata) {
            errorException.$metadata.clockSkewCorrected = true;
          }
        }
      }
      invalidateRejectedCredentials(
        errorException,
        (signingProperties.config as { credentials?: unknown } | undefined)?.credentials,
        signingProperties._signingAccessKeyId as string | undefined
      );
      throw error;
    };
  }

  successHandler(httpResponse: HttpResponse | unknown, signingProperties: Record<string, unknown>): void {
    if (signingProperties._skipClockSkewSampling || signingProperties._disableClockSkewCorrection) {
      return;
    }
    const dateHeader = getDateHeader(httpResponse);
    if (dateHeader) {
      const config = throwSigningPropertyError("config", signingProperties.config as AwsSdkSigV4Config | undefined);
      const timeRequestSent = signingProperties._requestSentAt as number | undefined;
      const ageHeader = getAgeHeader(httpResponse);
      config.systemClockOffset = getUpdatedSystemClockOffset(
        dateHeader,
        config.systemClockOffset,
        timeRequestSent,
        ageHeader
      );
    }
  }
}

/**
 * @internal
 * @deprecated renamed to {@link AwsSdkSigV4Signer}
 */
export const AWSSDKSigV4Signer = AwsSdkSigV4Signer;
