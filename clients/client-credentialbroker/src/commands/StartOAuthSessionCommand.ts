// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { StartOAuthSessionRequest, StartOAuthSessionResponse } from "../models/models_0";
import { StartOAuthSession$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link StartOAuthSessionCommand}.
 */
export interface StartOAuthSessionCommandInput extends StartOAuthSessionRequest {}
/**
 * @public
 *
 * The output of {@link StartOAuthSessionCommand}.
 */
export interface StartOAuthSessionCommandOutput extends StartOAuthSessionResponse, __MetadataBearer {}

/**
 * <p>Starts a consent session so an end user can authorize the broker to obtain tokens on their behalf. Returns a URL to send the user's browser to, and a handle identifying the session.</p> <p>Call this when GetOAuthToken returns no token for a provider that requires user consent. When a valid token is already available, this returns it directly and no consent is needed.</p> <p>The operation is not idempotent and takes no idempotency token: it is an OAuth consent-flow step rather than durable resource creation. A replayed session is rejected by <code>CompleteOAuthSessionBinding</code> with <code>SESSION_STATE_CONFLICT</code>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CredentialBrokerClient, StartOAuthSessionCommand } from "@aws-sdk/client-credentialbroker"; // ES Modules import
 * // const { CredentialBrokerClient, StartOAuthSessionCommand } = require("@aws-sdk/client-credentialbroker"); // CommonJS import
 * // import type { CredentialBrokerClientConfig } from "@aws-sdk/client-credentialbroker";
 * const config = {}; // type is CredentialBrokerClientConfig
 * const client = new CredentialBrokerClient(config);
 * const input = { // StartOAuthSessionRequest
 *   credentialProviderArn: "STRING_VALUE", // required
 *   scopes: [ // Scopes
 *     "STRING_VALUE",
 *   ],
 *   sessionBindingUrl: "STRING_VALUE", // required
 *   resources: [ // Resources
 *     "STRING_VALUE",
 *   ],
 *   audiences: [ // Audiences
 *     "STRING_VALUE",
 *   ],
 *   customParameters: { // CustomParameters
 *     "<keys>": "STRING_VALUE",
 *   },
 *   customState: "STRING_VALUE",
 * };
 * const command = new StartOAuthSessionCommand(input);
 * const response = await client.send(command);
 * // { // StartOAuthSessionResponse
 * //   authorizationUrl: "STRING_VALUE",
 * //   sessionUri: "STRING_VALUE",
 * //   sessionStatus: "IN_PROGRESS" || "COMPLETED" || "FAILED",
 * //   accessToken: "STRING_VALUE",
 * //   expiresAt: new Date("TIMESTAMP"),
 * // };
 *
 * ```
 *
 * @param StartOAuthSessionCommandInput - {@link StartOAuthSessionCommandInput}
 * @returns {@link StartOAuthSessionCommandOutput}
 * @see {@link StartOAuthSessionCommandInput} for command's `input` shape.
 * @see {@link StartOAuthSessionCommandOutput} for command's `response` shape.
 * @see {@link CredentialBrokerClientResolvedConfig | config} for CredentialBrokerClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>The caller is not authorized to perform the request, or a resource the request depends on refused access. <code>reason</code> distinguishes a denial by this service from a denial reported by a dependency the caller configured, such as a customer-owned secret, KMS key, or external identity provider, which usually points at a permission or configuration fix outside this API.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>The request failed because of an unexpected error in the service. Whether the request took effect is undefined, so for a create or update, read the resource back before retrying. Retryable: the same request may succeed later.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The requested resource does not exist, or the caller is not permitted to know that it exists. A resource that was deleted, or that is still being created, can also be reported this way.</p>
 *
 * @throws {@link ServiceUnavailableException} (server fault)
 *  <p>A downstream dependency the broker relies on is temporarily unavailable, notably the customer's external IdP token/discovery endpoint (upstream 5xx, <code>server_error</code>, or <code>temporarily_unavailable</code>). Retryable: the same request may succeed later.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was denied because the caller exceeded a request rate limit. Nothing was changed. Retry with exponential backoff, honoring <code>retryAfterSeconds</code> when it is present.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The request is not valid. The request was rejected before any change was made, so it is safe to correct the input and retry. Use <code>reason</code> to branch in code and <code>message</code> for the human-readable detail of which field or combination of fields was at fault.</p>
 *
 * @throws {@link CredentialBrokerServiceException}
 * <p>Base exception class for all service exceptions from CredentialBroker service.</p>
 *
 *
 * @public
 */
export class StartOAuthSessionCommand extends command<StartOAuthSessionCommandInput, StartOAuthSessionCommandOutput>(
  _ep0,
  _mw0,
  "StartOAuthSession",
  StartOAuthSession$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: StartOAuthSessionRequest;
      output: StartOAuthSessionResponse;
    };
    sdk: {
      input: StartOAuthSessionCommandInput;
      output: StartOAuthSessionCommandOutput;
    };
  };
}
