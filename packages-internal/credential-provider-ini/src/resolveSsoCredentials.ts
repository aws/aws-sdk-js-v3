import { type CredentialSourceOptions, setCredentialFeature } from "@aws-sdk/core/client";
import type { SsoProfile } from "@aws-sdk/credential-provider-sso";
import type { AwsIdentityProperties } from "@aws-sdk/types";
import type { IniSection, Profile } from "@smithy/types";

import type { FromIniInit } from "./fromIni";

/**
 * @internal
 */
export const resolveSsoCredentials = async (
  profile: string,
  profileData: IniSection,
  options: FromIniInit = {},
  callerClientConfig?: AwsIdentityProperties["callerClientConfig"],
  cachedCredentialsValid?: boolean
) => {
  const { fromSSO } = await import("@aws-sdk/credential-provider-sso");
  // Forwarded so SSO knows whether fromIni still holds valid credentials when its token expired.
  const properties: CredentialSourceOptions = { callerClientConfig, cachedCredentialsValid };
  return fromSSO({
    profile,
    logger: options.logger,
    parentClientConfig: options.parentClientConfig,
    clientConfig: options.clientConfig,
  })(properties).then((creds) => {
    if (profileData.sso_session) {
      return setCredentialFeature(creds, "CREDENTIALS_PROFILE_SSO", "r");
    } else {
      return setCredentialFeature(creds, "CREDENTIALS_PROFILE_SSO_LEGACY", "t");
    }
  });
};

/**
 * @internal
 * duplicated from \@aws-sdk/credential-provider-sso to defer import.
 */
export const isSsoProfile = (arg: Profile): arg is Partial<SsoProfile> =>
  arg &&
  (typeof arg.sso_start_url === "string" ||
    typeof arg.sso_account_id === "string" ||
    typeof arg.sso_session === "string" ||
    typeof arg.sso_region === "string" ||
    typeof arg.sso_role_name === "string");
