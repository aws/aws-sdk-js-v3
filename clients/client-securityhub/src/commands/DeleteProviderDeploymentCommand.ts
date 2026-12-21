// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteProviderDeploymentRequest, DeleteProviderDeploymentResponse } from "../models/models_2";
import { DeleteProviderDeployment$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteProviderDeploymentCommand}.
 */
export interface DeleteProviderDeploymentCommandInput extends DeleteProviderDeploymentRequest {}
/**
 * @public
 *
 * The output of {@link DeleteProviderDeploymentCommand}.
 */
export interface DeleteProviderDeploymentCommandOutput extends DeleteProviderDeploymentResponse, __MetadataBearer {}

/**
 * Deletes a provider deployment and the resources that it deployed to the accounts in your organization. The deletion runs
 * asynchronously. To check the progress, call `GetProviderDeployment`.
 *
 * Only the Security Hub delegated administrator account can call this operation. You can't delete a deployment if its status is
 * `DEPLOYING` or `DELETING`. If you started the deployment before, you also can't delete it if its status is
 * `CAPABILITY_PROVISIONING_IN_PROGRESS`. For more information, see [Deleting a
 * deployment](https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-v2-extended-plan-deployment-delete.html#securityhub-v2-extended-plan-deployment-delete-deployment)
 * in the *Security Hub User Guide*.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { SecurityHubClient, DeleteProviderDeploymentCommand } from "@aws-sdk/client-securityhub"; // ES Modules import
 * // const { SecurityHubClient, DeleteProviderDeploymentCommand } = require("@aws-sdk/client-securityhub"); // CommonJS import
 * // import type { SecurityHubClientConfig } from "@aws-sdk/client-securityhub";
 * const config = {}; // type is SecurityHubClientConfig
 * const client = new SecurityHubClient(config);
 * const input = { // DeleteProviderDeploymentRequest
 *   DeploymentId: "STRING_VALUE", // required
 *   ClientToken: "STRING_VALUE",
 * };
 * const command = new DeleteProviderDeploymentCommand(input);
 * const response = await client.send(command);
 * // { // DeleteProviderDeploymentResponse
 * //   DeploymentId: "STRING_VALUE", // required
 * //   DeploymentArn: "STRING_VALUE", // required
 * //   DeploymentStatus: "CAPABILITY_PROVISIONING_IN_PROGRESS" || "CAPABILITY_PROVISIONING_COMPLETED" || "CAPABILITY_PROVISIONING_FAILED" || "PENDING_DEPLOYMENT" || "DEPLOYING" || "DEPLOY_FAILED" || "DEPLOYED" || "DELETING" || "DELETE_FAILED" || "DELETED", // required
 * //   DeploymentStatusReason: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param DeleteProviderDeploymentCommandInput - {@link DeleteProviderDeploymentCommandInput}
 * @returns {@link DeleteProviderDeploymentCommandOutput}
 * @see {@link DeleteProviderDeploymentCommandInput} for command's `input` shape.
 * @see {@link DeleteProviderDeploymentCommandOutput} for command's `response` shape.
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
 * @example To delete a provider deployment
 * ```javascript
 * // The following example deletes a provider deployment. Security Hub deletes the CloudFormation stack of the deployment, and the status changes to DELETING.
 * const input = {
 *   ClientToken: "delete-deployment-example-1",
 *   DeploymentId: "0f1e2d3c4b5a69788796a5b4c3d2e1f0"
 * };
 * const command = new DeleteProviderDeploymentCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   DeploymentArn: "arn:aws:securityhub:aa-example-1:111122223333:provider-deployment/0f1e2d3c4b5a69788796a5b4c3d2e1f0",
 *   DeploymentId: "0f1e2d3c4b5a69788796a5b4c3d2e1f0",
 *   DeploymentStatus: "DELETING"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class DeleteProviderDeploymentCommand extends command<DeleteProviderDeploymentCommandInput, DeleteProviderDeploymentCommandOutput>(
  _ep0,
  _mw0,
  "DeleteProviderDeployment",
  DeleteProviderDeployment$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteProviderDeploymentRequest;
      output: DeleteProviderDeploymentResponse;
    };
    sdk: {
      input: DeleteProviderDeploymentCommandInput;
      output: DeleteProviderDeploymentCommandOutput;
    };
  };
}
