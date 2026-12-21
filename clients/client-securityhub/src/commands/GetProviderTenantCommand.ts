// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetProviderTenantRequest, GetProviderTenantResponse } from "../models/models_3";
import { GetProviderTenant$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetProviderTenantCommand}.
 */
export interface GetProviderTenantCommandInput extends GetProviderTenantRequest {}
/**
 * @public
 *
 * The output of {@link GetProviderTenantCommand}.
 */
export interface GetProviderTenantCommandOutput extends GetProviderTenantResponse, __MetadataBearer {}

/**
 * Returns the details of a provider tenant, including the tenant data.
 *
 * The Security Hub delegated administrator account that owns the tenant can call this operation. The provider of the product can also
 * call it through the tenant access role. For more information, see [Prerequisites for auto deployment of Extended plan
 * products](https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-v2-extended-plan-deployment-prereqs.html) in
 * the *Security Hub User Guide*.
 *
 * If the customer managed key that encrypts the tenant data is disabled, scheduled for deletion, or deleted, this operation returns a
 * `ConflictException`. For how to restore access, see [Key
 * availability](https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-v2-extended-plan-deployment-key-policy.html#securityhub-v2-extended-plan-deployment-key-policy-availability)
 * in the *Security Hub User Guide*.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { SecurityHubClient, GetProviderTenantCommand } from "@aws-sdk/client-securityhub"; // ES Modules import
 * // const { SecurityHubClient, GetProviderTenantCommand } = require("@aws-sdk/client-securityhub"); // CommonJS import
 * // import type { SecurityHubClientConfig } from "@aws-sdk/client-securityhub";
 * const config = {}; // type is SecurityHubClientConfig
 * const client = new SecurityHubClient(config);
 * const input = { // GetProviderTenantRequest
 *   TenantId: "STRING_VALUE", // required
 * };
 * const command = new GetProviderTenantCommand(input);
 * const response = await client.send(command);
 * // { // GetProviderTenantResponse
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
 * @param GetProviderTenantCommandInput - {@link GetProviderTenantCommandInput}
 * @returns {@link GetProviderTenantCommandOutput}
 * @see {@link GetProviderTenantCommandInput} for command's `input` shape.
 * @see {@link GetProviderTenantCommandOutput} for command's `response` shape.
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
 * @example To get the details of a provider tenant
 * ```javascript
 * // The following example retrieves a provider tenant that the provider has provisioned.
 * const input = {
 *   TenantId: "a1b2c3d4e5f60718293a4b5c6d7e8f90"
 * };
 * const command = new GetProviderTenantCommand(input);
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
 *   TenantStatus: "PROVIDER_PROVISIONING_COMPLETED",
 *   UpdatedAt: "2026-12-14T18:06:30Z"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetProviderTenantCommand extends command<GetProviderTenantCommandInput, GetProviderTenantCommandOutput>(
  _ep0,
  _mw0,
  "GetProviderTenant",
  GetProviderTenant$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetProviderTenantRequest;
      output: GetProviderTenantResponse;
    };
    sdk: {
      input: GetProviderTenantCommandInput;
      output: GetProviderTenantCommandOutput;
    };
  };
}
