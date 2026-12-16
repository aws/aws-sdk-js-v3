// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListDurableExecutionJobsRequest, ListDurableExecutionJobsResponse } from "../models/models_0";
import { ListDurableExecutionJobs$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListDurableExecutionJobsCommand}.
 */
export interface ListDurableExecutionJobsCommandInput extends ListDurableExecutionJobsRequest {}
/**
 * @public
 *
 * The output of {@link ListDurableExecutionJobsCommand}.
 */
export interface ListDurableExecutionJobsCommandOutput extends ListDurableExecutionJobsResponse, __MetadataBearer {}

/**
 * Returns the jobs for a Lambda durable function, newest first. You can filter the results by job status, job type, and whether the job
 * is a dry run.
 *
 * If you specify a version in `FunctionName` or `Qualifier`, this operation returns only the jobs that you started for that version, not
 * jobs that cover all versions. If you don't specify a version, this operation returns every job for the function. A job that you just
 * started might not appear right away. To get a job by ID, call `GetDurableExecutionJob`.
 *
 * For more information, see [Tracking
 * jobs](https://docs.aws.amazon.com/lambda/latest/dg/durable-execution-jobs.html#durable-execution-jobs-track).
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { LambdaClient, ListDurableExecutionJobsCommand } from "@aws-sdk/client-lambda"; // ES Modules import
 * // const { LambdaClient, ListDurableExecutionJobsCommand } = require("@aws-sdk/client-lambda"); // CommonJS import
 * // import type { LambdaClientConfig } from "@aws-sdk/client-lambda";
 * const config = {}; // type is LambdaClientConfig
 * const client = new LambdaClient(config);
 * const input = { // ListDurableExecutionJobsRequest
 *   FunctionName: "STRING_VALUE", // required
 *   Qualifier: "STRING_VALUE",
 *   JobStatuses: [ // DurableExecutionJobStatusList
 *     "IN_PROGRESS" || "CANCELLING" || "CANCELLED" || "COMPLETED" || "FAILED" || "TIMED_OUT",
 *   ],
 *   JobType: "StopDurableExecutionsByFunction",
 *   DryRun: true || false,
 *   Marker: "STRING_VALUE",
 *   MaxItems: Number("int"),
 * };
 * const command = new ListDurableExecutionJobsCommand(input);
 * const response = await client.send(command);
 * // { // ListDurableExecutionJobsResponse
 * //   Jobs: [ // DurableExecutionJobList // required
 * //     { // DurableExecutionJob
 * //       JobId: "STRING_VALUE", // required
 * //       JobStatus: "IN_PROGRESS" || "CANCELLING" || "CANCELLED" || "COMPLETED" || "FAILED" || "TIMED_OUT", // required
 * //       JobType: "StopDurableExecutionsByFunction", // required
 * //       StartTimestamp: new Date("TIMESTAMP"), // required
 * //       EndTimestamp: new Date("TIMESTAMP"),
 * //       Qualifier: "STRING_VALUE",
 * //       DryRun: true || false,
 * //     },
 * //   ],
 * //   NextMarker: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListDurableExecutionJobsCommandInput - {@link ListDurableExecutionJobsCommandInput}
 * @returns {@link ListDurableExecutionJobsCommandOutput}
 * @see {@link ListDurableExecutionJobsCommandInput} for command's `input` shape.
 * @see {@link ListDurableExecutionJobsCommandOutput} for command's `response` shape.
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
export class ListDurableExecutionJobsCommand extends command<ListDurableExecutionJobsCommandInput, ListDurableExecutionJobsCommandOutput>(
  _ep0,
  _mw0,
  "ListDurableExecutionJobs",
  ListDurableExecutionJobs$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListDurableExecutionJobsRequest;
      output: ListDurableExecutionJobsResponse;
    };
    sdk: {
      input: ListDurableExecutionJobsCommandInput;
      output: ListDurableExecutionJobsCommandOutput;
    };
  };
}
