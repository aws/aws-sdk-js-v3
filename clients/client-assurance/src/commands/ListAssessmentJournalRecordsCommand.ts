// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListAssessmentJournalRecordsInput, ListAssessmentJournalRecordsOutput } from "../models/models_0";
import { ListAssessmentJournalRecords$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListAssessmentJournalRecordsCommand}.
 */
export interface ListAssessmentJournalRecordsCommandInput extends ListAssessmentJournalRecordsInput {}
/**
 * @public
 *
 * The output of {@link ListAssessmentJournalRecordsCommand}.
 */
export interface ListAssessmentJournalRecordsCommandOutput extends ListAssessmentJournalRecordsOutput, __MetadataBearer {}

/**
 * <p>Lists assessment journal records, paginated.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, ListAssessmentJournalRecordsCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, ListAssessmentJournalRecordsCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // ListAssessmentJournalRecordsInput
 *   environmentArn: "STRING_VALUE", // required
 *   project: "STRING_VALUE", // required
 *   framework: "STRING_VALUE", // required
 *   frameworkVersion: "STRING_VALUE", // required
 *   controlId: "STRING_VALUE", // required
 *   assessmentId: "STRING_VALUE", // required
 *   nextToken: "STRING_VALUE",
 *   maxResults: Number("int"),
 * };
 * const command = new ListAssessmentJournalRecordsCommand(input);
 * const response = await client.send(command);
 * // { // ListAssessmentJournalRecordsOutput
 * //   records: [ // AssessmentJournalRecordList // required
 * //     { // AssessmentJournalRecord
 * //       recordId: "STRING_VALUE", // required
 * //       recordType: "phase_start" || "narrative" || "thinking" || "tool_start" || "tool_result" || "executed_scan_plan" || "error",
 * //       phase: "gathering_context" || "evaluating" || "auditor" || "finalising" || "needs_input" || "failed",
 * //       createdAt: new Date("TIMESTAMP"),
 * //       content: "STRING_VALUE",
 * //       invocationId: "STRING_VALUE",
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListAssessmentJournalRecordsCommandInput - {@link ListAssessmentJournalRecordsCommandInput}
 * @returns {@link ListAssessmentJournalRecordsCommandOutput}
 * @see {@link ListAssessmentJournalRecordsCommandInput} for command's `input` shape.
 * @see {@link ListAssessmentJournalRecordsCommandOutput} for command's `response` shape.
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
 * @example List assessment journal records
 * ```javascript
 * // Lists the audit journal records produced during a PCI-DSS assessment run so an auditor can review each phase of the evaluation for the payments-prod project.
 * const input = {
 *   assessmentId: "1773480600000",
 *   controlId: "8.2.1",
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   framework: "AWS:PCI-DSS",
 *   frameworkVersion: "4",
 *   project: "payments-prod"
 * };
 * const command = new ListAssessmentJournalRecordsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   records: [
 *     {
 *       content: `{"type":"conclusion","node":"evaluating","text":"Evaluated the payments-prod cardholder data environment against the control's requirements."}`,
 *       createdAt: "2026-03-14T09:30:00Z",
 *       invocationId: "a1b2c3d4-5678-90ab-cdef-EXAMPLE99999",
 *       phase: "evaluating",
 *       recordId: "00mmq4k4w0k4m2xq",
 *       recordType: "narrative"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListAssessmentJournalRecordsCommand extends command<ListAssessmentJournalRecordsCommandInput, ListAssessmentJournalRecordsCommandOutput>(
  _ep0,
  _mw0,
  "ListAssessmentJournalRecords",
  ListAssessmentJournalRecords$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListAssessmentJournalRecordsInput;
      output: ListAssessmentJournalRecordsOutput;
    };
    sdk: {
      input: ListAssessmentJournalRecordsCommandInput;
      output: ListAssessmentJournalRecordsCommandOutput;
    };
  };
}
