// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetAssessmentInput, GetAssessmentOutput } from "../models/models_0";
import { GetAssessment$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetAssessmentCommand}.
 */
export interface GetAssessmentCommandInput extends GetAssessmentInput {}
/**
 * @public
 *
 * The output of {@link GetAssessmentCommand}.
 */
export interface GetAssessmentCommandOutput extends GetAssessmentOutput, __MetadataBearer {}

/**
 * <p>Retrieves a single assessment.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, GetAssessmentCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, GetAssessmentCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // GetAssessmentInput
 *   environmentArn: "STRING_VALUE", // required
 *   framework: "STRING_VALUE", // required
 *   frameworkVersion: "STRING_VALUE", // required
 *   controlId: "STRING_VALUE", // required
 *   project: "STRING_VALUE", // required
 *   assessmentId: "STRING_VALUE", // required
 * };
 * const command = new GetAssessmentCommand(input);
 * const response = await client.send(command);
 * // { // GetAssessmentOutput
 * //   assessmentId: "STRING_VALUE", // required
 * //   environment: "STRING_VALUE", // required
 * //   framework: "STRING_VALUE", // required
 * //   frameworkVersion: "STRING_VALUE", // required
 * //   controlId: "STRING_VALUE", // required
 * //   project: "STRING_VALUE", // required
 * //   status: "SCHEDULED" || "IN_PROGRESS" || "NEEDS_ATTENTION" || "FINISHED" || "NOT_APPLICABLE" || "ERROR" || "USER_ERROR", // required
 * //   result: "STRING_VALUE",
 * //   outcomePercentage: Number("float"),
 * //   context: "STRING_VALUE",
 * //   createdAt: new Date("TIMESTAMP"), // required
 * //   updatedAt: new Date("TIMESTAMP"), // required
 * //   organizationSummary: { // OrganizationSummary
 * //     totalAccounts: Number("int"),
 * //     evaluatedAccounts: Number("int"),
 * //     passedCount: Number("int"),
 * //     failedCount: Number("int"),
 * //     partiallyPassedCount: Number("int"),
 * //     notApplicableCount: Number("int"),
 * //     failedRunCount: Number("int"),
 * //     lowestScoringAccounts: [ // AccountOutcomeList
 * //       { // AccountOutcome
 * //         accountId: "STRING_VALUE",
 * //         outcomePercentage: Number("float"),
 * //         findingsSummary: "STRING_VALUE",
 * //       },
 * //     ],
 * //   },
 * //   trigger: "SCHEDULE" || "DETECTED_CHANGE" || "USER_ACTION",
 * // };
 *
 * ```
 *
 * @param GetAssessmentCommandInput - {@link GetAssessmentCommandInput}
 * @returns {@link GetAssessmentCommandOutput}
 * @see {@link GetAssessmentCommandInput} for command's `input` shape.
 * @see {@link GetAssessmentCommandOutput} for command's `response` shape.
 * @see {@link AssuranceClientResolvedConfig | config} for AssuranceClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient access to perform this action. This error occurs when the request is unauthenticated, or is authenticated but lacks permission to invoke the operation.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>An internal server error occurred.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The requested resource was not found.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was throttled.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The request failed validation.</p>
 *
 * @throws {@link AssuranceServiceException}
 * <p>Base exception class for all service exceptions from Assurance service.</p>
 *
 *
 * @example Get an assessment
 * ```javascript
 * // Retrieves the current status and score of a PCI-DSS assessment in the payments-prod project.
 * const input = {
 *   assessmentId: "1773480600000",
 *   controlId: "8.2.1",
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   framework: "AWS:PCI-DSS",
 *   frameworkVersion: "4",
 *   project: "payments-prod"
 * };
 * const command = new GetAssessmentCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   assessmentId: "1773480600000",
 *   controlId: "8.2.1",
 *   createdAt: "2026-03-14T09:30:00Z",
 *   environment: "a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   framework: "AWS:PCI-DSS",
 *   frameworkVersion: "4",
 *   outcomePercentage: 75.0,
 *   project: "payments-prod",
 *   result: "1 of 2 requirements met, 1 partially met; one open remediation task remains.",
 *   status: "NEEDS_ATTENTION",
 *   updatedAt: "2026-03-14T10:15:00Z"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetAssessmentCommand extends command<GetAssessmentCommandInput, GetAssessmentCommandOutput>(
  _ep0,
  _mw0,
  "GetAssessment",
  GetAssessment$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetAssessmentInput;
      output: GetAssessmentOutput;
    };
    sdk: {
      input: GetAssessmentCommandInput;
      output: GetAssessmentCommandOutput;
    };
  };
}
