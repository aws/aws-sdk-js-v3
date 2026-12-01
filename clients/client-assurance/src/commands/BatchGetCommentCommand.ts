// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { BatchGetCommentInput, BatchGetCommentOutput } from "../models/models_0";
import { BatchGetComment$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link BatchGetCommentCommand}.
 */
export interface BatchGetCommentCommandInput extends BatchGetCommentInput {}
/**
 * @public
 *
 * The output of {@link BatchGetCommentCommand}.
 */
export interface BatchGetCommentCommandOutput extends BatchGetCommentOutput, __MetadataBearer {}

/**
 * <p>Retrieves multiple comments in a single request. Use it instead of calling <code>GetComment</code> for each comment. If the operation can't return a comment, it lists the comment in <code>errors</code> and still succeeds.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, BatchGetCommentCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, BatchGetCommentCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // BatchGetCommentInput
 *   environmentArn: "STRING_VALUE", // required
 *   project: "STRING_VALUE", // required
 *   keys: [ // CommentKeyList // required
 *     { // CommentKey
 *       framework: "STRING_VALUE", // required
 *       frameworkVersion: "STRING_VALUE", // required
 *       controlId: "STRING_VALUE", // required
 *       commentId: "STRING_VALUE", // required
 *     },
 *   ],
 * };
 * const command = new BatchGetCommentCommand(input);
 * const response = await client.send(command);
 * // { // BatchGetCommentOutput
 * //   comments: [ // CommentList // required
 * //     { // Comment
 * //       environment: "STRING_VALUE", // required
 * //       project: "STRING_VALUE", // required
 * //       framework: "STRING_VALUE", // required
 * //       frameworkVersion: "STRING_VALUE", // required
 * //       controlId: "STRING_VALUE", // required
 * //       taskId: "STRING_VALUE",
 * //       commentId: "STRING_VALUE", // required
 * //       content: "STRING_VALUE", // required
 * //       addedBy: "STRING_VALUE",
 * //       createdAt: new Date("TIMESTAMP"),
 * //       updatedAt: new Date("TIMESTAMP"),
 * //     },
 * //   ],
 * //   errors: [ // BatchGetCommentErrorList // required
 * //     { // BatchGetCommentError
 * //       key: { // CommentKey
 * //         framework: "STRING_VALUE", // required
 * //         frameworkVersion: "STRING_VALUE", // required
 * //         controlId: "STRING_VALUE", // required
 * //         commentId: "STRING_VALUE", // required
 * //       },
 * //       code: "STRING_VALUE", // required
 * //       message: "STRING_VALUE", // required
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param BatchGetCommentCommandInput - {@link BatchGetCommentCommandInput}
 * @returns {@link BatchGetCommentCommandOutput}
 * @see {@link BatchGetCommentCommandInput} for command's `input` shape.
 * @see {@link BatchGetCommentCommandOutput} for command's `response` shape.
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
 * @example Batch get comments on a control
 * ```javascript
 * // Retrieves several comments on a control in one request during the PCI DSS review.
 * const input = {
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   keys: [
 *     {
 *       commentId: "1773484200000",
 *       controlId: "8.2.1",
 *       framework: "AWS:PCI-DSS",
 *       frameworkVersion: "4"
 *     }
 *   ],
 *   project: "payments-prod"
 * };
 * const command = new BatchGetCommentCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   comments: [
 *     {
 *       addedBy: "arn:aws:iam::111122223333:role/AssuranceAuditor",
 *       commentId: "1773484200000",
 *       content: "Evidence attached; the Q1 cardholder data environment scan is complete.",
 *       controlId: "8.2.1",
 *       createdAt: "2026-03-14T10:30:00Z",
 *       environment: "a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *       framework: "AWS:PCI-DSS",
 *       frameworkVersion: "4",
 *       project: "payments-prod",
 *       taskId: "a1b2c3d4-5678-90ab-cdef-EXAMPLE66666",
 *       updatedAt: "2026-03-14T11:15:00Z"
 *     }
 *   ],
 *   errors:   []
 * }
 * *\/
 * ```
 *
 * @public
 */
export class BatchGetCommentCommand extends command<BatchGetCommentCommandInput, BatchGetCommentCommandOutput>(
  _ep0,
  _mw0,
  "BatchGetComment",
  BatchGetComment$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: BatchGetCommentInput;
      output: BatchGetCommentOutput;
    };
    sdk: {
      input: BatchGetCommentCommandInput;
      output: BatchGetCommentCommandOutput;
    };
  };
}
