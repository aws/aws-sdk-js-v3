// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { StopExperimentRunInput, StopExperimentRunOutput } from "../models/models_0";
import { StopExperimentRun$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link StopExperimentRunCommand}.
 */
export interface StopExperimentRunCommandInput extends StopExperimentRunInput {}
/**
 * @public
 *
 * The output of {@link StopExperimentRunCommand}.
 */
export interface StopExperimentRunCommandOutput extends StopExperimentRunOutput, __MetadataBearer {}

/**
 * Stops a run.
 *
 * Applies to runs reported from the caller's code and to hosted runs. The run ends as
 * DID_NOT_FINISH with statusReason STOPPED; a hosted run is STOPPING until its batch evaluation
 * has stopped. Stopping a run that is STOPPING or has ended returns its current state.
 *
 * Fails with a ConflictException (RUN_TERMINAL) while a CompleteExperimentRun call is finishing
 * the run; retry CompleteExperimentRun instead.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CloudWatchOmniClient, StopExperimentRunCommand } from "@aws-sdk/client-cloudwatchomni"; // ES Modules import
 * // const { CloudWatchOmniClient, StopExperimentRunCommand } = require("@aws-sdk/client-cloudwatchomni"); // CommonJS import
 * // import type { CloudWatchOmniClientConfig } from "@aws-sdk/client-cloudwatchomni";
 * const config = {}; // type is CloudWatchOmniClientConfig
 * const client = new CloudWatchOmniClient(config);
 * const input = { // StopExperimentRunInput
 *   experimentId: "STRING_VALUE", // required
 *   runId: "STRING_VALUE", // required
 *   detail: "STRING_VALUE",
 * };
 * const command = new StopExperimentRunCommand(input);
 * const response = await client.send(command);
 * // { // StopExperimentRunOutput
 * //   run: { // ExperimentRunDetails
 * //     experimentId: "STRING_VALUE", // required
 * //     runId: "STRING_VALUE", // required
 * //     source: "REPORTED" || "HOSTED", // required
 * //     status: "RUNNING" || "STOPPING" || "COMPLETED" || "DID_NOT_FINISH", // required
 * //     statusReason: "STOPPED" || "RUNNER_FAILED" || "RESULTS_WRITE_DENIED" || "INTERNAL_ERROR" || "RESULTS_WRITE_FAILED",
 * //     statusDetail: "STRING_VALUE",
 * //     producer: { // ExperimentProducer
 * //       kind: "SDK" || "CUSTOM", // required
 * //       name: "STRING_VALUE", // required
 * //       version: "STRING_VALUE",
 * //       externalId: "STRING_VALUE",
 * //     },
 * //     producerPrincipal: "STRING_VALUE", // required
 * //     target: { // TargetConfig Union: only one key present
 * //       agentCoreRuntime: { // AgentCoreRuntimeTarget
 * //         endpointArn: "STRING_VALUE", // required
 * //         requestTemplate: "STRING_VALUE",
 * //         version: "STRING_VALUE",
 * //       },
 * //       httpsEndpoint: { // HttpsEndpointTarget
 * //         url: "STRING_VALUE",
 * //         version: "STRING_VALUE",
 * //       },
 * //       custom: { // CustomTarget
 * //         version: "STRING_VALUE",
 * //         endpoint: "STRING_VALUE",
 * //       },
 * //     },
 * //     control: { // ControlSource Union: only one key present
 * //       target: {//  Union: only one key present
 * //         agentCoreRuntime: {
 * //           endpointArn: "STRING_VALUE", // required
 * //           requestTemplate: "STRING_VALUE",
 * //           version: "STRING_VALUE",
 * //         },
 * //         httpsEndpoint: {
 * //           url: "STRING_VALUE",
 * //           version: "STRING_VALUE",
 * //         },
 * //         custom: {
 * //           version: "STRING_VALUE",
 * //           endpoint: "STRING_VALUE",
 * //         },
 * //       },
 * //       runId: "STRING_VALUE",
 * //       latestPassed: { // LatestPassedFilter
 * //         endpointArn: "STRING_VALUE",
 * //       },
 * //     },
 * //     controlRunId: "STRING_VALUE",
 * //     role: "TARGET" || "CONTROL", // required
 * //     targetRunId: "STRING_VALUE",
 * //     dataset: { // ExperimentRunDataset
 * //       source: "AGENTCORE" || "FILE" || "OTHER", // required
 * //       id: "STRING_VALUE",
 * //       name: "STRING_VALUE",
 * //       version: "STRING_VALUE",
 * //       caseCount: Number("int"),
 * //       contentHash: "STRING_VALUE",
 * //     },
 * //     evaluators: [ // ExperimentEvaluatorList
 * //       { // ExperimentEvaluator
 * //         evaluatorId: "STRING_VALUE", // required
 * //         ratingScale: "NUMERIC" || "CATEGORICAL",
 * //         scoreDirection: "HIGHER_IS_BETTER" || "LOWER_IS_BETTER",
 * //       },
 * //     ],
 * //     rule: { // ExperimentRule
 * //       source: "FILE" || "INLINE", // required
 * //       name: "STRING_VALUE",
 * //       caseCriteria: [ // CaseCriterionList
 * //         { // CaseCriterion Union: only one key present
 * //           evaluator: { // EvaluatorCriterion
 * //             evaluatorId: "STRING_VALUE", // required
 * //             threshold: { // RuleThreshold Union: only one key present
 * //               minScore: Number("double"),
 * //               maxScore: Number("double"),
 * //               passLabels: [ // PassLabelList
 * //                 "STRING_VALUE",
 * //               ],
 * //             },
 * //           },
 * //         },
 * //       ],
 * //       gates: [ // RunGateList // required
 * //         { // RunGate
 * //           metric: { // RunMetric Union: only one key present
 * //             passRate: {},
 * //             notScoredRate: {},
 * //             evaluatorAverage: { // EvaluatorRef
 * //               evaluatorId: "STRING_VALUE", // required
 * //             },
 * //             regressedCases: {},
 * //             fixedCases: {},
 * //             regressedScores: {},
 * //             unpairedCaseRate: "<Unit>",
 * //           },
 * //           bound: { // GateBound Union: only one key present
 * //             min: Number("double"),
 * //             max: Number("double"),
 * //             vsControl: { // ControlBound
 * //               minDelta: Number("double"), // required
 * //               mode: "ABSOLUTE" || "RATIO", // required
 * //             },
 * //           },
 * //         },
 * //       ],
 * //       contentHash: "STRING_VALUE",
 * //     },
 * //     metadata: { // RunMetadataMap
 * //       "<keys>": "STRING_VALUE",
 * //     },
 * //     description: "STRING_VALUE",
 * //     traceStats: { // RunTraceStats
 * //       status: "PENDING" || "AVAILABLE" || "UNAVAILABLE", // required
 * //       statusReason: "NO_TRACES" || "SPANS_NOT_FOUND" || "ACCESS_DENIED" || "SCAN_LIMIT" || "QUERY_FAILED" || "INTERNAL_ERROR",
 * //       casesRead: Number("int"),
 * //       sampled: true || false,
 * //       casesWithSpans: Number("int"),
 * //       attributes: [ // TraceAttributeStatsList
 * //         { // TraceAttributeStats
 * //           name: "MODEL" || "TOOL_NAME" || "SYSTEM_INSTRUCTIONS", // required
 * //           version: Number("int"), // required
 * //           distinct: Number("int"), // required
 * //           valuesHash: "STRING_VALUE", // required
 * //           values: [ // TraceAttributeValueList // required
 * //             { // TraceAttributeValue
 * //               value: "STRING_VALUE", // required
 * //               cases: Number("int"), // required
 * //             },
 * //           ],
 * //         },
 * //       ],
 * //       metrics: [ // TraceMetricStatsList
 * //         { // TraceMetricStats
 * //           name: "MODEL_CALLS" || "TOOL_CALLS" || "INPUT_TOKENS" || "OUTPUT_TOKENS" || "TURN_LATENCY_MS" || "FAILED", // required
 * //           version: Number("int"), // required
 * //           count: Number("int"), // required
 * //           mean: Number("double"),
 * //           p50: Number("double"),
 * //           p90: Number("double"),
 * //         },
 * //       ],
 * //       computedAt: new Date("TIMESTAMP"),
 * //     },
 * //     batchEvaluation: { // BatchEvaluationProgress
 * //       batchEvaluationArn: "STRING_VALUE",
 * //       totalSessions: Number("int"),
 * //       sessionsCompleted: Number("int"),
 * //       sessionsInProgress: Number("int"),
 * //       sessionsFailed: Number("int"),
 * //       sessionsIgnored: Number("int"),
 * //     },
 * //     summary: { // ExperimentCaseSummary
 * //       casesTotal: Number("int"),
 * //       casesReported: Number("int"),
 * //       casesDone: Number("int"),
 * //       passed: Number("int"),
 * //       failed: Number("int"),
 * //       completed: Number("int"),
 * //       targetError: Number("int"),
 * //       timedOut: Number("int"),
 * //       notScored: Number("int"),
 * //       notRun: Number("int"),
 * //       passRate: Number("double"),
 * //       notScoredRate: Number("double"),
 * //     },
 * //     metrics: [ // EvaluatorMetricList
 * //       { // EvaluatorMetric
 * //         evaluatorId: "STRING_VALUE", // required
 * //         average: Number("double"),
 * //         min: Number("double"),
 * //         max: Number("double"),
 * //         labelCounts: { // LabelCountMap
 * //           "<keys>": Number("int"),
 * //         },
 * //         scoredCount: Number("int"),
 * //         passedCount: Number("int"),
 * //       },
 * //     ],
 * //     caseRecordsWritten: Number("int"),
 * //     verdict: "PASSED" || "FAILED" || "DID_NOT_FINISH",
 * //     verdictReasonCode: "PASSED" || "NOT_SCORED_RATE_ABOVE_MAX" || "PASS_RATE_BELOW_MIN" || "AVERAGE_BELOW_MIN" || "AVERAGE_ABOVE_MAX" || "STOPPED" || "RUNNER_FAILED" || "RESULTS_WRITE_DENIED" || "INTERNAL_ERROR" || "BELOW_CONTROL" || "REGRESSED_CASES_ABOVE_MAX" || "FIXED_CASES_BELOW_MIN" || "UNPAIRED_CASE_RATE_ABOVE_MAX" || "SCORE_REGRESSED" || "CONTROL_DID_NOT_FINISH" || "RESULTS_WRITE_FAILED",
 * //     verdictReason: "STRING_VALUE",
 * //     checks: [ // VerdictCheckList
 * //       { // VerdictCheck
 * //         metric: {//  Union: only one key present
 * //           passRate: "<Unit>",
 * //           notScoredRate: "<Unit>",
 * //           evaluatorAverage: {
 * //             evaluatorId: "STRING_VALUE", // required
 * //           },
 * //           regressedCases: "<Unit>",
 * //           fixedCases: "<Unit>",
 * //           regressedScores: "<Unit>",
 * //           unpairedCaseRate: "<Unit>",
 * //         },
 * //         bound: {//  Union: only one key present
 * //           min: Number("double"),
 * //           max: Number("double"),
 * //           vsControl: {
 * //             minDelta: Number("double"), // required
 * //             mode: "ABSOLUTE" || "RATIO", // required
 * //           },
 * //         },
 * //         observed: Number("double"),
 * //         controlObserved: Number("double"),
 * //         delta: Number("double"),
 * //         passed: true || false, // required
 * //         decisive: true || false, // required
 * //         observedByEvaluator: [ // EvaluatorCountList
 * //           { // EvaluatorCount
 * //             evaluatorId: "STRING_VALUE", // required
 * //             count: Number("int"), // required
 * //           },
 * //         ],
 * //       },
 * //     ],
 * //     createdAt: new Date("TIMESTAMP"), // required
 * //     startedAt: new Date("TIMESTAMP"),
 * //     completedAt: new Date("TIMESTAMP"),
 * //     updatedAt: new Date("TIMESTAMP"), // required
 * //   },
 * // };
 *
 * ```
 *
 * @param StopExperimentRunCommandInput - {@link StopExperimentRunCommandInput}
 * @returns {@link StopExperimentRunCommandOutput}
 * @see {@link StopExperimentRunCommandInput} for command's `input` shape.
 * @see {@link StopExperimentRunCommandOutput} for command's `response` shape.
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
 * @example Stop a reported run
 * ```javascript
 * // The following example stops a run reported from the caller's code after the agent under test became unreachable. The run ends as DID_NOT_FINISH, and cases that were never reported count as not run. Payloads are shown as JSON; on the wire they are CBOR-encoded.
 * const input = {
 *   detail: "agent unreachable after 5 consecutive errors",
 *   experimentId: "exp-01JD8K3M5N7P9Q2R4S6T8V0W1X",
 *   runId: "ci-build-4821"
 * };
 * const command = new StopExperimentRunCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   run: {
 *     caseRecordsWritten: 20,
 *     completedAt: "2026-11-10T15:09:44Z",
 *     createdAt: "2026-11-10T15:02:10Z",
 *     dataset: {
 *       caseCount: 50,
 *       name: "support-faq.jsonl",
 *       source: "FILE"
 *     },
 *     evaluators: [
 *       {
 *         evaluatorId: "Builtin.Helpfulness",
 *         ratingScale: "NUMERIC"
 *       }
 *     ],
 *     experimentId: "exp-01JD8K3M5N7P9Q2R4S6T8V0W1X",
 *     producer: {
 *       externalId: "4821",
 *       kind: "CUSTOM",
 *       name: "release-eval-harness",
 *       version: "1.4.0"
 *     },
 *     producerPrincipal: "arn:aws:iam::123456789012:role/ReleaseAutomation",
 *     role: "TARGET",
 *     runId: "ci-build-4821",
 *     source: "REPORTED",
 *     startedAt: "2026-11-10T15:02:10Z",
 *     status: "DID_NOT_FINISH",
 *     statusDetail: "agent unreachable after 5 consecutive errors",
 *     statusReason: "STOPPED",
 *     summary: {
 *       casesDone: 20,
 *       casesReported: 20,
 *       casesTotal: 50,
 *       completed: 20,
 *       failed: 0,
 *       notRun: 30,
 *       notScored: 0,
 *       notScoredRate: 0.0,
 *       passed: 0,
 *       targetError: 0,
 *       timedOut: 0
 *     },
 *     target: {
 *       agentCoreRuntime: {
 *         endpointArn: "arn:aws:bedrock-agentcore:us-east-1:123456789012:runtime/support_agent-a1B2c3D4e5/runtime-endpoint/production",
 *         version: "7"
 *       }
 *     },
 *     updatedAt: "2026-11-10T15:09:44Z"
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class StopExperimentRunCommand extends command<StopExperimentRunCommandInput, StopExperimentRunCommandOutput>(
  _ep0,
  _mw0,
  "StopExperimentRun",
  StopExperimentRun$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: StopExperimentRunInput;
      output: StopExperimentRunOutput;
    };
    sdk: {
      input: StopExperimentRunCommandInput;
      output: StopExperimentRunCommandOutput;
    };
  };
}
