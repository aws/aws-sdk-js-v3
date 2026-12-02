// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep1, _mw0, command } from "../commandBuilder";
import type { CreateNetworkScopeRequest, CreateNetworkScopeResponse } from "../models/models_0";
import { CreateNetworkScope$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateNetworkScopeCommand}.
 */
export interface CreateNetworkScopeCommandInput extends CreateNetworkScopeRequest {}
/**
 * @public
 *
 * The output of {@link CreateNetworkScopeCommand}.
 */
export interface CreateNetworkScopeCommandOutput extends CreateNetworkScopeResponse, __MetadataBearer {}

/**
 * <p>Creates a network scope for AWS Ops Agent for networking. A network scope defines the AWS accounts and Regions that AWS Ops Agent for networking analyzes.</p>
 *          <p>The network scope starts in the <code>PENDING</code> state and moves to <code>AVAILABLE</code> when it's ready, or to <code>FAILED</code> if a prerequisite is missing. To associate accounts with it, call <code>AssociateNetworkScopePrincipal</code>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { NetworkManagerClient, CreateNetworkScopeCommand } from "@aws-sdk/client-networkmanager"; // ES Modules import
 * // const { NetworkManagerClient, CreateNetworkScopeCommand } = require("@aws-sdk/client-networkmanager"); // CommonJS import
 * // import type { NetworkManagerClientConfig } from "@aws-sdk/client-networkmanager";
 * const config = {}; // type is NetworkManagerClientConfig
 * const client = new NetworkManagerClient(config);
 * const input = { // CreateNetworkScopeRequest
 *   Name: "STRING_VALUE", // required
 *   AccessMode: "ACCOUNTS" || "ORGANIZATIONS", // required
 *   NetworkScopeRegions: [ // NetworkScopeRegionList // required
 *     "STRING_VALUE",
 *   ],
 *   Tags: [ // TagList
 *     { // Tag
 *       Key: "STRING_VALUE",
 *       Value: "STRING_VALUE",
 *     },
 *   ],
 *   ClientToken: "STRING_VALUE",
 * };
 * const command = new CreateNetworkScopeCommand(input);
 * const response = await client.send(command);
 * // { // CreateNetworkScopeResponse
 * //   NetworkScope: { // NetworkScope
 * //     NetworkScopeId: "STRING_VALUE", // required
 * //     NetworkScopeArn: "STRING_VALUE", // required
 * //     Name: "STRING_VALUE", // required
 * //     AccessMode: "ACCOUNTS" || "ORGANIZATIONS", // required
 * //     NetworkScopeRegions: [ // NetworkScopeRegionList // required
 * //       "STRING_VALUE",
 * //     ],
 * //     State: "PENDING" || "AVAILABLE" || "UPDATING" || "DELETING" || "DELETED" || "FAILED", // required
 * //     StateReason: { // NetworkScopeStateReason
 * //       Code: "SCOPE_OWNER_NOT_ORGANIZATION_MEMBER" || "NETWORK_MANAGER_SERVICE_ACCESS_NOT_ENABLED" || "SCOPE_OWNER_NOT_NETWORK_MANAGER_DELEGATED_ADMINISTRATOR" || "NETWORK_SECURITY_ANALYSIS_SERVICE_ACCESS_NOT_ENABLED" || "NETWORK_SECURITY_ANALYSIS_POLICY_TYPE_NOT_ENABLED" || "NETWORK_SECURITY_ANALYSIS_POLICY_MANAGEMENT_NOT_DELEGATED" || "PRINCIPALS_NOT_FULLY_COVERED",
 * //       Message: "STRING_VALUE",
 * //     },
 * //     CreatedAt: new Date("TIMESTAMP"), // required
 * //   },
 * // };
 *
 * ```
 *
 * @param CreateNetworkScopeCommandInput - {@link CreateNetworkScopeCommandInput}
 * @returns {@link CreateNetworkScopeCommandOutput}
 * @see {@link CreateNetworkScopeCommandInput} for command's `input` shape.
 * @see {@link CreateNetworkScopeCommandOutput} for command's `response` shape.
 * @see {@link NetworkManagerClientResolvedConfig | config} for NetworkManagerClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient access to perform this action.</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>There was a conflict processing the request. Updating or deleting the resource can
 *             cause an inconsistent state.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>The request has failed due to an internal error.</p>
 *
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *  <p>A service limit was exceeded.</p>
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
 * @example Example – Creating a network scope
 * ```javascript
 * //
 * const input = {
 *   AccessMode: "ACCOUNTS",
 *   ClientToken: "a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   Name: "production-network",
 *   NetworkScopeRegions: [
 *     "us-east-1",
 *     "us-west-2"
 *   ]
 * };
 * const command = new CreateNetworkScopeCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   NetworkScope: {
 *     AccessMode: "ACCOUNTS",
 *     CreatedAt: "2026-12-02T17:00:00Z",
 *     Name: "production-network",
 *     NetworkScopeArn: "arn:aws:networkmanager:us-east-1:111122223333:network-scope/network-scope-0123456789abcdef0",
 *     NetworkScopeId: "network-scope-0123456789abcdef0",
 *     NetworkScopeRegions: [
 *       "us-east-1",
 *       "us-west-2"
 *     ],
 *     State: "PENDING"
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class CreateNetworkScopeCommand extends command<CreateNetworkScopeCommandInput, CreateNetworkScopeCommandOutput>(
  _ep1,
  _mw0,
  "CreateNetworkScope",
  CreateNetworkScope$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateNetworkScopeRequest;
      output: CreateNetworkScopeResponse;
    };
    sdk: {
      input: CreateNetworkScopeCommandInput;
      output: CreateNetworkScopeCommandOutput;
    };
  };
}
