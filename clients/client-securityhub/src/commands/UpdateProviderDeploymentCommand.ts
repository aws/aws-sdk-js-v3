// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateProviderDeploymentRequest, UpdateProviderDeploymentResponse } from "../models/models_3";
import { UpdateProviderDeployment$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateProviderDeploymentCommand}.
 */
export interface UpdateProviderDeploymentCommandInput extends UpdateProviderDeploymentRequest {}
/**
 * @public
 *
 * The output of {@link UpdateProviderDeploymentCommand}.
 */
export interface UpdateProviderDeploymentCommandOutput extends UpdateProviderDeploymentResponse, __MetadataBearer {}

/**
 * Updates a provider deployment. Specify only the parameters that you want to change. The update doesn't change the resources in your
 * accounts. The changes apply the next time the deployment starts, when you call `StartProviderDeployment` or when Security Hub starts it
 * automatically.
 *
 * Only the Security Hub delegated administrator account can call this operation. You can't update a deployment if its status is
 * `CAPABILITY_PROVISIONING_IN_PROGRESS`, `DEPLOYING`, `DELETING`, or `DELETE_FAILED`. For more information, see [Updating a
 * deployment](https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-v2-extended-plan-deployment-update.html#securityhub-v2-extended-plan-deployment-setup-update)
 * in the *Security Hub User Guide*.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { SecurityHubClient, UpdateProviderDeploymentCommand } from "@aws-sdk/client-securityhub"; // ES Modules import
 * // const { SecurityHubClient, UpdateProviderDeploymentCommand } = require("@aws-sdk/client-securityhub"); // CommonJS import
 * // import type { SecurityHubClientConfig } from "@aws-sdk/client-securityhub";
 * const config = {}; // type is SecurityHubClientConfig
 * const client = new SecurityHubClient(config);
 * const input = { // UpdateProviderDeploymentRequest
 *   DeploymentId: "STRING_VALUE", // required
 *   DeploymentTargets: { // DeploymentTargets
 *     TargetType: "ALL_ACCOUNTS" || "ORGANIZATIONAL_UNITS", // required
 *     OrganizationalUnitIds: [ // AutoDeploymentOrganizationalUnitIdList // required
 *       "STRING_VALUE",
 *     ],
 *   },
 *   TargetRegions: [ // AutoDeploymentRegionList
 *     "STRING_VALUE",
 *   ],
 *   DeploymentParameters: [ // DeploymentParameterList
 *     { // DeploymentParameter
 *       Key: "STRING_VALUE", // required
 *       Value: "STRING_VALUE", // required
 *     },
 *   ],
 *   AutoDeploymentMode: "ENABLED" || "DISABLED",
 *   InvokerRoleArn: "STRING_VALUE",
 *   CrossAccountRoleArns: [ // CrossAccountRoleArnList
 *     "STRING_VALUE",
 *   ],
 *   ClientToken: "STRING_VALUE",
 * };
 * const command = new UpdateProviderDeploymentCommand(input);
 * const response = await client.send(command);
 * // { // UpdateProviderDeploymentResponse
 * //   DeploymentId: "STRING_VALUE", // required
 * //   DeploymentArn: "STRING_VALUE", // required
 * //   TenantId: "STRING_VALUE", // required
 * //   ProductId: "STRING_VALUE", // required
 * //   CapabilityId: "STRING_VALUE", // required
 * //   CapabilityVersion: "STRING_VALUE", // required
 * //   DeploymentTargets: { // DeploymentTargets
 * //     TargetType: "ALL_ACCOUNTS" || "ORGANIZATIONAL_UNITS", // required
 * //     OrganizationalUnitIds: [ // AutoDeploymentOrganizationalUnitIdList // required
 * //       "STRING_VALUE",
 * //     ],
 * //   },
 * //   TargetRegions: [ // AutoDeploymentRegionList // required
 * //     "STRING_VALUE",
 * //   ],
 * //   DeploymentParameters: [ // DeploymentParameterList // required
 * //     { // DeploymentParameter
 * //       Key: "STRING_VALUE", // required
 * //       Value: "STRING_VALUE", // required
 * //     },
 * //   ],
 * //   AutoDeploymentMode: "ENABLED" || "DISABLED", // required
 * //   InvokerRoleArn: "STRING_VALUE", // required
 * //   CrossAccountRoleArns: [ // CrossAccountRoleArnList
 * //     "STRING_VALUE",
 * //   ],
 * //   DeploymentStatus: "CAPABILITY_PROVISIONING_IN_PROGRESS" || "CAPABILITY_PROVISIONING_COMPLETED" || "CAPABILITY_PROVISIONING_FAILED" || "PENDING_DEPLOYMENT" || "DEPLOYING" || "DEPLOY_FAILED" || "DEPLOYED" || "DELETING" || "DELETE_FAILED" || "DELETED", // required
 * //   DeploymentStatusReason: "STRING_VALUE",
 * //   DeploymentResourceArn: "STRING_VALUE",
 * //   DeploymentRequestToken: "STRING_VALUE",
 * //   StartedAt: new Date("TIMESTAMP"),
 * //   CreatedAt: new Date("TIMESTAMP"), // required
 * //   UpdatedAt: new Date("TIMESTAMP"), // required
 * // };
 *
 * ```
 *
 * @param UpdateProviderDeploymentCommandInput - {@link UpdateProviderDeploymentCommandInput}
 * @returns {@link UpdateProviderDeploymentCommandOutput}
 * @see {@link UpdateProviderDeploymentCommandInput} for command's `input` shape.
 * @see {@link UpdateProviderDeploymentCommandOutput} for command's `response` shape.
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
 * @example To change the target of a provider deployment
 * ```javascript
 * // The following example changes a deployed provider deployment to target all accounts in the organization. Security Hub sends a new provisioning request to the provider, and the status changes to CAPABILITY_PROVISIONING_IN_PROGRESS.
 * const input = {
 *   ClientToken: "update-deployment-example-1",
 *   DeploymentId: "0f1e2d3c4b5a69788796a5b4c3d2e1f0",
 *   DeploymentTargets: {
 *     OrganizationalUnitIds: [
 *       "r-abcd"
 *     ],
 *     TargetType: "ALL_ACCOUNTS"
 *   }
 * };
 * const command = new UpdateProviderDeploymentCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   AutoDeploymentMode: "DISABLED",
 *   CapabilityId: "BASE_NATIVE",
 *   CapabilityVersion: "1.0",
 *   CreatedAt: "2026-12-14T18:10:00Z",
 *   CrossAccountRoleArns: [
 *     "arn:aws:iam::444455556666:role/SecurityHub-Deployment-exampleprovider-MA"
 *   ],
 *   DeploymentArn: "arn:aws:securityhub:aa-example-1:111122223333:provider-deployment/0f1e2d3c4b5a69788796a5b4c3d2e1f0",
 *   DeploymentId: "0f1e2d3c4b5a69788796a5b4c3d2e1f0",
 *   DeploymentParameters: [
 *     {
 *       Key: "ScanFrequency",
 *       Value: "DAILY"
 *     }
 *   ],
 *   DeploymentRequestToken: "start-deployment-example-1",
 *   DeploymentResourceArn: "arn:aws:cloudformation:aa-example-1:444455556666:stack/SecurityHub-Deployment-exampleprovider-0f1e2d3c4b5a69788796a5b4c3d2e1f0/1a2b3c4d-5e6f-7a8b-9c0d-1e2f3a4b5c6d",
 *   DeploymentStatus: "CAPABILITY_PROVISIONING_IN_PROGRESS",
 *   DeploymentTargets: {
 *     OrganizationalUnitIds: [
 *       "r-abcd"
 *     ],
 *     TargetType: "ALL_ACCOUNTS"
 *   },
 *   InvokerRoleArn: "arn:aws:iam::111122223333:role/SecurityHubDeploymentInvokerRole",
 *   ProductId: "prod-1234567890abc",
 *   StartedAt: "2026-12-14T18:20:00Z",
 *   TargetRegions: [
 *     "aa-example-1"
 *   ],
 *   TenantId: "a1b2c3d4e5f60718293a4b5c6d7e8f90",
 *   UpdatedAt: "2026-12-16T10:00:00Z"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class UpdateProviderDeploymentCommand extends command<UpdateProviderDeploymentCommandInput, UpdateProviderDeploymentCommandOutput>(
  _ep0,
  _mw0,
  "UpdateProviderDeployment",
  UpdateProviderDeployment$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateProviderDeploymentRequest;
      output: UpdateProviderDeploymentResponse;
    };
    sdk: {
      input: UpdateProviderDeploymentCommandInput;
      output: UpdateProviderDeploymentCommandOutput;
    };
  };
}
