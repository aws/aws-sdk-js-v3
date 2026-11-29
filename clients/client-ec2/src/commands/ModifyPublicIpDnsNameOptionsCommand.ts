// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ModifyPublicIpDnsNameOptionsRequest } from "../models/models_7";
import type { ModifyPublicIpDnsNameOptionsResult } from "../models/models_8";
import { ModifyPublicIpDnsNameOptions$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ModifyPublicIpDnsNameOptionsCommand}.
 */
export interface ModifyPublicIpDnsNameOptionsCommandInput extends ModifyPublicIpDnsNameOptionsRequest {}
/**
 * @public
 *
 * The output of {@link ModifyPublicIpDnsNameOptionsCommand}.
 */
export interface ModifyPublicIpDnsNameOptionsCommandOutput extends ModifyPublicIpDnsNameOptionsResult, __MetadataBearer {}

/**
 * <p>Modify public hostname options for a network interface. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-naming.html">EC2 instance hostnames, DNS names, and domains</a> in the <i>Amazon EC2 User Guide</i>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { EC2Client, ModifyPublicIpDnsNameOptionsCommand } from "@aws-sdk/client-ec2"; // ES Modules import
 * // const { EC2Client, ModifyPublicIpDnsNameOptionsCommand } = require("@aws-sdk/client-ec2"); // CommonJS import
 * // import type { EC2ClientConfig } from "@aws-sdk/client-ec2";
 * const config = {}; // type is EC2ClientConfig
 * const client = new EC2Client(config);
 * const input = { // ModifyPublicIpDnsNameOptionsRequest
 *   NetworkInterfaceId: "STRING_VALUE", // required
 *   HostnameType: "public-dual-stack-dns-name" || "public-ipv4-dns-name" || "public-ipv6-dns-name", // required
 *   DryRun: true || false,
 * };
 * const command = new ModifyPublicIpDnsNameOptionsCommand(input);
 * const response = await client.send(command);
 * // { // ModifyPublicIpDnsNameOptionsResult
 * //   Successful: true || false,
 * // };
 *
 * ```
 *
 * @param ModifyPublicIpDnsNameOptionsCommandInput - {@link ModifyPublicIpDnsNameOptionsCommandInput}
 * @returns {@link ModifyPublicIpDnsNameOptionsCommandOutput}
 * @see {@link ModifyPublicIpDnsNameOptionsCommandInput} for command's `input` shape.
 * @see {@link ModifyPublicIpDnsNameOptionsCommandOutput} for command's `response` shape.
 * @see {@link EC2ClientResolvedConfig | config} for EC2Client's `config` shape.
 *
 * @throws {@link EC2ServiceException}
 * <p>Base exception class for all service exceptions from EC2 service.</p>
 *
 *
 * @public
 */
export class ModifyPublicIpDnsNameOptionsCommand extends command<ModifyPublicIpDnsNameOptionsCommandInput, ModifyPublicIpDnsNameOptionsCommandOutput>(
  _ep0,
  _mw0,
  "ModifyPublicIpDnsNameOptions",
  ModifyPublicIpDnsNameOptions$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ModifyPublicIpDnsNameOptionsRequest;
      output: ModifyPublicIpDnsNameOptionsResult;
    };
    sdk: {
      input: ModifyPublicIpDnsNameOptionsCommandInput;
      output: ModifyPublicIpDnsNameOptionsCommandOutput;
    };
  };
}
