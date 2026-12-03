import { type CredentialSourceOptions, setCredentialFeature } from "@aws-sdk/core/client";
import type { AwsIdentityProperties } from "@aws-sdk/types";
import type { AwsCredentialIdentity, ParsedIniData } from "@smithy/types";

import type { FromIniInit } from "./fromIni";

/**
 * @internal
 */
export const isLoginProfile = (data: ParsedIniData[string]): boolean => {
  return Boolean(data && data.login_session);
};

/**
 * @internal
 */
export const resolveLoginCredentials = async (
  profileName: string,
  options: FromIniInit,
  callerClientConfig?: AwsIdentityProperties["callerClientConfig"],
  rejectedAccessKeyId?: string,
  cachedCredentialsValid?: boolean
): Promise<AwsCredentialIdentity> => {
  const { fromLoginCredentials } = await import("@aws-sdk/credential-provider-login");
  // Forwarded from fromIni's refresh lifecycle, which holds the profile's cached credentials.
  const properties: CredentialSourceOptions = {
    callerClientConfig,
    rejectedAccessKeyId,
    cachedCredentialsValid,
  };
  const credentials = await fromLoginCredentials({
    ...options,
    profile: profileName,
  })(properties);

  return setCredentialFeature(credentials, "CREDENTIALS_PROFILE_LOGIN", "AC");
};
