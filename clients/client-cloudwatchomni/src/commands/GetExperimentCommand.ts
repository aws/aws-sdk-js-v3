// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetExperimentInput, GetExperimentOutput } from "../models/models_0";
import { GetExperiment$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetExperimentCommand}.
 */
export interface GetExperimentCommandInput extends GetExperimentInput {}
/**
 * @public
 *
 * The output of {@link GetExperimentCommand}.
 */
export interface GetExperimentCommandOutput extends GetExperimentOutput, __MetadataBearer {}

/**
 * Retrieves the details of an experiment by ID.
 *
 * The response includes the experiment's target, type, configuration, run count, latest run, and baseline run.
 * To read the experiment's tags, call ListTagsForResource with its ARN. Use ListExperiments to enumerate
 * experiments.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CloudWatchOmniClient, GetExperimentCommand } from "@aws-sdk/client-cloudwatchomni"; // ES Modules import
 * // const { CloudWatchOmniClient, GetExperimentCommand } = require("@aws-sdk/client-cloudwatchomni"); // CommonJS import
 * // import type { CloudWatchOmniClientConfig } from "@aws-sdk/client-cloudwatchomni";
 * const config = {}; // type is CloudWatchOmniClientConfig
 * const client = new CloudWatchOmniClient(config);
 * const input = { // GetExperimentInput
 *   experimentId: "STRING_VALUE", // required
 * };
 * const command = new GetExperimentCommand(input);
 * const response = await client.send(command);
 * // { // GetExperimentOutput
 * //   experiment: { // ExperimentDetails
 * //     experimentId: "STRING_VALUE", // required
 * //     experimentArn: "STRING_VALUE", // required
 * //     name: "STRING_VALUE",
 * //     description: "STRING_VALUE",
 * //     target: { // ExperimentTarget
 * //       name: "STRING_VALUE",
 * //       serviceName: "STRING_VALUE", // required
 * //       environment: "STRING_VALUE", // required
 * //       definition: { // TargetDefinition Union: only one key present
 * //         agentCoreRuntime: { // AgentCoreRuntimeDefinition
 * //           runtimeArn: "STRING_VALUE", // required
 * //         },
 * //         httpsEndpoint: { // HttpsEndpointDefinition
 * //           baseUrl: "STRING_VALUE", // required
 * //         },
 * //         custom: {},
 * //       },
 * //     },
 * //     experimentType: "DATASET", // required
 * //     experimentConfig: { // ExperimentConfig Union: only one key present
 * //       dataset: { // DatasetExperimentConfig
 * //         executionRoleArn: "STRING_VALUE", // required
 * //         resultsLogGroup: "STRING_VALUE", // required
 * //         traceLogGroups: [ // TraceLogGroupList
 * //           "STRING_VALUE",
 * //         ],
 * //         collectTraceStats: true || false,
 * //       },
 * //     },
 * //     runCount: Number("int"), // required
 * //     targetRunCount: Number("int"), // required
 * //     latestRun: { // ExperimentRunSummary
 * //       runId: "STRING_VALUE", // required
 * //       source: "REPORTED" || "HOSTED", // required
 * //       status: "RUNNING" || "STOPPING" || "COMPLETED" || "DID_NOT_FINISH", // required
 * //       statusReason: "STOPPED" || "RUNNER_FAILED" || "RESULTS_WRITE_DENIED" || "INTERNAL_ERROR" || "RESULTS_WRITE_FAILED",
 * //       producerKind: "SDK" || "CUSTOM",
 * //       targetVersion: "STRING_VALUE",
 * //       datasetSource: "AGENTCORE" || "FILE" || "OTHER",
 * //       datasetId: "STRING_VALUE",
 * //       datasetName: "STRING_VALUE",
 * //       datasetVersion: "STRING_VALUE",
 * //       ruleName: "STRING_VALUE",
 * //       ruleContentHash: "STRING_VALUE",
 * //       metadata: { // RunMetadataMap
 * //         "<keys>": "STRING_VALUE",
 * //       },
 * //       description: "STRING_VALUE",
 * //       traceStats: { // RunTraceStats
 * //         status: "PENDING" || "AVAILABLE" || "UNAVAILABLE", // required
 * //         statusReason: "NO_TRACES" || "SPANS_NOT_FOUND" || "ACCESS_DENIED" || "SCAN_LIMIT" || "QUERY_FAILED" || "INTERNAL_ERROR",
 * //         casesRead: Number("int"),
 * //         sampled: true || false,
 * //         casesWithSpans: Number("int"),
 * //         attributes: [ // TraceAttributeStatsList
 * //           { // TraceAttributeStats
 * //             name: "MODEL" || "TOOL_NAME" || "SYSTEM_INSTRUCTIONS", // required
 * //             version: Number("int"), // required
 * //             distinct: Number("int"), // required
 * //             valuesHash: "STRING_VALUE", // required
 * //             values: [ // TraceAttributeValueList // required
 * //               { // TraceAttributeValue
 * //                 value: "STRING_VALUE", // required
 * //                 cases: Number("int"), // required
 * //               },
 * //             ],
 * //           },
 * //         ],
 * //         metrics: [ // TraceMetricStatsList
 * //           { // TraceMetricStats
 * //             name: "MODEL_CALLS" || "TOOL_CALLS" || "INPUT_TOKENS" || "OUTPUT_TOKENS" || "TURN_LATENCY_MS" || "FAILED", // required
 * //             version: Number("int"), // required
 * //             count: Number("int"), // required
 * //             mean: Number("double"),
 * //             p50: Number("double"),
 * //             p90: Number("double"),
 * //           },
 * //         ],
 * //         computedAt: new Date("TIMESTAMP"),
 * //       },
 * //       verdict: "PASSED" || "FAILED" || "DID_NOT_FINISH",
 * //       verdictReasonCode: "PASSED" || "NOT_SCORED_RATE_ABOVE_MAX" || "PASS_RATE_BELOW_MIN" || "AVERAGE_BELOW_MIN" || "AVERAGE_ABOVE_MAX" || "STOPPED" || "RUNNER_FAILED" || "RESULTS_WRITE_DENIED" || "INTERNAL_ERROR" || "BELOW_CONTROL" || "REGRESSED_CASES_ABOVE_MAX" || "FIXED_CASES_BELOW_MIN" || "UNPAIRED_CASE_RATE_ABOVE_MAX" || "SCORE_REGRESSED" || "CONTROL_DID_NOT_FINISH" || "RESULTS_WRITE_FAILED",
 * //       verdictReason: "STRING_VALUE",
 * //       passRate: Number("double"),
 * //       controlPassRate: Number("double"),
 * //       role: "TARGET" || "CONTROL", // required
 * //       controlRunId: "STRING_VALUE",
 * //       casesTotal: Number("int"),
 * //       passed: Number("int"),
 * //       createdAt: new Date("TIMESTAMP"), // required
 * //       completedAt: new Date("TIMESTAMP"),
 * //     },
 * //     baselineRunId: "STRING_VALUE",
 * //     createdAt: new Date("TIMESTAMP"), // required
 * //     updatedAt: new Date("TIMESTAMP"), // required
 * //   },
 * // };
 *
 * ```
 *
 * @param GetExperimentCommandInput - {@link GetExperimentCommandInput}
 * @returns {@link GetExperimentCommandOutput}
 * @see {@link GetExperimentCommandInput} for command's `input` shape.
 * @see {@link GetExperimentCommandOutput} for command's `response` shape.
 * @see {@link CloudWatchOmniClientResolvedConfig | config} for CloudWatchOmniClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  The caller is not authorized to perform this action.
 *
 * @throws {@link InternalServerException} (server fault)
 *  An unexpected error occurred while processing the request.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  The specified resource does not exist.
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
 * @example Get an experiment
 * ```javascript
 * // The following example retrieves an experiment that has three runs. The latest run was reported from a CI build and passed its rule. Payloads are shown as JSON; on the wire they are CBOR-encoded.
 * const input = {
 *   experimentId: "exp-01JC8Z5V7Q3M9K2T4R6W8Y0ABC"
 * };
 * const command = new GetExperimentCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   experiment: {
 *     baselineRunId: "ci-build-4790",
 *     createdAt: "2026-11-10T14:22:31Z",
 *     description: "Checks booking accuracy before each release.",
 *     experimentArn: "arn:aws:cloudwatch:us-east-1:123456789012:experiment/exp-01JC8Z5V7Q3M9K2T4R6W8Y0ABC",
 *     experimentConfig: {
 *       dataset: {
 *         executionRoleArn: "arn:aws:iam::123456789012:role/ExperimentExecutionRole",
 *         resultsLogGroup: "/experiments/travel-agent/results"
 *       }
 *     },
 *     experimentId: "exp-01JC8Z5V7Q3M9K2T4R6W8Y0ABC",
 *     experimentType: "DATASET",
 *     latestRun: {
 *       casesTotal: 50,
 *       completedAt: "2026-11-11T09:18:40Z",
 *       createdAt: "2026-11-11T09:05:12Z",
 *       datasetId: "travel-bookings-v2",
 *       datasetSource: "AGENTCORE",
 *       passed: 47,
 *       producerKind: "SDK",
 *       role: "TARGET",
 *       ruleName: "release-gate",
 *       runId: "ci-build-4821",
 *       source: "REPORTED",
 *       status: "COMPLETED",
 *       targetVersion: "7",
 *       verdict: "PASSED",
 *       verdictReasonCode: "PASSED"
 *     },
 *     name: "Travel agent regression suite",
 *     runCount: 3,
 *     target: {
 *       definition: {
 *         agentCoreRuntime: {
 *           runtimeArn: "arn:aws:bedrock-agentcore:us-east-1:123456789012:runtime/travel_agent-a1B2c3D4e5"
 *         }
 *       },
 *       environment: "staging",
 *       name: "Travel agent",
 *       serviceName: "travel-agent"
 *     },
 *     targetRunCount: 3,
 *     updatedAt: "2026-11-10T16:03:08Z"
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetExperimentCommand extends command<GetExperimentCommandInput, GetExperimentCommandOutput>(
  _ep0,
  _mw0,
  "GetExperiment",
  GetExperiment$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetExperimentInput;
      output: GetExperimentOutput;
    };
    sdk: {
      input: GetExperimentCommandInput;
      output: GetExperimentCommandOutput;
    };
  };
}
