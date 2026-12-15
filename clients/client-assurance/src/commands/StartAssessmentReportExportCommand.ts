// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { StartAssessmentReportExportInput, StartAssessmentReportExportOutput } from "../models/models_0";
import { StartAssessmentReportExport$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link StartAssessmentReportExportCommand}.
 */
export interface StartAssessmentReportExportCommandInput extends StartAssessmentReportExportInput {}
/**
 * @public
 *
 * The output of {@link StartAssessmentReportExportCommand}.
 */
export interface StartAssessmentReportExportCommandOutput extends StartAssessmentReportExportOutput, __MetadataBearer {}

/**
 * Starts preparing an assessment report for a framework in a project. To check progress, call `GetAssessmentReportExport` until the
 * export status is `COMPLETED`. Then call `GetAssessmentReportContent` to get the report.
 *
 * If an export for the same scope is already in progress, this operation returns the identifier of that export instead of starting a new
 * one.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, StartAssessmentReportExportCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, StartAssessmentReportExportCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // StartAssessmentReportExportInput
 *   environmentArn: "STRING_VALUE", // required
 *   project: "STRING_VALUE", // required
 *   framework: "STRING_VALUE", // required
 *   frameworkVersion: "STRING_VALUE", // required
 *   controlIds: [ // AssessmentReportControlIdList
 *     "STRING_VALUE",
 *   ],
 * };
 * const command = new StartAssessmentReportExportCommand(input);
 * const response = await client.send(command);
 * // { // StartAssessmentReportExportOutput
 * //   exportId: "STRING_VALUE", // required
 * // };
 *
 * ```
 *
 * @param StartAssessmentReportExportCommandInput - {@link StartAssessmentReportExportCommandInput}
 * @returns {@link StartAssessmentReportExportCommandOutput}
 * @see {@link StartAssessmentReportExportCommandInput} for command's `input` shape.
 * @see {@link StartAssessmentReportExportCommandOutput} for command's `response` shape.
 * @see {@link AssuranceClientResolvedConfig | config} for AssuranceClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You do not have sufficient access to perform this action. This error occurs when the request is unauthenticated, or is authenticated
 * but lacks permission to invoke the operation.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * A conflict occurred (for example, resource already exists).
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
 * @example Start an assessment report export
 * ```javascript
 * //
 * const input = {
 *   controlIds: [
 *     "8.2.1"
 *   ],
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   framework: "AWS:PCI-DSS",
 *   frameworkVersion: "4",
 *   project: "payments-prod"
 * };
 * const command = new StartAssessmentReportExportCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   exportId: "a3f29c1d4b5e4a7c8d9e1a2b3c4d5e6f"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class StartAssessmentReportExportCommand extends command<StartAssessmentReportExportCommandInput, StartAssessmentReportExportCommandOutput>(
  _ep0,
  _mw0,
  "StartAssessmentReportExport",
  StartAssessmentReportExport$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: StartAssessmentReportExportInput;
      output: StartAssessmentReportExportOutput;
    };
    sdk: {
      input: StartAssessmentReportExportCommandInput;
      output: StartAssessmentReportExportCommandOutput;
    };
  };
}
