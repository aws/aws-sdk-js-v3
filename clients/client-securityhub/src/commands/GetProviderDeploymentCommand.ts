// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetProviderDeploymentRequest, GetProviderDeploymentResponse } from "../models/models_3";
import { GetProviderDeployment$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetProviderDeploymentCommand}.
 */
export interface GetProviderDeploymentCommandInput extends GetProviderDeploymentRequest {}
/**
 * @public
 *
 * The output of {@link GetProviderDeploymentCommand}.
 */
export interface GetProviderDeploymentCommandOutput extends GetProviderDeploymentResponse, __MetadataBearer {}

/**
 * Returns the details of a provider deployment, including its status. Only the Security Hub delegated administrator account that owns the
 * deployment can call this operation. For the meaning of each status, see [Deployment
 * statuses](https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-v2-extended-plan-deployment-monitor.html#securityhub-v2-extended-plan-deployment-status)
 * in the *Security Hub User Guide*.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { SecurityHubClient, GetProviderDeploymentCommand } from "@aws-sdk/client-securityhub"; // ES Modules import
 * // const { SecurityHubClient, GetProviderDeploymentCommand } = require("@aws-sdk/client-securityhub"); // CommonJS import
 * // import type { SecurityHubClientConfig } from "@aws-sdk/client-securityhub";
 * const config = {}; // type is SecurityHubClientConfig
 * const client = new SecurityHubClient(config);
 * const input = { // GetProviderDeploymentRequest
 *   DeploymentId: "STRING_VALUE", // required
 * };
 * const command = new GetProviderDeploymentCommand(input);
 * const response = await client.send(command);
 * // { // GetProviderDeploymentResponse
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
 * @param GetProviderDeploymentCommandInput - {@link GetProviderDeploymentCommandInput}
 * @returns {@link GetProviderDeploymentCommandOutput}
 * @see {@link GetProviderDeploymentCommandInput} for command's `input` shape.
 * @see {@link GetProviderDeploymentCommandOutput} for command's `response` shape.
 * @see {@link SecurityHubClientResolvedConfig | config} for SecurityHubClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You don't have permission to perform the action specified in the request.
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
 * @example To get the details of a provider deployment
 * ```javascript
 * // The following example retrieves a provider deployment that CloudFormation deployed to the target accounts.
 * const input = {
 *   DeploymentId: "0f1e2d3c4b5a69788796a5b4c3d2e1f0"
 * };
 * const command = new GetProviderDeploymentCommand(input);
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
 *   DeploymentStatus: "DEPLOYED",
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
 *   UpdatedAt: "2026-12-14T18:32:45Z"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetProviderDeploymentCommand extends command<GetProviderDeploymentCommandInput, GetProviderDeploymentCommandOutput>(
  _ep0,
  _mw0,
  "GetProviderDeployment",
  GetProviderDeployment$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetProviderDeploymentRequest;
      output: GetProviderDeploymentResponse;
    };
    sdk: {
      input: GetProviderDeploymentCommandInput;
      output: GetProviderDeploymentCommandOutput;
    };
  };
}
