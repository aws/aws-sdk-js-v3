// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep1, _mw0, command } from "../commandBuilder";
import type { DeleteNetworkScopeRequest, DeleteNetworkScopeResponse } from "../models/models_0";
import { DeleteNetworkScope$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteNetworkScopeCommand}.
 */
export interface DeleteNetworkScopeCommandInput extends DeleteNetworkScopeRequest {}
/**
 * @public
 *
 * The output of {@link DeleteNetworkScopeCommand}.
 */
export interface DeleteNetworkScopeCommandOutput extends DeleteNetworkScopeResponse, __MetadataBearer {}

/**
 * Deletes a network scope. You can delete a network scope that is in the `AVAILABLE`, `UPDATING`, or `FAILED` state. The response returns
 * the network scope in the `DELETING` state. `GetNetworkScope` and `ListNetworkScopes` return the network scope while it's being deleted
 * and for 2 hours after it's deleted. This operation is idempotent: if the network scope is already `DELETING`, or it became `DELETED`
 * less than 2 hours ago, the operation returns it unchanged. After that, the operation returns `ResourceNotFoundException`.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { NetworkManagerClient, DeleteNetworkScopeCommand } from "@aws-sdk/client-networkmanager"; // ES Modules import
 * // const { NetworkManagerClient, DeleteNetworkScopeCommand } = require("@aws-sdk/client-networkmanager"); // CommonJS import
 * // import type { NetworkManagerClientConfig } from "@aws-sdk/client-networkmanager";
 * const config = {}; // type is NetworkManagerClientConfig
 * const client = new NetworkManagerClient(config);
 * const input = { // DeleteNetworkScopeRequest
 *   NetworkScopeId: "STRING_VALUE", // required
 * };
 * const command = new DeleteNetworkScopeCommand(input);
 * const response = await client.send(command);
 * // { // DeleteNetworkScopeResponse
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
 * @param DeleteNetworkScopeCommandInput - {@link DeleteNetworkScopeCommandInput}
 * @returns {@link DeleteNetworkScopeCommandOutput}
 * @see {@link DeleteNetworkScopeCommandInput} for command's `input` shape.
 * @see {@link DeleteNetworkScopeCommandOutput} for command's `response` shape.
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
 * @example Example – Deleting a network scope
 * ```javascript
 * //
 * const input = {
 *   NetworkScopeId: "network-scope-0123456789abcdef0"
 * };
 * const command = new DeleteNetworkScopeCommand(input);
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
 *     State: "DELETING"
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class DeleteNetworkScopeCommand extends command<DeleteNetworkScopeCommandInput, DeleteNetworkScopeCommandOutput>(
  _ep1,
  _mw0,
  "DeleteNetworkScope",
  DeleteNetworkScope$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteNetworkScopeRequest;
      output: DeleteNetworkScopeResponse;
    };
    sdk: {
      input: DeleteNetworkScopeCommandInput;
      output: DeleteNetworkScopeCommandOutput;
    };
  };
}
