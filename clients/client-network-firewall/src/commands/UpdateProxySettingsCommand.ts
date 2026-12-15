// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateProxySettingsRequest, UpdateProxySettingsResponse } from "../models/models_0";
import { UpdateProxySettings$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateProxySettingsCommand}.
 */
export interface UpdateProxySettingsCommandInput extends UpdateProxySettingsRequest {}
/**
 * @public
 *
 * The output of {@link UpdateProxySettingsCommand}.
 */
export interface UpdateProxySettingsCommandOutput extends UpdateProxySettingsResponse, __MetadataBearer {}

/**
 * Modifies the proxy settings of a proxy mode firewall. Use this operation to change the ports and protocols on which the firewall's
 * proxy listens for traffic. The new listeners take effect without recreating the firewall.
 *
 * The `ProxySettings` that you provide replace the firewall's current proxy settings. If you created the firewall with your own
 * `CertificateArn` and `DomainName`, you must specify the same values in every request. You can't change or remove them.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { NetworkFirewallClient, UpdateProxySettingsCommand } from "@aws-sdk/client-network-firewall"; // ES Modules import
 * // const { NetworkFirewallClient, UpdateProxySettingsCommand } = require("@aws-sdk/client-network-firewall"); // CommonJS import
 * // import type { NetworkFirewallClientConfig } from "@aws-sdk/client-network-firewall";
 * const config = {}; // type is NetworkFirewallClientConfig
 * const client = new NetworkFirewallClient(config);
 * const input = { // UpdateProxySettingsRequest
 *   FirewallArn: "STRING_VALUE",
 *   FirewallName: "STRING_VALUE",
 *   UpdateToken: "STRING_VALUE",
 *   ProxySettings: { // ProxySettings
 *     ListenerProperties: [ // ListenerProperties // required
 *       { // ListenerProperty
 *         Port: Number("int"),
 *         Type: "HTTP" || "HTTPS",
 *       },
 *     ],
 *     CertificateArn: "STRING_VALUE",
 *     DomainName: "STRING_VALUE",
 *   },
 * };
 * const command = new UpdateProxySettingsCommand(input);
 * const response = await client.send(command);
 * // { // UpdateProxySettingsResponse
 * //   FirewallArn: "STRING_VALUE",
 * //   FirewallName: "STRING_VALUE",
 * //   UpdateToken: "STRING_VALUE",
 * //   ProxySettings: { // ProxySettings
 * //     ListenerProperties: [ // ListenerProperties // required
 * //       { // ListenerProperty
 * //         Port: Number("int"),
 * //         Type: "HTTP" || "HTTPS",
 * //       },
 * //     ],
 * //     CertificateArn: "STRING_VALUE",
 * //     DomainName: "STRING_VALUE",
 * //   },
 * // };
 *
 * ```
 *
 * @param UpdateProxySettingsCommandInput - {@link UpdateProxySettingsCommandInput}
 * @returns {@link UpdateProxySettingsCommandOutput}
 * @see {@link UpdateProxySettingsCommandInput} for command's `input` shape.
 * @see {@link UpdateProxySettingsCommandOutput} for command's `response` shape.
 * @see {@link NetworkFirewallClientResolvedConfig | config} for NetworkFirewallClient's `config` shape.
 *
 * @throws {@link InternalServerError} (server fault)
 *
 * Your request is valid, but Network Firewall couldn't perform the operation because of a system problem. Retry your request.
 *
 * @throws {@link InvalidOperationException} (client fault)
 *
 * The operation failed because it's not valid. For example, you might have tried to delete a rule group or firewall policy that's in use.
 *
 * @throws {@link InvalidRequestException} (client fault)
 *
 * The operation failed because of a problem with your request. Examples include:
 *
 * - You specified an unsupported parameter name or value.
 * - You tried to update a property with a value that isn't among the available types.
 * - Your request references an ARN that is malformed, or corresponds to a resource that isn't valid in the context of the request.
 *
 * @throws {@link InvalidTokenException} (client fault)
 *
 * The token you provided is stale or isn't valid for the operation.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * Unable to locate a resource using the parameters that you provided.
 *
 * @throws {@link ResourceOwnerCheckException} (client fault)
 *
 * Unable to change the resource because your account doesn't own it.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * Unable to process the request due to throttling limitations.
 *
 * @throws {@link NetworkFirewallServiceException}
 *
 * Base exception class for all service exceptions from NetworkFirewall service.
 *
 * @public
 */
export class UpdateProxySettingsCommand extends command<UpdateProxySettingsCommandInput, UpdateProxySettingsCommandOutput>(
  _ep0,
  _mw0,
  "UpdateProxySettings",
  UpdateProxySettings$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateProxySettingsRequest;
      output: UpdateProxySettingsResponse;
    };
    sdk: {
      input: UpdateProxySettingsCommandInput;
      output: UpdateProxySettingsCommandOutput;
    };
  };
}
