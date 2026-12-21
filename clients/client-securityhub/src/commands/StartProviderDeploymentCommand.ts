// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { StartProviderDeploymentRequest, StartProviderDeploymentResponse } from "../models/models_3";
import { StartProviderDeployment$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link StartProviderDeploymentCommand}.
 */
export interface StartProviderDeploymentCommandInput extends StartProviderDeploymentRequest {}
/**
 * @public
 *
 * The output of {@link StartProviderDeploymentCommand}.
 */
export interface StartProviderDeploymentCommandOutput extends StartProviderDeploymentResponse, __MetadataBearer {}

/**
 * Starts a provider deployment. Security Hub assumes the deployment invoker role, and then creates or updates an CloudFormation stack
 * from the template of the provider. The deployment runs asynchronously. Use `GetProviderDeployment` to monitor the status.
 *
 * Only the Security Hub delegated administrator account can call this operation. You can start a deployment if its status is
 * `PENDING_DEPLOYMENT`, `DEPLOYED`, or `DEPLOY_FAILED`. Start a deployment that is `DEPLOYED` to run it again with the current provider
 * parameters. For more information, see [Deploying Extended plan products with auto
 * deployment](https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-v2-extended-plan-deployment.html) in the *Security Hub
 * User Guide*.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { SecurityHubClient, StartProviderDeploymentCommand } from "@aws-sdk/client-securityhub"; // ES Modules import
 * // const { SecurityHubClient, StartProviderDeploymentCommand } = require("@aws-sdk/client-securityhub"); // CommonJS import
 * // import type { SecurityHubClientConfig } from "@aws-sdk/client-securityhub";
 * const config = {}; // type is SecurityHubClientConfig
 * const client = new SecurityHubClient(config);
 * const input = { // StartProviderDeploymentRequest
 *   DeploymentId: "STRING_VALUE", // required
 *   ClientToken: "STRING_VALUE",
 * };
 * const command = new StartProviderDeploymentCommand(input);
 * const response = await client.send(command);
 * // { // StartProviderDeploymentResponse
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
 * @param StartProviderDeploymentCommandInput - {@link StartProviderDeploymentCommandInput}
 * @returns {@link StartProviderDeploymentCommandOutput}
 * @see {@link StartProviderDeploymentCommandInput} for command's `input` shape.
 * @see {@link StartProviderDeploymentCommandOutput} for command's `response` shape.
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
 * @example To start a provider deployment
 * ```javascript
 * // The following example starts a provider deployment that is ready to deploy. The deployment runs asynchronously.
 * const input = {
 *   ClientToken: "start-deployment-example-1",
 *   DeploymentId: "0f1e2d3c4b5a69788796a5b4c3d2e1f0"
 * };
 * const command = new StartProviderDeploymentCommand(input);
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
 *   DeploymentStatus: "DEPLOYING",
 *   DeploymentTargets: {
 *     OrganizationalUnitIds: [
 *       "ou-abcd-11111111"
 *     ],
 *     TargetType: "ORGANIZATIONAL_UNITS"
 *   },
 *   InvokerRoleArn: "arn:aws:iam::111122223333:role/SecurityHubDeploymentInvokerRole",
 *   ProductId: "prod-1234567890abc",
 *   StartedAt: "2026-12-14T18:20:00Z",
 *   TargetRegions: [
 *     "aa-example-1"
 *   ],
 *   TenantId: "a1b2c3d4e5f60718293a4b5c6d7e8f90",
 *   UpdatedAt: "2026-12-14T18:20:02Z"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class StartProviderDeploymentCommand extends command<StartProviderDeploymentCommandInput, StartProviderDeploymentCommandOutput>(
  _ep0,
  _mw0,
  "StartProviderDeployment",
  StartProviderDeployment$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: StartProviderDeploymentRequest;
      output: StartProviderDeploymentResponse;
    };
    sdk: {
      input: StartProviderDeploymentCommandInput;
      output: StartProviderDeploymentCommandOutput;
    };
  };
}
