// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  DescribeVirtualEdgeNetworkGatewayRouteTableRibRequest,
  DescribeVirtualEdgeNetworkGatewayRouteTableRibResult,
} from "../models/models_5";
import { DescribeVirtualEdgeNetworkGatewayRouteTableRib$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DescribeVirtualEdgeNetworkGatewayRouteTableRibCommand}.
 */
export interface DescribeVirtualEdgeNetworkGatewayRouteTableRibCommandInput extends DescribeVirtualEdgeNetworkGatewayRouteTableRibRequest {}
/**
 * @public
 *
 * The output of {@link DescribeVirtualEdgeNetworkGatewayRouteTableRibCommand}.
 */
export interface DescribeVirtualEdgeNetworkGatewayRouteTableRibCommandOutput extends DescribeVirtualEdgeNetworkGatewayRouteTableRibResult, __MetadataBearer {}

/**
 * <p>Describes the routing information base (RIB) of a virtual edge network gateway route table.</p>
 *          <p>The RIB contains all candidate routes for the route table, including static routes and routes learned from route server peers. For each route, <code>filtered</code> indicates whether the route is filtered out of the forwarding information base (FIB), and <code>filteredReason</code> indicates why. To view only the routes that are applied to traffic, use <a>DescribeVirtualEdgeNetworkGatewayRouteTableFib</a>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { EC2Client, DescribeVirtualEdgeNetworkGatewayRouteTableRibCommand } from "@aws-sdk/client-ec2"; // ES Modules import
 * // const { EC2Client, DescribeVirtualEdgeNetworkGatewayRouteTableRibCommand } = require("@aws-sdk/client-ec2"); // CommonJS import
 * // import type { EC2ClientConfig } from "@aws-sdk/client-ec2";
 * const config = {}; // type is EC2ClientConfig
 * const client = new EC2Client(config);
 * const input = { // DescribeVirtualEdgeNetworkGatewayRouteTableRibRequest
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
 * const command = new DescribeVirtualEdgeNetworkGatewayRouteTableRibCommand(input);
 * const response = await client.send(command);
 * // { // DescribeVirtualEdgeNetworkGatewayRouteTableRibResult
 * //   VirtualEdgeNetworkGatewayRoutes: [ // VirtualEdgeNetworkGatewayRouteRibEntryList
 * //     { // VirtualEdgeNetworkGatewayRouteRibEntry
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
 * //       AnnouncementTarget: "local" || "aws-global-network" || "internet",
 * //       BorderScope: "region" || "continental" || "global",
 * //       InternetScope: "city",
 * //       PrependCount: Number("int"),
 * //       RoutePreference: Number("int"),
 * //       Origin: "create-virtual-edge-network-gateway-route" || "route-server-peer-endpoint-1" || "route-server-peer-endpoint-2",
 * //       Status: "active" || "mismatch",
 * //       AsPathLength: Number("int"),
 * //       Med: Number("int"),
 * //       LocalPref: Number("int"),
 * //       Mtu: Number("int"),
 * //       Filtered: true || false,
 * //       FilteredReason: "route-propagation-disabled" || "prefix-not-allowed" || "bogon-or-martian" || "prefix-length-exceeded" || "prefix-limit-exceeded" || "transit-violation" || "dampened" || "another-route-preferred" || "private-prefix-requires-community" || "invalid-prepend-value" || "invalid-scope-community-value" || "internal-error",
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param DescribeVirtualEdgeNetworkGatewayRouteTableRibCommandInput - {@link DescribeVirtualEdgeNetworkGatewayRouteTableRibCommandInput}
 * @returns {@link DescribeVirtualEdgeNetworkGatewayRouteTableRibCommandOutput}
 * @see {@link DescribeVirtualEdgeNetworkGatewayRouteTableRibCommandInput} for command's `input` shape.
 * @see {@link DescribeVirtualEdgeNetworkGatewayRouteTableRibCommandOutput} for command's `response` shape.
 * @see {@link EC2ClientResolvedConfig | config} for EC2Client's `config` shape.
 *
 * @throws {@link EC2ServiceException}
 * <p>Base exception class for all service exceptions from EC2 service.</p>
 *
 *
 * @example To describe the RIB of a route table
 * ```javascript
 * // This example describes the RIB of the specified route table. It contains a route learned from a route server peer and announced to the global network, plus a static default route.
 * const input = {
 *   VirtualEdgeNetworkGatewayRouteTableId: "vengw-rtb-1234567890abcdef0"
 * };
 * const command = new DescribeVirtualEdgeNetworkGatewayRouteTableRibCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   VirtualEdgeNetworkGatewayRoutes: [
 *     {
 *       AnnouncementTarget: "aws-global-network",
 *       AsPathLength: 1,
 *       BorderScope: "region",
 *       Filtered: false,
 *       Ipv4DestinationCidrBlock: "203.0.113.128/25",
 *       LocalPref: 100,
 *       Med: 0,
 *       Mtu: 8500,
 *       Origin: "route-server-peer-endpoint-1",
 *       PrependCount: 1,
 *       RoutePreference: 100,
 *       Status: "active",
 *       TargetType: "subnet",
 *       Targets: [
 *         {
 *           Ipv4Address: "10.0.0.10",
 *           Weight: 1
 *         }
 *       ]
 *     },
 *     {
 *       Filtered: false,
 *       Ipv4DestinationCidrBlock: "0.0.0.0/0",
 *       Mtu: 1500,
 *       Origin: "create-virtual-edge-network-gateway-route",
 *       RoutePreference: 1,
 *       TargetType: "internet"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class DescribeVirtualEdgeNetworkGatewayRouteTableRibCommand extends command<DescribeVirtualEdgeNetworkGatewayRouteTableRibCommandInput, DescribeVirtualEdgeNetworkGatewayRouteTableRibCommandOutput>(
  _ep0,
  _mw0,
  "DescribeVirtualEdgeNetworkGatewayRouteTableRib",
  DescribeVirtualEdgeNetworkGatewayRouteTableRib$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DescribeVirtualEdgeNetworkGatewayRouteTableRibRequest;
      output: DescribeVirtualEdgeNetworkGatewayRouteTableRibResult;
    };
    sdk: {
      input: DescribeVirtualEdgeNetworkGatewayRouteTableRibCommandInput;
      output: DescribeVirtualEdgeNetworkGatewayRouteTableRibCommandOutput;
    };
  };
}
