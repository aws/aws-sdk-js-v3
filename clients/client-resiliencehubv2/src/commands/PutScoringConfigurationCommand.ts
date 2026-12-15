// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { PutScoringConfigurationRequest, PutScoringConfigurationResponse } from "../models/models_0";
import { PutScoringConfiguration$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link PutScoringConfigurationCommand}.
 */
export interface PutScoringConfigurationCommandInput extends PutScoringConfigurationRequest {}
/**
 * @public
 *
 * The output of {@link PutScoringConfigurationCommand}.
 */
export interface PutScoringConfigurationCommandOutput extends PutScoringConfigurationResponse, __MetadataBearer {}

/**
 * Sets the resilience scoring configuration for your account.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { Resiliencehubv2Client, PutScoringConfigurationCommand } from "@aws-sdk/client-resiliencehubv2"; // ES Modules import
 * // const { Resiliencehubv2Client, PutScoringConfigurationCommand } = require("@aws-sdk/client-resiliencehubv2"); // CommonJS import
 * // import type { Resiliencehubv2ClientConfig } from "@aws-sdk/client-resiliencehubv2";
 * const config = {}; // type is Resiliencehubv2ClientConfig
 * const client = new Resiliencehubv2Client(config);
 * const input = { // PutScoringConfigurationRequest
 *   status: "ENABLED" || "DISABLED", // required
 *   scope: "ACCOUNT" || "ORG_STANDARD", // required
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
 * const command = new PutScoringConfigurationCommand(input);
 * const response = await client.send(command);
 * // { // PutScoringConfigurationResponse
 * //   scoringConfiguration: { // ScoringConfiguration
 * //     status: "ENABLED" || "DISABLED", // required
 * //     scope: "ACCOUNT" || "ORG_STANDARD",
 * //     source: "SELF" || "ORG",
 * //     signals: { // ScoringSignals
 * //       failureModeAssessment: { // FailureModeAssessmentSignals
 * //         failureModeFindingSeverity: { // FailureModeFindingSeveritySignal
 * //           status: "ENABLED" || "DISABLED",
 * //           weight: Number("int"),
 * //         },
 * //         failureModeFindingResolutionRate: { // FailureModeFindingResolutionRateSignal
 * //           status: "ENABLED" || "DISABLED",
 * //           weight: Number("int"),
 * //           resolutionTargetDays: Number("int"),
 * //         },
 * //         policyAchievability: { // PolicyAchievabilitySignal
 * //           status: "ENABLED" || "DISABLED",
 * //           weight: Number("int"),
 * //         },
 * //         failureModeAssessmentRecency: { // FailureModeAssessmentRecencySignal
 * //           status: "ENABLED" || "DISABLED",
 * //           weight: Number("int"),
 * //           stalenessThresholdDays: Number("int"),
 * //         },
 * //       },
 * //       resilienceTesting: { // ResilienceTestingSignals
 * //         testRunSuccessRate: { // TestRunSuccessRateSignal
 * //           status: "ENABLED" || "DISABLED",
 * //           weight: Number("int"),
 * //         },
 * //       },
 * //     },
 * //     scoreThresholds: { // ScoreThresholds
 * //       good: Number("int"),
 * //       fair: Number("int"),
 * //     },
 * //     updatedAt: new Date("TIMESTAMP"),
 * //   },
 * // };
 *
 * ```
 *
 * @param PutScoringConfigurationCommandInput - {@link PutScoringConfigurationCommandInput}
 * @returns {@link PutScoringConfigurationCommandOutput}
 * @see {@link PutScoringConfigurationCommandInput} for command's `input` shape.
 * @see {@link PutScoringConfigurationCommandOutput} for command's `response` shape.
 * @see {@link Resiliencehubv2ClientResolvedConfig | config} for Resiliencehubv2Client's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * Access denied — caller lacks required permissions.
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * Internal service error.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * Validation error — invalid input parameters.
 *
 * @throws {@link Resiliencehubv2ServiceException}
 *
 * Base exception class for all service exceptions from Resiliencehubv2 service.
 *
 * @public
 */
export class PutScoringConfigurationCommand extends command<PutScoringConfigurationCommandInput, PutScoringConfigurationCommandOutput>(
  _ep0,
  _mw0,
  "PutScoringConfiguration",
  PutScoringConfiguration$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: PutScoringConfigurationRequest;
      output: PutScoringConfigurationResponse;
    };
    sdk: {
      input: PutScoringConfigurationCommandInput;
      output: PutScoringConfigurationCommandOutput;
    };
  };
}
