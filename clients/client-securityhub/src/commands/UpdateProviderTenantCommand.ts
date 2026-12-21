// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateProviderTenantRequest, UpdateProviderTenantResponse } from "../models/models_3";
import { UpdateProviderTenant$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateProviderTenantCommand}.
 */
export interface UpdateProviderTenantCommandInput extends UpdateProviderTenantRequest {}
/**
 * @public
 *
 * The output of {@link UpdateProviderTenantCommand}.
 */
export interface UpdateProviderTenantCommandOutput extends UpdateProviderTenantResponse, __MetadataBearer {}

/**
 * Updates a provider tenant. Use this operation to change the key that Security Hub uses to encrypt your tenant data, or to try again
 * after the tenant status is `PROVIDER_PROVISIONING_FAILED`. You can't change the tenant data.
 *
 * Only the Security Hub delegated administrator account can call this operation. You can update a tenant only if its status is
 * `PROVIDER_PROVISIONING_COMPLETED` or `PROVIDER_PROVISIONING_FAILED`. For more information, see [Encryption at rest for Extended plan
 * tenant data](https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-v2-extended-plan-deployment-key-policy.html) in
 * the *Security Hub User Guide*.
 *
 * If the customer managed key that currently encrypts the tenant data is disabled, scheduled for deletion, or deleted, this operation
 * returns a `ConflictException`. For how to restore access, see [Key
 * availability](https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-v2-extended-plan-deployment-key-policy.html#securityhub-v2-extended-plan-deployment-key-policy-availability)
 * in the *Security Hub User Guide*.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { SecurityHubClient, UpdateProviderTenantCommand } from "@aws-sdk/client-securityhub"; // ES Modules import
 * // const { SecurityHubClient, UpdateProviderTenantCommand } = require("@aws-sdk/client-securityhub"); // CommonJS import
 * // import type { SecurityHubClientConfig } from "@aws-sdk/client-securityhub";
 * const config = {}; // type is SecurityHubClientConfig
 * const client = new SecurityHubClient(config);
 * const input = { // UpdateProviderTenantRequest
 *   TenantId: "STRING_VALUE", // required
 *   KmsEncryptionKeyId: "STRING_VALUE",
 *   EncryptionKeyType: "CUSTOMER_MANAGED_KEY" || "AWS_OWNED_KEY",
 *   ClientToken: "STRING_VALUE",
 * };
 * const command = new UpdateProviderTenantCommand(input);
 * const response = await client.send(command);
 * // { // UpdateProviderTenantResponse
 * //   TenantId: "STRING_VALUE", // required
 * //   TenantArn: "STRING_VALUE", // required
 * //   ProductId: "STRING_VALUE", // required
 * //   TenantData: [ // TenantDataList // required
 * //     { // TenantDataItem
 * //       Key: "STRING_VALUE", // required
 * //       Value: "STRING_VALUE", // required
 * //     },
 * //   ],
 * //   EncryptionKeyType: "CUSTOMER_MANAGED_KEY" || "AWS_OWNED_KEY", // required
 * //   KmsEncryptionKeyArn: "STRING_VALUE",
 * //   TenantStatus: "PROVIDER_PROVISIONING_IN_PROGRESS" || "PROVIDER_PROVISIONING_COMPLETED" || "PROVIDER_PROVISIONING_FAILED" || "DELETED", // required
 * //   TenantStatusReason: "STRING_VALUE",
 * //   CreatedAt: new Date("TIMESTAMP"), // required
 * //   UpdatedAt: new Date("TIMESTAMP"), // required
 * // };
 *
 * ```
 *
 * @param UpdateProviderTenantCommandInput - {@link UpdateProviderTenantCommandInput}
 * @returns {@link UpdateProviderTenantCommandOutput}
 * @see {@link UpdateProviderTenantCommandInput} for command's `input` shape.
 * @see {@link UpdateProviderTenantCommandOutput} for command's `response` shape.
 * @see {@link SecurityHubClientResolvedConfig | config} for SecurityHubClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You don't have permission to perform the action specified in the request.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * The request causes conflict with the current state of the service resource.
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * The request has failed due to an internal failure of the service.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The request was rejected because we can't find the specified resource.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The limit on the number of requests per second was exceeded.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The request has failed validation because it's missing required fields or has invalid inputs.
 *
 * @throws {@link SecurityHubServiceException}
 *
 * Base exception class for all service exceptions from SecurityHub service.
 *
 * @example To change a provider tenant to a customer managed key
 * ```javascript
 * // The following example changes the encryption key of a provider tenant from an AWS owned key to a customer managed key. Security Hub sends the provisioning request to the provider again.
 * const input = {
 *   ClientToken: "update-tenant-example-1",
 *   EncryptionKeyType: "CUSTOMER_MANAGED_KEY",
 *   KmsEncryptionKeyId: "arn:aws:kms:aa-example-1:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab",
 *   TenantId: "a1b2c3d4e5f60718293a4b5c6d7e8f90"
 * };
 * const command = new UpdateProviderTenantCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   CreatedAt: "2026-12-14T18:04:11Z",
 *   EncryptionKeyType: "CUSTOMER_MANAGED_KEY",
 *   KmsEncryptionKeyArn: "arn:aws:kms:aa-example-1:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab",
 *   ProductId: "prod-1234567890abc",
 *   TenantArn: "arn:aws:securityhub:aa-example-1:111122223333:provider-tenant/a1b2c3d4e5f60718293a4b5c6d7e8f90",
 *   TenantData: [
 *     {
 *       Key: "CompanyName",
 *       Value: "AnyCompany"
 *     },
 *     {
 *       Key: "AdminEmail",
 *       Value: "mary_major@example.com"
 *     }
 *   ],
 *   TenantId: "a1b2c3d4e5f60718293a4b5c6d7e8f90",
 *   TenantStatus: "PROVIDER_PROVISIONING_IN_PROGRESS",
 *   UpdatedAt: "2026-12-15T09:30:00Z"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class UpdateProviderTenantCommand extends command<UpdateProviderTenantCommandInput, UpdateProviderTenantCommandOutput>(
  _ep0,
  _mw0,
  "UpdateProviderTenant",
  UpdateProviderTenant$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateProviderTenantRequest;
      output: UpdateProviderTenantResponse;
    };
    sdk: {
      input: UpdateProviderTenantCommandInput;
      output: UpdateProviderTenantCommandOutput;
    };
  };
}
