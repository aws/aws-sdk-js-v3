// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListAssessmentOutcomesInput, ListAssessmentOutcomesOutput } from "../models/models_0";
import { ListAssessmentOutcomes$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListAssessmentOutcomesCommand}.
 */
export interface ListAssessmentOutcomesCommandInput extends ListAssessmentOutcomesInput {}
/**
 * @public
 *
 * The output of {@link ListAssessmentOutcomesCommand}.
 */
export interface ListAssessmentOutcomesCommandOutput extends ListAssessmentOutcomesOutput, __MetadataBearer {}

/**
 * Returns the compliance score of a framework in a project over a time range. You can narrow the score to one control, one resource, or
 * one control on one resource. You can also get one score per control for a resource.
 *
 * The operation returns either the current score or a history of scores, depending on whether you specify a time range.
 *
 * - Current score. If you don't specify `startTime` or `endTime`, and you use the default `LAST` statistic, the operation returns the
 *   most recent score as a single data point. Its `timestamp` is the time of the assessment that produced the score. This option isn't
 *   available when you get one score per control.
 * - History. If you specify `startTime`, `endTime`, or both, or you specify the `MAX`, `MIN`, or `AVG` statistic, the operation divides
 *   the time range into buckets of one hour or one day (set by `period`). It returns one data point for each bucket that has a score,
 *   newest first. Buckets with no score are left out, so match each data point to its bucket by `timestamp`.
 *
 * Specify times in UTC. The time range includes `startTime` and excludes `endTime`.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, ListAssessmentOutcomesCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, ListAssessmentOutcomesCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // ListAssessmentOutcomesInput
 *   environmentArn: "STRING_VALUE", // required
 *   project: "STRING_VALUE", // required
 *   framework: "STRING_VALUE", // required
 *   frameworkVersion: "STRING_VALUE", // required
 *   controlId: "STRING_VALUE",
 *   resourceIdentifier: "STRING_VALUE",
 *   aggregationLevel: "FRAMEWORK" || "CONTROL",
 *   startTime: new Date("TIMESTAMP"),
 *   endTime: new Date("TIMESTAMP"),
 *   period: "ONE_HOUR" || "ONE_DAY",
 *   statistic: "LAST" || "MAX" || "MIN" || "AVG",
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new ListAssessmentOutcomesCommand(input);
 * const response = await client.send(command);
 * // { // ListAssessmentOutcomesOutput
 * //   assessmentOutcomes: [ // AssessmentOutcomeDataPointList // required
 * //     { // AssessmentOutcomeDataPoint
 * //       timestamp: new Date("TIMESTAMP"), // required
 * //       outcomes: [ // AssessmentOutcomeEntryList // required
 * //         { // AssessmentOutcomeEntry
 * //           controlId: "STRING_VALUE",
 * //           outcomePercentage: Number("float"),
 * //         },
 * //       ],
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListAssessmentOutcomesCommandInput - {@link ListAssessmentOutcomesCommandInput}
 * @returns {@link ListAssessmentOutcomesCommandOutput}
 * @see {@link ListAssessmentOutcomesCommandInput} for command's `input` shape.
 * @see {@link ListAssessmentOutcomesCommandOutput} for command's `response` shape.
 * @see {@link AssuranceClientResolvedConfig | config} for AssuranceClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You do not have sufficient access to perform this action. This error occurs when the request is unauthenticated, or is authenticated
 * but lacks permission to invoke the operation.
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * An internal server error occurred.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The requested resource was not found.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The request was throttled.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The request failed validation.
 *
 * @throws {@link AssuranceServiceException}
 *
 * Base exception class for all service exceptions from Assurance service.
 *
 * @example Daily score history for one control on one S3 bucket
 * ```javascript
 * // Lists how a PCI DSS control has scored a payments bucket day by day, so the team can see whether a remediation took effect.
 * const input = {
 *   controlId: "8.2.1",
 *   endTime: "2026-03-15T00:00:00Z",
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   framework: "AWS:PCI-DSS",
 *   frameworkVersion: "4",
 *   period: "ONE_DAY",
 *   project: "payments-prod",
 *   resourceIdentifier: "arn:aws:s3:::payments-prod-transaction-logs",
 *   startTime: "2026-03-12T00:00:00Z",
 *   statistic: "LAST"
 * };
 * const command = new ListAssessmentOutcomesCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   assessmentOutcomes: [
 *     {
 *       outcomes: [
 *         {
 *           outcomePercentage: 100.0
 *         }
 *       ],
 *       timestamp: "2026-03-14T00:00:00Z"
 *     },
 *     {
 *       outcomes: [
 *         {
 *           outcomePercentage: 50.0
 *         }
 *       ],
 *       timestamp: "2026-03-13T00:00:00Z"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @example The current score for a project, with no window named
 * ```javascript
 * // Reads the score the most recent assessment produced, for a dashboard tile that shows where the project stands now.
 * const input = {
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   framework: "AWS:PCI-DSS",
 *   frameworkVersion: "4",
 *   project: "payments-prod"
 * };
 * const command = new ListAssessmentOutcomesCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   assessmentOutcomes: [
 *     {
 *       outcomes: [
 *         {
 *           outcomePercentage: 100.0
 *         }
 *       ],
 *       timestamp: "2026-03-14T18:22:05Z"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListAssessmentOutcomesCommand extends command<ListAssessmentOutcomesCommandInput, ListAssessmentOutcomesCommandOutput>(
  _ep0,
  _mw0,
  "ListAssessmentOutcomes",
  ListAssessmentOutcomes$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListAssessmentOutcomesInput;
      output: ListAssessmentOutcomesOutput;
    };
    sdk: {
      input: ListAssessmentOutcomesCommandInput;
      output: ListAssessmentOutcomesCommandOutput;
    };
  };
}
