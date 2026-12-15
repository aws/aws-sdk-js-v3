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
 * <p>Starts a dry run of a core network policy version. A dry run calculates the routes that the policy version produces, without applying the policy version to your core network. Use <code>ListCoreNetworkDryRunRoutes</code> to compare these routes to the current routes of your core network.</p>
 *          <p>The dry run is in the <code>PENDING</code> state when it starts, and changes to <code>AVAILABLE</code> when its results are ready. To check the state of a dry run, call <code>GetCoreNetworkPolicy</code> and check the <code>DryRunState</code> of the policy version.</p>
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
 *  <p>You do not have sufficient access to perform this action.</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>There was a conflict processing the request. Updating or deleting the resource can
 *             cause an inconsistent state.</p>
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
