// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  StopDurableExecutionsByFunctionRequest,
  StopDurableExecutionsByFunctionResponse,
} from "../models/models_0";
import { StopDurableExecutionsByFunction$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link StopDurableExecutionsByFunctionCommand}.
 */
export interface StopDurableExecutionsByFunctionCommandInput extends StopDurableExecutionsByFunctionRequest {}
/**
 * @public
 *
 * The output of {@link StopDurableExecutionsByFunctionCommand}.
 */
export interface StopDurableExecutionsByFunctionCommandOutput extends StopDurableExecutionsByFunctionResponse, __MetadataBearer {}

/**
 * Starts a [durable execution job](https://docs.aws.amazon.com/lambda/latest/dg/durable-execution-jobs.html) that stops the durable
 * executions of a Lambda durable function that match the filters. Stopped executions change to `STOPPED` and can't be resumed. You get a
 * job ID back right away. To track the job, call `GetDurableExecutionJob`, and to stop it, call `CancelDurableExecutionJob`.
 *
 * To use this operation, you must also have permission for `lambda:StopDurableExecution` on the function's durable executions, because
 * the job stops each execution by calling `StopDurableExecution` as you. If a stop request is denied or fails with an error that can't be
 * retried, the job fails, and `FailureReason` says why. Executions that the job already stopped stay stopped. For more information, see
 * [Permissions for durable execution
 * jobs](https://docs.aws.amazon.com/lambda/latest/dg/durable-security.html#durable-bulk-job-permissions).
 *
 * The job can miss an execution that changes status while the job runs, or one that started shortly before the job and isn't listed yet.
 * If matching executions remain after the job finishes, start another job.
 *
 * A function version can have one active job (status `IN_PROGRESS` or `CANCELLING`), and a job that covers all versions blocks every
 * other job for the function. A conflicting request returns a `ResourceConflictException`. An account can have up to 5 active jobs in
 * each Amazon Web Services Region. Beyond that, this operation returns a `TooManyRequestsException` with the reason
 * `ConcurrentJobLimitExceeded`. Wait for a job to finish, or cancel one, before you start another. For more information, see [Stop job
 * limits](https://docs.aws.amazon.com/lambda/latest/dg/durable-execution-jobs-stop.html#durable-execution-jobs-stop-limits).
 *
 * For more information, see [Stopping executions in bulk](https://docs.aws.amazon.com/lambda/latest/dg/durable-execution-jobs-stop.html).
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { LambdaClient, StopDurableExecutionsByFunctionCommand } from "@aws-sdk/client-lambda"; // ES Modules import
 * // const { LambdaClient, StopDurableExecutionsByFunctionCommand } = require("@aws-sdk/client-lambda"); // CommonJS import
 * // import type { LambdaClientConfig } from "@aws-sdk/client-lambda";
 * const config = {}; // type is LambdaClientConfig
 * const client = new LambdaClient(config);
 * const input = { // StopDurableExecutionsByFunctionRequest
 *   FunctionName: "STRING_VALUE", // required
 *   ExecutionStatuses: [ // StopDurableExecutionsByFunctionStatusFilterList // required
 *     "RUNNING" || "PAUSED",
 *   ],
 *   Qualifier: "STRING_VALUE",
 *   StartedBefore: new Date("TIMESTAMP"),
 *   StopReason: "STRING_VALUE",
 *   DryRun: true || false,
 * };
 * const command = new StopDurableExecutionsByFunctionCommand(input);
 * const response = await client.send(command);
 * // { // StopDurableExecutionsByFunctionResponse
 * //   JobId: "STRING_VALUE", // required
 * //   JobStatus: "IN_PROGRESS" || "CANCELLING" || "CANCELLED" || "COMPLETED" || "FAILED" || "TIMED_OUT", // required
 * //   JobType: "StopDurableExecutionsByFunction", // required
 * //   StartTimestamp: new Date("TIMESTAMP"), // required
 * // };
 *
 * ```
 *
 * @param StopDurableExecutionsByFunctionCommandInput - {@link StopDurableExecutionsByFunctionCommandInput}
 * @returns {@link StopDurableExecutionsByFunctionCommandOutput}
 * @see {@link StopDurableExecutionsByFunctionCommandInput} for command's `input` shape.
 * @see {@link StopDurableExecutionsByFunctionCommandOutput} for command's `response` shape.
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
export class StopDurableExecutionsByFunctionCommand extends command<StopDurableExecutionsByFunctionCommandInput, StopDurableExecutionsByFunctionCommandOutput>(
  _ep0,
  _mw0,
  "StopDurableExecutionsByFunction",
  StopDurableExecutionsByFunction$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: StopDurableExecutionsByFunctionRequest;
      output: StopDurableExecutionsByFunctionResponse;
    };
    sdk: {
      input: StopDurableExecutionsByFunctionCommandInput;
      output: StopDurableExecutionsByFunctionCommandOutput;
    };
  };
}
