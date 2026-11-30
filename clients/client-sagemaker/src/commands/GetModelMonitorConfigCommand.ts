// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetModelMonitorConfigRequest, GetModelMonitorConfigResponse } from "../models/models_4";
import { GetModelMonitorConfig$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetModelMonitorConfigCommand}.
 */
export interface GetModelMonitorConfigCommandInput extends GetModelMonitorConfigRequest {}
/**
 * @public
 *
 * The output of {@link GetModelMonitorConfigCommand}.
 */
export interface GetModelMonitorConfigCommandOutput extends GetModelMonitorConfigResponse, __MetadataBearer {}

/**
 * <p>Returns information about a model monitor configuration. You identify the configuration by its name or Amazon Resource Name (ARN).</p> <note> <p>This operation is in public preview release for Amazon SageMaker AI and is subject to change. This feature is not recommended for production environments.</p> </note>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { SageMakerClient, GetModelMonitorConfigCommand } from "@aws-sdk/client-sagemaker"; // ES Modules import
 * // const { SageMakerClient, GetModelMonitorConfigCommand } = require("@aws-sdk/client-sagemaker"); // CommonJS import
 * // import type { SageMakerClientConfig } from "@aws-sdk/client-sagemaker";
 * const config = {}; // type is SageMakerClientConfig
 * const client = new SageMakerClient(config);
 * const input = { // GetModelMonitorConfigRequest
 *   ModelMonitorConfigNameOrArn: "STRING_VALUE", // required
 * };
 * const command = new GetModelMonitorConfigCommand(input);
 * const response = await client.send(command);
 * // { // GetModelMonitorConfigResponse
 * //   ModelMonitorConfigArn: "STRING_VALUE", // required
 * //   ModelMonitorConfigName: "STRING_VALUE", // required
 * //   MonitoringSource: { // MonitoringSource Union: only one key present
 * //     SageMakerEndpoint: { // SageMakerEndpointSource
 * //       EndpointName: "STRING_VALUE", // required
 * //       VariantName: "STRING_VALUE",
 * //     },
 * //     BedrockModel: { // BedrockModelSource
 * //       ModelId: "STRING_VALUE", // required
 * //       RequestMetadata: { // BedrockRequestMetadata
 * //         "<keys>": "STRING_VALUE",
 * //       },
 * //     },
 * //   },
 * //   EvaluationConfig: { // EvaluationConfig Union: only one key present
 * //     EvalCriteria: { // EvalCriteriaConfig
 * //       EvalCriteriaArn: "STRING_VALUE", // required
 * //       EvalCriteriaVersion: "STRING_VALUE",
 * //       Sampling: { // ModelMonitorSampling
 * //         SamplingPercentage: Number("double"), // required
 * //         MaxRecords: Number("int"),
 * //       },
 * //     },
 * //     EvalCriteriaList: [ // EvalCriteriaConfigList
 * //       {
 * //         EvalCriteriaArn: "STRING_VALUE", // required
 * //         EvalCriteriaVersion: "STRING_VALUE",
 * //         Sampling: {
 * //           SamplingPercentage: Number("double"), // required
 * //           MaxRecords: Number("int"),
 * //         },
 * //       },
 * //     ],
 * //   },
 * //   ScheduleConfig: { // ModelMonitorScheduleConfig
 * //     ScheduleExpression: "STRING_VALUE", // required
 * //   },
 * //   Status: "Creating" || "Active" || "Inactive" || "Updating" || "Deleting" || "Failed" || "DeleteFailed", // required
 * //   StatusReason: "STRING_VALUE",
 * //   Version: Number("long"),
 * //   RoleArn: "STRING_VALUE", // required
 * //   CreatedAt: new Date("TIMESTAMP"), // required
 * //   UpdatedAt: new Date("TIMESTAMP"), // required
 * // };
 *
 * ```
 *
 * @param GetModelMonitorConfigCommandInput - {@link GetModelMonitorConfigCommandInput}
 * @returns {@link GetModelMonitorConfigCommandOutput}
 * @see {@link GetModelMonitorConfigCommandInput} for command's `input` shape.
 * @see {@link GetModelMonitorConfigCommandOutput} for command's `response` shape.
 * @see {@link SageMakerClientResolvedConfig | config} for SageMakerClient's `config` shape.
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
export class GetModelMonitorConfigCommand extends command<GetModelMonitorConfigCommandInput, GetModelMonitorConfigCommandOutput>(
  _ep0,
  _mw0,
  "GetModelMonitorConfig",
  GetModelMonitorConfig$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetModelMonitorConfigRequest;
      output: GetModelMonitorConfigResponse;
    };
    sdk: {
      input: GetModelMonitorConfigCommandInput;
      output: GetModelMonitorConfigCommandOutput;
    };
  };
}
