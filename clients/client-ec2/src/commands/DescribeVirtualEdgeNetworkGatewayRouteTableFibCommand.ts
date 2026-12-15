// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  DescribeVirtualEdgeNetworkGatewayRouteTableFibRequest,
  DescribeVirtualEdgeNetworkGatewayRouteTableFibResult,
} from "../models/models_5";
import { DescribeVirtualEdgeNetworkGatewayRouteTableFib$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DescribeVirtualEdgeNetworkGatewayRouteTableFibCommand}.
 */
export interface DescribeVirtualEdgeNetworkGatewayRouteTableFibCommandInput extends DescribeVirtualEdgeNetworkGatewayRouteTableFibRequest {}
/**
 * @public
 *
 * The output of {@link DescribeVirtualEdgeNetworkGatewayRouteTableFibCommand}.
 */
export interface DescribeVirtualEdgeNetworkGatewayRouteTableFibCommandOutput extends DescribeVirtualEdgeNetworkGatewayRouteTableFibResult, __MetadataBearer {}

/**
 * <p>Describes the forwarding information base (FIB) of a virtual edge network gateway route table.</p>
 *          <p>The FIB contains the routes that are applied to traffic. For more information about viewing all candidate routes, including routes that are filtered out of the FIB, see <a>DescribeVirtualEdgeNetworkGatewayRouteTableRib</a>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { EC2Client, DescribeVirtualEdgeNetworkGatewayRouteTableFibCommand } from "@aws-sdk/client-ec2"; // ES Modules import
 * // const { EC2Client, DescribeVirtualEdgeNetworkGatewayRouteTableFibCommand } = require("@aws-sdk/client-ec2"); // CommonJS import
 * // import type { EC2ClientConfig } from "@aws-sdk/client-ec2";
 * const config = {}; // type is EC2ClientConfig
 * const client = new EC2Client(config);
 * const input = { // DescribeVirtualEdgeNetworkGatewayRouteTableFibRequest
 *   VirtualEdgeNetworkGatewayRouteTableId: "STRING_VALUE", // required
 *   DryRun: true || false,
 *   Filters: [ // FilterList
 *     { // Filter
 *       Name: "STRING_VALUE",
 *       Values: [ // ValueStringList
 *         "STRING_VALUE",
 *       ],
 *     },
 *   ],
 *   MaxResults: Number("int"),
 *   NextToken: "STRING_VALUE",
 * };
 * const command = new DescribeVirtualEdgeNetworkGatewayRouteTableFibCommand(input);
 * const response = await client.send(command);
 * // { // DescribeVirtualEdgeNetworkGatewayRouteTableFibResult
 * //   VirtualEdgeNetworkGatewayRoutes: [ // VirtualEdgeNetworkGatewayRouteFibEntryList
 * //     { // VirtualEdgeNetworkGatewayRouteFibEntry
 * //       Ipv4DestinationCidrBlock: "STRING_VALUE",
 * //       Ipv6DestinationCidrBlock: "STRING_VALUE",
 * //       TargetType: "blackhole" || "internet" || "subnet",
 * //       Targets: [ // VirtualEdgeNetworkGatewayRouteTargetList
 * //         { // VirtualEdgeNetworkGatewayRouteTarget
 * //           SecondarySubnetId: "STRING_VALUE",
 * //           SecondaryInterfaceId: "STRING_VALUE",
 * //           Ipv4Address: "STRING_VALUE",
 * //           Ipv6Address: "STRING_VALUE",
 * //           Weight: Number("int"),
 * //         },
 * //       ],
 * //       Mtu: Number("int"),
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param DescribeVirtualEdgeNetworkGatewayRouteTableFibCommandInput - {@link DescribeVirtualEdgeNetworkGatewayRouteTableFibCommandInput}
 * @returns {@link DescribeVirtualEdgeNetworkGatewayRouteTableFibCommandOutput}
 * @see {@link DescribeVirtualEdgeNetworkGatewayRouteTableFibCommandInput} for command's `input` shape.
 * @see {@link DescribeVirtualEdgeNetworkGatewayRouteTableFibCommandOutput} for command's `response` shape.
 * @see {@link EC2ClientResolvedConfig | config} for EC2Client's `config` shape.
 *
 * @throws {@link EC2ServiceException}
 * <p>Base exception class for all service exceptions from EC2 service.</p>
 *
 *
 * @example To describe the FIB of a route table
 * ```javascript
 * // This example describes the FIB of the specified route table, with a route learned from a route server peer and a static default route.
 * const input = {
 *   VirtualEdgeNetworkGatewayRouteTableId: "vengw-rtb-1234567890abcdef0"
 * };
 * const command = new DescribeVirtualEdgeNetworkGatewayRouteTableFibCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   VirtualEdgeNetworkGatewayRoutes: [
 *     {
 *       Ipv4DestinationCidrBlock: "203.0.113.128/25",
 *       Mtu: 8500,
 *       TargetType: "subnet",
 *       Targets: [
 *         {
 *           Ipv4Address: "10.0.0.10",
 *           Weight: 1
 *         }
 *       ]
 *     },
 *     {
 *       Ipv4DestinationCidrBlock: "0.0.0.0/0",
 *       Mtu: 1500,
 *       TargetType: "internet"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class DescribeVirtualEdgeNetworkGatewayRouteTableFibCommand extends command<DescribeVirtualEdgeNetworkGatewayRouteTableFibCommandInput, DescribeVirtualEdgeNetworkGatewayRouteTableFibCommandOutput>(
  _ep0,
  _mw0,
  "DescribeVirtualEdgeNetworkGatewayRouteTableFib",
  DescribeVirtualEdgeNetworkGatewayRouteTableFib$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DescribeVirtualEdgeNetworkGatewayRouteTableFibRequest;
      output: DescribeVirtualEdgeNetworkGatewayRouteTableFibResult;
    };
    sdk: {
      input: DescribeVirtualEdgeNetworkGatewayRouteTableFibCommandInput;
      output: DescribeVirtualEdgeNetworkGatewayRouteTableFibCommandOutput;
    };
  };
}
