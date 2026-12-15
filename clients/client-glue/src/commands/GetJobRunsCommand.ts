// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetJobRunsRequest, GetJobRunsResponse } from "../models/models_2";
import { GetJobRuns$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetJobRunsCommand}.
 */
export interface GetJobRunsCommandInput extends GetJobRunsRequest {}
/**
 * @public
 *
 * The output of {@link GetJobRunsCommand}.
 */
export interface GetJobRunsCommandOutput extends GetJobRunsResponse, __MetadataBearer {}

/**
 * <p>Retrieves metadata for all runs of a given job definition.</p>
 *          <p>
 *             <code>GetJobRuns</code> returns the job runs in chronological order, with the newest jobs returned first.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { GlueClient, GetJobRunsCommand } from "@aws-sdk/client-glue"; // ES Modules import
 * // const { GlueClient, GetJobRunsCommand } = require("@aws-sdk/client-glue"); // CommonJS import
 * // import type { GlueClientConfig } from "@aws-sdk/client-glue";
 * const config = {}; // type is GlueClientConfig
 * const client = new GlueClient(config);
 * const input = { // GetJobRunsRequest
 *   JobName: "STRING_VALUE", // required
 *   NextToken: "STRING_VALUE",
 *   MaxResults: Number("int"),
 * };
 * const command = new GetJobRunsCommand(input);
 * const response = await client.send(command);
 * // { // GetJobRunsResponse
 * //   JobRuns: [ // JobRunList
 * //     { // JobRun
 * //       Id: "STRING_VALUE",
 * //       Attempt: Number("int"),
 * //       PreviousRunId: "STRING_VALUE",
 * //       TriggerName: "STRING_VALUE",
 * //       JobName: "STRING_VALUE",
 * //       JobMode: "SCRIPT" || "VISUAL" || "NOTEBOOK",
 * //       JobRunQueuingEnabled: true || false,
 * //       StartedOn: new Date("TIMESTAMP"),
 * //       LastModifiedOn: new Date("TIMESTAMP"),
 * //       CompletedOn: new Date("TIMESTAMP"),
 * //       JobRunState: "STARTING" || "RUNNING" || "STOPPING" || "STOPPED" || "SUCCEEDED" || "FAILED" || "TIMEOUT" || "ERROR" || "WAITING" || "EXPIRED",
 * //       Arguments: { // GenericMap
 * //         "<keys>": "STRING_VALUE",
 * //       },
 * //       ErrorMessage: "STRING_VALUE",
 * //       PredecessorRuns: [ // PredecessorList
 * //         { // Predecessor
 * //           JobName: "STRING_VALUE",
 * //           RunId: "STRING_VALUE",
 * //         },
 * //       ],
 * //       AllocatedCapacity: Number("int"),
 * //       ExecutionTime: Number("int"),
 * //       Timeout: Number("int"),
 * //       MaxCapacity: Number("double"),
 * //       WorkerType: "Standard" || "G.1X" || "G.2X" || "G.4X" || "G.8X" || "G.025X" || "Z.2X" || "G.12X" || "G.16X" || "R.1X" || "R.2X" || "R.4X" || "R.8X" || "G.1X.GRAVITON" || "G.2X.GRAVITON" || "G.4X.GRAVITON" || "G.8X.GRAVITON" || "G.12X.GRAVITON" || "G.16X.GRAVITON" || "R.1X.GRAVITON" || "R.2X.GRAVITON" || "R.4X.GRAVITON" || "R.8X.GRAVITON",
 * //       NumberOfWorkers: Number("int"),
 * //       SecurityConfiguration: "STRING_VALUE",
 * //       LogGroupName: "STRING_VALUE",
 * //       NotificationProperty: { // NotificationProperty
 * //         NotifyDelayAfter: Number("int"),
 * //       },
 * //       GlueVersion: "STRING_VALUE",
 * //       DPUSeconds: Number("double"),
 * //       ExecutionClass: "FLEX" || "STANDARD",
 * //       MaintenanceWindow: "STRING_VALUE",
 * //       ProfileName: "STRING_VALUE",
 * //       StateDetail: "STRING_VALUE",
 * //       ExecutionRoleSessionPolicy: "STRING_VALUE",
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param GetJobRunsCommandInput - {@link GetJobRunsCommandInput}
 * @returns {@link GetJobRunsCommandOutput}
 * @see {@link GetJobRunsCommandInput} for command's `input` shape.
 * @see {@link GetJobRunsCommandOutput} for command's `response` shape.
 * @see {@link GlueClientResolvedConfig | config} for GlueClient's `config` shape.
 *
 * @throws {@link EntityNotFoundException} (client fault)
 *  <p>A specified entity does not exist</p>
 *
 * @throws {@link InternalServiceException} (server fault)
 *  <p>An internal service error occurred.</p>
 *
 * @throws {@link InvalidInputException} (client fault)
 *  <p>The input provided was not valid.</p>
 *
 * @throws {@link OperationTimeoutException} (client fault)
 *  <p>The operation timed out.</p>
 *
 * @throws {@link GlueServiceException}
 * <p>Base exception class for all service exceptions from Glue service.</p>
 *
 *
 * @public
 */
export class GetJobRunsCommand extends command<GetJobRunsCommandInput, GetJobRunsCommandOutput>(
  _ep0,
  _mw0,
  "GetJobRuns",
  GetJobRuns$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetJobRunsRequest;
      output: GetJobRunsResponse;
    };
    sdk: {
      input: GetJobRunsCommandInput;
      output: GetJobRunsCommandOutput;
    };
  };
}
