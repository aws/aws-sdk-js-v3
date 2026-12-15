// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateExperimentInput, UpdateExperimentOutput } from "../models/models_0";
import { UpdateExperiment$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateExperimentCommand}.
 */
export interface UpdateExperimentCommandInput extends UpdateExperimentInput {}
/**
 * @public
 *
 * The output of {@link UpdateExperimentCommand}.
 */
export interface UpdateExperimentCommandOutput extends UpdateExperimentOutput, __MetadataBearer {}

/**
 * Updates an experiment.
 *
 * Only the provided fields are changed; omitted fields are left unchanged. A request must set at least one of
 * name, description, experimentConfig, or baselineRunId, and the target and type cannot be changed.
 *
 * Fails with a ConflictException if experimentConfig is changed while a run is RUNNING or STOPPING. Changes to
 * the name, description, or baseline run are always allowed.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CloudWatchOmniClient, UpdateExperimentCommand } from "@aws-sdk/client-cloudwatchomni"; // ES Modules import
 * // const { CloudWatchOmniClient, UpdateExperimentCommand } = require("@aws-sdk/client-cloudwatchomni"); // CommonJS import
 * // import type { CloudWatchOmniClientConfig } from "@aws-sdk/client-cloudwatchomni";
 * const config = {}; // type is CloudWatchOmniClientConfig
 * const client = new CloudWatchOmniClient(config);
 * const input = { // UpdateExperimentInput
 *   experimentId: "STRING_VALUE", // required
 *   name: "STRING_VALUE",
 *   description: "STRING_VALUE",
 *   experimentConfig: { // ExperimentConfig Union: only one key present
 *     dataset: { // DatasetExperimentConfig
 *       executionRoleArn: "STRING_VALUE", // required
 *       resultsLogGroup: "STRING_VALUE", // required
 *       traceLogGroups: [ // TraceLogGroupList
 *         "STRING_VALUE",
 *       ],
 *       collectTraceStats: true || false,
 *     },
 *   },
 *   baselineRunId: "STRING_VALUE",
 * };
 * const command = new UpdateExperimentCommand(input);
 * const response = await client.send(command);
 * // { // UpdateExperimentOutput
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
 * @param UpdateExperimentCommandInput - {@link UpdateExperimentCommandInput}
 * @returns {@link UpdateExperimentCommandOutput}
 * @see {@link UpdateExperimentCommandInput} for command's `input` shape.
 * @see {@link UpdateExperimentCommandOutput} for command's `response` shape.
 * @see {@link CloudWatchOmniClientResolvedConfig | config} for CloudWatchOmniClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  The caller is not authorized to perform this action.
 *
 * @throws {@link ConflictException} (client fault)
 *  The operation could not be completed because of a conflict with the current
 * state of the resource.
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
 * @example Set an experiment's baseline run and description
 * ```javascript
 * // The following example makes a completed run the experiment's baseline and changes its description; omitted fields, including the configuration, are left unchanged. Payloads are shown as JSON; on the wire they are CBOR-encoded.
 * const input = {
 *   baselineRunId: "ci-build-4790",
 *   description: "Checks booking accuracy before each release. Baseline is the November release.",
 *   experimentId: "exp-01JC8Z5V7Q3M9K2T4R6W8Y0ABC"
 * };
 * const command = new UpdateExperimentCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   experiment: {
 *     baselineRunId: "ci-build-4790",
 *     createdAt: "2026-11-10T14:22:31Z",
 *     description: "Checks booking accuracy before each release. Baseline is the November release.",
 *     experimentArn: "arn:aws:cloudwatch:us-east-1:123456789012:experiment/exp-01JC8Z5V7Q3M9K2T4R6W8Y0ABC",
 *     experimentConfig: {
 *       dataset: {
 *         executionRoleArn: "arn:aws:iam::123456789012:role/ExperimentExecutionRole",
 *         resultsLogGroup: "/experiments/travel-agent/results"
 *       }
 *     },
 *     experimentId: "exp-01JC8Z5V7Q3M9K2T4R6W8Y0ABC",
 *     experimentType: "DATASET",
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
 *     updatedAt: "2026-11-11T10:47:55Z"
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class UpdateExperimentCommand extends command<UpdateExperimentCommandInput, UpdateExperimentCommandOutput>(
  _ep0,
  _mw0,
  "UpdateExperiment",
  UpdateExperiment$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateExperimentInput;
      output: UpdateExperimentOutput;
    };
    sdk: {
      input: UpdateExperimentCommandInput;
      output: UpdateExperimentCommandOutput;
    };
  };
}
