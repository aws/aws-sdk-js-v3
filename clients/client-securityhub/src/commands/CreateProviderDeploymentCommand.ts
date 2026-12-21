// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateProviderDeploymentRequest, CreateProviderDeploymentResponse } from "../models/models_2";
import { CreateProviderDeployment$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateProviderDeploymentCommand}.
 */
export interface CreateProviderDeploymentCommandInput extends CreateProviderDeploymentRequest {}
/**
 * @public
 *
 * The output of {@link CreateProviderDeploymentCommand}.
 */
export interface CreateProviderDeploymentCommandOutput extends CreateProviderDeploymentResponse, __MetadataBearer {}

/**
 * Creates a provider deployment. A provider deployment is a configuration that you can deploy to the accounts in your organization. It
 * deploys one capability of an Extended plan product.
 *
 * Only the Security Hub delegated administrator account can call this operation. For more information, see [Deploying Extended plan
 * products with auto deployment](https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-v2-extended-plan-deployment.html)
 * in the *Security Hub User Guide*.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { SecurityHubClient, CreateProviderDeploymentCommand } from "@aws-sdk/client-securityhub"; // ES Modules import
 * // const { SecurityHubClient, CreateProviderDeploymentCommand } = require("@aws-sdk/client-securityhub"); // CommonJS import
 * // import type { SecurityHubClientConfig } from "@aws-sdk/client-securityhub";
 * const config = {}; // type is SecurityHubClientConfig
 * const client = new SecurityHubClient(config);
 * const input = { // CreateProviderDeploymentRequest
 *   TenantId: "STRING_VALUE", // required
 *   CapabilityId: "STRING_VALUE", // required
 *   DeploymentTargets: { // DeploymentTargets
 *     TargetType: "ALL_ACCOUNTS" || "ORGANIZATIONAL_UNITS", // required
 *     OrganizationalUnitIds: [ // AutoDeploymentOrganizationalUnitIdList // required
 *       "STRING_VALUE",
 *     ],
 *   },
 *   TargetRegions: [ // AutoDeploymentRegionList // required
 *     "STRING_VALUE",
 *   ],
 *   DeploymentParameters: [ // DeploymentParameterList
 *     { // DeploymentParameter
 *       Key: "STRING_VALUE", // required
 *       Value: "STRING_VALUE", // required
 *     },
 *   ],
 *   AutoDeploymentMode: "ENABLED" || "DISABLED",
 *   InvokerRoleArn: "STRING_VALUE", // required
 *   CrossAccountRoleArns: [ // CrossAccountRoleArnList
 *     "STRING_VALUE",
 *   ],
 *   ClientToken: "STRING_VALUE",
 *   Tags: { // TagMap
 *     "<keys>": "STRING_VALUE",
 *   },
 * };
 * const command = new CreateProviderDeploymentCommand(input);
 * const response = await client.send(command);
 * // { // CreateProviderDeploymentResponse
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
 * @param CreateProviderDeploymentCommandInput - {@link CreateProviderDeploymentCommandInput}
 * @returns {@link CreateProviderDeploymentCommandOutput}
 * @see {@link CreateProviderDeploymentCommandInput} for command's `input` shape.
 * @see {@link CreateProviderDeploymentCommandOutput} for command's `response` shape.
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
 * @example To create a provider deployment
 * ```javascript
 * // The following example creates a provider deployment for one capability. The deployment targets one organizational unit (OU) in one Region and uses a management account role.
 * const input = {
 *   AutoDeploymentMode: "DISABLED",
 *   CapabilityId: "BASE_NATIVE",
 *   ClientToken: "create-deployment-example-1",
 *   CrossAccountRoleArns: [
 *     "arn:aws:iam::444455556666:role/SecurityHub-Deployment-exampleprovider-MA"
 *   ],
 *   DeploymentParameters: [
 *     {
 *       Key: "ScanFrequency",
 *       Value: "DAILY"
 *     }
 *   ],
 *   DeploymentTargets: {
 *     OrganizationalUnitIds: [
 *       "ou-abcd-11111111"
 *     ],
 *     TargetType: "ORGANIZATIONAL_UNITS"
 *   },
 *   InvokerRoleArn: "arn:aws:iam::111122223333:role/SecurityHubDeploymentInvokerRole",
 *   TargetRegions: [
 *     "aa-example-1"
 *   ],
 *   TenantId: "a1b2c3d4e5f60718293a4b5c6d7e8f90"
 * };
 * const command = new CreateProviderDeploymentCommand(input);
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
 *   DeploymentStatus: "CAPABILITY_PROVISIONING_IN_PROGRESS",
 *   DeploymentTargets: {
 *     OrganizationalUnitIds: [
 *       "ou-abcd-11111111"
 *     ],
 *     TargetType: "ORGANIZATIONAL_UNITS"
 *   },
 *   InvokerRoleArn: "arn:aws:iam::111122223333:role/SecurityHubDeploymentInvokerRole",
 *   ProductId: "prod-1234567890abc",
 *   TargetRegions: [
 *     "aa-example-1"
 *   ],
 *   TenantId: "a1b2c3d4e5f60718293a4b5c6d7e8f90",
 *   UpdatedAt: "2026-12-14T18:10:00Z"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class CreateProviderDeploymentCommand extends command<CreateProviderDeploymentCommandInput, CreateProviderDeploymentCommandOutput>(
  _ep0,
  _mw0,
  "CreateProviderDeployment",
  CreateProviderDeployment$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateProviderDeploymentRequest;
      output: CreateProviderDeploymentResponse;
    };
    sdk: {
      input: CreateProviderDeploymentCommandInput;
      output: CreateProviderDeploymentCommandOutput;
    };
  };
}
