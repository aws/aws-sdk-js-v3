// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateCredentialProviderPoolRequest, CreateCredentialProviderPoolResponse } from "../models/models_0";
import { CreateCredentialProviderPool$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateCredentialProviderPoolCommand}.
 */
export interface CreateCredentialProviderPoolCommandInput extends CreateCredentialProviderPoolRequest {}
/**
 * @public
 *
 * The output of {@link CreateCredentialProviderPoolCommand}.
 */
export interface CreateCredentialProviderPoolCommandOutput extends CreateCredentialProviderPoolResponse, __MetadataBearer {}

/**
 * Creates a CredentialProviderPool. The customer provides the pool name; the service generates the pool id and ARN.
 *
 * Creation is asynchronous. The operation returns the pool with a transitional `status`, and the pool reaches `READY` or `FAILED` on its
 * own; poll `GetCredentialProviderPool` to observe the transition.
 *
 * The encryption configuration you set here governs every credential provider in the pool: a provider encrypts the credentials it caches
 * under the pool's configuration unless it overrides that with a customer managed key of its own. A provider that inherits follows the
 * pool, so setting or changing the pool's key later moves those providers onto the new key, while a provider that set its own key is
 * unaffected.
 *
 * **Required permissions:** this operation needs additional permissions depending on how you configure the pool. If you associate an IAM
 * Identity Center instance, you also need `sso:CreateApplication`, `sso:PutApplicationAuthenticationMethod`, `sso:PutApplicationGrant`,
 * and `sso:PutApplicationAssignmentConfiguration`. If you encrypt with a customer managed KMS key, you also need `kms:CreateGrant` and
 * `kms:DescribeKey` on that key.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CredentialBrokerControlClient, CreateCredentialProviderPoolCommand } from "@aws-sdk/client-credentialbroker-control"; // ES Modules import
 * // const { CredentialBrokerControlClient, CreateCredentialProviderPoolCommand } = require("@aws-sdk/client-credentialbroker-control"); // CommonJS import
 * // import type { CredentialBrokerControlClientConfig } from "@aws-sdk/client-credentialbroker-control";
 * const config = {}; // type is CredentialBrokerControlClientConfig
 * const client = new CredentialBrokerControlClient(config);
 * const input = { // CreateCredentialProviderPoolRequest
 *   name: "STRING_VALUE", // required
 *   clientToken: "STRING_VALUE",
 *   encryptionConfiguration: { // EncryptionConfiguration Union: only one key present
 *     customerManaged: { // CustomerManagedEncryption
 *       kmsKeyIdentifier: "STRING_VALUE", // required
 *     },
 *     serviceManaged: {},
 *   },
 *   identityCenterConfiguration: { // IdentityCenterConfiguration
 *     idcInstanceArn: "STRING_VALUE", // required
 *   },
 *   tags: { // TagMap
 *     "<keys>": "STRING_VALUE",
 *   },
 * };
 * const command = new CreateCredentialProviderPoolCommand(input);
 * const response = await client.send(command);
 * // { // CreateCredentialProviderPoolResponse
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
 * //   createdAt: new Date("TIMESTAMP"),
 * //   updatedAt: new Date("TIMESTAMP"),
 * // };
 *
 * ```
 *
 * @param CreateCredentialProviderPoolCommandInput - {@link CreateCredentialProviderPoolCommandInput}
 * @returns {@link CreateCredentialProviderPoolCommandOutput}
 * @see {@link CreateCredentialProviderPoolCommandInput} for command's `input` shape.
 * @see {@link CreateCredentialProviderPoolCommandOutput} for command's `response` shape.
 * @see {@link CredentialBrokerControlClientResolvedConfig | config} for CredentialBrokerControlClient's `config` shape.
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
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *
 * The request would exceed a service quota, so it was rejected and nothing was created or changed. Delete resources that are no longer
 * needed, or request a quota increase in Service Quotas using `serviceCode` and `quotaCode`, then retry.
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
export class CreateCredentialProviderPoolCommand extends command<CreateCredentialProviderPoolCommandInput, CreateCredentialProviderPoolCommandOutput>(
  _ep0,
  _mw0,
  "CreateCredentialProviderPool",
  CreateCredentialProviderPool$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateCredentialProviderPoolRequest;
      output: CreateCredentialProviderPoolResponse;
    };
    sdk: {
      input: CreateCredentialProviderPoolCommandInput;
      output: CreateCredentialProviderPoolCommandOutput;
    };
  };
}
