// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListTaskHistoryInput, ListTaskHistoryOutput } from "../models/models_0";
import { ListTaskHistory$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListTaskHistoryCommand}.
 */
export interface ListTaskHistoryCommandInput extends ListTaskHistoryInput {}
/**
 * @public
 *
 * The output of {@link ListTaskHistoryCommand}.
 */
export interface ListTaskHistoryCommandOutput extends ListTaskHistoryOutput, __MetadataBearer {}

/**
 * <p>Lists task history across assessments for a given task, ordered by most recent first.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, ListTaskHistoryCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, ListTaskHistoryCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // ListTaskHistoryInput
 *   environmentArn: "STRING_VALUE", // required
 *   project: "STRING_VALUE", // required
 *   framework: "STRING_VALUE", // required
 *   frameworkVersion: "STRING_VALUE", // required
 *   controlId: "STRING_VALUE", // required
 *   taskId: "STRING_VALUE", // required
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new ListTaskHistoryCommand(input);
 * const response = await client.send(command);
 * // { // ListTaskHistoryOutput
 * //   history: [ // TaskHistoryEntryList // required
 * //     { // TaskHistoryEntry
 * //       comment: "STRING_VALUE", // required
 * //       modifiedBy: "STRING_VALUE", // required
 * //       updatedAt: new Date("TIMESTAMP"), // required
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListTaskHistoryCommandInput - {@link ListTaskHistoryCommandInput}
 * @returns {@link ListTaskHistoryCommandOutput}
 * @see {@link ListTaskHistoryCommandInput} for command's `input` shape.
 * @see {@link ListTaskHistoryCommandOutput} for command's `response` shape.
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
 * @example List a task's history
 * ```javascript
 * // Lists the history of the unique-user-ID task to show how it progressed across the payments-prod PCI-DSS assessments.
 * const input = {
 *   controlId: "8.2.1",
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   framework: "AWS:PCI-DSS",
 *   frameworkVersion: "4",
 *   project: "payments-prod",
 *   taskId: "a1b2c3d4-5678-90ab-cdef-EXAMPLE66666"
 * };
 * const command = new ListTaskHistoryCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   history: [
 *     {
 *       comment: "Updated fields: status",
 *       modifiedBy: "Customer",
 *       updatedAt: "2026-03-15T14:45:00Z"
 *     },
 *     {
 *       comment: "Created task: Assign unique user IDs for payments-prod database access",
 *       modifiedBy: "Assessment 1773480600000",
 *       updatedAt: "2026-03-14T09:30:00Z"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListTaskHistoryCommand extends command<ListTaskHistoryCommandInput, ListTaskHistoryCommandOutput>(
  _ep0,
  _mw0,
  "ListTaskHistory",
  ListTaskHistory$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListTaskHistoryInput;
      output: ListTaskHistoryOutput;
    };
    sdk: {
      input: ListTaskHistoryCommandInput;
      output: ListTaskHistoryCommandOutput;
    };
  };
}
