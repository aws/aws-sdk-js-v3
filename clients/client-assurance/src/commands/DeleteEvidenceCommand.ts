// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteEvidenceInput, DeleteEvidenceOutput } from "../models/models_0";
import { DeleteEvidence$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteEvidenceCommand}.
 */
export interface DeleteEvidenceCommandInput extends DeleteEvidenceInput {}
/**
 * @public
 *
 * The output of {@link DeleteEvidenceCommand}.
 */
export interface DeleteEvidenceCommandOutput extends DeleteEvidenceOutput, __MetadataBearer {}

/**
 * <p>Removes an evidence item.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, DeleteEvidenceCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, DeleteEvidenceCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // DeleteEvidenceInput
 *   environmentArn: "STRING_VALUE", // required
 *   evidenceId: "STRING_VALUE", // required
 *   project: "STRING_VALUE", // required
 * };
 * const command = new DeleteEvidenceCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DeleteEvidenceCommandInput - {@link DeleteEvidenceCommandInput}
 * @returns {@link DeleteEvidenceCommandOutput}
 * @see {@link DeleteEvidenceCommandInput} for command's `input` shape.
 * @see {@link DeleteEvidenceCommandOutput} for command's `response` shape.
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
 * @example Delete an evidence item
 * ```javascript
 * // Removes the user access review evidence from the payments-prod project.
 * const input = {
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   evidenceId: "assurance://PCI-DSS-user-access-review.pdf",
 *   project: "payments-prod"
 * };
 * const command = new DeleteEvidenceCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class DeleteEvidenceCommand extends command<DeleteEvidenceCommandInput, DeleteEvidenceCommandOutput>(
  _ep0,
  _mw0,
  "DeleteEvidence",
  DeleteEvidence$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteEvidenceInput;
      output: {};
    };
    sdk: {
      input: DeleteEvidenceCommandInput;
      output: DeleteEvidenceCommandOutput;
    };
  };
}
