// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetDurableExecutionJobRequest, GetDurableExecutionJobResponse } from "../models/models_0";
import { GetDurableExecutionJob$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetDurableExecutionJobCommand}.
 */
export interface GetDurableExecutionJobCommandInput extends GetDurableExecutionJobRequest {}
/**
 * @public
 *
 * The output of {@link GetDurableExecutionJobCommand}.
 */
export interface GetDurableExecutionJobCommandOutput extends GetDurableExecutionJobResponse, __MetadataBearer {}

/**
 * Returns details about a job, including its status. For a `StopDurableExecutionsByFunction` job, the response also includes the filters
 * that you specified and how many executions the job has stopped. Lambda keeps a job for at least 90 days after it finishes.
 *
 * For more information, see [Tracking
 * jobs](https://docs.aws.amazon.com/lambda/latest/dg/durable-execution-jobs.html#durable-execution-jobs-track).
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { LambdaClient, GetDurableExecutionJobCommand } from "@aws-sdk/client-lambda"; // ES Modules import
 * // const { LambdaClient, GetDurableExecutionJobCommand } = require("@aws-sdk/client-lambda"); // CommonJS import
 * // import type { LambdaClientConfig } from "@aws-sdk/client-lambda";
 * const config = {}; // type is LambdaClientConfig
 * const client = new LambdaClient(config);
 * const input = { // GetDurableExecutionJobRequest
 *   FunctionName: "STRING_VALUE", // required
 *   JobId: "STRING_VALUE", // required
 * };
 * const command = new GetDurableExecutionJobCommand(input);
 * const response = await client.send(command);
 * // { // GetDurableExecutionJobResponse
 * //   JobId: "STRING_VALUE", // required
 * //   JobStatus: "IN_PROGRESS" || "CANCELLING" || "CANCELLED" || "COMPLETED" || "FAILED" || "TIMED_OUT", // required
 * //   JobType: "StopDurableExecutionsByFunction", // required
 * //   StartTimestamp: new Date("TIMESTAMP"), // required
 * //   EndTimestamp: new Date("TIMESTAMP"),
 * //   FailureReason: "STRING_VALUE",
 * //   StopDurableExecutionsByFunctionDetails: { // StopDurableExecutionsByFunctionDetails
 * //     Qualifier: "STRING_VALUE",
 * //     ExecutionStatuses: [ // StopDurableExecutionsByFunctionStatusFilterList
 * //       "RUNNING" || "PAUSED",
 * //     ],
 * //     StartedBefore: new Date("TIMESTAMP"),
 * //     DryRun: true || false,
 * //     ApproximateExecutionsToStopCount: Number("long"),
 * //     StoppedExecutionCount: Number("long"),
 * //     StopReason: "STRING_VALUE",
 * //   },
 * // };
 *
 * ```
 *
 * @param GetDurableExecutionJobCommandInput - {@link GetDurableExecutionJobCommandInput}
 * @returns {@link GetDurableExecutionJobCommandOutput}
 * @see {@link GetDurableExecutionJobCommandInput} for command's `input` shape.
 * @see {@link GetDurableExecutionJobCommandOutput} for command's `response` shape.
 * @see {@link LambdaClientResolvedConfig | config} for LambdaClient's `config` shape.
 *
 * @throws {@link InvalidParameterValueException} (client fault)
 *
 * One of the parameters in the request is not valid.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The resource specified in the request does not exist.
 *
 * @throws {@link ServiceException} (server fault)
 *
 * The Lambda service encountered an internal error.
 *
 * @throws {@link TooManyRequestsException} (client fault)
 *
 * The request throughput limit was exceeded. For more information, see [Lambda
 * quotas](https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html#api-requests).
 *
 * @throws {@link LambdaServiceException}
 *
 * Base exception class for all service exceptions from Lambda service.
 *
 * @public
 */
export class GetDurableExecutionJobCommand extends command<GetDurableExecutionJobCommandInput, GetDurableExecutionJobCommandOutput>(
  _ep0,
  _mw0,
  "GetDurableExecutionJob",
  GetDurableExecutionJob$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetDurableExecutionJobRequest;
      output: GetDurableExecutionJobResponse;
    };
    sdk: {
      input: GetDurableExecutionJobCommandInput;
      output: GetDurableExecutionJobCommandOutput;
    };
  };
}
