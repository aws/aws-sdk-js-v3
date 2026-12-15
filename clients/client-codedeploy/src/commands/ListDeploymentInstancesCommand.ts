// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListDeploymentInstancesInput, ListDeploymentInstancesOutput } from "../models/models_0";
import { ListDeploymentInstances$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListDeploymentInstancesCommand}.
 */
export interface ListDeploymentInstancesCommandInput extends ListDeploymentInstancesInput {}
/**
 * @public
 *
 * The output of {@link ListDeploymentInstancesCommand}.
 */
export interface ListDeploymentInstancesCommandOutput extends ListDeploymentInstancesOutput, __MetadataBearer {}

/**
 * > **Note:** The newer `BatchGetDeploymentTargets` should be used instead because it works with all compute types.
 * > `ListDeploymentInstances` throws an exception if it is used with a compute platform other than EC2/On-premises or Lambda.
 *
 * Lists the instance for a deployment associated with the user or Amazon Web Services account.
 *
 * @deprecated This operation is deprecated, use ListDeploymentTargets instead.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CodeDeployClient, ListDeploymentInstancesCommand } from "@aws-sdk/client-codedeploy"; // ES Modules import
 * // const { CodeDeployClient, ListDeploymentInstancesCommand } = require("@aws-sdk/client-codedeploy"); // CommonJS import
 * // import type { CodeDeployClientConfig } from "@aws-sdk/client-codedeploy";
 * const config = {}; // type is CodeDeployClientConfig
 * const client = new CodeDeployClient(config);
 * const input = { // ListDeploymentInstancesInput
 *   deploymentId: "STRING_VALUE", // required
 *   nextToken: "STRING_VALUE",
 *   instanceStatusFilter: [ // InstanceStatusList
 *     "Pending" || "InProgress" || "Succeeded" || "Failed" || "Skipped" || "Unknown" || "Ready",
 *   ],
 *   instanceTypeFilter: [ // InstanceTypeList
 *     "Blue" || "Green",
 *   ],
 * };
 * const command = new ListDeploymentInstancesCommand(input);
 * const response = await client.send(command);
 * // { // ListDeploymentInstancesOutput
 * //   instancesList: [ // InstancesList
 * //     "STRING_VALUE",
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListDeploymentInstancesCommandInput - {@link ListDeploymentInstancesCommandInput}
 * @returns {@link ListDeploymentInstancesCommandOutput}
 * @see {@link ListDeploymentInstancesCommandInput} for command's `input` shape.
 * @see {@link ListDeploymentInstancesCommandOutput} for command's `response` shape.
 * @see {@link CodeDeployClientResolvedConfig | config} for CodeDeployClient's `config` shape.
 *
 * @throws {@link ApplicationDoesNotExistException} (client fault)
 *
 * The application does not exist with the user or Amazon Web Services account.
 *
 * @throws {@link DeploymentDoesNotExistException} (client fault)
 *
 * The deployment with the user or Amazon Web Services account does not exist.
 *
 * @throws {@link DeploymentGroupDoesNotExistException} (client fault)
 *
 * The named deployment group with the user or Amazon Web Services account does not exist.
 *
 * @throws {@link DeploymentIdRequiredException} (client fault)
 *
 * At least one deployment ID must be specified.
 *
 * @throws {@link DeploymentNotStartedException} (client fault)
 *
 * The specified deployment has not started.
 *
 * @throws {@link InvalidComputePlatformException} (client fault)
 *
 * The computePlatform is invalid. The computePlatform should be `Lambda`, `Server`, or `ECS`.
 *
 * @throws {@link InvalidDeploymentIdException} (client fault)
 *
 * At least one of the deployment IDs was specified in an invalid format.
 *
 * @throws {@link InvalidDeploymentInstanceTypeException} (client fault)
 *
 * An instance type was specified for an in-place deployment. Instance types are supported for blue/green deployments only.
 *
 * @throws {@link InvalidInstanceStatusException} (client fault)
 *
 * The specified instance status does not exist.
 *
 * @throws {@link InvalidInstanceTypeException} (client fault)
 *
 * An invalid instance type was specified for instances in a blue/green deployment. Valid values include "Blue" for an original
 * environment and "Green" for a replacement environment.
 *
 * @throws {@link InvalidNextTokenException} (client fault)
 *
 * The next token was specified in an invalid format.
 *
 * @throws {@link InvalidTargetFilterNameException} (client fault)
 *
 * The target filter name is invalid.
 *
 * @throws {@link CodeDeployServiceException}
 *
 * Base exception class for all service exceptions from CodeDeploy service.
 *
 * @public
 */
export class ListDeploymentInstancesCommand extends command<ListDeploymentInstancesCommandInput, ListDeploymentInstancesCommandOutput>(
  _ep0,
  _mw0,
  "ListDeploymentInstances",
  ListDeploymentInstances$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListDeploymentInstancesInput;
      output: ListDeploymentInstancesOutput;
    };
    sdk: {
      input: ListDeploymentInstancesCommandInput;
      output: ListDeploymentInstancesCommandOutput;
    };
  };
}
