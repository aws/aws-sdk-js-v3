// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteProviderTenantRequest, DeleteProviderTenantResponse } from "../models/models_2";
import { DeleteProviderTenant$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteProviderTenantCommand}.
 */
export interface DeleteProviderTenantCommandInput extends DeleteProviderTenantRequest {}
/**
 * @public
 *
 * The output of {@link DeleteProviderTenantCommand}.
 */
export interface DeleteProviderTenantCommandOutput extends DeleteProviderTenantResponse, __MetadataBearer {}

/**
 * Deletes a provider tenant. Security Hub tells the provider to remove your sign-up. Delete all provider deployments of the tenant before
 * you delete the tenant.
 *
 * Only the Security Hub delegated administrator account can call this operation. You can't delete a tenant if its status is
 * `PROVIDER_PROVISIONING_IN_PROGRESS`. For more information, see [Deleting a
 * tenant](https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-v2-extended-plan-deployment-delete.html#securityhub-v2-extended-plan-deployment-delete-tenant)
 * in the *Security Hub User Guide*.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { SecurityHubClient, DeleteProviderTenantCommand } from "@aws-sdk/client-securityhub"; // ES Modules import
 * // const { SecurityHubClient, DeleteProviderTenantCommand } = require("@aws-sdk/client-securityhub"); // CommonJS import
 * // import type { SecurityHubClientConfig } from "@aws-sdk/client-securityhub";
 * const config = {}; // type is SecurityHubClientConfig
 * const client = new SecurityHubClient(config);
 * const input = { // DeleteProviderTenantRequest
 *   TenantId: "STRING_VALUE", // required
 *   ClientToken: "STRING_VALUE",
 * };
 * const command = new DeleteProviderTenantCommand(input);
 * const response = await client.send(command);
 * // { // DeleteProviderTenantResponse
 * //   TenantId: "STRING_VALUE", // required
 * //   TenantArn: "STRING_VALUE", // required
 * //   TenantStatus: "PROVIDER_PROVISIONING_IN_PROGRESS" || "PROVIDER_PROVISIONING_COMPLETED" || "PROVIDER_PROVISIONING_FAILED" || "DELETED", // required
 * //   TenantStatusReason: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param DeleteProviderTenantCommandInput - {@link DeleteProviderTenantCommandInput}
 * @returns {@link DeleteProviderTenantCommandOutput}
 * @see {@link DeleteProviderTenantCommandInput} for command's `input` shape.
 * @see {@link DeleteProviderTenantCommandOutput} for command's `response` shape.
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
 * @example To delete a provider tenant
 * ```javascript
 * // The following example deletes a provider tenant that has no provider deployments.
 * const input = {
 *   ClientToken: "delete-tenant-example-1",
 *   TenantId: "a1b2c3d4e5f60718293a4b5c6d7e8f90"
 * };
 * const command = new DeleteProviderTenantCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   TenantArn: "arn:aws:securityhub:aa-example-1:111122223333:provider-tenant/a1b2c3d4e5f60718293a4b5c6d7e8f90",
 *   TenantId: "a1b2c3d4e5f60718293a4b5c6d7e8f90",
 *   TenantStatus: "DELETED"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class DeleteProviderTenantCommand extends command<DeleteProviderTenantCommandInput, DeleteProviderTenantCommandOutput>(
  _ep0,
  _mw0,
  "DeleteProviderTenant",
  DeleteProviderTenant$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteProviderTenantRequest;
      output: DeleteProviderTenantResponse;
    };
    sdk: {
      input: DeleteProviderTenantCommandInput;
      output: DeleteProviderTenantCommandOutput;
    };
  };
}
