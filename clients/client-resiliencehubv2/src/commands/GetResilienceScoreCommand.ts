// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetResilienceScoreRequest, GetResilienceScoreResponse } from "../models/models_0";
import { GetResilienceScore$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetResilienceScoreCommand}.
 */
export interface GetResilienceScoreCommandInput extends GetResilienceScoreRequest {}
/**
 * @public
 *
 * The output of {@link GetResilienceScoreCommand}.
 */
export interface GetResilienceScoreCommandOutput extends GetResilienceScoreResponse, __MetadataBearer {}

/**
 * <p>Retrieves the resilience score of a service, or previews it under a proposed scoring configuration.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { Resiliencehubv2Client, GetResilienceScoreCommand } from "@aws-sdk/client-resiliencehubv2"; // ES Modules import
 * // const { Resiliencehubv2Client, GetResilienceScoreCommand } = require("@aws-sdk/client-resiliencehubv2"); // CommonJS import
 * // import type { Resiliencehubv2ClientConfig } from "@aws-sdk/client-resiliencehubv2";
 * const config = {}; // type is Resiliencehubv2ClientConfig
 * const client = new Resiliencehubv2Client(config);
 * const input = { // GetResilienceScoreRequest
 *   serviceArn: "STRING_VALUE", // required
 *   signals: { // ScoringSignals
 *     failureModeAssessment: { // FailureModeAssessmentSignals
 *       failureModeFindingSeverity: { // FailureModeFindingSeveritySignal
 *         status: "ENABLED" || "DISABLED",
 *         weight: Number("int"),
 *       },
 *       failureModeFindingResolutionRate: { // FailureModeFindingResolutionRateSignal
 *         status: "ENABLED" || "DISABLED",
 *         weight: Number("int"),
 *         resolutionTargetDays: Number("int"),
 *       },
 *       policyAchievability: { // PolicyAchievabilitySignal
 *         status: "ENABLED" || "DISABLED",
 *         weight: Number("int"),
 *       },
 *       failureModeAssessmentRecency: { // FailureModeAssessmentRecencySignal
 *         status: "ENABLED" || "DISABLED",
 *         weight: Number("int"),
 *         stalenessThresholdDays: Number("int"),
 *       },
 *     },
 *     resilienceTesting: { // ResilienceTestingSignals
 *       testRunSuccessRate: { // TestRunSuccessRateSignal
 *         status: "ENABLED" || "DISABLED",
 *         weight: Number("int"),
 *       },
 *     },
 *   },
 *   scoreThresholds: { // ScoreThresholds
 *     good: Number("int"),
 *     fair: Number("int"),
 *   },
 * };
 * const command = new GetResilienceScoreCommand(input);
 * const response = await client.send(command);
 * // { // GetResilienceScoreResponse
 * //   serviceArn: "STRING_VALUE", // required
 * //   resilienceScore: { // ResilienceScore
 * //     score: Number("double"),
 * //     band: "GOOD" || "FAIR" || "NEEDS_ATTENTION",
 * //     signals: [ // ScoreSignalList
 * //       { // ScoreSignal
 * //         name: "FAILURE_MODE_FINDING_SEVERITY" || "FAILURE_MODE_FINDING_RESOLUTION_RATE" || "POLICY_ACHIEVABILITY" || "FAILURE_MODE_ASSESSMENT_RECENCY" || "TEST_RUN_SUCCESS_RATE", // required
 * //         weight: Number("int"), // required
 * //         status: "SCORED" || "INSUFFICIENT_DATA", // required
 * //         subScore: Number("double"),
 * //         details: { // ScoreSignalDetails Union: only one key present
 * //           failureModeFindingSeverity: { // FailureModeFindingSeverityDetails
 * //             openHighFindingCount: Number("int"),
 * //             openMediumFindingCount: Number("int"),
 * //             openLowFindingCount: Number("int"),
 * //           },
 * //           failureModeFindingResolutionRate: { // FailureModeFindingResolutionRateDetails
 * //             resolvedFindingCount: Number("int"),
 * //             totalResolutionDays: Number("int"),
 * //             openFindingCount: Number("int"),
 * //             totalOpenDays: Number("int"),
 * //           },
 * //           testRunSuccessRate: { // TestRunSuccessRateDetails
 * //             totalTestRunCount: Number("int"),
 * //             passedTestRunCount: Number("int"),
 * //           },
 * //         },
 * //       },
 * //     ],
 * //   },
 * // };
 *
 * ```
 *
 * @param GetResilienceScoreCommandInput - {@link GetResilienceScoreCommandInput}
 * @returns {@link GetResilienceScoreCommandOutput}
 * @see {@link GetResilienceScoreCommandInput} for command's `input` shape.
 * @see {@link GetResilienceScoreCommandOutput} for command's `response` shape.
 * @see {@link Resiliencehubv2ClientResolvedConfig | config} for Resiliencehubv2Client's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>Access denied — caller lacks required permissions.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>Internal service error.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>Resource not found.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>Too many requests — rate limit exceeded.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>Validation error — invalid input parameters.</p>
 *
 * @throws {@link Resiliencehubv2ServiceException}
 * <p>Base exception class for all service exceptions from Resiliencehubv2 service.</p>
 *
 *
 * @public
 */
export class GetResilienceScoreCommand extends command<GetResilienceScoreCommandInput, GetResilienceScoreCommandOutput>(
  _ep0,
  _mw0,
  "GetResilienceScore",
  GetResilienceScore$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetResilienceScoreRequest;
      output: GetResilienceScoreResponse;
    };
    sdk: {
      input: GetResilienceScoreCommandInput;
      output: GetResilienceScoreCommandOutput;
    };
  };
}
