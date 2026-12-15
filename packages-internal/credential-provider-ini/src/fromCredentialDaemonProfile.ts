import { createProfileKeyedRefreshProvider } from "@aws-sdk/core/client";
import type { AwsIdentityProperties, RuntimeConfigAwsCredentialIdentityProvider } from "@aws-sdk/types";
import { CredentialsProviderError, getProfileName } from "@smithy/core/config";

import type { FromIniInit } from "./fromIni";
import { loadProfiles } from "./loadProfiles";
import {
  isCredentialDaemonProfile,
  isSsoProfileWithoutAccountOrRole,
  resolveCredentialDaemonCredentials,
} from "./resolveCredentialDaemonCredentials";

/**
 * @internal
 */
export type FromCredentialDaemonProfileInit = Pick<
  FromIniInit,
  "profile" | "filepath" | "configFilepath" | "ignoreCache" | "logger" | "credentialDaemon"
>;

/**
 * Gets credentials from the credential daemon for a profile that sets credential_daemon, with the same
 * rules as fromIni. Each profile's credentials are cached and refreshed by the credential refresh lifecycle.
 * @internal
 */
export const fromCredentialDaemonProfile = (
  init: FromCredentialDaemonProfileInit = {}
): RuntimeConfigAwsCredentialIdentityProvider => {
  const profileOf = ({ callerClientConfig }: AwsIdentityProperties = {}) =>
    getProfileName({ profile: init.profile ?? callerClientConfig?.profile });
  return createProfileKeyedRefreshProvider(
    profileOf,
    async (options?: AwsIdentityProperties) => {
      init.logger?.debug("@aws-sdk/credential-provider-ini - fromCredentialDaemonProfile");
      const profileName = profileOf(options);
      const profile = (await loadProfiles(init))[profileName];
      // An SSO profile with neither sso_account_id nor sso_role_name resolves as if it had no
      // credential_daemon, so this provider doesn't apply to it.
      if (!isCredentialDaemonProfile(profile) || isSsoProfileWithoutAccountOrRole(profile)) {
        throw new CredentialsProviderError(`Profile ${profileName} does not use a credential daemon.`, {
          tryNextLink: true,
          logger: init.logger,
        });
      }
      return resolveCredentialDaemonCredentials(profileName, profile, init);
    },
    { logger: init.logger }
  );
};
