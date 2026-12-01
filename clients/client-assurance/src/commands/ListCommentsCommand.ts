// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListCommentsInput, ListCommentsOutput } from "../models/models_0";
import { ListComments$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListCommentsCommand}.
 */
export interface ListCommentsCommandInput extends ListCommentsInput {}
/**
 * @public
 *
 * The output of {@link ListCommentsCommand}.
 */
export interface ListCommentsCommandOutput extends ListCommentsOutput, __MetadataBearer {}

/**
 * <p>Lists the comments on a specific control, optionally narrowed to a task.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, ListCommentsCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, ListCommentsCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // ListCommentsInput
 *   environmentArn: "STRING_VALUE", // required
 *   project: "STRING_VALUE", // required
 *   framework: "STRING_VALUE", // required
 *   frameworkVersion: "STRING_VALUE", // required
 *   controlId: "STRING_VALUE", // required
 *   filters: [ // CommentFilterList
 *     { // CommentFilter
 *       name: "task-id", // required
 *       values: [ // FilterValueList // required
 *         "STRING_VALUE",
 *       ],
 *     },
 *   ],
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new ListCommentsCommand(input);
 * const response = await client.send(command);
 * // { // ListCommentsOutput
 * //   comments: [ // CommentSummaryList // required
 * //     { // CommentSummary
 * //       environment: "STRING_VALUE", // required
 * //       project: "STRING_VALUE", // required
 * //       framework: "STRING_VALUE", // required
 * //       frameworkVersion: "STRING_VALUE", // required
 * //       controlId: "STRING_VALUE", // required
 * //       taskId: "STRING_VALUE",
 * //       commentId: "STRING_VALUE", // required
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListCommentsCommandInput - {@link ListCommentsCommandInput}
 * @returns {@link ListCommentsCommandOutput}
 * @see {@link ListCommentsCommandInput} for command's `input` shape.
 * @see {@link ListCommentsCommandOutput} for command's `response` shape.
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
 * @example List comments on a control
 * ```javascript
 * // Lists the comments on a control, narrowed to a specific task in the PCI DSS assessment.
 * const input = {
 *   controlId: "8.2.1",
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   filters: [
 *     {
 *       name: "task-id",
 *       values: [
 *         "a1b2c3d4-5678-90ab-cdef-EXAMPLE66666"
 *       ]
 *     }
 *   ],
 *   framework: "AWS:PCI-DSS",
 *   frameworkVersion: "4",
 *   project: "payments-prod"
 * };
 * const command = new ListCommentsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   comments: [
 *     {
 *       commentId: "1773484200000",
 *       controlId: "8.2.1",
 *       environment: "a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *       framework: "AWS:PCI-DSS",
 *       frameworkVersion: "4",
 *       project: "payments-prod",
 *       taskId: "a1b2c3d4-5678-90ab-cdef-EXAMPLE66666"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListCommentsCommand extends command<ListCommentsCommandInput, ListCommentsCommandOutput>(
  _ep0,
  _mw0,
  "ListComments",
  ListComments$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListCommentsInput;
      output: ListCommentsOutput;
    };
    sdk: {
      input: ListCommentsCommandInput;
      output: ListCommentsCommandOutput;
    };
  };
}
