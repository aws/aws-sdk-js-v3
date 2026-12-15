// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep1, _mw0, command } from "../commandBuilder";
import type { GetNetworkScopeRequest, GetNetworkScopeResponse } from "../models/models_0";
import { GetNetworkScope$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetNetworkScopeCommand}.
 */
export interface GetNetworkScopeCommandInput extends GetNetworkScopeRequest {}
/**
 * @public
 *
 * The output of {@link GetNetworkScopeCommand}.
 */
export interface GetNetworkScopeCommandOutput extends GetNetworkScopeResponse, __MetadataBearer {}

/**
 * <p>Returns information about a network scope.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { NetworkManagerClient, GetNetworkScopeCommand } from "@aws-sdk/client-networkmanager"; // ES Modules import
 * // const { NetworkManagerClient, GetNetworkScopeCommand } = require("@aws-sdk/client-networkmanager"); // CommonJS import
 * // import type { NetworkManagerClientConfig } from "@aws-sdk/client-networkmanager";
 * const config = {}; // type is NetworkManagerClientConfig
 * const client = new NetworkManagerClient(config);
 * const input = { // GetNetworkScopeRequest
 *   NetworkScopeId: "STRING_VALUE", // required
 * };
 * const command = new GetNetworkScopeCommand(input);
 * const response = await client.send(command);
 * // { // GetNetworkScopeResponse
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
 * @param GetNetworkScopeCommandInput - {@link GetNetworkScopeCommandInput}
 * @returns {@link GetNetworkScopeCommandOutput}
 * @see {@link GetNetworkScopeCommandInput} for command's `input` shape.
 * @see {@link GetNetworkScopeCommandOutput} for command's `response` shape.
 * @see {@link NetworkManagerClientResolvedConfig | config} for NetworkManagerClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient access to perform this action.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>The request has failed due to an internal error.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The specified resource could not be found.</p>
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
 * @example Example – Getting a network scope
 * ```javascript
 * //
 * const input = {
 *   NetworkScopeId: "network-scope-0123456789abcdef0"
 * };
 * const command = new GetNetworkScopeCommand(input);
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
 *     State: "AVAILABLE"
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetNetworkScopeCommand extends command<GetNetworkScopeCommandInput, GetNetworkScopeCommandOutput>(
  _ep1,
  _mw0,
  "GetNetworkScope",
  GetNetworkScope$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetNetworkScopeRequest;
      output: GetNetworkScopeResponse;
    };
    sdk: {
      input: GetNetworkScopeCommandInput;
      output: GetNetworkScopeCommandOutput;
    };
  };
}
