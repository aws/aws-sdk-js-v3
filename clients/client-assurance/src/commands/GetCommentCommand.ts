// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetCommentInput, GetCommentOutput } from "../models/models_0";
import { GetComment$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetCommentCommand}.
 */
export interface GetCommentCommandInput extends GetCommentInput {}
/**
 * @public
 *
 * The output of {@link GetCommentCommand}.
 */
export interface GetCommentCommandOutput extends GetCommentOutput, __MetadataBearer {}

/**
 * <p>Retrieves a specific comment by its identifying fields.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, GetCommentCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, GetCommentCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // GetCommentInput
 *   environmentArn: "STRING_VALUE", // required
 *   project: "STRING_VALUE", // required
 *   framework: "STRING_VALUE", // required
 *   frameworkVersion: "STRING_VALUE", // required
 *   controlId: "STRING_VALUE", // required
 *   commentId: "STRING_VALUE", // required
 * };
 * const command = new GetCommentCommand(input);
 * const response = await client.send(command);
 * // { // GetCommentOutput
 * //   comment: { // Comment
 * //     environment: "STRING_VALUE", // required
 * //     project: "STRING_VALUE", // required
 * //     framework: "STRING_VALUE", // required
 * //     frameworkVersion: "STRING_VALUE", // required
 * //     controlId: "STRING_VALUE", // required
 * //     taskId: "STRING_VALUE",
 * //     commentId: "STRING_VALUE", // required
 * //     content: "STRING_VALUE", // required
 * //     addedBy: "STRING_VALUE",
 * //     createdAt: new Date("TIMESTAMP"),
 * //     updatedAt: new Date("TIMESTAMP"),
 * //   },
 * // };
 *
 * ```
 *
 * @param GetCommentCommandInput - {@link GetCommentCommandInput}
 * @returns {@link GetCommentCommandOutput}
 * @see {@link GetCommentCommandInput} for command's `input` shape.
 * @see {@link GetCommentCommandOutput} for command's `response` shape.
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
 * @example Get a comment on a control
 * ```javascript
 * // Retrieves a single comment on a control in the payments-prod PCI DSS assessment.
 * const input = {
 *   commentId: "1773484200000",
 *   controlId: "8.2.1",
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   framework: "AWS:PCI-DSS",
 *   frameworkVersion: "4",
 *   project: "payments-prod"
 * };
 * const command = new GetCommentCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   comment: {
 *     addedBy: "arn:aws:iam::111122223333:role/AssuranceAuditor",
 *     commentId: "1773484200000",
 *     content: "Evidence attached; the Q1 cardholder data environment scan is complete.",
 *     controlId: "8.2.1",
 *     createdAt: "2026-03-14T10:30:00Z",
 *     environment: "a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *     framework: "AWS:PCI-DSS",
 *     frameworkVersion: "4",
 *     project: "payments-prod",
 *     taskId: "a1b2c3d4-5678-90ab-cdef-EXAMPLE66666",
 *     updatedAt: "2026-03-14T11:15:00Z"
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetCommentCommand extends command<GetCommentCommandInput, GetCommentCommandOutput>(
  _ep0,
  _mw0,
  "GetComment",
  GetComment$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetCommentInput;
      output: GetCommentOutput;
    };
    sdk: {
      input: GetCommentCommandInput;
      output: GetCommentCommandOutput;
    };
  };
}
