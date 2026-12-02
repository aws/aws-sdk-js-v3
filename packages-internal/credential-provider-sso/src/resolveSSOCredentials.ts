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
      const error = new CredentialsProviderError(e.message, {
        tryNextLink: SHOULD_FAIL_CREDENTIAL_CHAIN,
        logger,
      });
      // A `TokenProviderError` means the token provider couldn't return a usable token, which
      // `isUnrecoverableTokenFailure` classifies. Anything else here, such as a filesystem error
      // reading the config files, may be transient, so it stays recoverable and the lifecycle backs off.
      throw e?.name === "TokenProviderError" && (await isUnrecoverableTokenFailure(ssoSession, cachedCredentialsValid))
        ? markUnrecoverable(error)
        : error;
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
  }

  if (new Date(token.expiresAt).getTime() - Date.now() <= 0) {
    const error = new CredentialsProviderError(
      `The SSO session associated with this profile has expired. ${refreshMessage}`,
      { tryNextLink: SHOULD_FAIL_CREDENTIAL_CHAIN, logger }
    );
    // Unrecoverable once no cached credentials are valid: the token is past its own expiry, so SSO
    // would reject it, and only `aws sso login` issues a replacement. While cached credentials are
    // still valid they authorize requests, so it stays recoverable and the lifecycle keeps them.
    throw cachedCredentialsValid ? error : markUnrecoverable(error);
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
 * - Missing, unparseable, or missing `accessToken` or `expiresAt`: unrecoverable, since only
 *   `aws sso login` writes a usable token.
 * - Expired, so it couldn't be refreshed: unrecoverable once no cached credentials are valid. Until
 *   then they still authorize requests, so the lifecycle keeps them and backs off.
 * - Not yet expired: a failed refresh of a token that still works, so recoverable.
 */
const isUnrecoverableTokenFailure = async (ssoSession: string, cachedCredentialsValid?: boolean): Promise<boolean> => {
  let token: SSOToken;
  try {
    token = await getSSOTokenFromFile(ssoSession);
  } catch {
    return true;
  }
  const expiresAtMs = new Date(token?.expiresAt).getTime();
  if (!token?.accessToken || Number.isNaN(expiresAtMs)) {
    return true;
  }
  return expiresAtMs <= Date.now() && !cachedCredentialsValid;
};
