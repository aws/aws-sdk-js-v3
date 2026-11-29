// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteCredentialProviderPoolRequest, DeleteCredentialProviderPoolResponse } from "../models/models_0";
import { DeleteCredentialProviderPool$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteCredentialProviderPoolCommand}.
 */
export interface DeleteCredentialProviderPoolCommandInput extends DeleteCredentialProviderPoolRequest {}
/**
 * @public
 *
 * The output of {@link DeleteCredentialProviderPoolCommand}.
 */
export interface DeleteCredentialProviderPoolCommandOutput extends DeleteCredentialProviderPoolResponse, __MetadataBearer {}

/**
 * <p>Deletes a CredentialProviderPool. Deletion is asynchronous; the pool transitions to DELETING.</p> <p>The operation is idempotent. Poll <code>GetCredentialProviderPool</code> until it returns a resource-not-found error to observe that deletion has finished.</p> <p> <b>Required permissions:</b> in addition to permission for this operation, the service performs <code>sso:DeleteApplication</code> on your behalf, but only when the pool is associated with an IAM Identity Center instance.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CredentialBrokerControlClient, DeleteCredentialProviderPoolCommand } from "@aws-sdk/client-credentialbroker-control"; // ES Modules import
 * // const { CredentialBrokerControlClient, DeleteCredentialProviderPoolCommand } = require("@aws-sdk/client-credentialbroker-control"); // CommonJS import
 * // import type { CredentialBrokerControlClientConfig } from "@aws-sdk/client-credentialbroker-control";
 * const config = {}; // type is CredentialBrokerControlClientConfig
 * const client = new CredentialBrokerControlClient(config);
 * const input = { // DeleteCredentialProviderPoolRequest
 *   credentialProviderPoolIdentifier: "STRING_VALUE", // required
 * };
 * const command = new DeleteCredentialProviderPoolCommand(input);
 * const response = await client.send(command);
 * // { // DeleteCredentialProviderPoolResponse
 * //   credentialProviderPoolArn: "STRING_VALUE", // required
 * //   credentialProviderPoolId: "STRING_VALUE", // required
 * //   status: "CREATING" || "UPDATING" || "DELETING" || "READY" || "FAILED", // required
 * // };
 *
 * ```
 *
 * @param DeleteCredentialProviderPoolCommandInput - {@link DeleteCredentialProviderPoolCommandInput}
 * @returns {@link DeleteCredentialProviderPoolCommandOutput}
 * @see {@link DeleteCredentialProviderPoolCommandInput} for command's `input` shape.
 * @see {@link DeleteCredentialProviderPoolCommandOutput} for command's `response` shape.
 * @see {@link CredentialBrokerControlClientResolvedConfig | config} for CredentialBrokerControlClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>The caller is not authorized to perform the request, or a resource the request depends on refused access. <code>reason</code> distinguishes a denial by this service from a denial reported by a dependency the caller configured, such as a customer-owned secret, KMS key, or external identity provider, which usually points at a permission or configuration fix outside this API.</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>The request conflicts with the current state of the resource. Nothing was changed. Depending on <code>reason</code>, the request may succeed if retried once the resource reaches a settled state, or it may require different input (for example a name that is not already taken).</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>The request failed because of an unexpected error in the service. Whether the request took effect is undefined, so for a create or update, read the resource back before retrying. Retryable: the same request may succeed later.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The requested resource does not exist, or the caller is not permitted to know that it exists. A resource that was deleted, or that is still being created, can also be reported this way.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was denied because the caller exceeded a request rate limit. Nothing was changed. Retry with exponential backoff, honoring <code>retryAfterSeconds</code> when it is present.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The request is not valid. The request was rejected before any change was made, so it is safe to correct the input and retry. Use <code>reason</code> to branch in code and <code>message</code> for the human-readable detail of which field or combination of fields was at fault.</p>
 *
 * @throws {@link CredentialBrokerControlServiceException}
 * <p>Base exception class for all service exceptions from CredentialBrokerControl service.</p>
 *
 *
 * @public
 */
export class DeleteCredentialProviderPoolCommand extends command<DeleteCredentialProviderPoolCommandInput, DeleteCredentialProviderPoolCommandOutput>(
  _ep0,
  _mw0,
  "DeleteCredentialProviderPool",
  DeleteCredentialProviderPool$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteCredentialProviderPoolRequest;
      output: DeleteCredentialProviderPoolResponse;
    };
    sdk: {
      input: DeleteCredentialProviderPoolCommandInput;
      output: DeleteCredentialProviderPoolCommandOutput;
    };
  };
}
