// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  CreateVirtualEdgeNetworkGatewayAllowedAdvertisementRequest,
  CreateVirtualEdgeNetworkGatewayAllowedAdvertisementResult,
} from "../models/models_2";
import { CreateVirtualEdgeNetworkGatewayAllowedAdvertisement$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateVirtualEdgeNetworkGatewayAllowedAdvertisementCommand}.
 */
export interface CreateVirtualEdgeNetworkGatewayAllowedAdvertisementCommandInput extends CreateVirtualEdgeNetworkGatewayAllowedAdvertisementRequest {}
/**
 * @public
 *
 * The output of {@link CreateVirtualEdgeNetworkGatewayAllowedAdvertisementCommand}.
 */
export interface CreateVirtualEdgeNetworkGatewayAllowedAdvertisementCommandOutput extends CreateVirtualEdgeNetworkGatewayAllowedAdvertisementResult, __MetadataBearer {}

/**
 * <p>Creates an allowed advertisement for a virtual edge network gateway.</p>
 *          <p>An allowed advertisement specifies a CIDR block that the virtual edge network gateway is allowed to advertise, and where the CIDR block can be advertised.</p>
 *          <p>Specify one of the following combinations:</p>
 *          <ul>
 *             <li>
 *                <p>
 *                   <code>IpamPoolId</code> and exactly one of <code>Ipv4CidrBlock</code> or <code>Ipv6CidrBlock</code>, to allow a CIDR block from an IPAM pool.</p>
 *             </li>
 *             <li>
 *                <p>Exactly one of <code>Ipv4NetmaskLength</code> or <code>Ipv6NetmaskLength</code>, without <code>IpamPoolId</code> or a CIDR block, to have Amazon allocate a CIDR block of that size for you.</p>
 *             </li>
 *          </ul>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { EC2Client, CreateVirtualEdgeNetworkGatewayAllowedAdvertisementCommand } from "@aws-sdk/client-ec2"; // ES Modules import
 * // const { EC2Client, CreateVirtualEdgeNetworkGatewayAllowedAdvertisementCommand } = require("@aws-sdk/client-ec2"); // CommonJS import
 * // import type { EC2ClientConfig } from "@aws-sdk/client-ec2";
 * const config = {}; // type is EC2ClientConfig
 * const client = new EC2Client(config);
 * const input = { // CreateVirtualEdgeNetworkGatewayAllowedAdvertisementRequest
 *   VirtualEdgeNetworkGatewayId: "STRING_VALUE", // required
 *   DryRun: true || false,
 *   IpamPoolId: "STRING_VALUE",
 *   Ipv4CidrBlock: "STRING_VALUE",
 *   Ipv4NetmaskLength: Number("int"),
 *   Ipv6CidrBlock: "STRING_VALUE",
 *   Ipv6NetmaskLength: Number("int"),
 *   Types: [ // VirtualEdgeNetworkGatewayAllowedAdvertisementTypeList
 *     "internet" || "aws-global-network",
 *   ],
 * };
 * const command = new CreateVirtualEdgeNetworkGatewayAllowedAdvertisementCommand(input);
 * const response = await client.send(command);
 * // { // CreateVirtualEdgeNetworkGatewayAllowedAdvertisementResult
 * //   VirtualEdgeNetworkGatewayAllowedAdvertisement: { // VirtualEdgeNetworkGatewayAllowedAdvertisement
 * //     VirtualEdgeNetworkGatewayId: "STRING_VALUE",
 * //     IpamPoolId: "STRING_VALUE",
 * //     Ipv4CidrBlock: "STRING_VALUE",
 * //     Ipv6CidrBlock: "STRING_VALUE",
 * //     OwnerId: "STRING_VALUE",
 * //     State: "create-in-progress" || "create-complete" || "create-failed" || "delete-in-progress" || "delete-complete" || "delete-failed",
 * //     StateReason: "STRING_VALUE",
 * //     Types: [ // VirtualEdgeNetworkGatewayAllowedAdvertisementTypeList
 * //       "internet" || "aws-global-network",
 * //     ],
 * //   },
 * // };
 *
 * ```
 *
 * @param CreateVirtualEdgeNetworkGatewayAllowedAdvertisementCommandInput - {@link CreateVirtualEdgeNetworkGatewayAllowedAdvertisementCommandInput}
 * @returns {@link CreateVirtualEdgeNetworkGatewayAllowedAdvertisementCommandOutput}
 * @see {@link CreateVirtualEdgeNetworkGatewayAllowedAdvertisementCommandInput} for command's `input` shape.
 * @see {@link CreateVirtualEdgeNetworkGatewayAllowedAdvertisementCommandOutput} for command's `response` shape.
 * @see {@link EC2ClientResolvedConfig | config} for EC2Client's `config` shape.
 *
 * @throws {@link EC2ServiceException}
 * <p>Base exception class for all service exceptions from EC2 service.</p>
 *
 *
 * @example To allow a CIDR block from an IPAM pool to be advertised
 * ```javascript
 * // This example allows the virtual edge network gateway to advertise a CIDR block from an IPAM pool to the internet.
 * const input = {
 *   IpamPoolId: "ipam-pool-1234567890abcdef0",
 *   Ipv4CidrBlock: "203.0.113.0/24",
 *   Types: [
 *     "internet"
 *   ],
 *   VirtualEdgeNetworkGatewayId: "vengw-1234567890abcdef0"
 * };
 * const command = new CreateVirtualEdgeNetworkGatewayAllowedAdvertisementCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   VirtualEdgeNetworkGatewayAllowedAdvertisement: {
 *     IpamPoolId: "ipam-pool-1234567890abcdef0",
 *     Ipv4CidrBlock: "203.0.113.0/24",
 *     OwnerId: "111122223333",
 *     State: "create-in-progress",
 *     Types: [
 *       "internet"
 *     ],
 *     VirtualEdgeNetworkGatewayId: "vengw-1234567890abcdef0"
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class CreateVirtualEdgeNetworkGatewayAllowedAdvertisementCommand extends command<CreateVirtualEdgeNetworkGatewayAllowedAdvertisementCommandInput, CreateVirtualEdgeNetworkGatewayAllowedAdvertisementCommandOutput>(
  _ep0,
  _mw0,
  "CreateVirtualEdgeNetworkGatewayAllowedAdvertisement",
  CreateVirtualEdgeNetworkGatewayAllowedAdvertisement$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateVirtualEdgeNetworkGatewayAllowedAdvertisementRequest;
      output: CreateVirtualEdgeNetworkGatewayAllowedAdvertisementResult;
    };
    sdk: {
      input: CreateVirtualEdgeNetworkGatewayAllowedAdvertisementCommandInput;
      output: CreateVirtualEdgeNetworkGatewayAllowedAdvertisementCommandOutput;
    };
  };
}
