// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetAssessmentReportExportInput, GetAssessmentReportExportOutput } from "../models/models_0";
import { GetAssessmentReportExport$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetAssessmentReportExportCommand}.
 */
export interface GetAssessmentReportExportCommandInput extends GetAssessmentReportExportInput {}
/**
 * @public
 *
 * The output of {@link GetAssessmentReportExportCommand}.
 */
export interface GetAssessmentReportExportCommandOutput extends GetAssessmentReportExportOutput, __MetadataBearer {}

/**
 * <p>Gets the status of an assessment report export.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, GetAssessmentReportExportCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, GetAssessmentReportExportCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // GetAssessmentReportExportInput
 *   environmentArn: "STRING_VALUE", // required
 *   project: "STRING_VALUE", // required
 *   exportId: "STRING_VALUE", // required
 * };
 * const command = new GetAssessmentReportExportCommand(input);
 * const response = await client.send(command);
 * // { // GetAssessmentReportExportOutput
 * //   exportId: "STRING_VALUE", // required
 * //   status: "QUEUED" || "IN_PROGRESS" || "COMPLETED" || "FAILED", // required
 * //   framework: "STRING_VALUE", // required
 * //   frameworkVersion: "STRING_VALUE", // required
 * //   createdAt: new Date("TIMESTAMP"), // required
 * //   updatedAt: new Date("TIMESTAMP"), // required
 * //   controlIds: [ // AssessmentReportControlIdList
 * //     "STRING_VALUE",
 * //   ],
 * //   failureReason: "SYSTEM_ERROR" || "ENCRYPTED_CONTENT_UNREADABLE",
 * //   failureMessage: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param GetAssessmentReportExportCommandInput - {@link GetAssessmentReportExportCommandInput}
 * @returns {@link GetAssessmentReportExportCommandOutput}
 * @see {@link GetAssessmentReportExportCommandInput} for command's `input` shape.
 * @see {@link GetAssessmentReportExportCommandOutput} for command's `response` shape.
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
 * @example Get an assessment report export
 * ```javascript
 * //
 * const input = {
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   exportId: "a3f29c1d4b5e4a7c8d9e1a2b3c4d5e6f",
 *   project: "payments-prod"
 * };
 * const command = new GetAssessmentReportExportCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   controlIds: [
 *     "8.2.1"
 *   ],
 *   createdAt: "2026-03-14T09:30:00Z",
 *   exportId: "a3f29c1d4b5e4a7c8d9e1a2b3c4d5e6f",
 *   framework: "AWS:PCI-DSS",
 *   frameworkVersion: "4",
 *   status: "COMPLETED",
 *   updatedAt: "2026-03-14T09:35:00Z"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetAssessmentReportExportCommand extends command<GetAssessmentReportExportCommandInput, GetAssessmentReportExportCommandOutput>(
  _ep0,
  _mw0,
  "GetAssessmentReportExport",
  GetAssessmentReportExport$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetAssessmentReportExportInput;
      output: GetAssessmentReportExportOutput;
    };
    sdk: {
      input: GetAssessmentReportExportCommandInput;
      output: GetAssessmentReportExportCommandOutput;
    };
  };
}
