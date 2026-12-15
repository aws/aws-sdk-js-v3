// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep1, _mw0, command } from "../commandBuilder";
import type { ListNetworkScopesRequest, ListNetworkScopesResponse } from "../models/models_1";
import { ListNetworkScopes$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListNetworkScopesCommand}.
 */
export interface ListNetworkScopesCommandInput extends ListNetworkScopesRequest {}
/**
 * @public
 *
 * The output of {@link ListNetworkScopesCommand}.
 */
export interface ListNetworkScopesCommandOutput extends ListNetworkScopesResponse, __MetadataBearer {}

/**
 * <p>Lists the network scopes owned by your AWS account in the current Region. Results are paginated. To get the next page of results, use <code>NextToken</code>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { NetworkManagerClient, ListNetworkScopesCommand } from "@aws-sdk/client-networkmanager"; // ES Modules import
 * // const { NetworkManagerClient, ListNetworkScopesCommand } = require("@aws-sdk/client-networkmanager"); // CommonJS import
 * // import type { NetworkManagerClientConfig } from "@aws-sdk/client-networkmanager";
 * const config = {}; // type is NetworkManagerClientConfig
 * const client = new NetworkManagerClient(config);
 * const input = { // ListNetworkScopesRequest
 *   MaxResults: Number("int"),
 *   NextToken: "STRING_VALUE",
 * };
 * const command = new ListNetworkScopesCommand(input);
 * const response = await client.send(command);
 * // { // ListNetworkScopesResponse
 * //   NetworkScopes: [ // NetworkScopeSummaryList // required
 * //     { // NetworkScopeSummary
 * //       NetworkScopeId: "STRING_VALUE", // required
 * //       NetworkScopeArn: "STRING_VALUE", // required
 * //       Name: "STRING_VALUE", // required
 * //       AccessMode: "ACCOUNTS" || "ORGANIZATIONS", // required
 * //       State: "PENDING" || "AVAILABLE" || "UPDATING" || "DELETING" || "DELETED" || "FAILED", // required
 * //       StateReason: { // NetworkScopeStateReason
 * //         Code: "SCOPE_OWNER_NOT_ORGANIZATION_MEMBER" || "NETWORK_MANAGER_SERVICE_ACCESS_NOT_ENABLED" || "SCOPE_OWNER_NOT_NETWORK_MANAGER_DELEGATED_ADMINISTRATOR" || "NETWORK_SECURITY_ANALYSIS_SERVICE_ACCESS_NOT_ENABLED" || "NETWORK_SECURITY_ANALYSIS_POLICY_TYPE_NOT_ENABLED" || "NETWORK_SECURITY_ANALYSIS_POLICY_MANAGEMENT_NOT_DELEGATED" || "PRINCIPALS_NOT_FULLY_COVERED",
 * //         Message: "STRING_VALUE",
 * //       },
 * //       CreatedAt: new Date("TIMESTAMP"), // required
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListNetworkScopesCommandInput - {@link ListNetworkScopesCommandInput}
 * @returns {@link ListNetworkScopesCommandOutput}
 * @see {@link ListNetworkScopesCommandInput} for command's `input` shape.
 * @see {@link ListNetworkScopesCommandOutput} for command's `response` shape.
 * @see {@link NetworkManagerClientResolvedConfig | config} for NetworkManagerClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient access to perform this action.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>The request has failed due to an internal error.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was denied due to request throttling.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The input fails to satisfy the constraints.</p>
 *
 * @throws {@link NetworkManagerServiceException}
 * <p>Base exception class for all service exceptions from NetworkManager service.</p>
 *
 *
 * @example Example – Listing network scopes
 * ```javascript
 * //
 * const input = {
 *   MaxResults: 10
 * };
 * const command = new ListNetworkScopesCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   NetworkScopes: [
 *     {
 *       AccessMode: "ACCOUNTS",
 *       CreatedAt: "2026-12-02T17:00:00Z",
 *       Name: "production-network",
 *       NetworkScopeArn: "arn:aws:networkmanager:us-east-1:111122223333:network-scope/network-scope-0123456789abcdef0",
 *       NetworkScopeId: "network-scope-0123456789abcdef0",
 *       State: "AVAILABLE"
 *     },
 *     {
 *       AccessMode: "ORGANIZATIONS",
 *       CreatedAt: "2026-11-30T09:15:00Z",
 *       Name: "organization-network",
 *       NetworkScopeArn: "arn:aws:networkmanager:us-east-1:111122223333:network-scope/network-scope-0abcdef1234567890",
 *       NetworkScopeId: "network-scope-0abcdef1234567890",
 *       State: "AVAILABLE"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListNetworkScopesCommand extends command<ListNetworkScopesCommandInput, ListNetworkScopesCommandOutput>(
  _ep1,
  _mw0,
  "ListNetworkScopes",
  ListNetworkScopes$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListNetworkScopesRequest;
      output: ListNetworkScopesResponse;
    };
    sdk: {
      input: ListNetworkScopesCommandInput;
      output: ListNetworkScopesCommandOutput;
    };
  };
}
