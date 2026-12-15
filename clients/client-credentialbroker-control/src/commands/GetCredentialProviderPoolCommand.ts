// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetCredentialProviderPoolRequest, GetCredentialProviderPoolResponse } from "../models/models_0";
import { GetCredentialProviderPool$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetCredentialProviderPoolCommand}.
 */
export interface GetCredentialProviderPoolCommandInput extends GetCredentialProviderPoolRequest {}
/**
 * @public
 *
 * The output of {@link GetCredentialProviderPoolCommand}.
 */
export interface GetCredentialProviderPoolCommandOutput extends GetCredentialProviderPoolResponse, __MetadataBearer {}

/**
 * Retrieves a CredentialProviderPool by identifier. The response does not include the pool's tags; call `ListTagsForResource` for those.
 *
 * This is also the operation to poll while an asynchronous create, update, or delete settles: `status` reports the transition. Once a
 * delete finishes the pool no longer exists, so this operation returns `ResourceNotFoundException` rather than a deleted status.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CredentialBrokerControlClient, GetCredentialProviderPoolCommand } from "@aws-sdk/client-credentialbroker-control"; // ES Modules import
 * // const { CredentialBrokerControlClient, GetCredentialProviderPoolCommand } = require("@aws-sdk/client-credentialbroker-control"); // CommonJS import
 * // import type { CredentialBrokerControlClientConfig } from "@aws-sdk/client-credentialbroker-control";
 * const config = {}; // type is CredentialBrokerControlClientConfig
 * const client = new CredentialBrokerControlClient(config);
 * const input = { // GetCredentialProviderPoolRequest
 *   credentialProviderPoolIdentifier: "STRING_VALUE", // required
 * };
 * const command = new GetCredentialProviderPoolCommand(input);
 * const response = await client.send(command);
 * // { // GetCredentialProviderPoolResponse
 * //   credentialProviderPoolArn: "STRING_VALUE", // required
 * //   credentialProviderPoolId: "STRING_VALUE", // required
 * //   name: "STRING_VALUE", // required
 * //   status: "CREATING" || "UPDATING" || "DELETING" || "READY" || "FAILED", // required
 * //   encryptionConfiguration: { // EncryptionConfiguration Union: only one key present
 * //     customerManaged: { // CustomerManagedEncryption
 * //       kmsKeyIdentifier: "STRING_VALUE", // required
 * //     },
 * //     serviceManaged: {},
 * //   },
 * //   identityCenterConfiguration: { // IdentityCenterConfiguration
 * //     idcInstanceArn: "STRING_VALUE", // required
 * //   },
 * //   identityCenterApplicationArn: "STRING_VALUE",
 * //   statusReason: "STRING_VALUE",
 * //   createdAt: new Date("TIMESTAMP"),
 * //   updatedAt: new Date("TIMESTAMP"),
 * // };
 *
 * ```
 *
 * @param GetCredentialProviderPoolCommandInput - {@link GetCredentialProviderPoolCommandInput}
 * @returns {@link GetCredentialProviderPoolCommandOutput}
 * @see {@link GetCredentialProviderPoolCommandInput} for command's `input` shape.
 * @see {@link GetCredentialProviderPoolCommandOutput} for command's `response` shape.
 * @see {@link CredentialBrokerControlClientResolvedConfig | config} for CredentialBrokerControlClient's `config` shape.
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
 * @throws {@link CredentialBrokerControlServiceException}
 *
 * Base exception class for all service exceptions from CredentialBrokerControl service.
 *
 * @public
 */
export class GetCredentialProviderPoolCommand extends command<GetCredentialProviderPoolCommandInput, GetCredentialProviderPoolCommandOutput>(
  _ep0,
  _mw0,
  "GetCredentialProviderPool",
  GetCredentialProviderPool$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetCredentialProviderPoolRequest;
      output: GetCredentialProviderPoolResponse;
    };
    sdk: {
      input: GetCredentialProviderPoolCommandInput;
      output: GetCredentialProviderPoolCommandOutput;
    };
  };
}
