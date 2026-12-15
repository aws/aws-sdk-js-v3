// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CompleteOAuthSessionBindingRequest, CompleteOAuthSessionBindingResponse } from "../models/models_0";
import { CompleteOAuthSessionBinding$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CompleteOAuthSessionBindingCommand}.
 */
export interface CompleteOAuthSessionBindingCommandInput extends CompleteOAuthSessionBindingRequest {}
/**
 * @public
 *
 * The output of {@link CompleteOAuthSessionBindingCommand}.
 */
export interface CompleteOAuthSessionBindingCommandOutput extends CompleteOAuthSessionBindingResponse, __MetadataBearer {}

/**
 * Completes a consent session. Call this from the handler at your session-binding URL, over a session carrying the same end-user identity
 * that started the flow. On a match the broker obtains the token and holds it for later retrieval. On a mismatch it fails with
 * AccessDeniedException and reason SESSION_BINDING_IDENTITY_MISMATCH, and no token is kept.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CredentialBrokerClient, CompleteOAuthSessionBindingCommand } from "@aws-sdk/client-credentialbroker"; // ES Modules import
 * // const { CredentialBrokerClient, CompleteOAuthSessionBindingCommand } = require("@aws-sdk/client-credentialbroker"); // CommonJS import
 * // import type { CredentialBrokerClientConfig } from "@aws-sdk/client-credentialbroker";
 * const config = {}; // type is CredentialBrokerClientConfig
 * const client = new CredentialBrokerClient(config);
 * const input = { // CompleteOAuthSessionBindingRequest
 *   sessionUri: "STRING_VALUE", // required
 * };
 * const command = new CompleteOAuthSessionBindingCommand(input);
 * const response = await client.send(command);
 * // { // CompleteOAuthSessionBindingResponse
 * //   sessionUri: "STRING_VALUE", // required
 * // };
 *
 * ```
 *
 * @param CompleteOAuthSessionBindingCommandInput - {@link CompleteOAuthSessionBindingCommandInput}
 * @returns {@link CompleteOAuthSessionBindingCommandOutput}
 * @see {@link CompleteOAuthSessionBindingCommandInput} for command's `input` shape.
 * @see {@link CompleteOAuthSessionBindingCommandOutput} for command's `response` shape.
 * @see {@link CredentialBrokerClientResolvedConfig | config} for CredentialBrokerClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * The caller is not authorized to perform the request, or a resource the request depends on refused access. `reason` distinguishes a
 * denial by this service from a denial reported by a dependency the caller configured, such as a customer-owned secret, KMS key, or
 * external identity provider, which usually points at a permission or configuration fix outside this API.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * The request conflicts with the current state of the resource. Nothing was changed. Depending on `reason`, the request may succeed if
 * retried once the resource reaches a settled state, or it may require different input (for example a name that is not already taken).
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
export class CompleteOAuthSessionBindingCommand extends command<CompleteOAuthSessionBindingCommandInput, CompleteOAuthSessionBindingCommandOutput>(
  _ep0,
  _mw0,
  "CompleteOAuthSessionBinding",
  CompleteOAuthSessionBinding$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CompleteOAuthSessionBindingRequest;
      output: CompleteOAuthSessionBindingResponse;
    };
    sdk: {
      input: CompleteOAuthSessionBindingCommandInput;
      output: CompleteOAuthSessionBindingCommandOutput;
    };
  };
}
