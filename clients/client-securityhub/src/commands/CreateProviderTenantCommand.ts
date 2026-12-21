// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateProviderTenantRequest, CreateProviderTenantResponse } from "../models/models_2";
import { CreateProviderTenant$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateProviderTenantCommand}.
 */
export interface CreateProviderTenantCommandInput extends CreateProviderTenantRequest {}
/**
 * @public
 *
 * The output of {@link CreateProviderTenantCommand}.
 */
export interface CreateProviderTenantCommandOutput extends CreateProviderTenantResponse, __MetadataBearer {}

/**
 * Creates a provider tenant for an Extended plan product. A provider tenant registers your organization with the provider of the product.
 * Security Hub sends the tenant data to the provider, and the provider provisions your tenant.
 *
 * Only the Security Hub delegated administrator account can call this operation. Your organization can have only one tenant for each
 * product. For more information, see [Deploying Extended plan products with auto
 * deployment](https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-v2-extended-plan-deployment.html) in the *Security Hub
 * User Guide*.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { SecurityHubClient, CreateProviderTenantCommand } from "@aws-sdk/client-securityhub"; // ES Modules import
 * // const { SecurityHubClient, CreateProviderTenantCommand } = require("@aws-sdk/client-securityhub"); // CommonJS import
 * // import type { SecurityHubClientConfig } from "@aws-sdk/client-securityhub";
 * const config = {}; // type is SecurityHubClientConfig
 * const client = new SecurityHubClient(config);
 * const input = { // CreateProviderTenantRequest
 *   ProductId: "STRING_VALUE", // required
 *   TenantData: [ // TenantDataList
 *     { // TenantDataItem
 *       Key: "STRING_VALUE", // required
 *       Value: "STRING_VALUE", // required
 *     },
 *   ],
 *   KmsEncryptionKeyId: "STRING_VALUE",
 *   EncryptionKeyType: "CUSTOMER_MANAGED_KEY" || "AWS_OWNED_KEY",
 *   ClientToken: "STRING_VALUE",
 *   Tags: { // TagMap
 *     "<keys>": "STRING_VALUE",
 *   },
 * };
 * const command = new CreateProviderTenantCommand(input);
 * const response = await client.send(command);
 * // { // CreateProviderTenantResponse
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
 * @param CreateProviderTenantCommandInput - {@link CreateProviderTenantCommandInput}
 * @returns {@link CreateProviderTenantCommandOutput}
 * @see {@link CreateProviderTenantCommandInput} for command's `input` shape.
 * @see {@link CreateProviderTenantCommandOutput} for command's `response` shape.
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
 * @example To create a provider tenant that uses a customer managed key
 * ```javascript
 * // The following example creates a provider tenant for a product. Security Hub encrypts the tenant data with the specified customer managed key.
 * const input = {
 *   ClientToken: "create-tenant-example-2",
 *   EncryptionKeyType: "CUSTOMER_MANAGED_KEY",
 *   KmsEncryptionKeyId: "arn:aws:kms:aa-example-1:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab",
 *   ProductId: "prod-1234567890abc",
 *   TenantData: [
 *     {
 *       Key: "CompanyName",
 *       Value: "AnyCompany"
 *     },
 *     {
 *       Key: "AdminEmail",
 *       Value: "mary_major@example.com"
 *     }
 *   ]
 * };
 * const command = new CreateProviderTenantCommand(input);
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
 *   UpdatedAt: "2026-12-14T18:04:11Z"
 * }
 * *\/
 * ```
 *
 * @example To create a provider tenant that uses an AWS owned key
 * ```javascript
 * // The following example creates a provider tenant for a product. Security Hub encrypts the tenant data with an AWS owned key.
 * const input = {
 *   ClientToken: "create-tenant-example-1",
 *   ProductId: "prod-1234567890abc",
 *   TenantData: [
 *     {
 *       Key: "CompanyName",
 *       Value: "AnyCompany"
 *     },
 *     {
 *       Key: "AdminEmail",
 *       Value: "mary_major@example.com"
 *     }
 *   ]
 * };
 * const command = new CreateProviderTenantCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   CreatedAt: "2026-12-14T18:04:11Z",
 *   EncryptionKeyType: "AWS_OWNED_KEY",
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
 *   UpdatedAt: "2026-12-14T18:04:11Z"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class CreateProviderTenantCommand extends command<CreateProviderTenantCommandInput, CreateProviderTenantCommandOutput>(
  _ep0,
  _mw0,
  "CreateProviderTenant",
  CreateProviderTenant$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateProviderTenantRequest;
      output: CreateProviderTenantResponse;
    };
    sdk: {
      input: CreateProviderTenantCommandInput;
      output: CreateProviderTenantCommandOutput;
    };
  };
}
