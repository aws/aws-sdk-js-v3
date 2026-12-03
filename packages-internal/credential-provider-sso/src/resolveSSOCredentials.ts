import { type CredentialSourceOptions, markUnrecoverable, setCredentialFeature } from "@aws-sdk/core/client";
import { fromSso as getSsoTokenProvider } from "@aws-sdk/token-providers";
import type { SSOToken } from "@smithy/core/config";
import { CredentialsProviderError, getSSOTokenFromFile } from "@smithy/core/config";
import type { AwsCredentialIdentity } from "@smithy/types";

import type { FromSSOInit, SsoCredentialsParameters } from "./fromSSO";
import type { GetRoleCredentialsCommandOutput } from "./loadSso";

const SHOULD_FAIL_CREDENTIAL_CHAIN = false;

/**
 * @internal
 */
export const resolveSSOCredentials = async ({
  ssoStartUrl,
  ssoSession,
  ssoAccountId,
  ssoRegion,
  ssoRoleName,
  ssoClient,
  clientConfig,
  parentClientConfig,
  callerClientConfig,
  profile,
  filepath,
  configFilepath,
  ignoreCache,
  logger,
  cachedCredentialsValid,
}: FromSSOInit &
  SsoCredentialsParameters &
  Pick<CredentialSourceOptions, "cachedCredentialsValid">): Promise<AwsCredentialIdentity> => {
  let token: SSOToken;
  const refreshMessage = `To refresh this SSO session run aws sso login with the corresponding profile.`;

  if (ssoSession) {
    try {
      const _token = await getSsoTokenProvider({
        profile,
        filepath,
        configFilepath,
        ignoreCache,
        clientConfig,
        parentClientConfig,
        logger,
      })({ callerClientConfig });
      token = {
        accessToken: _token.token,
        expiresAt: new Date(_token.expiration!).toISOString(),
      };
    } catch (e) {
      // A `TokenProviderError` means the token provider couldn't return a usable token, which
      // `classifyTokenFailure` sorts out. Anything else here, such as a filesystem error reading the
      // config files, may be transient, so it stays recoverable and the lifecycle backs off.
      const failure =
        e?.name === "TokenProviderError"
          ? await classifyTokenFailure(ssoSession, cachedCredentialsValid)
          : "recoverable";
      const message = failure === "expired" ? `${TOKEN_NOT_REFRESHED} ${e.message}` : e.message;
      const error = new CredentialsProviderError(message, { tryNextLink: SHOULD_FAIL_CREDENTIAL_CHAIN, logger });
      throw failure === "unrecoverable" ? markUnrecoverable(error) : error;
    }
  } else {
    try {
      token = await getSSOTokenFromFile(ssoStartUrl);
    } catch (e) {
      // Unrecoverable: the legacy token file is absent or unparseable. Re-reading it cannot
      // change that, and only `aws sso login` recreates it.
      throw markUnrecoverable(
        new CredentialsProviderError(`The SSO session associated with this profile is invalid. ${refreshMessage}`, {
          tryNextLink: SHOULD_FAIL_CREDENTIAL_CHAIN,
          logger,
        })
      );
    }
    // Unrecoverable: without an accessToken or a valid expiresAt the token can't authorize GetRoleCredentials,
    // and only `aws sso login` writes a usable one.
    if (!token?.accessToken || Number.isNaN(new Date(token.expiresAt).getTime())) {
      throw markUnrecoverable(
        new CredentialsProviderError(`The SSO session associated with this profile is invalid. ${refreshMessage}`, {
          tryNextLink: SHOULD_FAIL_CREDENTIAL_CHAIN,
          logger,
        })
      );
    }
  }

  if (new Date(token.expiresAt).getTime() - Date.now() <= 0) {
    // Unrecoverable once no cached credentials are valid: the token is past its own expiry, so SSO
    // would reject it, and only `aws sso login` issues a replacement. While cached credentials are
    // still valid they authorize requests, so it stays recoverable and the lifecycle keeps them.
    if (cachedCredentialsValid) {
      throw new CredentialsProviderError(`${TOKEN_NOT_REFRESHED} ${refreshMessage}`, {
        tryNextLink: SHOULD_FAIL_CREDENTIAL_CHAIN,
        logger,
      });
    }
    throw markUnrecoverable(
      new CredentialsProviderError(`The SSO session associated with this profile has expired. ${refreshMessage}`, {
        tryNextLink: SHOULD_FAIL_CREDENTIAL_CHAIN,
        logger,
      })
    );
  }

  const { accessToken } = token;

  const { SSOClient, GetRoleCredentialsCommand } = await import("./loadSso.js");

  const sso =
    ssoClient ||
    new SSOClient(
      Object.assign({}, clientConfig ?? {}, {
        logger: clientConfig?.logger ?? callerClientConfig?.logger ?? parentClientConfig?.logger,
        // regions from outer clients are not used here because the credential set must include a region.
        // the only possible override is from the clientConfig property of the credential provider.
        region: clientConfig?.region ?? ssoRegion,
        userAgentAppId:
          clientConfig?.userAgentAppId ?? callerClientConfig?.userAgentAppId ?? parentClientConfig?.userAgentAppId,
      })
    );
  let ssoResp: GetRoleCredentialsCommandOutput;
  try {
    ssoResp = await sso.send(
      new GetRoleCredentialsCommand({
        accountId: ssoAccountId,
        roleName: ssoRoleName,
        accessToken,
      })
    );
  } catch (e) {
    const error = new CredentialsProviderError(e, {
      tryNextLink: SHOULD_FAIL_CREDENTIAL_CHAIN,
      logger,
    });
    // Unrecoverable: `UnauthorizedException` means SSO rejected the token itself, so sending the
    // same token again cannot succeed until `aws sso login` is run again. Other failures,
    // such as throttling or a 5xx, may be transient and stay recoverable.
    throw e?.name === "UnauthorizedException" ? markUnrecoverable(error) : error;
  }

  const {
    roleCredentials: { accessKeyId, secretAccessKey, sessionToken, expiration, credentialScope, accountId } = {},
  } = ssoResp as unknown as {
    roleCredentials: {
      accessKeyId?: string;
      secretAccessKey?: string;
      sessionToken?: string;
      expiration?: Date | string;
      credentialScope?: string;
      accountId?: string;
    };
  };

  if (!accessKeyId || !secretAccessKey || !sessionToken || !expiration) {
    throw new CredentialsProviderError("SSO returns an invalid temporary credential.", {
      tryNextLink: SHOULD_FAIL_CREDENTIAL_CHAIN,
      logger,
    });
  }

  const credentials = {
    accessKeyId,
    secretAccessKey,
    sessionToken,
    expiration: new Date(expiration),
    ...(credentialScope && { credentialScope }),
    ...(accountId && { accountId }),
  };

  if (ssoSession) {
    setCredentialFeature(credentials, "CREDENTIALS_SSO", "s");
  } else {
    setCredentialFeature(credentials, "CREDENTIALS_SSO_LEGACY", "u");
  }

  return credentials;
};

/**
 * Reads the cached SSO token again to tell why the token provider failed.
 *
 * - `unrecoverable`: the token is missing, unparseable, or missing `accessToken` or `expiresAt`, since
 *   only `aws sso login` writes a usable one. Also an expired token once no cached credentials are valid.
 * - `expired`: the token expired and couldn't be refreshed, but the cached credentials still authorize
 *   requests, so the lifecycle keeps them and backs off.
 * - `recoverable`: the token hasn't expired, so only its refresh failed.
 */
const classifyTokenFailure = async (
  ssoSession: string,
  cachedCredentialsValid?: boolean
): Promise<"unrecoverable" | "expired" | "recoverable"> => {
  let token: SSOToken;
  try {
    token = await getSSOTokenFromFile(ssoSession);
  } catch {
    return "unrecoverable";
  }
  const expiresAtMs = new Date(token?.expiresAt).getTime();
  if (!token?.accessToken || Number.isNaN(expiresAtMs)) {
    return "unrecoverable";
  }
  if (expiresAtMs > Date.now()) {
    return "recoverable";
  }
  return cachedCredentialsValid ? "expired" : "unrecoverable";
};

const TOKEN_NOT_REFRESHED = "The SSO token has expired and could not be refreshed.";
