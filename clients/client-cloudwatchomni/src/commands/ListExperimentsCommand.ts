// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListExperimentsInput, ListExperimentsOutput } from "../models/models_0";
import { ListExperiments$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListExperimentsCommand}.
 */
export interface ListExperimentsCommandInput extends ListExperimentsInput {}
/**
 * @public
 *
 * The output of {@link ListExperimentsCommand}.
 */
export interface ListExperimentsCommandOutput extends ListExperimentsOutput, __MetadataBearer {}

/**
 * Lists the experiments in the caller's account.
 *
 * Returns a summary for each experiment, newest first. Results can be filtered by experiment type, target service
 * name, and creation time. An experiment is returned only when it matches every specified filter. Use GetExperiment
 * to retrieve a single experiment's full detail. To find experiments by tag, use the Resource Groups Tagging API.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CloudWatchOmniClient, ListExperimentsCommand } from "@aws-sdk/client-cloudwatchomni"; // ES Modules import
 * // const { CloudWatchOmniClient, ListExperimentsCommand } = require("@aws-sdk/client-cloudwatchomni"); // CommonJS import
 * // import type { CloudWatchOmniClientConfig } from "@aws-sdk/client-cloudwatchomni";
 * const config = {}; // type is CloudWatchOmniClientConfig
 * const client = new CloudWatchOmniClient(config);
 * const input = { // ListExperimentsInput
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 *   experimentType: "DATASET",
 *   targetServiceName: "STRING_VALUE",
 *   createdAfter: new Date("TIMESTAMP"),
 *   createdBefore: new Date("TIMESTAMP"),
 * };
 * const command = new ListExperimentsCommand(input);
 * const response = await client.send(command);
 * // { // ListExperimentsOutput
 * //   items: [ // ExperimentSummaryList // required
 * //     { // ExperimentSummary
 * //       experimentId: "STRING_VALUE", // required
 * //       experimentArn: "STRING_VALUE", // required
 * //       name: "STRING_VALUE",
 * //       target: { // ExperimentTarget
 * //         name: "STRING_VALUE",
 * //         serviceName: "STRING_VALUE", // required
 * //         environment: "STRING_VALUE", // required
 * //         definition: { // TargetDefinition Union: only one key present
 * //           agentCoreRuntime: { // AgentCoreRuntimeDefinition
 * //             runtimeArn: "STRING_VALUE", // required
 * //           },
 * //           httpsEndpoint: { // HttpsEndpointDefinition
 * //             baseUrl: "STRING_VALUE", // required
 * //           },
 * //           custom: {},
 * //         },
 * //       },
 * //       experimentType: "DATASET", // required
 * //       experimentConfig: { // ExperimentConfig Union: only one key present
 * //         dataset: { // DatasetExperimentConfig
 * //           executionRoleArn: "STRING_VALUE", // required
 * //           resultsLogGroup: "STRING_VALUE", // required
 * //           traceLogGroups: [ // TraceLogGroupList
 * //             "STRING_VALUE",
 * //           ],
 * //           collectTraceStats: true || false,
 * //         },
 * //       },
 * //       runCount: Number("int"), // required
 * //       targetRunCount: Number("int"), // required
 * //       latestRun: { // ExperimentRunSummary
 * //         runId: "STRING_VALUE", // required
 * //         source: "REPORTED" || "HOSTED", // required
 * //         status: "RUNNING" || "STOPPING" || "COMPLETED" || "DID_NOT_FINISH", // required
 * //         statusReason: "STOPPED" || "RUNNER_FAILED" || "RESULTS_WRITE_DENIED" || "INTERNAL_ERROR" || "RESULTS_WRITE_FAILED",
 * //         producerKind: "SDK" || "CUSTOM",
 * //         targetVersion: "STRING_VALUE",
 * //         datasetSource: "AGENTCORE" || "FILE" || "OTHER",
 * //         datasetId: "STRING_VALUE",
 * //         datasetName: "STRING_VALUE",
 * //         datasetVersion: "STRING_VALUE",
 * //         ruleName: "STRING_VALUE",
 * //         ruleContentHash: "STRING_VALUE",
 * //         metadata: { // RunMetadataMap
 * //           "<keys>": "STRING_VALUE",
 * //         },
 * //         description: "STRING_VALUE",
 * //         traceStats: { // RunTraceStats
 * //           status: "PENDING" || "AVAILABLE" || "UNAVAILABLE", // required
 * //           statusReason: "NO_TRACES" || "SPANS_NOT_FOUND" || "ACCESS_DENIED" || "SCAN_LIMIT" || "QUERY_FAILED" || "INTERNAL_ERROR",
 * //           casesRead: Number("int"),
 * //           sampled: true || false,
 * //           casesWithSpans: Number("int"),
 * //           attributes: [ // TraceAttributeStatsList
 * //             { // TraceAttributeStats
 * //               name: "MODEL" || "TOOL_NAME" || "SYSTEM_INSTRUCTIONS", // required
 * //               version: Number("int"), // required
 * //               distinct: Number("int"), // required
 * //               valuesHash: "STRING_VALUE", // required
 * //               values: [ // TraceAttributeValueList // required
 * //                 { // TraceAttributeValue
 * //                   value: "STRING_VALUE", // required
 * //                   cases: Number("int"), // required
 * //                 },
 * //               ],
 * //             },
 * //           ],
 * //           metrics: [ // TraceMetricStatsList
 * //             { // TraceMetricStats
 * //               name: "MODEL_CALLS" || "TOOL_CALLS" || "INPUT_TOKENS" || "OUTPUT_TOKENS" || "TURN_LATENCY_MS" || "FAILED", // required
 * //               version: Number("int"), // required
 * //               count: Number("int"), // required
 * //               mean: Number("double"),
 * //               p50: Number("double"),
 * //               p90: Number("double"),
 * //             },
 * //           ],
 * //           computedAt: new Date("TIMESTAMP"),
 * //         },
 * //         verdict: "PASSED" || "FAILED" || "DID_NOT_FINISH",
 * //         verdictReasonCode: "PASSED" || "NOT_SCORED_RATE_ABOVE_MAX" || "PASS_RATE_BELOW_MIN" || "AVERAGE_BELOW_MIN" || "AVERAGE_ABOVE_MAX" || "STOPPED" || "RUNNER_FAILED" || "RESULTS_WRITE_DENIED" || "INTERNAL_ERROR" || "BELOW_CONTROL" || "REGRESSED_CASES_ABOVE_MAX" || "FIXED_CASES_BELOW_MIN" || "UNPAIRED_CASE_RATE_ABOVE_MAX" || "SCORE_REGRESSED" || "CONTROL_DID_NOT_FINISH" || "RESULTS_WRITE_FAILED",
 * //         verdictReason: "STRING_VALUE",
 * //         passRate: Number("double"),
 * //         controlPassRate: Number("double"),
 * //         role: "TARGET" || "CONTROL", // required
 * //         controlRunId: "STRING_VALUE",
 * //         casesTotal: Number("int"),
 * //         passed: Number("int"),
 * //         createdAt: new Date("TIMESTAMP"), // required
 * //         completedAt: new Date("TIMESTAMP"),
 * //       },
 * //       baselineRunId: "STRING_VALUE",
 * //       createdAt: new Date("TIMESTAMP"), // required
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListExperimentsCommandInput - {@link ListExperimentsCommandInput}
 * @returns {@link ListExperimentsCommandOutput}
 * @see {@link ListExperimentsCommandInput} for command's `input` shape.
 * @see {@link ListExperimentsCommandOutput} for command's `response` shape.
 * @see {@link CloudWatchOmniClientResolvedConfig | config} for CloudWatchOmniClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  The caller is not authorized to perform this action.
 *
 * @throws {@link InternalServerException} (server fault)
 *  An unexpected error occurred while processing the request.
 *
 * @throws {@link ThrottlingException} (client fault)
 *  The request was throttled due to exceeding the allowed request rate.
 *
 * @throws {@link ValidationException} (client fault)
 *  A parameter is specified incorrectly.
 *
 * @throws {@link CloudWatchOmniServiceException}
 * <p>Base exception class for all service exceptions from CloudWatchOmni service.</p>
 *
 *
 * @example List DATASET experiments
 * ```javascript
 * // The following example lists the DATASET experiments. One experiment matches, and there are no more pages. Payloads are shown as JSON; on the wire they are CBOR-encoded.
 * const input = {
 *   experimentType: "DATASET",
 *   maxResults: 10
 * };
 * const command = new ListExperimentsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   items: [
 *     {
 *       baselineRunId: "ci-build-4790",
 *       createdAt: "2026-11-10T14:22:31Z",
 *       experimentArn: "arn:aws:cloudwatch:us-east-1:123456789012:experiment/exp-01JC8Z5V7Q3M9K2T4R6W8Y0ABC",
 *       experimentConfig: {
 *         dataset: {
 *           executionRoleArn: "arn:aws:iam::123456789012:role/ExperimentExecutionRole",
 *           resultsLogGroup: "/experiments/travel-agent/results"
 *         }
 *       },
 *       experimentId: "exp-01JC8Z5V7Q3M9K2T4R6W8Y0ABC",
 *       experimentType: "DATASET",
 *       name: "Travel agent regression suite",
 *       runCount: 3,
 *       target: {
 *         definition: {
 *           agentCoreRuntime: {
 *             runtimeArn: "arn:aws:bedrock-agentcore:us-east-1:123456789012:runtime/travel_agent-a1B2c3D4e5"
 *           }
 *         },
 *         environment: "staging",
 *         name: "Travel agent",
 *         serviceName: "travel-agent"
 *       },
 *       targetRunCount: 3
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListExperimentsCommand extends command<ListExperimentsCommandInput, ListExperimentsCommandOutput>(
  _ep0,
  _mw0,
  "ListExperiments",
  ListExperiments$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListExperimentsInput;
      output: ListExperimentsOutput;
    };
    sdk: {
      input: ListExperimentsCommandInput;
      output: ListExperimentsCommandOutput;
    };
  };
}
