// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetScoringConfigurationRequest, GetScoringConfigurationResponse } from "../models/models_0";
import { GetScoringConfiguration$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetScoringConfigurationCommand}.
 */
export interface GetScoringConfigurationCommandInput extends GetScoringConfigurationRequest {}
/**
 * @public
 *
 * The output of {@link GetScoringConfigurationCommand}.
 */
export interface GetScoringConfigurationCommandOutput extends GetScoringConfigurationResponse, __MetadataBearer {}

/**
 * <p>Retrieves the active resilience scoring configuration for your account.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { Resiliencehubv2Client, GetScoringConfigurationCommand } from "@aws-sdk/client-resiliencehubv2"; // ES Modules import
 * // const { Resiliencehubv2Client, GetScoringConfigurationCommand } = require("@aws-sdk/client-resiliencehubv2"); // CommonJS import
 * // import type { Resiliencehubv2ClientConfig } from "@aws-sdk/client-resiliencehubv2";
 * const config = {}; // type is Resiliencehubv2ClientConfig
 * const client = new Resiliencehubv2Client(config);
 * const input = {};
 * const command = new GetScoringConfigurationCommand(input);
 * const response = await client.send(command);
 * // { // GetScoringConfigurationResponse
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
 * @param GetScoringConfigurationCommandInput - {@link GetScoringConfigurationCommandInput}
 * @returns {@link GetScoringConfigurationCommandOutput}
 * @see {@link GetScoringConfigurationCommandInput} for command's `input` shape.
 * @see {@link GetScoringConfigurationCommandOutput} for command's `response` shape.
 * @see {@link Resiliencehubv2ClientResolvedConfig | config} for Resiliencehubv2Client's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>Access denied — caller lacks required permissions.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>Internal service error.</p>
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
export class GetScoringConfigurationCommand extends command<GetScoringConfigurationCommandInput, GetScoringConfigurationCommandOutput>(
  _ep0,
  _mw0,
  "GetScoringConfiguration",
  GetScoringConfiguration$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: {};
      output: GetScoringConfigurationResponse;
    };
    sdk: {
      input: GetScoringConfigurationCommandInput;
      output: GetScoringConfigurationCommandOutput;
    };
  };
}
