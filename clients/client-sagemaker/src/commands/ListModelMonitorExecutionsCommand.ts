// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListModelMonitorExecutionsRequest, ListModelMonitorExecutionsResponse } from "../models/models_4";
import { ListModelMonitorExecutions$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListModelMonitorExecutionsCommand}.
 */
export interface ListModelMonitorExecutionsCommandInput extends ListModelMonitorExecutionsRequest {}
/**
 * @public
 *
 * The output of {@link ListModelMonitorExecutionsCommand}.
 */
export interface ListModelMonitorExecutionsCommandOutput extends ListModelMonitorExecutionsResponse, __MetadataBearer {}

/**
 * <p>Lists the executions of a model monitor configuration, newest first. Results are paginated. To get the next page, use <code>NextToken</code>.</p> <note> <p>This operation is in public preview release for Amazon SageMaker AI and is subject to change. This feature is not recommended for production environments.</p> </note>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { SageMakerClient, ListModelMonitorExecutionsCommand } from "@aws-sdk/client-sagemaker"; // ES Modules import
 * // const { SageMakerClient, ListModelMonitorExecutionsCommand } = require("@aws-sdk/client-sagemaker"); // CommonJS import
 * // import type { SageMakerClientConfig } from "@aws-sdk/client-sagemaker";
 * const config = {}; // type is SageMakerClientConfig
 * const client = new SageMakerClient(config);
 * const input = { // ListModelMonitorExecutionsRequest
 *   ModelMonitorConfigNameOrArn: "STRING_VALUE", // required
 *   StatusEquals: "Pending" || "InProgress" || "Completed" || "Failed" || "Stopping" || "Stopped",
 *   ScheduledAfter: new Date("TIMESTAMP"),
 *   ScheduledBefore: new Date("TIMESTAMP"),
 *   NextToken: "STRING_VALUE",
 *   MaxResults: Number("int"),
 * };
 * const command = new ListModelMonitorExecutionsCommand(input);
 * const response = await client.send(command);
 * // { // ListModelMonitorExecutionsResponse
 * //   ModelMonitorExecutionSummaries: [ // ModelMonitorExecutionSummaryList // required
 * //     { // ModelMonitorExecutionSummary
 * //       ScheduledAt: new Date("TIMESTAMP"), // required
 * //       Status: "Pending" || "InProgress" || "Completed" || "Failed" || "Stopping" || "Stopped", // required
 * //       StartedAt: new Date("TIMESTAMP"),
 * //       EndedAt: new Date("TIMESTAMP"),
 * //       TracesSampled: Number("long"),
 * //       ReasonCode: "NoTraffic" || "MostlyUnparsable" || "SpansMissingTraceId" || "NoUsableSpans" || "TracesIncomplete" || "SamplingExcludedAll" || "AllUnevaluable" || "TraceFormatNotSupported",
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListModelMonitorExecutionsCommandInput - {@link ListModelMonitorExecutionsCommandInput}
 * @returns {@link ListModelMonitorExecutionsCommandOutput}
 * @see {@link ListModelMonitorExecutionsCommandInput} for command's `input` shape.
 * @see {@link ListModelMonitorExecutionsCommandOutput} for command's `response` shape.
 * @see {@link SageMakerClientResolvedConfig | config} for SageMakerClient's `config` shape.
 *
 * @throws {@link SageMakerServiceException}
 * <p>Base exception class for all service exceptions from SageMaker service.</p>
 *
 *
 * @public
 */
export class ListModelMonitorExecutionsCommand extends command<ListModelMonitorExecutionsCommandInput, ListModelMonitorExecutionsCommandOutput>(
  _ep0,
  _mw0,
  "ListModelMonitorExecutions",
  ListModelMonitorExecutions$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListModelMonitorExecutionsRequest;
      output: ListModelMonitorExecutionsResponse;
    };
    sdk: {
      input: ListModelMonitorExecutionsCommandInput;
      output: ListModelMonitorExecutionsCommandOutput;
    };
  };
}
