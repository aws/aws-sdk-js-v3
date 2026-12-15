// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListTasksRequest, ListTasksResponse } from "../models/models_0";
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
export interface ListTasksCommandInput extends ListTasksRequest {}
/**
 * @public
 *
 * The output of {@link ListTasksCommand}.
 */
export interface ListTasksCommandOutput extends ListTasksResponse, __MetadataBearer {}

/**
 * <p>Lists an agent context's tasks, newest first.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContextClient, ListTasksCommand } from "@aws-sdk/client-context"; // ES Modules import
 * // const { ContextClient, ListTasksCommand } = require("@aws-sdk/client-context"); // CommonJS import
 * // import type { ContextClientConfig } from "@aws-sdk/client-context";
 * const config = {}; // type is ContextClientConfig
 * const client = new ContextClient(config);
 * const input = { // ListTasksRequest
 *   agentContextId: "STRING_VALUE", // required
 *   status: "PENDING" || "IN_PROGRESS" || "COMPLETED" || "FAILED" || "CANCELLING" || "CANCELLED",
 *   type: "IMPORT_DATA_DICTIONARY" || "IMPORT_VERIFIED_QUERIES" || "IMPORT_ONTOLOGY",
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new ListTasksCommand(input);
 * const response = await client.send(command);
 * // { // ListTasksResponse
 * //   items: [ // TaskSummaryList // required
 * //     { // TaskSummary
 * //       id: "STRING_VALUE", // required
 * //       arn: "STRING_VALUE", // required
 * //       agentContextId: "STRING_VALUE", // required
 * //       type: "IMPORT_DATA_DICTIONARY" || "IMPORT_VERIFIED_QUERIES" || "IMPORT_ONTOLOGY", // required
 * //       status: "PENDING" || "IN_PROGRESS" || "COMPLETED" || "FAILED" || "CANCELLING" || "CANCELLED", // required
 * //       description: "STRING_VALUE",
 * //       createdAt: new Date("TIMESTAMP"), // required
 * //       updatedAt: new Date("TIMESTAMP"), // required
 * //       statusReasonCode: "GRAPH_NOT_ACTIVE" || "ONTOLOGY_INVALID" || "ONTOLOGY_IMPORT_UNAVAILABLE" || "ONTOLOGY_ALREADY_IMPORTED",
 * //       statusMessage: "STRING_VALUE",
 * //       statistics: { // TaskStatistics
 * //         numberOfDocumentsAnalyzed: Number("long"),
 * //         numberOfChangeSetsCreated: Number("long"),
 * //         numberOfChangeSetsAutoApproved: Number("long"),
 * //       },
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
 * @see {@link ContextClientResolvedConfig | config} for ContextClient's `config` shape.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The specified resource was not found. Check that the ID is correct and that the resource exists in your account and Region.</p>
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You don't have sufficient access to perform this operation. Verify that you have permission to perform the operation on the resource.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>The request failed because of an internal error. Retry the request.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was denied because it exceeded a request rate quota. Wait, then retry the request.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The input fails to satisfy the constraints of the operation. Correct the input before you retry the request.</p>
 *
 * @throws {@link ContextServiceException}
 * <p>Base exception class for all service exceptions from Context service.</p>
 *
 *
 * @example List the tasks of an agent context
 * ```javascript
 * // The following example lists the tasks of an agent context, newest first.
 * const input = {
 *   agentContextId: "ac-3f9c2e7a1b8d4c56a0e4f7b29d1c8e53",
 *   maxResults: 10
 * };
 * const command = new ListTasksCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   items: [
 *     {
 *       agentContextId: "ac-3f9c2e7a1b8d4c56a0e4f7b29d1c8e53",
 *       arn: "arn:aws:context:us-east-1:111122223333:agent-context/ac-3f9c2e7a1b8d4c56a0e4f7b29d1c8e53/task/task-91d4a7e2c3b84f6a9e1d5c7b2a8f0e46",
 *       createdAt: "2026-11-21T09:15:30Z",
 *       id: "task-91d4a7e2c3b84f6a9e1d5c7b2a8f0e46",
 *       statistics: {
 *         numberOfChangeSetsAutoApproved: 0,
 *         numberOfChangeSetsCreated: 0
 *       },
 *       status: "FAILED",
 *       statusMessage: "Imported 0 of 1 ontologies. Failed: arn:aws:context:us-east-1:111122223333:ontology/ont-5b8e1f4a9c2d4e7fb3a6c0d9e8f1a274 (this ontology version is already imported into the graph)",
 *       statusReasonCode: "ONTOLOGY_ALREADY_IMPORTED",
 *       type: "IMPORT_ONTOLOGY",
 *       updatedAt: "2026-11-21T09:16:02Z"
 *     },
 *     {
 *       agentContextId: "ac-3f9c2e7a1b8d4c56a0e4f7b29d1c8e53",
 *       arn: "arn:aws:context:us-east-1:111122223333:agent-context/ac-3f9c2e7a1b8d4c56a0e4f7b29d1c8e53/task/task-6e2b9f1c4a7d4e38b5c0a9f2d7e1b364",
 *       createdAt: "2026-11-20T17:42:05Z",
 *       description: "Import the sales data dictionary",
 *       id: "task-6e2b9f1c4a7d4e38b5c0a9f2d7e1b364",
 *       statistics: {
 *         numberOfChangeSetsAutoApproved: 0,
 *         numberOfChangeSetsCreated: 2
 *       },
 *       status: "COMPLETED",
 *       type: "IMPORT_DATA_DICTIONARY",
 *       updatedAt: "2026-11-20T17:48:51Z"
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
      input: ListTasksRequest;
      output: ListTasksResponse;
    };
    sdk: {
      input: ListTasksCommandInput;
      output: ListTasksCommandOutput;
    };
  };
}
