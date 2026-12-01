// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateCommentInput, CreateCommentOutput } from "../models/models_0";
import { CreateComment$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateCommentCommand}.
 */
export interface CreateCommentCommandInput extends CreateCommentInput {}
/**
 * @public
 *
 * The output of {@link CreateCommentCommand}.
 */
export interface CreateCommentCommandOutput extends CreateCommentOutput, __MetadataBearer {}

/**
 * <p>Adds a new comment to a specific control.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, CreateCommentCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, CreateCommentCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // CreateCommentInput
 *   environmentArn: "STRING_VALUE", // required
 *   project: "STRING_VALUE", // required
 *   framework: "STRING_VALUE", // required
 *   frameworkVersion: "STRING_VALUE", // required
 *   controlId: "STRING_VALUE", // required
 *   taskId: "STRING_VALUE",
 *   content: "STRING_VALUE",
 * };
 * const command = new CreateCommentCommand(input);
 * const response = await client.send(command);
 * // { // CreateCommentOutput
 * //   commentId: "STRING_VALUE", // required
 * // };
 *
 * ```
 *
 * @param CreateCommentCommandInput - {@link CreateCommentCommandInput}
 * @returns {@link CreateCommentCommandOutput}
 * @see {@link CreateCommentCommandInput} for command's `input` shape.
 * @see {@link CreateCommentCommandOutput} for command's `response` shape.
 * @see {@link AssuranceClientResolvedConfig | config} for AssuranceClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient access to perform this action. This error occurs when the request is unauthenticated, or is authenticated but lacks permission to invoke the operation.</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>A conflict occurred (for example, resource already exists).</p>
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
 * @example Add a comment to a control
 * ```javascript
 * // Adds a reviewer note to a control in the payments-prod project's PCI DSS assessment.
 * const input = {
 *   content: "Attach the Q1 cardholder data environment scan as evidence for this control.",
 *   controlId: "8.2.1",
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   framework: "AWS:PCI-DSS",
 *   frameworkVersion: "4",
 *   project: "payments-prod",
 *   taskId: "a1b2c3d4-5678-90ab-cdef-EXAMPLE66666"
 * };
 * const command = new CreateCommentCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   commentId: "1773484200000"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class CreateCommentCommand extends command<CreateCommentCommandInput, CreateCommentCommandOutput>(
  _ep0,
  _mw0,
  "CreateComment",
  CreateComment$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateCommentInput;
      output: CreateCommentOutput;
    };
    sdk: {
      input: CreateCommentCommandInput;
      output: CreateCommentCommandOutput;
    };
  };
}
