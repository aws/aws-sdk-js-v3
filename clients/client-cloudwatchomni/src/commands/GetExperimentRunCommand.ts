// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetExperimentRunInput, GetExperimentRunOutput } from "../models/models_0";
import { GetExperimentRun$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetExperimentRunCommand}.
 */
export interface GetExperimentRunCommandInput extends GetExperimentRunInput {}
/**
 * @public
 *
 * The output of {@link GetExperimentRunCommand}.
 */
export interface GetExperimentRunCommandOutput extends GetExperimentRunOutput, __MetadataBearer {}

/**
 * Retrieves the details of a run.
 *
 * The response includes the run's status, progress, case summary, evaluator metrics and, when it
 * has a rule, its verdict and the checks behind it. For a hosted run, it also includes the batch
 * evaluation's progress.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CloudWatchOmniClient, GetExperimentRunCommand } from "@aws-sdk/client-cloudwatchomni"; // ES Modules import
 * // const { CloudWatchOmniClient, GetExperimentRunCommand } = require("@aws-sdk/client-cloudwatchomni"); // CommonJS import
 * // import type { CloudWatchOmniClientConfig } from "@aws-sdk/client-cloudwatchomni";
 * const config = {}; // type is CloudWatchOmniClientConfig
 * const client = new CloudWatchOmniClient(config);
 * const input = { // GetExperimentRunInput
 *   experimentId: "STRING_VALUE", // required
 *   runId: "STRING_VALUE", // required
 * };
 * const command = new GetExperimentRunCommand(input);
 * const response = await client.send(command);
 * // { // GetExperimentRunOutput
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
 * @param GetExperimentRunCommandInput - {@link GetExperimentRunCommandInput}
 * @returns {@link GetExperimentRunCommandOutput}
 * @see {@link GetExperimentRunCommandInput} for command's `input` shape.
 * @see {@link GetExperimentRunCommandOutput} for command's `response` shape.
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
 * @example Get a completed hosted run
 * ```javascript
 * // The following example returns a hosted run that has completed and passed its rule. Payloads are shown as JSON; on the wire they are CBOR-encoded.
 * const input = {
 *   experimentId: "exp-01JD8K3M5N7P9Q2R4S6T8V0W1X",
 *   runId: "run-01JD8M2A4C6E8G0J2K4M6P8R0T"
 * };
 * const command = new GetExperimentRunCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   run: {
 *     caseRecordsWritten: 120,
 *     checks: [
 *       {
 *         bound: {
 *           min: 0.9
 *         },
 *         decisive: false,
 *         metric: {
 *           passRate:           { /* empty *\/ }
 *         },
 *         observed: 0.95,
 *         passed: true
 *       },
 *       {
 *         bound: {
 *           max: 0.05
 *         },
 *         decisive: false,
 *         metric: {
 *           notScoredRate:           { /* empty *\/ }
 *         },
 *         observed: 0.0,
 *         passed: true
 *       }
 *     ],
 *     completedAt: "2026-11-10T14:41:05Z",
 *     createdAt: "2026-11-10T14:22:31Z",
 *     dataset: {
 *       caseCount: 120,
 *       contentHash: "sha256:3b7e9f2a1c4d6e8f0a2b4c6d8e0f1a3b5c7d9e1f3a5b7c9d1e3f5a7b9c1d3e5f",
 *       id: "support-faq-dataset",
 *       source: "AGENTCORE",
 *       version: "3"
 *     },
 *     description: "Release candidate with the v3 support prompt",
 *     evaluators: [
 *       {
 *         evaluatorId: "Builtin.Helpfulness",
 *         ratingScale: "NUMERIC"
 *       }
 *     ],
 *     experimentId: "exp-01JD8K3M5N7P9Q2R4S6T8V0W1X",
 *     metadata: {
 *       modelId: "anthropic.claude-sonnet",
 *       promptVersion: "v3"
 *     },
 *     metrics: [
 *       {
 *         average: 0.84,
 *         evaluatorId: "Builtin.Helpfulness",
 *         max: 1.0,
 *         min: 0.41,
 *         passedCount: 114,
 *         scoredCount: 120
 *       }
 *     ],
 *     producerPrincipal: "arn:aws:iam::123456789012:role/ReleaseAutomation",
 *     role: "TARGET",
 *     rule: {
 *       caseCriteria: [
 *         {
 *           evaluator: {
 *             evaluatorId: "Builtin.Helpfulness",
 *             threshold: {
 *               minScore: 0.7
 *             }
 *           }
 *         }
 *       ],
 *       contentHash: "sha256:9a8b7c6d5e4f30211203f4e5d6c7b8a99a8b7c6d5e4f30211203f4e5d6c7b8a9",
 *       gates: [
 *         {
 *           bound: {
 *             min: 0.9
 *           },
 *           metric: {
 *             passRate:             { /* empty *\/ }
 *           }
 *         }
 *       ],
 *       name: "release-gate",
 *       source: "INLINE"
 *     },
 *     runId: "run-01JD8M2A4C6E8G0J2K4M6P8R0T",
 *     source: "HOSTED",
 *     startedAt: "2026-11-10T14:22:34Z",
 *     status: "COMPLETED",
 *     summary: {
 *       casesDone: 120,
 *       casesReported: 120,
 *       casesTotal: 120,
 *       completed: 0,
 *       failed: 6,
 *       notRun: 0,
 *       notScored: 0,
 *       notScoredRate: 0.0,
 *       passRate: 0.95,
 *       passed: 114,
 *       targetError: 0,
 *       timedOut: 0
 *     },
 *     target: {
 *       agentCoreRuntime: {
 *         endpointArn: "arn:aws:bedrock-agentcore:us-east-1:123456789012:runtime/support_agent-a1B2c3D4e5/runtime-endpoint/production",
 *         version: "7"
 *       }
 *     },
 *     updatedAt: "2026-11-10T14:41:05Z",
 *     verdict: "PASSED",
 *     verdictReason: "pass rate 95% (required 90%)",
 *     verdictReasonCode: "PASSED"
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetExperimentRunCommand extends command<GetExperimentRunCommandInput, GetExperimentRunCommandOutput>(
  _ep0,
  _mw0,
  "GetExperimentRun",
  GetExperimentRun$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetExperimentRunInput;
      output: GetExperimentRunOutput;
    };
    sdk: {
      input: GetExperimentRunCommandInput;
      output: GetExperimentRunCommandOutput;
    };
  };
}
