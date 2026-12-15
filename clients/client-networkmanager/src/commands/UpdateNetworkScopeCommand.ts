// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep1, _mw0, command } from "../commandBuilder";
import type { UpdateNetworkScopeRequest, UpdateNetworkScopeResponse } from "../models/models_1";
import { UpdateNetworkScope$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateNetworkScopeCommand}.
 */
export interface UpdateNetworkScopeCommandInput extends UpdateNetworkScopeRequest {}
/**
 * @public
 *
 * The output of {@link UpdateNetworkScopeCommand}.
 */
export interface UpdateNetworkScopeCommandOutput extends UpdateNetworkScopeResponse, __MetadataBearer {}

/**
 * Updates the name or the Regions of a network scope. You must specify at least one of `Name` or `NetworkScopeRegions`. The network scope
 * must be in the `AVAILABLE` state. You can't change the access mode of a network scope.
 *
 * A change to the Regions takes effect asynchronously, and the network scope is in the `UPDATING` state until the change is complete. A
 * change to the name only takes effect immediately.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { NetworkManagerClient, UpdateNetworkScopeCommand } from "@aws-sdk/client-networkmanager"; // ES Modules import
 * // const { NetworkManagerClient, UpdateNetworkScopeCommand } = require("@aws-sdk/client-networkmanager"); // CommonJS import
 * // import type { NetworkManagerClientConfig } from "@aws-sdk/client-networkmanager";
 * const config = {}; // type is NetworkManagerClientConfig
 * const client = new NetworkManagerClient(config);
 * const input = { // UpdateNetworkScopeRequest
 *   NetworkScopeId: "STRING_VALUE", // required
 *   Name: "STRING_VALUE",
 *   NetworkScopeRegions: [ // NetworkScopeRegionList
 *     "STRING_VALUE",
 *   ],
 * };
 * const command = new UpdateNetworkScopeCommand(input);
 * const response = await client.send(command);
 * // { // UpdateNetworkScopeResponse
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
 * @param UpdateNetworkScopeCommandInput - {@link UpdateNetworkScopeCommandInput}
 * @returns {@link UpdateNetworkScopeCommandOutput}
 * @see {@link UpdateNetworkScopeCommandInput} for command's `input` shape.
 * @see {@link UpdateNetworkScopeCommandOutput} for command's `response` shape.
 * @see {@link NetworkManagerClientResolvedConfig | config} for NetworkManagerClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You do not have sufficient access to perform this action.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * There was a conflict processing the request. Updating or deleting the resource can cause an inconsistent state.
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
 * @example Example – Adding a Region to a network scope
 * ```javascript
 * //
 * const input = {
 *   NetworkScopeId: "network-scope-0123456789abcdef0",
 *   NetworkScopeRegions: [
 *     "us-east-1",
 *     "us-west-2",
 *     "eu-west-1"
 *   ]
 * };
 * const command = new UpdateNetworkScopeCommand(input);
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
 *       "us-west-2",
 *       "eu-west-1"
 *     ],
 *     State: "UPDATING"
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class UpdateNetworkScopeCommand extends command<UpdateNetworkScopeCommandInput, UpdateNetworkScopeCommandOutput>(
  _ep1,
  _mw0,
  "UpdateNetworkScope",
  UpdateNetworkScope$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateNetworkScopeRequest;
      output: UpdateNetworkScopeResponse;
    };
    sdk: {
      input: UpdateNetworkScopeCommandInput;
      output: UpdateNetworkScopeCommandOutput;
    };
  };
}
