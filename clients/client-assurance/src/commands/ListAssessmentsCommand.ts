// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListAssessmentsInput, ListAssessmentsOutput } from "../models/models_0";
import { ListAssessments$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListAssessmentsCommand}.
 */
export interface ListAssessmentsCommandInput extends ListAssessmentsInput {}
/**
 * @public
 *
 * The output of {@link ListAssessmentsCommand}.
 */
export interface ListAssessmentsCommandOutput extends ListAssessmentsOutput, __MetadataBearer {}

/**
 * <p>Lists assessments, paginated.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, ListAssessmentsCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, ListAssessmentsCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // ListAssessmentsInput
 *   environmentArn: "STRING_VALUE", // required
 *   project: "STRING_VALUE", // required
 *   filters: [ // AssessmentFilterList
 *     { // AssessmentFilter
 *       name: "framework" || "framework-version" || "control-id" || "assessment-id" || "status", // required
 *       values: [ // FilterValueList // required
 *         "STRING_VALUE",
 *       ],
 *     },
 *   ],
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new ListAssessmentsCommand(input);
 * const response = await client.send(command);
 * // { // ListAssessmentsOutput
 * //   assessments: [ // AssessmentSummaryList // required
 * //     { // AssessmentSummary
 * //       assessmentId: "STRING_VALUE", // required
 * //       framework: "STRING_VALUE", // required
 * //       frameworkVersion: "STRING_VALUE", // required
 * //       controlId: "STRING_VALUE", // required
 * //       project: "STRING_VALUE", // required
 * //       status: "SCHEDULED" || "IN_PROGRESS" || "NEEDS_ATTENTION" || "FINISHED" || "NOT_APPLICABLE" || "ERROR" || "USER_ERROR",
 * //       outcomePercentage: Number("float"),
 * //       createdAt: new Date("TIMESTAMP"), // required
 * //       updatedAt: new Date("TIMESTAMP"),
 * //       trigger: "SCHEDULE" || "DETECTED_CHANGE" || "USER_ACTION",
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListAssessmentsCommandInput - {@link ListAssessmentsCommandInput}
 * @returns {@link ListAssessmentsCommandOutput}
 * @see {@link ListAssessmentsCommandInput} for command's `input` shape.
 * @see {@link ListAssessmentsCommandOutput} for command's `response` shape.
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
 * @example List assessments for a project
 * ```javascript
 * // Lists the PCI-DSS assessments recorded for the payments-prod project.
 * const input = {
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   project: "payments-prod"
 * };
 * const command = new ListAssessmentsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   assessments: [
 *     {
 *       assessmentId: "1773480600000",
 *       controlId: "8.2.1",
 *       createdAt: "2026-03-14T09:30:00Z",
 *       framework: "AWS:PCI-DSS",
 *       frameworkVersion: "4",
 *       outcomePercentage: 75.0,
 *       project: "payments-prod",
 *       status: "NEEDS_ATTENTION",
 *       updatedAt: "2026-03-14T10:15:00Z"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListAssessmentsCommand extends command<ListAssessmentsCommandInput, ListAssessmentsCommandOutput>(
  _ep0,
  _mw0,
  "ListAssessments",
  ListAssessments$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListAssessmentsInput;
      output: ListAssessmentsOutput;
    };
    sdk: {
      input: ListAssessmentsCommandInput;
      output: ListAssessmentsCommandOutput;
    };
  };
}
