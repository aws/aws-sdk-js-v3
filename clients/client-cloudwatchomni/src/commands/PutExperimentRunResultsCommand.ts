// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { PutExperimentRunResultsInput, PutExperimentRunResultsOutput } from "../models/models_0";
import { PutExperimentRunResults$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link PutExperimentRunResultsCommand}.
 */
export interface PutExperimentRunResultsCommandInput extends PutExperimentRunResultsInput {}
/**
 * @public
 *
 * The output of {@link PutExperimentRunResultsCommand}.
 */
export interface PutExperimentRunResultsCommandOutput extends PutExperimentRunResultsOutput, __MetadataBearer {}

/**
 * Reports a batch of scored cases for a run.
 *
 * Applies to runs reported from the caller's code (REPORTED runs). Each call reports up to 25
 * cases. The first call with a new runId creates the run and must include the run block. Repeat
 * the call to report more cases, then call CompleteExperimentRun to end the run. Fails with a
 * ConflictException (RUN_TERMINAL) for a run that has ended, and (RUN_ID_DELETED) for the runId
 * of a deleted run.
 *
 * The batch is atomic: an invalid item fails the whole request with a ValidationException that
 * names the item and field (for example, results[3].caseId), and nothing is written. A request is
 * at most 1 MB, and each results item at most 256 KB as canonical JSON. A larger item fails with
 * a ValidationException, and a larger request is rejected before it reaches the API.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CloudWatchOmniClient, PutExperimentRunResultsCommand } from "@aws-sdk/client-cloudwatchomni"; // ES Modules import
 * // const { CloudWatchOmniClient, PutExperimentRunResultsCommand } = require("@aws-sdk/client-cloudwatchomni"); // CommonJS import
 * // import type { CloudWatchOmniClientConfig } from "@aws-sdk/client-cloudwatchomni";
 * const config = {}; // type is CloudWatchOmniClientConfig
 * const client = new CloudWatchOmniClient(config);
 * const input = { // PutExperimentRunResultsInput
 *   experimentId: "STRING_VALUE", // required
 *   runId: "STRING_VALUE", // required
 *   clientToken: "STRING_VALUE",
 *   run: { // ReportedRunInfo
 *     producer: { // ExperimentProducer
 *       kind: "SDK" || "CUSTOM", // required
 *       name: "STRING_VALUE", // required
 *       version: "STRING_VALUE",
 *       externalId: "STRING_VALUE",
 *     },
 *     rule: { // ExperimentRule
 *       source: "FILE" || "INLINE", // required
 *       name: "STRING_VALUE",
 *       caseCriteria: [ // CaseCriterionList
 *         { // CaseCriterion Union: only one key present
 *           evaluator: { // EvaluatorCriterion
 *             evaluatorId: "STRING_VALUE", // required
 *             threshold: { // RuleThreshold Union: only one key present
 *               minScore: Number("double"),
 *               maxScore: Number("double"),
 *               passLabels: [ // PassLabelList
 *                 "STRING_VALUE",
 *               ],
 *             },
 *           },
 *         },
 *       ],
 *       gates: [ // RunGateList // required
 *         { // RunGate
 *           metric: { // RunMetric Union: only one key present
 *             passRate: {},
 *             notScoredRate: {},
 *             evaluatorAverage: { // EvaluatorRef
 *               evaluatorId: "STRING_VALUE", // required
 *             },
 *             regressedCases: {},
 *             fixedCases: {},
 *             regressedScores: {},
 *             unpairedCaseRate: "<Unit>",
 *           },
 *           bound: { // GateBound Union: only one key present
 *             min: Number("double"),
 *             max: Number("double"),
 *             vsControl: { // ControlBound
 *               minDelta: Number("double"), // required
 *               mode: "ABSOLUTE" || "RATIO", // required
 *             },
 *           },
 *         },
 *       ],
 *       contentHash: "STRING_VALUE",
 *     },
 *     control: { // ControlSource Union: only one key present
 *       target: { // TargetConfig Union: only one key present
 *         agentCoreRuntime: { // AgentCoreRuntimeTarget
 *           endpointArn: "STRING_VALUE", // required
 *           requestTemplate: "STRING_VALUE",
 *           version: "STRING_VALUE",
 *         },
 *         httpsEndpoint: { // HttpsEndpointTarget
 *           url: "STRING_VALUE",
 *           version: "STRING_VALUE",
 *         },
 *         custom: { // CustomTarget
 *           version: "STRING_VALUE",
 *           endpoint: "STRING_VALUE",
 *         },
 *       },
 *       runId: "STRING_VALUE",
 *       latestPassed: { // LatestPassedFilter
 *         endpointArn: "STRING_VALUE",
 *       },
 *     },
 *     evaluators: [ // ExperimentEvaluatorList
 *       { // ExperimentEvaluator
 *         evaluatorId: "STRING_VALUE", // required
 *         ratingScale: "NUMERIC" || "CATEGORICAL",
 *         scoreDirection: "HIGHER_IS_BETTER" || "LOWER_IS_BETTER",
 *       },
 *     ],
 *     target: {//  Union: only one key present
 *       agentCoreRuntime: {
 *         endpointArn: "STRING_VALUE", // required
 *         requestTemplate: "STRING_VALUE",
 *         version: "STRING_VALUE",
 *       },
 *       httpsEndpoint: {
 *         url: "STRING_VALUE",
 *         version: "STRING_VALUE",
 *       },
 *       custom: {
 *         version: "STRING_VALUE",
 *         endpoint: "STRING_VALUE",
 *       },
 *     },
 *     dataset: { // ExperimentRunDataset
 *       source: "AGENTCORE" || "FILE" || "OTHER", // required
 *       id: "STRING_VALUE",
 *       name: "STRING_VALUE",
 *       version: "STRING_VALUE",
 *       caseCount: Number("int"),
 *       contentHash: "STRING_VALUE",
 *     },
 *     metadata: { // RunMetadataMap
 *       "<keys>": "STRING_VALUE",
 *     },
 *     description: "STRING_VALUE",
 *     startedAt: new Date("TIMESTAMP"),
 *   },
 *   results: [ // ExperimentCaseResultList // required
 *     { // ExperimentCaseResult
 *       caseId: "STRING_VALUE", // required
 *       sessionId: "STRING_VALUE",
 *       executionStatus: "COMPLETED" || "TARGET_ERROR" || "TIMED_OUT" || "NOT_RUN", // required
 *       statusReason: "TARGET_INVOKE_ERROR" || "TARGET_RESPONSE_INVALID" || "TURN_TIME_LIMIT" || "RUN_STOPPED" || "SCORING_THROTTLED" || "SCORING_ERROR" || "EVALUATOR_ERROR" || "SPANS_MISSING",
 *       turns: [ // CaseTurnList
 *         { // CaseTurn
 *           traceId: "STRING_VALUE",
 *           input: "STRING_VALUE",
 *           output: "STRING_VALUE",
 *           truncated: [ // TruncatedFieldList
 *             "input" || "output",
 *           ],
 *         },
 *       ],
 *       evaluators: [ // CaseEvaluatorResultList
 *         { // CaseEvaluatorResult
 *           evaluatorId: "STRING_VALUE", // required
 *           score: Number("double"),
 *           label: "STRING_VALUE",
 *           explanation: "STRING_VALUE",
 *           explanationTruncated: true || false,
 *           error: { // ScoringError
 *             code: "SCORING_THROTTLED" || "SCORING_ERROR" || "EVALUATOR_ERROR" || "SPANS_MISSING", // required
 *           },
 *         },
 *       ],
 *     },
 *   ],
 * };
 * const command = new PutExperimentRunResultsCommand(input);
 * const response = await client.send(command);
 * // { // PutExperimentRunResultsOutput
 * //   experimentId: "STRING_VALUE", // required
 * //   runId: "STRING_VALUE", // required
 * //   caseWrites: [ // CaseWriteResultList // required
 * //     { // CaseWriteResult
 * //       caseId: "STRING_VALUE", // required
 * //       status: "PASSED" || "FAILED" || "COMPLETED" || "TARGET_ERROR" || "TIMED_OUT" || "NOT_SCORED" || "NOT_RUN", // required
 * //       statusReason: "TARGET_INVOKE_ERROR" || "TARGET_RESPONSE_INVALID" || "TURN_TIME_LIMIT" || "RUN_STOPPED" || "SCORING_THROTTLED" || "SCORING_ERROR" || "EVALUATOR_ERROR" || "SPANS_MISSING",
 * //     },
 * //   ],
 * //   runCreated: true || false, // required
 * // };
 *
 * ```
 *
 * @param PutExperimentRunResultsCommandInput - {@link PutExperimentRunResultsCommandInput}
 * @returns {@link PutExperimentRunResultsCommandOutput}
 * @see {@link PutExperimentRunResultsCommandInput} for command's `input` shape.
 * @see {@link PutExperimentRunResultsCommandOutput} for command's `response` shape.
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
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *  A service quota was exceeded.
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
 * @example Create a reported run and report its first cases
 * ```javascript
 * // The following example creates a run reported from the caller's code and reports two cases: one the agent answered, and one where the agent could not be invoked. Payloads are shown as JSON; on the wire they are CBOR-encoded.
 * const input = {
 *   clientToken: "ci-build-4821-batch-1",
 *   experimentId: "exp-01JD8K3M5N7P9Q2R4S6T8V0W1X",
 *   results: [
 *     {
 *       caseId: "faq-001",
 *       evaluators: [
 *         {
 *           evaluatorId: "Builtin.Helpfulness",
 *           score: 0.86
 *         }
 *       ],
 *       executionStatus: "COMPLETED",
 *       sessionId: "ci-build-4821-faq-001",
 *       turns: [
 *         {
 *           input: "How do I reset my password?",
 *           output: "Choose Forgot password on the sign-in page and follow the link that we email you.",
 *           traceId: "6f1c2a9e4b7d3f08a5c1e9b2d4f6a8c0"
 *         }
 *       ]
 *     },
 *     {
 *       caseId: "faq-002",
 *       executionStatus: "TARGET_ERROR",
 *       statusReason: "TARGET_INVOKE_ERROR",
 *       turns: [
 *         {
 *           input: "Can I change the email on my account?"
 *         }
 *       ]
 *     }
 *   ],
 *   run: {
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
 *     metadata: {
 *       gitCommit: "4f9c2e1"
 *     },
 *     producer: {
 *       externalId: "4821",
 *       kind: "CUSTOM",
 *       name: "release-eval-harness",
 *       version: "1.4.0"
 *     },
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
 *       source: "FILE"
 *     },
 *     startedAt: "2026-11-10T15:01:58Z",
 *     target: {
 *       agentCoreRuntime: {
 *         endpointArn: "arn:aws:bedrock-agentcore:us-east-1:123456789012:runtime/support_agent-a1B2c3D4e5/runtime-endpoint/production",
 *         version: "7"
 *       }
 *     }
 *   },
 *   runId: "ci-build-4821"
 * };
 * const command = new PutExperimentRunResultsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   caseWrites: [
 *     {
 *       caseId: "faq-001",
 *       status: "PASSED"
 *     },
 *     {
 *       caseId: "faq-002",
 *       status: "TARGET_ERROR",
 *       statusReason: "TARGET_INVOKE_ERROR"
 *     }
 *   ],
 *   experimentId: "exp-01JD8K3M5N7P9Q2R4S6T8V0W1X",
 *   runCreated: true,
 *   runId: "ci-build-4821"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class PutExperimentRunResultsCommand extends command<PutExperimentRunResultsCommandInput, PutExperimentRunResultsCommandOutput>(
  _ep0,
  _mw0,
  "PutExperimentRunResults",
  PutExperimentRunResults$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: PutExperimentRunResultsInput;
      output: PutExperimentRunResultsOutput;
    };
    sdk: {
      input: PutExperimentRunResultsCommandInput;
      output: PutExperimentRunResultsCommandOutput;
    };
  };
}
