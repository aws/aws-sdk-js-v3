// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateEvidenceInput, UpdateEvidenceOutput } from "../models/models_0";
import { UpdateEvidence$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateEvidenceCommand}.
 */
export interface UpdateEvidenceCommandInput extends UpdateEvidenceInput {}
/**
 * @public
 *
 * The output of {@link UpdateEvidenceCommand}.
 */
export interface UpdateEvidenceCommandOutput extends UpdateEvidenceOutput, __MetadataBearer {}

/**
 * Updates evidence metadata and manages control links (add or remove) and re-analysis without creating a new evidence version.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, UpdateEvidenceCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, UpdateEvidenceCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // UpdateEvidenceInput
 *   environmentArn: "STRING_VALUE", // required
 *   project: "STRING_VALUE", // required
 *   evidenceId: "STRING_VALUE", // required
 *   title: "STRING_VALUE",
 *   description: "STRING_VALUE",
 *   addControlReferenceLinks: [ // ControlReferenceList
 *     { // ControlReference
 *       framework: "STRING_VALUE", // required
 *       frameworkVersion: "STRING_VALUE", // required
 *       controlId: "STRING_VALUE", // required
 *     },
 *   ],
 *   removeControlReferenceLinks: [
 *     {
 *       framework: "STRING_VALUE", // required
 *       frameworkVersion: "STRING_VALUE", // required
 *       controlId: "STRING_VALUE", // required
 *     },
 *   ],
 *   linkMode: "AUTO" || "MANUAL" || "DISABLED",
 * };
 * const command = new UpdateEvidenceCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param UpdateEvidenceCommandInput - {@link UpdateEvidenceCommandInput}
 * @returns {@link UpdateEvidenceCommandOutput}
 * @see {@link UpdateEvidenceCommandInput} for command's `input` shape.
 * @see {@link UpdateEvidenceCommandOutput} for command's `response` shape.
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
 * @example Link evidence to a control
 * ```javascript
 * // Links the user access review evidence to a PCI-DSS control in the payments-prod project.
 * const input = {
 *   addControlReferenceLinks: [
 *     {
 *       controlId: "8.2.1",
 *       framework: "AWS:PCI-DSS",
 *       frameworkVersion: "4"
 *     }
 *   ],
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   evidenceId: "assurance://PCI-DSS-user-access-review.pdf",
 *   project: "payments-prod"
 * };
 * const command = new UpdateEvidenceCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class UpdateEvidenceCommand extends command<UpdateEvidenceCommandInput, UpdateEvidenceCommandOutput>(
  _ep0,
  _mw0,
  "UpdateEvidence",
  UpdateEvidence$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateEvidenceInput;
      output: {};
    };
    sdk: {
      input: UpdateEvidenceCommandInput;
      output: UpdateEvidenceCommandOutput;
    };
  };
}
