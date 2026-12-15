// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep1, _mw0, command } from "../commandBuilder";
import type { ListNetworkScopePrincipalsRequest, ListNetworkScopePrincipalsResponse } from "../models/models_0";
import { ListNetworkScopePrincipals$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListNetworkScopePrincipalsCommand}.
 */
export interface ListNetworkScopePrincipalsCommandInput extends ListNetworkScopePrincipalsRequest {}
/**
 * @public
 *
 * The output of {@link ListNetworkScopePrincipalsCommand}.
 */
export interface ListNetworkScopePrincipalsCommandOutput extends ListNetworkScopePrincipalsResponse, __MetadataBearer {}

/**
 * Lists the principals associated with a network scope. Results are paginated. To get the next page of results, use `NextToken`.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { NetworkManagerClient, ListNetworkScopePrincipalsCommand } from "@aws-sdk/client-networkmanager"; // ES Modules import
 * // const { NetworkManagerClient, ListNetworkScopePrincipalsCommand } = require("@aws-sdk/client-networkmanager"); // CommonJS import
 * // import type { NetworkManagerClientConfig } from "@aws-sdk/client-networkmanager";
 * const config = {}; // type is NetworkManagerClientConfig
 * const client = new NetworkManagerClient(config);
 * const input = { // ListNetworkScopePrincipalsRequest
 *   NetworkScopeId: "STRING_VALUE", // required
 *   Principals: [ // PrincipalList
 *     "STRING_VALUE",
 *   ],
 *   MaxResults: Number("int"),
 *   NextToken: "STRING_VALUE",
 * };
 * const command = new ListNetworkScopePrincipalsCommand(input);
 * const response = await client.send(command);
 * // { // ListNetworkScopePrincipalsResponse
 * //   NetworkScopePrincipals: [ // NetworkScopePrincipalList // required
 * //     { // NetworkScopePrincipal
 * //       NetworkScopeId: "STRING_VALUE", // required
 * //       Principal: "STRING_VALUE", // required
 * //       PrincipalRegions: [ // NetworkScopeRegionList // required
 * //         "STRING_VALUE",
 * //       ],
 * //       State: "ASSOCIATING" || "ASSOCIATED" || "FAILED" || "DISASSOCIATING" || "DISASSOCIATED" || "INACTIVE", // required
 * //       StateReason: { // NetworkScopePrincipalStateReason
 * //         Code: "ORGANIZATION_ACCESS_LOST" || "SCOPE_OWNER_NOT_ORGANIZATION_MEMBER" || "NETWORK_MANAGER_SERVICE_ACCESS_NOT_ENABLED" || "SCOPE_OWNER_NOT_NETWORK_MANAGER_DELEGATED_ADMINISTRATOR" || "NOT_IN_OWNER_ORGANIZATION" || "ORGANIZATIONAL_UNIT_DELETED" || "NETWORK_MANAGER_SERVICE_LINKED_ROLE_NOT_ASSUMABLE" || "REGION_NOT_ENABLED" || "NETWORK_SECURITY_ANALYSIS_POLICY_MANAGEMENT_NOT_DELEGATED" || "NETWORK_SECURITY_ANALYSIS_POLICY_ATTACHMENT_LIMIT_EXCEEDED",
 * //         Message: "STRING_VALUE",
 * //       },
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListNetworkScopePrincipalsCommandInput - {@link ListNetworkScopePrincipalsCommandInput}
 * @returns {@link ListNetworkScopePrincipalsCommandOutput}
 * @see {@link ListNetworkScopePrincipalsCommandInput} for command's `input` shape.
 * @see {@link ListNetworkScopePrincipalsCommandOutput} for command's `response` shape.
 * @see {@link NetworkManagerClientResolvedConfig | config} for NetworkManagerClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You do not have sufficient access to perform this action.
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * The request has failed due to an internal error.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The specified resource could not be found.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The request was denied due to request throttling.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The input fails to satisfy the constraints.
 *
 * @throws {@link NetworkManagerServiceException}
 *
 * Base exception class for all service exceptions from NetworkManager service.
 *
 * @example Example – Listing the principals of a network scope
 * ```javascript
 * //
 * const input = {
 *   MaxResults: 10,
 *   NetworkScopeId: "network-scope-0123456789abcdef0"
 * };
 * const command = new ListNetworkScopePrincipalsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   NetworkScopePrincipals: [
 *     {
 *       NetworkScopeId: "network-scope-0123456789abcdef0",
 *       Principal: "444455556666",
 *       PrincipalRegions: [
 *         "us-east-1",
 *         "us-west-2"
 *       ],
 *       State: "ASSOCIATED"
 *     },
 *     {
 *       NetworkScopeId: "network-scope-0123456789abcdef0",
 *       Principal: "777788889999",
 *       PrincipalRegions: [
 *         "us-east-1",
 *         "us-west-2"
 *       ],
 *       State: "ASSOCIATING"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListNetworkScopePrincipalsCommand extends command<ListNetworkScopePrincipalsCommandInput, ListNetworkScopePrincipalsCommandOutput>(
  _ep1,
  _mw0,
  "ListNetworkScopePrincipals",
  ListNetworkScopePrincipals$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListNetworkScopePrincipalsRequest;
      output: ListNetworkScopePrincipalsResponse;
    };
    sdk: {
      input: ListNetworkScopePrincipalsCommandInput;
      output: ListNetworkScopePrincipalsCommandOutput;
    };
  };
}
