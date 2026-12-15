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
 * Starts a consent session so an end user can authorize the broker to obtain tokens on their behalf. Returns a URL to send the user's
 * browser to, and a handle identifying the session.
 *
 * Call this when GetOAuthToken returns no token for a provider that requires user consent. When a valid token is already available, this
 * returns it directly and no consent is needed.
 *
 * The operation is not idempotent and takes no idempotency token: it is an OAuth consent-flow step rather than durable resource creation.
 * A replayed session is rejected by `CompleteOAuthSessionBinding` with `SESSION_STATE_CONFLICT`.
 *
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
 *
 * The caller is not authorized to perform the request, or a resource the request depends on refused access. `reason` distinguishes a
 * denial by this service from a denial reported by a dependency the caller configured, such as a customer-owned secret, KMS key, or
 * external identity provider, which usually points at a permission or configuration fix outside this API.
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * The request failed because of an unexpected error in the service. Whether the request took effect is undefined, so for a create or
 * update, read the resource back before retrying. Retryable: the same request may succeed later.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The requested resource does not exist, or the caller is not permitted to know that it exists. A resource that was deleted, or that is
 * still being created, can also be reported this way.
 *
 * @throws {@link ServiceUnavailableException} (server fault)
 *
 * A downstream dependency the broker relies on is temporarily unavailable, notably the customer's external IdP token/discovery endpoint
 * (upstream 5xx, `server_error`, or `temporarily_unavailable`). Retryable: the same request may succeed later.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The request was denied because the caller exceeded a request rate limit. Nothing was changed. Retry with exponential backoff, honoring
 * `retryAfterSeconds` when it is present.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The request is not valid. The request was rejected before any change was made, so it is safe to correct the input and retry. Use
 * `reason` to branch in code and `message` for the human-readable detail of which field or combination of fields was at fault.
 *
 * @throws {@link CredentialBrokerServiceException}
 *
 * Base exception class for all service exceptions from CredentialBroker service.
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
