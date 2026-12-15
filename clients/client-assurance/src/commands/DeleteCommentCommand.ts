// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteCommentInput, DeleteCommentOutput } from "../models/models_0";
import { DeleteComment$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteCommentCommand}.
 */
export interface DeleteCommentCommandInput extends DeleteCommentInput {}
/**
 * @public
 *
 * The output of {@link DeleteCommentCommand}.
 */
export interface DeleteCommentCommandOutput extends DeleteCommentOutput, __MetadataBearer {}

/**
 * <p>Deletes a specific comment by its identifying fields.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, DeleteCommentCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, DeleteCommentCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // DeleteCommentInput
 *   environmentArn: "STRING_VALUE", // required
 *   project: "STRING_VALUE", // required
 *   framework: "STRING_VALUE", // required
 *   frameworkVersion: "STRING_VALUE", // required
 *   controlId: "STRING_VALUE", // required
 *   commentId: "STRING_VALUE", // required
 * };
 * const command = new DeleteCommentCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DeleteCommentCommandInput - {@link DeleteCommentCommandInput}
 * @returns {@link DeleteCommentCommandOutput}
 * @see {@link DeleteCommentCommandInput} for command's `input` shape.
 * @see {@link DeleteCommentCommandOutput} for command's `response` shape.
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
 * @example Delete a comment from a control
 * ```javascript
 * // Removes a comment from a control once its review note is no longer needed.
 * const input = {
 *   commentId: "1773484200000",
 *   controlId: "8.2.1",
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   framework: "AWS:PCI-DSS",
 *   frameworkVersion: "4",
 *   project: "payments-prod"
 * };
 * const command = new DeleteCommentCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class DeleteCommentCommand extends command<DeleteCommentCommandInput, DeleteCommentCommandOutput>(
  _ep0,
  _mw0,
  "DeleteComment",
  DeleteComment$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteCommentInput;
      output: {};
    };
    sdk: {
      input: DeleteCommentCommandInput;
      output: DeleteCommentCommandOutput;
    };
  };
}
