// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetAssessmentReportContentInput, GetAssessmentReportContentOutput } from "../models/models_0";
import { GetAssessmentReportContent$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetAssessmentReportContentCommand}.
 */
export interface GetAssessmentReportContentCommandInput extends GetAssessmentReportContentInput {}
/**
 * @public
 *
 * The output of {@link GetAssessmentReportContentCommand}.
 */
export interface GetAssessmentReportContentCommandOutput extends GetAssessmentReportContentOutput, __MetadataBearer {}

/**
 * <p>Returns an assessment report. The export must have the status <code>COMPLETED</code>.</p> <p>A completed report stays available for at least 12 hours after the export starts. If the report is no longer available, start a new export.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, GetAssessmentReportContentCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, GetAssessmentReportContentCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // GetAssessmentReportContentInput
 *   environmentArn: "STRING_VALUE", // required
 *   project: "STRING_VALUE", // required
 *   exportId: "STRING_VALUE", // required
 * };
 * const command = new GetAssessmentReportContentCommand(input);
 * const response = await client.send(command);
 * // { // GetAssessmentReportContentOutput
 * //   content: new Uint8Array(), // required
 * //   contentType: "application/pdf", // required
 * // };
 *
 * ```
 *
 * @param GetAssessmentReportContentCommandInput - {@link GetAssessmentReportContentCommandInput}
 * @returns {@link GetAssessmentReportContentCommandOutput}
 * @see {@link GetAssessmentReportContentCommandInput} for command's `input` shape.
 * @see {@link GetAssessmentReportContentCommandOutput} for command's `response` shape.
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
 * @example Get the content of a finished assessment report
 * ```javascript
 * //
 * const input = {
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   exportId: "a3f29c1d4b5e4a7c8d9e1a2b3c4d5e6f",
 *   project: "payments-prod"
 * };
 * const command = new GetAssessmentReportContentCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   content: "JVBERi0xLjQK",
 *   contentType: "application/pdf"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetAssessmentReportContentCommand extends command<GetAssessmentReportContentCommandInput, GetAssessmentReportContentCommandOutput>(
  _ep0,
  _mw0,
  "GetAssessmentReportContent",
  GetAssessmentReportContent$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetAssessmentReportContentInput;
      output: GetAssessmentReportContentOutput;
    };
    sdk: {
      input: GetAssessmentReportContentCommandInput;
      output: GetAssessmentReportContentCommandOutput;
    };
  };
}
