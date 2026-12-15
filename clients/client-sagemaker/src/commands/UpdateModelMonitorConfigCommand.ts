// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateModelMonitorConfigRequest, UpdateModelMonitorConfigResponse } from "../models/models_5";
import { UpdateModelMonitorConfig$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateModelMonitorConfigCommand}.
 */
export interface UpdateModelMonitorConfigCommandInput extends UpdateModelMonitorConfigRequest {}
/**
 * @public
 *
 * The output of {@link UpdateModelMonitorConfigCommand}.
 */
export interface UpdateModelMonitorConfigCommandOutput extends UpdateModelMonitorConfigResponse, __MetadataBearer {}

/**
 * Updates a model monitor configuration. Parameters that you don't specify keep their current values. If another request modifies the
 * configuration at the same time, you get a `ConflictException`.
 *
 * The operation runs synchronously and is idempotent. If you retry the request with the same `ClientToken`, you get the result of the
 * original request.
 *
 * > **Note:** This operation is in public preview release for Amazon SageMaker AI and is subject to change. This feature is not
 * > recommended for production environments.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { SageMakerClient, UpdateModelMonitorConfigCommand } from "@aws-sdk/client-sagemaker"; // ES Modules import
 * // const { SageMakerClient, UpdateModelMonitorConfigCommand } = require("@aws-sdk/client-sagemaker"); // CommonJS import
 * // import type { SageMakerClientConfig } from "@aws-sdk/client-sagemaker";
 * const config = {}; // type is SageMakerClientConfig
 * const client = new SageMakerClient(config);
 * const input = { // UpdateModelMonitorConfigRequest
 *   ModelMonitorConfigNameOrArn: "STRING_VALUE", // required
 *   EvaluationConfig: { // EvaluationConfig Union: only one key present
 *     EvalCriteria: { // EvalCriteriaConfig
 *       EvalCriteriaArn: "STRING_VALUE", // required
 *       EvalCriteriaVersion: "STRING_VALUE",
 *       Sampling: { // ModelMonitorSampling
 *         SamplingPercentage: Number("double"), // required
 *         MaxRecords: Number("int"),
 *       },
 *     },
 *     EvalCriteriaList: [ // EvalCriteriaConfigList
 *       {
 *         EvalCriteriaArn: "STRING_VALUE", // required
 *         EvalCriteriaVersion: "STRING_VALUE",
 *         Sampling: {
 *           SamplingPercentage: Number("double"), // required
 *           MaxRecords: Number("int"),
 *         },
 *       },
 *     ],
 *   },
 *   ScheduleConfig: { // ModelMonitorScheduleConfig
 *     ScheduleExpression: "STRING_VALUE", // required
 *   },
 *   RoleArn: "STRING_VALUE",
 *   Enabled: true || false,
 *   ClientToken: "STRING_VALUE",
 * };
 * const command = new UpdateModelMonitorConfigCommand(input);
 * const response = await client.send(command);
 * // { // UpdateModelMonitorConfigResponse
 * //   ModelMonitorConfigArn: "STRING_VALUE", // required
 * //   Version: Number("long"),
 * //   Status: "Creating" || "Active" || "Inactive" || "Updating" || "Deleting" || "Failed" || "DeleteFailed",
 * // };
 *
 * ```
 *
 * @param UpdateModelMonitorConfigCommandInput - {@link UpdateModelMonitorConfigCommandInput}
 * @returns {@link UpdateModelMonitorConfigCommandOutput}
 * @see {@link UpdateModelMonitorConfigCommandInput} for command's `input` shape.
 * @see {@link UpdateModelMonitorConfigCommandOutput} for command's `response` shape.
 * @see {@link SageMakerClientResolvedConfig | config} for SageMakerClient's `config` shape.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * There was a conflict when you attempted to modify a SageMaker entity such as an `Experiment` or `Artifact`.
 *
 * @throws {@link ResourceNotFound} (client fault)
 *
 * Resource being access is not found.
 *
 * @throws {@link SageMakerServiceException}
 *
 * Base exception class for all service exceptions from SageMaker service.
 *
 * @public
 */
export class UpdateModelMonitorConfigCommand extends command<UpdateModelMonitorConfigCommandInput, UpdateModelMonitorConfigCommandOutput>(
  _ep0,
  _mw0,
  "UpdateModelMonitorConfig",
  UpdateModelMonitorConfig$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateModelMonitorConfigRequest;
      output: UpdateModelMonitorConfigResponse;
    };
    sdk: {
      input: UpdateModelMonitorConfigCommandInput;
      output: UpdateModelMonitorConfigCommandOutput;
    };
  };
}
