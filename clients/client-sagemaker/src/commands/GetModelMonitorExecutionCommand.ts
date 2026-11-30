// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetModelMonitorExecutionRequest, GetModelMonitorExecutionResponse } from "../models/models_4";
import { GetModelMonitorExecution$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetModelMonitorExecutionCommand}.
 */
export interface GetModelMonitorExecutionCommandInput extends GetModelMonitorExecutionRequest {}
/**
 * @public
 *
 * The output of {@link GetModelMonitorExecutionCommand}.
 */
export interface GetModelMonitorExecutionCommandOutput extends GetModelMonitorExecutionResponse, __MetadataBearer {}

/**
 * <p>Returns information about one execution of a model monitor configuration. You identify the execution by the name or Amazon Resource Name (ARN) of the configuration and the time that the execution was scheduled to run.</p> <note> <p>This operation is in public preview release for Amazon SageMaker AI and is subject to change. This feature is not recommended for production environments.</p> </note>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { SageMakerClient, GetModelMonitorExecutionCommand } from "@aws-sdk/client-sagemaker"; // ES Modules import
 * // const { SageMakerClient, GetModelMonitorExecutionCommand } = require("@aws-sdk/client-sagemaker"); // CommonJS import
 * // import type { SageMakerClientConfig } from "@aws-sdk/client-sagemaker";
 * const config = {}; // type is SageMakerClientConfig
 * const client = new SageMakerClient(config);
 * const input = { // GetModelMonitorExecutionRequest
 *   ModelMonitorConfigNameOrArn: "STRING_VALUE", // required
 *   ScheduledAt: new Date("TIMESTAMP"), // required
 * };
 * const command = new GetModelMonitorExecutionCommand(input);
 * const response = await client.send(command);
 * // { // GetModelMonitorExecutionResponse
 * //   ModelMonitorConfigArn: "STRING_VALUE", // required
 * //   ModelMonitorConfigName: "STRING_VALUE", // required
 * //   ConfigVersion: Number("long"),
 * //   ScheduledAt: new Date("TIMESTAMP"), // required
 * //   StartedAt: new Date("TIMESTAMP"),
 * //   EndedAt: new Date("TIMESTAMP"),
 * //   Status: "Pending" || "InProgress" || "Completed" || "Failed" || "Stopping" || "Stopped", // required
 * //   FailureReason: "STRING_VALUE",
 * //   ReasonCode: "NoTraffic" || "MostlyUnparsable" || "SpansMissingTraceId" || "NoUsableSpans" || "TracesIncomplete" || "SamplingExcludedAll" || "AllUnevaluable" || "TraceFormatNotSupported",
 * //   TracesRead: Number("long"),
 * //   TracesSampled: Number("long"),
 * //   ScorerCount: Number("int"),
 * //   ScorerInvocationsRun: Number("long"),
 * //   ScorerInvocationsSucceeded: Number("long"),
 * //   ScorerInvocationsFailed: Number("long"),
 * //   PerScorer: [ // ModelMonitorScorerStatList
 * //     { // ModelMonitorScorerStat
 * //       EvaluatorArn: "STRING_VALUE",
 * //       ScorerInvocationsRun: Number("long"),
 * //       ScorerInvocationsSucceeded: Number("long"),
 * //       ScorerInvocationsFailed: Number("long"),
 * //       FailureKind: "STRING_VALUE",
 * //     },
 * //   ],
 * //   EvalCriteriaVersion: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param GetModelMonitorExecutionCommandInput - {@link GetModelMonitorExecutionCommandInput}
 * @returns {@link GetModelMonitorExecutionCommandOutput}
 * @see {@link GetModelMonitorExecutionCommandInput} for command's `input` shape.
 * @see {@link GetModelMonitorExecutionCommandOutput} for command's `response` shape.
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
export class GetModelMonitorExecutionCommand extends command<GetModelMonitorExecutionCommandInput, GetModelMonitorExecutionCommandOutput>(
  _ep0,
  _mw0,
  "GetModelMonitorExecution",
  GetModelMonitorExecution$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetModelMonitorExecutionRequest;
      output: GetModelMonitorExecutionResponse;
    };
    sdk: {
      input: GetModelMonitorExecutionCommandInput;
      output: GetModelMonitorExecutionCommandOutput;
    };
  };
}
