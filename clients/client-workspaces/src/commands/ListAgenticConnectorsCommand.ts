// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListAgenticConnectorsRequest, ListAgenticConnectorsResult } from "../models/models_0";
import { ListAgenticConnectors$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListAgenticConnectorsCommand}.
 */
export interface ListAgenticConnectorsCommandInput extends ListAgenticConnectorsRequest {}
/**
 * @public
 *
 * The output of {@link ListAgenticConnectorsCommand}.
 */
export interface ListAgenticConnectorsCommandOutput extends ListAgenticConnectorsResult, __MetadataBearer {}

/**
 * Lists the agentic connectors available to your account, with their activation status. This operation is paginated. To get the next
 * page, pass the `NextToken` from the previous response.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { WorkSpacesClient, ListAgenticConnectorsCommand } from "@aws-sdk/client-workspaces"; // ES Modules import
 * // const { WorkSpacesClient, ListAgenticConnectorsCommand } = require("@aws-sdk/client-workspaces"); // CommonJS import
 * // import type { WorkSpacesClientConfig } from "@aws-sdk/client-workspaces";
 * const config = {}; // type is WorkSpacesClientConfig
 * const client = new WorkSpacesClient(config);
 * const input = { // ListAgenticConnectorsRequest
 *   ActivationStatus: "ACTIVATED" || "DEACTIVATED" || "PENDING" || "PENDING_DELETE" || "ACTIVATION_ERROR" || "DEACTIVATION_ERROR",
 *   MaxResults: Number("int"),
 *   NextToken: "STRING_VALUE",
 * };
 * const command = new ListAgenticConnectorsCommand(input);
 * const response = await client.send(command);
 * // { // ListAgenticConnectorsResult
 * //   AgenticConnectorSummaries: [ // AgenticConnectorSummaryPage // required
 * //     { // AgenticConnectorSummary
 * //       Id: "STRING_VALUE", // required
 * //       Name: "STRING_VALUE", // required
 * //       Description: "STRING_VALUE",
 * //       ServerType: "HOSTED" || "LOCAL", // required
 * //       AuthType: "OAUTH" || "API_KEY" || "NONE", // required
 * //       ActivationStatus: "ACTIVATED" || "DEACTIVATED" || "PENDING" || "PENDING_DELETE" || "ACTIVATION_ERROR" || "DEACTIVATION_ERROR", // required
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListAgenticConnectorsCommandInput - {@link ListAgenticConnectorsCommandInput}
 * @returns {@link ListAgenticConnectorsCommandOutput}
 * @see {@link ListAgenticConnectorsCommandInput} for command's `input` shape.
 * @see {@link ListAgenticConnectorsCommandOutput} for command's `response` shape.
 * @see {@link WorkSpacesClientResolvedConfig | config} for WorkSpacesClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * The user is not authorized to access a resource.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The request was throttled. Retry the request with exponential backoff.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * Your request failed validation. Check the error message for the parameter that isn't valid.
 *
 * @throws {@link WorkSpacesServiceException}
 *
 * Base exception class for all service exceptions from WorkSpaces service.
 *
 * @example Example – Listing activated connectors
 * ```javascript
 * // The following example lists the connectors that are activated in the account.
 * const input = {
 *   ActivationStatus: "ACTIVATED",
 *   MaxResults: 25
 * };
 * const command = new ListAgenticConnectorsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   AgenticConnectorSummaries: [
 *     {
 *       ActivationStatus: "ACTIVATED",
 *       AuthType: "OAUTH",
 *       Description: "Repositories, issues and pull requests on github.com.",
 *       Id: "wsacn-github",
 *       Name: "github",
 *       ServerType: "HOSTED"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListAgenticConnectorsCommand extends command<ListAgenticConnectorsCommandInput, ListAgenticConnectorsCommandOutput>(
  _ep0,
  _mw0,
  "ListAgenticConnectors",
  ListAgenticConnectors$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListAgenticConnectorsRequest;
      output: ListAgenticConnectorsResult;
    };
    sdk: {
      input: ListAgenticConnectorsCommandInput;
      output: ListAgenticConnectorsCommandOutput;
    };
  };
}
