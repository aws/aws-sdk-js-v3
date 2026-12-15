// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateCredentialProviderPoolRequest, UpdateCredentialProviderPoolResponse } from "../models/models_0";
import { UpdateCredentialProviderPool$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateCredentialProviderPoolCommand}.
 */
export interface UpdateCredentialProviderPoolCommandInput extends UpdateCredentialProviderPoolRequest {}
/**
 * @public
 *
 * The output of {@link UpdateCredentialProviderPoolCommand}.
 */
export interface UpdateCredentialProviderPoolCommandOutput extends UpdateCredentialProviderPoolResponse, __MetadataBearer {}

/**
 * <p>Updates a CredentialProviderPool. Partial update, only provided fields are modified; omitted fields are left unchanged.</p> <p>The update is applied asynchronously and the operation is idempotent. The operation returns the pool with a transitional <code>status</code>; poll <code>GetCredentialProviderPool</code> to observe the transition.</p> <p> <b>Required permissions:</b> in addition to permission for this operation, the service performs these actions on your behalf, each only when the request calls for it: <code>sso:CreateApplication</code>, <code>sso:PutApplicationAuthenticationMethod</code>, <code>sso:PutApplicationGrant</code>, and <code>sso:PutApplicationAssignmentConfiguration</code> when the request associates an IAM Identity Center instance; <code>sso:DeleteApplication</code> when it disassociates one; and <code>kms:CreateGrant</code>, <code>kms:DescribeKey</code>, <code>kms:GenerateDataKeyWithoutPlaintext</code>, <code>kms:ReEncryptFrom</code>, <code>kms:ReEncryptTo</code>, <code>kms:Encrypt</code>, and <code>kms:Decrypt</code> when it sets or changes a customer managed KMS key, which re-encrypts the pool's stored credentials under that key.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CredentialBrokerControlClient, UpdateCredentialProviderPoolCommand } from "@aws-sdk/client-credentialbroker-control"; // ES Modules import
 * // const { CredentialBrokerControlClient, UpdateCredentialProviderPoolCommand } = require("@aws-sdk/client-credentialbroker-control"); // CommonJS import
 * // import type { CredentialBrokerControlClientConfig } from "@aws-sdk/client-credentialbroker-control";
 * const config = {}; // type is CredentialBrokerControlClientConfig
 * const client = new CredentialBrokerControlClient(config);
 * const input = { // UpdateCredentialProviderPoolRequest
 *   credentialProviderPoolIdentifier: "STRING_VALUE", // required
 *   name: "STRING_VALUE",
 *   encryptionConfiguration: { // EncryptionConfiguration Union: only one key present
 *     customerManaged: { // CustomerManagedEncryption
 *       kmsKeyIdentifier: "STRING_VALUE", // required
 *     },
 *     serviceManaged: {},
 *   },
 *   identityCenterUpdate: { // IdentityCenterUpdate Union: only one key present
 *     associate: { // IdentityCenterConfiguration
 *       idcInstanceArn: "STRING_VALUE", // required
 *     },
 *     disassociate: {},
 *   },
 * };
 * const command = new UpdateCredentialProviderPoolCommand(input);
 * const response = await client.send(command);
 * // { // UpdateCredentialProviderPoolResponse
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
 * @param UpdateCredentialProviderPoolCommandInput - {@link UpdateCredentialProviderPoolCommandInput}
 * @returns {@link UpdateCredentialProviderPoolCommandOutput}
 * @see {@link UpdateCredentialProviderPoolCommandInput} for command's `input` shape.
 * @see {@link UpdateCredentialProviderPoolCommandOutput} for command's `response` shape.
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
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *  <p>The request would exceed a service quota, so it was rejected and nothing was created or changed. Delete resources that are no longer needed, or request a quota increase in Service Quotas using <code>serviceCode</code> and <code>quotaCode</code>, then retry.</p>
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
export class UpdateCredentialProviderPoolCommand extends command<UpdateCredentialProviderPoolCommandInput, UpdateCredentialProviderPoolCommandOutput>(
  _ep0,
  _mw0,
  "UpdateCredentialProviderPool",
  UpdateCredentialProviderPool$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateCredentialProviderPoolRequest;
      output: UpdateCredentialProviderPoolResponse;
    };
    sdk: {
      input: UpdateCredentialProviderPoolCommandInput;
      output: UpdateCredentialProviderPoolCommandOutput;
    };
  };
}
