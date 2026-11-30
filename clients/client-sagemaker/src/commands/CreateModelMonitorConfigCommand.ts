// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateModelMonitorConfigRequest, CreateModelMonitorConfigResponse } from "../models/models_2";
import { CreateModelMonitorConfig$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateModelMonitorConfigCommand}.
 */
export interface CreateModelMonitorConfigCommandInput extends CreateModelMonitorConfigRequest {}
/**
 * @public
 *
 * The output of {@link CreateModelMonitorConfigCommand}.
 */
export interface CreateModelMonitorConfigCommandOutput extends CreateModelMonitorConfigResponse, __MetadataBearer {}

/**
 * <p>Creates a model monitor configuration.</p> <p>The operation runs synchronously and is idempotent. If you retry the request with the same <code>ClientToken</code>, you get the result of the original request.</p> <note> <p>This operation is in public preview release for Amazon SageMaker AI and is subject to change. This feature is not recommended for production environments.</p> </note>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { SageMakerClient, CreateModelMonitorConfigCommand } from "@aws-sdk/client-sagemaker"; // ES Modules import
 * // const { SageMakerClient, CreateModelMonitorConfigCommand } = require("@aws-sdk/client-sagemaker"); // CommonJS import
 * // import type { SageMakerClientConfig } from "@aws-sdk/client-sagemaker";
 * const config = {}; // type is SageMakerClientConfig
 * const client = new SageMakerClient(config);
 * const input = { // CreateModelMonitorConfigRequest
 *   ModelMonitorConfigName: "STRING_VALUE", // required
 *   MonitoringSource: { // MonitoringSource Union: only one key present
 *     SageMakerEndpoint: { // SageMakerEndpointSource
 *       EndpointName: "STRING_VALUE", // required
 *       VariantName: "STRING_VALUE",
 *     },
 *     BedrockModel: { // BedrockModelSource
 *       ModelId: "STRING_VALUE", // required
 *       RequestMetadata: { // BedrockRequestMetadata
 *         "<keys>": "STRING_VALUE",
 *       },
 *     },
 *   },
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
 *   RoleArn: "STRING_VALUE", // required
 *   Tags: [ // TagList
 *     { // Tag
 *       Key: "STRING_VALUE", // required
 *       Value: "STRING_VALUE", // required
 *     },
 *   ],
 *   ClientToken: "STRING_VALUE",
 * };
 * const command = new CreateModelMonitorConfigCommand(input);
 * const response = await client.send(command);
 * // { // CreateModelMonitorConfigResponse
 * //   ModelMonitorConfigArn: "STRING_VALUE", // required
 * // };
 *
 * ```
 *
 * @param CreateModelMonitorConfigCommandInput - {@link CreateModelMonitorConfigCommandInput}
 * @returns {@link CreateModelMonitorConfigCommandOutput}
 * @see {@link CreateModelMonitorConfigCommandInput} for command's `input` shape.
 * @see {@link CreateModelMonitorConfigCommandOutput} for command's `response` shape.
 * @see {@link SageMakerClientResolvedConfig | config} for SageMakerClient's `config` shape.
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>There was a conflict when you attempted to modify a SageMaker entity such as an <code>Experiment</code> or <code>Artifact</code>.</p>
 *
 * @throws {@link ResourceInUse} (client fault)
 *  <p>Resource being accessed is in use.</p>
 *
 * @throws {@link ResourceLimitExceeded} (client fault)
 *  <p> You have exceeded an SageMaker resource limit. For example, you might have too many training jobs created. </p>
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
export class CreateModelMonitorConfigCommand extends command<CreateModelMonitorConfigCommandInput, CreateModelMonitorConfigCommandOutput>(
  _ep0,
  _mw0,
  "CreateModelMonitorConfig",
  CreateModelMonitorConfig$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateModelMonitorConfigRequest;
      output: CreateModelMonitorConfigResponse;
    };
    sdk: {
      input: CreateModelMonitorConfigCommandInput;
      output: CreateModelMonitorConfigCommandOutput;
    };
  };
}
