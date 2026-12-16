// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CancelDurableExecutionJobRequest, CancelDurableExecutionJobResponse } from "../models/models_0";
import { CancelDurableExecutionJob$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CancelDurableExecutionJobCommand}.
 */
export interface CancelDurableExecutionJobCommandInput extends CancelDurableExecutionJobRequest {}
/**
 * @public
 *
 * The output of {@link CancelDurableExecutionJobCommand}.
 */
export interface CancelDurableExecutionJobCommandOutput extends CancelDurableExecutionJobResponse, __MetadataBearer {}

/**
 * Cancels a job. The job status changes to `CANCELLING`, and then to `CANCELLED`. If the job finishes before Lambda processes the
 * cancellation, its status changes to `COMPLETED`, `FAILED`, or `TIMED_OUT` instead. Executions that the job already stopped stay
 * stopped.
 *
 * If the job status is already `CANCELLING` or `CANCELLED`, this operation returns a successful response with the current status. If the
 * job already finished with the status `COMPLETED`, `FAILED`, or `TIMED_OUT`, this operation returns a `ResourceConflictException`.
 *
 * For more information, see [Cancelling a
 * job](https://docs.aws.amazon.com/lambda/latest/dg/durable-execution-jobs.html#durable-execution-jobs-cancel).
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { LambdaClient, CancelDurableExecutionJobCommand } from "@aws-sdk/client-lambda"; // ES Modules import
 * // const { LambdaClient, CancelDurableExecutionJobCommand } = require("@aws-sdk/client-lambda"); // CommonJS import
 * // import type { LambdaClientConfig } from "@aws-sdk/client-lambda";
 * const config = {}; // type is LambdaClientConfig
 * const client = new LambdaClient(config);
 * const input = { // CancelDurableExecutionJobRequest
 *   FunctionName: "STRING_VALUE", // required
 *   JobId: "STRING_VALUE", // required
 * };
 * const command = new CancelDurableExecutionJobCommand(input);
 * const response = await client.send(command);
 * // { // CancelDurableExecutionJobResponse
 * //   JobId: "STRING_VALUE", // required
 * //   JobStatus: "IN_PROGRESS" || "CANCELLING" || "CANCELLED" || "COMPLETED" || "FAILED" || "TIMED_OUT", // required
 * //   JobType: "StopDurableExecutionsByFunction", // required
 * // };
 *
 * ```
 *
 * @param CancelDurableExecutionJobCommandInput - {@link CancelDurableExecutionJobCommandInput}
 * @returns {@link CancelDurableExecutionJobCommandOutput}
 * @see {@link CancelDurableExecutionJobCommandInput} for command's `input` shape.
 * @see {@link CancelDurableExecutionJobCommandOutput} for command's `response` shape.
 * @see {@link LambdaClientResolvedConfig | config} for LambdaClient's `config` shape.
 *
 * @throws {@link InvalidParameterValueException} (client fault)
 *
 * One of the parameters in the request is not valid.
 *
 * @throws {@link ResourceConflictException} (client fault)
 *
 * The resource already exists, or another operation is in progress.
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
export class CancelDurableExecutionJobCommand extends command<CancelDurableExecutionJobCommandInput, CancelDurableExecutionJobCommandOutput>(
  _ep0,
  _mw0,
  "CancelDurableExecutionJob",
  CancelDurableExecutionJob$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CancelDurableExecutionJobRequest;
      output: CancelDurableExecutionJobResponse;
    };
    sdk: {
      input: CancelDurableExecutionJobCommandInput;
      output: CancelDurableExecutionJobCommandOutput;
    };
  };
}
