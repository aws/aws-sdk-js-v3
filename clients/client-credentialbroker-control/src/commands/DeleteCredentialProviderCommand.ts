// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteCredentialProviderRequest, DeleteCredentialProviderResponse } from "../models/models_0";
import { DeleteCredentialProvider$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteCredentialProviderCommand}.
 */
export interface DeleteCredentialProviderCommandInput extends DeleteCredentialProviderRequest {}
/**
 * @public
 *
 * The output of {@link DeleteCredentialProviderCommand}.
 */
export interface DeleteCredentialProviderCommandOutput extends DeleteCredentialProviderResponse, __MetadataBearer {}

/**
 * <p>Accepts an asynchronous request to delete a CredentialProvider of any provider type.</p> <p>The operation is idempotent. Poll <code>GetCredentialProvider</code> until it returns a resource-not-found error to observe that deletion has finished.</p> <p> <b>Required permissions:</b> in addition to permission for this operation, the service performs <code>secretsmanager:DeleteSecret</code> on your behalf, but only when the provider's credential is held in a secret the service created. A provider that references a secret you own leaves that secret untouched.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CredentialBrokerControlClient, DeleteCredentialProviderCommand } from "@aws-sdk/client-credentialbroker-control"; // ES Modules import
 * // const { CredentialBrokerControlClient, DeleteCredentialProviderCommand } = require("@aws-sdk/client-credentialbroker-control"); // CommonJS import
 * // import type { CredentialBrokerControlClientConfig } from "@aws-sdk/client-credentialbroker-control";
 * const config = {}; // type is CredentialBrokerControlClientConfig
 * const client = new CredentialBrokerControlClient(config);
 * const input = { // DeleteCredentialProviderRequest
 *   credentialProviderPoolIdentifier: "STRING_VALUE", // required
 *   credentialProviderIdentifier: "STRING_VALUE", // required
 * };
 * const command = new DeleteCredentialProviderCommand(input);
 * const response = await client.send(command);
 * // { // DeleteCredentialProviderResponse
 * //   credentialProviderArn: "STRING_VALUE", // required
 * //   credentialProviderId: "STRING_VALUE", // required
 * //   credentialProviderPoolId: "STRING_VALUE", // required
 * //   providerType: "OAUTH" || "API_KEY", // required
 * //   status: "CREATING" || "UPDATING" || "DELETING" || "READY" || "FAILED", // required
 * // };
 *
 * ```
 *
 * @param DeleteCredentialProviderCommandInput - {@link DeleteCredentialProviderCommandInput}
 * @returns {@link DeleteCredentialProviderCommandOutput}
 * @see {@link DeleteCredentialProviderCommandInput} for command's `input` shape.
 * @see {@link DeleteCredentialProviderCommandOutput} for command's `response` shape.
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
export class DeleteCredentialProviderCommand extends command<DeleteCredentialProviderCommandInput, DeleteCredentialProviderCommandOutput>(
  _ep0,
  _mw0,
  "DeleteCredentialProvider",
  DeleteCredentialProvider$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteCredentialProviderRequest;
      output: DeleteCredentialProviderResponse;
    };
    sdk: {
      input: DeleteCredentialProviderCommandInput;
      output: DeleteCredentialProviderCommandOutput;
    };
  };
}
