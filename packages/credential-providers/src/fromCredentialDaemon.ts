import type { FromCredentialDaemonInit as CredentialDaemonInit } from "@aws-sdk/credential-provider-daemon";
import type { RuntimeConfigAwsCredentialIdentityProvider } from "@aws-sdk/types";
import type { SourceProfileInit } from "@smithy/core/config";

import { createCredentialRefreshProvider, memoizeFactory } from "@aws-sdk/core/client";

/**
 * @public
 */
export interface FromCredentialDaemonInit extends Omit<CredentialDaemonInit, "credential">, SourceProfileInit {
  /**
   * The name of the credential to get from the credential daemon. When it is not set, the provider reads
   * credential_daemon, sso_account_id and sso_role_name from the profile instead, and ignores accountId
   * and roleName.
   */
  credential?: string;
}

/**
 * Creates a credential provider that gets short-lived credentials from the local credential daemon
 * over a Unix domain socket.
 *
 * ```javascript
 * import { fromCredentialDaemon } from "@aws-sdk/credential-providers"; // ES6 import
 * // const { fromCredentialDaemon } = require("@aws-sdk/credential-providers"); // CommonJS import
 *
 * const client = new FooClient({
 *   credentials: fromCredentialDaemon({
 *     // Optional. The profile that sets credential_daemon. Defaults to the client's profile, then
 *     // AWS_PROFILE, then "default". Not used when credential is set.
 *     profile: "my-profile",
 *     // Optional. The name of the credential to get from the credential daemon, instead of a profile.
 *     credential: "my-credential",
 *     // Optional. Absolute path to the credential daemon socket, used before AWS_CREDENTIAL_DAEMON_SOCKET.
 *     socketPath: "/path/to/credential-daemon.sock",
 *     // Optional. Milliseconds to wait for the connection to the credential daemon. Defaults to 1000.
 *     connectTimeout: 1000,
 *     // Optional. Milliseconds to wait for the whole call to the credential daemon. Defaults to 5000.
 *     timeout: 5000,
 *   }),
 * });
 * ```
 *
 * @public
 */
export const fromCredentialDaemon = (init: FromCredentialDaemonInit = {}): RuntimeConfigAwsCredentialIdentityProvider =>
  // The credentials are cached and refreshed by the credential refresh lifecycle, as for fromIni.
  memoizeFactory(async () => {
    const { credential, accountId, roleName, socketPath, connectTimeout, timeout, ...profileInit } = init;
    if (credential === undefined) {
      const { fromCredentialDaemonProfile } = await import("@aws-sdk/credential-provider-ini");
      return fromCredentialDaemonProfile({ ...profileInit, credentialDaemon: { socketPath, connectTimeout, timeout } });
    }
    const { fromCredentialDaemon: _fromCredentialDaemon } = await import("@aws-sdk/credential-provider-daemon");
    return createCredentialRefreshProvider(_fromCredentialDaemon({ ...init, credential }), { logger: init.logger });
  });
