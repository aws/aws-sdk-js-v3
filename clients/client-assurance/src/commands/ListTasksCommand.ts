// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListTasksInput, ListTasksOutput } from "../models/models_0";
import { ListTasks$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListTasksCommand}.
 */
export interface ListTasksCommandInput extends ListTasksInput {}
/**
 * @public
 *
 * The output of {@link ListTasksCommand}.
 */
export interface ListTasksCommandOutput extends ListTasksOutput, __MetadataBearer {}

/**
 * <p>Lists all tasks within a governance environment.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, ListTasksCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, ListTasksCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // ListTasksInput
 *   environmentArn: "STRING_VALUE", // required
 *   project: "STRING_VALUE", // required
 *   filters: [ // TaskFilterList
 *     { // TaskFilter
 *       name: "framework" || "framework-version" || "control-id" || "task-id" || "status" || "priority" || "assessment-id", // required
 *       values: [ // FilterValueList // required
 *         "STRING_VALUE",
 *       ],
 *     },
 *   ],
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new ListTasksCommand(input);
 * const response = await client.send(command);
 * // { // ListTasksOutput
 * //   tasks: [ // TaskSummaryList // required
 * //     { // TaskSummary
 * //       environment: "STRING_VALUE", // required
 * //       project: "STRING_VALUE", // required
 * //       framework: "STRING_VALUE", // required
 * //       frameworkVersion: "STRING_VALUE", // required
 * //       controlId: "STRING_VALUE", // required
 * //       taskId: "STRING_VALUE", // required
 * //       title: "STRING_VALUE", // required
 * //       status: "OPEN" || "PENDING" || "COMPLETED" || "CANCELLED", // required
 * //       createdBy: "STRING_VALUE",
 * //       assessmentId: "STRING_VALUE",
 * //       dueAt: new Date("TIMESTAMP"),
 * //       priority: "HIGH" || "MEDIUM" || "LOW",
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListTasksCommandInput - {@link ListTasksCommandInput}
 * @returns {@link ListTasksCommandOutput}
 * @see {@link ListTasksCommandInput} for command's `input` shape.
 * @see {@link ListTasksCommandOutput} for command's `response` shape.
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
 * @example List open tasks in a project
 * ```javascript
 * // Lists the open tasks in the payments-prod project so the team can see the remaining PCI-DSS remediation work.
 * const input = {
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   filters: [
 *     {
 *       name: "status",
 *       values: [
 *         "OPEN"
 *       ]
 *     }
 *   ],
 *   maxResults: 20,
 *   project: "payments-prod"
 * };
 * const command = new ListTasksCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   tasks: [
 *     {
 *       controlId: "8.2.1",
 *       createdBy: "Assurance",
 *       dueAt: "2026-03-21T09:30:00Z",
 *       environment: "a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *       framework: "AWS:PCI-DSS",
 *       frameworkVersion: "4",
 *       priority: "HIGH",
 *       project: "payments-prod",
 *       status: "OPEN",
 *       taskId: "a1b2c3d4-5678-90ab-cdef-EXAMPLE66666",
 *       title: "Assign unique user IDs for payments-prod database access"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListTasksCommand extends command<ListTasksCommandInput, ListTasksCommandOutput>(
  _ep0,
  _mw0,
  "ListTasks",
  ListTasks$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListTasksInput;
      output: ListTasksOutput;
    };
    sdk: {
      input: ListTasksCommandInput;
      output: ListTasksCommandOutput;
    };
  };
}
