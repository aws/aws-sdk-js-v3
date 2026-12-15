// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { StartCoreNetworkPolicyDryRunRequest, StartCoreNetworkPolicyDryRunResponse } from "../models/models_1";
import { StartCoreNetworkPolicyDryRun$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link StartCoreNetworkPolicyDryRunCommand}.
 */
export interface StartCoreNetworkPolicyDryRunCommandInput extends StartCoreNetworkPolicyDryRunRequest {}
/**
 * @public
 *
 * The output of {@link StartCoreNetworkPolicyDryRunCommand}.
 */
export interface StartCoreNetworkPolicyDryRunCommandOutput extends StartCoreNetworkPolicyDryRunResponse, __MetadataBearer {}

/**
 * Starts a dry run of a core network policy version. A dry run calculates the routes that the policy version produces, without applying
 * the policy version to your core network. Use `ListCoreNetworkDryRunRoutes` to compare these routes to the current routes of your core
 * network.
 *
 * The dry run is in the `PENDING` state when it starts, and changes to `AVAILABLE` when its results are ready. To check the state of a
 * dry run, call `GetCoreNetworkPolicy` and check the `DryRunState` of the policy version.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { NetworkManagerClient, StartCoreNetworkPolicyDryRunCommand } from "@aws-sdk/client-networkmanager"; // ES Modules import
 * // const { NetworkManagerClient, StartCoreNetworkPolicyDryRunCommand } = require("@aws-sdk/client-networkmanager"); // CommonJS import
 * // import type { NetworkManagerClientConfig } from "@aws-sdk/client-networkmanager";
 * const config = {}; // type is NetworkManagerClientConfig
 * const client = new NetworkManagerClient(config);
 * const input = { // StartCoreNetworkPolicyDryRunRequest
 *   CoreNetworkId: "STRING_VALUE", // required
 *   PolicyVersionId: Number("int"), // required
 *   ClientToken: "STRING_VALUE",
 * };
 * const command = new StartCoreNetworkPolicyDryRunCommand(input);
 * const response = await client.send(command);
 * // { // StartCoreNetworkPolicyDryRunResponse
 * //   CoreNetworkId: "STRING_VALUE",
 * //   PolicyVersionId: Number("int"),
 * //   DryRunState: "PENDING" || "AVAILABLE" || "STALE" || "FAILED",
 * // };
 *
 * ```
 *
 * @param StartCoreNetworkPolicyDryRunCommandInput - {@link StartCoreNetworkPolicyDryRunCommandInput}
 * @returns {@link StartCoreNetworkPolicyDryRunCommandOutput}
 * @see {@link StartCoreNetworkPolicyDryRunCommandInput} for command's `input` shape.
 * @see {@link StartCoreNetworkPolicyDryRunCommandOutput} for command's `response` shape.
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
 * @example Example – Starting a dry run of a core network policy version
 * ```javascript
 * //
 * const input = {
 *   ClientToken: "a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   CoreNetworkId: "core-network-0123456789abcdef0",
 *   PolicyVersionId: 2
 * };
 * const command = new StartCoreNetworkPolicyDryRunCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   CoreNetworkId: "core-network-0123456789abcdef0",
 *   DryRunState: "PENDING",
 *   PolicyVersionId: 2
 * }
 * *\/
 * ```
 *
 * @public
 */
export class StartCoreNetworkPolicyDryRunCommand extends command<StartCoreNetworkPolicyDryRunCommandInput, StartCoreNetworkPolicyDryRunCommandOutput>(
  _ep0,
  _mw0,
  "StartCoreNetworkPolicyDryRun",
  StartCoreNetworkPolicyDryRun$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: StartCoreNetworkPolicyDryRunRequest;
      output: StartCoreNetworkPolicyDryRunResponse;
    };
    sdk: {
      input: StartCoreNetworkPolicyDryRunCommandInput;
      output: StartCoreNetworkPolicyDryRunCommandOutput;
    };
  };
}
