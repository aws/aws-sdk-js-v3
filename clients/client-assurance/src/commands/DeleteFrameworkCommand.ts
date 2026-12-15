// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteFrameworkInput, DeleteFrameworkOutput } from "../models/models_0";
import { DeleteFramework$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteFrameworkCommand}.
 */
export interface DeleteFrameworkCommandInput extends DeleteFrameworkInput {}
/**
 * @public
 *
 * The output of {@link DeleteFrameworkCommand}.
 */
export interface DeleteFrameworkCommandOutput extends DeleteFrameworkOutput, __MetadataBearer {}

/**
 * Deletes a custom framework that you no longer need. You can delete only custom frameworks. Managed frameworks are read-only. Before you
 * delete a framework, you must disable it in every project where it is enabled. Otherwise, you receive a `ConflictException`.
 *
 * A framework in `PENDING` status must be empty (no control groups or controls) before you delete it. Otherwise, you receive a
 * `ConflictException`. When you delete an `ACTIVE` (published) framework, AWS Assurance also deletes its control groups and controls.
 *
 * In every project, AWS Assurance also deletes your data for this framework version:
 *
 * - Assessments and their results
 * - Annotations
 * - Tasks, task history, and comments
 * - Decisions that mark a control or requirement as not applicable, and their justifications
 *
 * Consider this data permanently deleted as soon as the operation succeeds. Your evidence remains available, but it is no longer linked
 * to the framework's controls.
 *
 * To keep an assessment report, export it before you disable the framework. First, call `StartAssessmentReportExport`. Then wait until
 * `GetAssessmentReportExport` reports `COMPLETED`. Finally, get the report with `GetAssessmentReportContent`.
 *
 * The deletion can continue after the operation returns and might take some time. For example, the deletion might take longer while an
 * assessment that uses the framework is still running. Until the deletion completes, creating a framework with the same name and version
 * returns a `ConflictException`.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, DeleteFrameworkCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, DeleteFrameworkCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // DeleteFrameworkInput
 *   environmentArn: "STRING_VALUE", // required
 *   framework: "STRING_VALUE", // required
 *   frameworkVersion: "STRING_VALUE", // required
 * };
 * const command = new DeleteFrameworkCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DeleteFrameworkCommandInput - {@link DeleteFrameworkCommandInput}
 * @returns {@link DeleteFrameworkCommandOutput}
 * @see {@link DeleteFrameworkCommandInput} for command's `input` shape.
 * @see {@link DeleteFrameworkCommandOutput} for command's `response` shape.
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
 * @example Delete a custom framework
 * ```javascript
 * // Deletes a published custom PCI-DSS framework that is no longer enabled for any project, together with its control groups and controls.
 * const input = {
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   framework: "payments-pci-dss",
 *   frameworkVersion: "1.0"
 * };
 * const command = new DeleteFrameworkCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class DeleteFrameworkCommand extends command<DeleteFrameworkCommandInput, DeleteFrameworkCommandOutput>(
  _ep0,
  _mw0,
  "DeleteFramework",
  DeleteFramework$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteFrameworkInput;
      output: {};
    };
    sdk: {
      input: DeleteFrameworkCommandInput;
      output: DeleteFrameworkCommandOutput;
    };
  };
}
