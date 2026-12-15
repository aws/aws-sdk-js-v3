// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateCommentInput, UpdateCommentOutput } from "../models/models_0";
import { UpdateComment$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateCommentCommand}.
 */
export interface UpdateCommentCommandInput extends UpdateCommentInput {}
/**
 * @public
 *
 * The output of {@link UpdateCommentCommand}.
 */
export interface UpdateCommentCommandOutput extends UpdateCommentOutput, __MetadataBearer {}

/**
 * Modifies the content of an existing comment.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, UpdateCommentCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, UpdateCommentCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // UpdateCommentInput
 *   environmentArn: "STRING_VALUE", // required
 *   project: "STRING_VALUE", // required
 *   framework: "STRING_VALUE", // required
 *   frameworkVersion: "STRING_VALUE", // required
 *   controlId: "STRING_VALUE", // required
 *   commentId: "STRING_VALUE", // required
 *   content: "STRING_VALUE",
 * };
 * const command = new UpdateCommentCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param UpdateCommentCommandInput - {@link UpdateCommentCommandInput}
 * @returns {@link UpdateCommentCommandOutput}
 * @see {@link UpdateCommentCommandInput} for command's `input` shape.
 * @see {@link UpdateCommentCommandOutput} for command's `response` shape.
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
 * @example Update a comment on a control
 * ```javascript
 * // Revises an existing reviewer note on a control after the requested evidence is attached.
 * const input = {
 *   commentId: "1773484200000",
 *   content: "Evidence attached; the Q1 cardholder data environment scan is complete.",
 *   controlId: "8.2.1",
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   framework: "AWS:PCI-DSS",
 *   frameworkVersion: "4",
 *   project: "payments-prod"
 * };
 * const command = new UpdateCommentCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class UpdateCommentCommand extends command<UpdateCommentCommandInput, UpdateCommentCommandOutput>(
  _ep0,
  _mw0,
  "UpdateComment",
  UpdateComment$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateCommentInput;
      output: {};
    };
    sdk: {
      input: UpdateCommentCommandInput;
      output: UpdateCommentCommandOutput;
    };
  };
}
