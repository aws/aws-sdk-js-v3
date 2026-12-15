// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListAgenticContextsRequest, ListAgenticContextsResult } from "../models/models_0";
import { ListAgenticContexts$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListAgenticContextsCommand}.
 */
export interface ListAgenticContextsCommandInput extends ListAgenticContextsRequest {}
/**
 * @public
 *
 * The output of {@link ListAgenticContextsCommand}.
 */
export interface ListAgenticContextsCommandOutput extends ListAgenticContextsResult, __MetadataBearer {}

/**
 * <p>Lists the agentic contexts in your account. This operation is paginated. To get the next page, pass the <code>NextToken</code> from the previous response.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { WorkSpacesClient, ListAgenticContextsCommand } from "@aws-sdk/client-workspaces"; // ES Modules import
 * // const { WorkSpacesClient, ListAgenticContextsCommand } = require("@aws-sdk/client-workspaces"); // CommonJS import
 * // import type { WorkSpacesClientConfig } from "@aws-sdk/client-workspaces";
 * const config = {}; // type is WorkSpacesClientConfig
 * const client = new WorkSpacesClient(config);
 * const input = { // ListAgenticContextsRequest
 *   ContextType: "STEERING" || "SKILL" || "WORKFLOW",
 *   MaxResults: Number("int"),
 *   NextToken: "STRING_VALUE",
 * };
 * const command = new ListAgenticContextsCommand(input);
 * const response = await client.send(command);
 * // { // ListAgenticContextsResult
 * //   AgenticContextSummaries: [ // AgenticContextSummaryPage // required
 * //     { // AgenticContextSummary
 * //       Id: "STRING_VALUE", // required
 * //       Name: "STRING_VALUE", // required
 * //       Description: "STRING_VALUE",
 * //       ContextType: "STEERING" || "SKILL" || "WORKFLOW", // required
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListAgenticContextsCommandInput - {@link ListAgenticContextsCommandInput}
 * @returns {@link ListAgenticContextsCommandOutput}
 * @see {@link ListAgenticContextsCommandInput} for command's `input` shape.
 * @see {@link ListAgenticContextsCommandOutput} for command's `response` shape.
 * @see {@link WorkSpacesClientResolvedConfig | config} for WorkSpacesClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>The user is not authorized to access a resource.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was throttled. Retry the request with exponential backoff.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>Your request failed validation. Check the error message for the parameter that isn't valid.</p>
 *
 * @throws {@link WorkSpacesServiceException}
 * <p>Base exception class for all service exceptions from WorkSpaces service.</p>
 *
 *
 * @example Example – Listing steering contexts
 * ```javascript
 * // The following example lists the steering contexts in the account.
 * const input = {
 *   ContextType: "STEERING",
 *   MaxResults: 10
 * };
 * const command = new ListAgenticContextsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   AgenticContextSummaries: [
 *     {
 *       ContextType: "STEERING",
 *       Description: "Team coding standards for agents.",
 *       Id: "wsactx-a1b2c3d4",
 *       Name: "coding-standards"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListAgenticContextsCommand extends command<ListAgenticContextsCommandInput, ListAgenticContextsCommandOutput>(
  _ep0,
  _mw0,
  "ListAgenticContexts",
  ListAgenticContexts$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListAgenticContextsRequest;
      output: ListAgenticContextsResult;
    };
    sdk: {
      input: ListAgenticContextsCommandInput;
      output: ListAgenticContextsCommandOutput;
    };
  };
}
