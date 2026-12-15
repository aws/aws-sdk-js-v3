// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListAgentContextsRequest, ListAgentContextsResponse } from "../models/models_0";
import { ListAgentContexts$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListAgentContextsCommand}.
 */
export interface ListAgentContextsCommandInput extends ListAgentContextsRequest {}
/**
 * @public
 *
 * The output of {@link ListAgentContextsCommand}.
 */
export interface ListAgentContextsCommandOutput extends ListAgentContextsResponse, __MetadataBearer {}

/**
 * Lists the agent contexts in your account. A page can hold fewer items than `maxResults`, or none, and still return a `nextToken`. Keep
 * paging until `nextToken` is absent.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContextClient, ListAgentContextsCommand } from "@aws-sdk/client-context"; // ES Modules import
 * // const { ContextClient, ListAgentContextsCommand } = require("@aws-sdk/client-context"); // CommonJS import
 * // import type { ContextClientConfig } from "@aws-sdk/client-context";
 * const config = {}; // type is ContextClientConfig
 * const client = new ContextClient(config);
 * const input = { // ListAgentContextsRequest
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new ListAgentContextsCommand(input);
 * const response = await client.send(command);
 * // { // ListAgentContextsResponse
 * //   items: [ // AgentContextSummaryList // required
 * //     { // AgentContextSummary
 * //       id: "STRING_VALUE", // required
 * //       arn: "STRING_VALUE",
 * //       name: "STRING_VALUE",
 * //       description: "STRING_VALUE",
 * //       status: "CREATING" || "ACTIVE" || "UPDATING" || "DELETING" || "FAILED",
 * //       createdAt: new Date("TIMESTAMP"),
 * //       updatedAt: new Date("TIMESTAMP"), // required
 * //       workforceSignInConfig: { // WorkforceSignInConfig
 * //         status: "ENABLED" || "DISABLED",
 * //         signInUrl: "STRING_VALUE",
 * //       },
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListAgentContextsCommandInput - {@link ListAgentContextsCommandInput}
 * @returns {@link ListAgentContextsCommandOutput}
 * @see {@link ListAgentContextsCommandInput} for command's `input` shape.
 * @see {@link ListAgentContextsCommandOutput} for command's `response` shape.
 * @see {@link ContextClientResolvedConfig | config} for ContextClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You don't have sufficient access to perform this operation. Verify that you have permission to perform the operation on the resource.
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * The request failed because of an internal error. Retry the request.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The request was denied because it exceeded a request rate quota. Wait, then retry the request.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The input fails to satisfy the constraints of the operation. Correct the input before you retry the request.
 *
 * @throws {@link ContextServiceException}
 *
 * Base exception class for all service exceptions from Context service.
 *
 * @example List agent contexts
 * ```javascript
 * // The following example lists the agent contexts in the account.
 * const input = {
 *   maxResults: 10
 * };
 * const command = new ListAgentContextsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   items: [
 *     {
 *       arn: "arn:aws:context:us-east-1:111122223333:agent-context/ac-3f9c2e7a1b8d4c56a0e4f7b29d1c8e53",
 *       createdAt: "2026-11-02T17:30:00Z",
 *       description: "Sales pipeline and revenue tables for the analytics agents.",
 *       id: "ac-3f9c2e7a1b8d4c56a0e4f7b29d1c8e53",
 *       name: "sales-analytics",
 *       status: "ACTIVE",
 *       updatedAt: "2026-11-02T17:42:15Z",
 *       workforceSignInConfig: {
 *         status: "DISABLED"
 *       }
 *     },
 *     {
 *       arn: "arn:aws:context:us-east-1:111122223333:agent-context/ac-8d2b6f1e4a9c4e37b5d0a2c8f6e1b394",
 *       createdAt: "2026-10-20T09:15:00Z",
 *       id: "ac-8d2b6f1e4a9c4e37b5d0a2c8f6e1b394",
 *       name: "support-knowledge",
 *       status: "ACTIVE",
 *       updatedAt: "2026-10-28T14:05:30Z",
 *       workforceSignInConfig: {
 *         status: "DISABLED"
 *       }
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListAgentContextsCommand extends command<ListAgentContextsCommandInput, ListAgentContextsCommandOutput>(
  _ep0,
  _mw0,
  "ListAgentContexts",
  ListAgentContexts$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListAgentContextsRequest;
      output: ListAgentContextsResponse;
    };
    sdk: {
      input: ListAgentContextsCommandInput;
      output: ListAgentContextsCommandOutput;
    };
  };
}
