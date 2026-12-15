// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateTrainingPlanRequest, UpdateTrainingPlanResponse } from "../models/models_5";
import { UpdateTrainingPlan$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateTrainingPlanCommand}.
 */
export interface UpdateTrainingPlanCommandInput extends UpdateTrainingPlanRequest {}
/**
 * @public
 *
 * The output of {@link UpdateTrainingPlanCommand}.
 */
export interface UpdateTrainingPlanCommandOutput extends UpdateTrainingPlanResponse, __MetadataBearer {}

/**
 * <p>Use this operation to update a training plan. You can update the target resources that the plan is associated with: add a target resource so that more than one type of workload can use the plan's capacity, or remove one. Specify the complete list of target resources that you want the plan to have. Your list must differ from the plan's current list by exactly one target resource.</p> <p>When you add a target resource, the status of its association is <code>Pending</code> until the target resource can use the plan's capacity, and then <code>Active</code>. If the association fails, its status is <code>Failed</code>. To try again, call UpdateTrainingPlan with the same list. To check the status, call <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_DescribeTrainingPlan.html">DescribeTrainingPlan</a> and look at <code>ResourceAssociations</code>. To find which target resources a training plan offering supports, see <code>EligibleResources</code> in the response of <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_SearchTrainingPlanOfferings.html">SearchTrainingPlanOfferings</a>.</p> <p>The following rules apply:</p> <ul> <li> <p>Only the account that owns the training plan can update it.</p> </li> <li> <p>The plan's status must be <code>Scheduled</code> (bought, and waiting for its start time) or <code>Active</code> (its capacity is available now).</p> </li> <li> <p>You can't remove the target resource that the plan was bought for.</p> </li> <li> <p>You can't change the target resources of an UltraServer plan.</p> </li> </ul>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { SageMakerClient, UpdateTrainingPlanCommand } from "@aws-sdk/client-sagemaker"; // ES Modules import
 * // const { SageMakerClient, UpdateTrainingPlanCommand } = require("@aws-sdk/client-sagemaker"); // CommonJS import
 * // import type { SageMakerClientConfig } from "@aws-sdk/client-sagemaker";
 * const config = {}; // type is SageMakerClientConfig
 * const client = new SageMakerClient(config);
 * const input = { // UpdateTrainingPlanRequest
 *   TrainingPlanArn: "STRING_VALUE", // required
 *   TargetResources: [ // SageMakerResourceNames // required
 *     "training-job" || "hyperpod-cluster" || "endpoint" || "studio-apps",
 *   ],
 * };
 * const command = new UpdateTrainingPlanCommand(input);
 * const response = await client.send(command);
 * // { // UpdateTrainingPlanResponse
 * //   TrainingPlanArn: "STRING_VALUE", // required
 * //   Status: "Pending" || "Active" || "Scheduled" || "Expired" || "Failed", // required
 * //   TargetResources: [ // SageMakerResourceNames
 * //     "training-job" || "hyperpod-cluster" || "endpoint" || "studio-apps",
 * //   ],
 * //   ResourceAssociations: [ // ResourceAssociations
 * //     { // ResourceAssociation
 * //       TargetResource: "training-job" || "hyperpod-cluster" || "endpoint" || "studio-apps", // required
 * //       Status: "Pending" || "Active" || "Failed" || "Deleting", // required
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param UpdateTrainingPlanCommandInput - {@link UpdateTrainingPlanCommandInput}
 * @returns {@link UpdateTrainingPlanCommandOutput}
 * @see {@link UpdateTrainingPlanCommandInput} for command's `input` shape.
 * @see {@link UpdateTrainingPlanCommandOutput} for command's `response` shape.
 * @see {@link SageMakerClientResolvedConfig | config} for SageMakerClient's `config` shape.
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>There was a conflict when you attempted to modify a SageMaker entity such as an <code>Experiment</code> or <code>Artifact</code>.</p>
 *
 * @throws {@link ResourceNotFound} (client fault)
 *  <p>Resource being access is not found.</p>
 *
 * @throws {@link SageMakerServiceException}
 * <p>Base exception class for all service exceptions from SageMaker service.</p>
 *
 *
 * @public
 */
export class UpdateTrainingPlanCommand extends command<UpdateTrainingPlanCommandInput, UpdateTrainingPlanCommandOutput>(
  _ep0,
  _mw0,
  "UpdateTrainingPlan",
  UpdateTrainingPlan$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateTrainingPlanRequest;
      output: UpdateTrainingPlanResponse;
    };
    sdk: {
      input: UpdateTrainingPlanCommandInput;
      output: UpdateTrainingPlanCommandOutput;
    };
  };
}
