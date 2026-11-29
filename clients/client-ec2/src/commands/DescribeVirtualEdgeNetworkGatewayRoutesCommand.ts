// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  DescribeVirtualEdgeNetworkGatewayRoutesRequest,
  DescribeVirtualEdgeNetworkGatewayRoutesResult,
} from "../models/models_5";
import { DescribeVirtualEdgeNetworkGatewayRoutes$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DescribeVirtualEdgeNetworkGatewayRoutesCommand}.
 */
export interface DescribeVirtualEdgeNetworkGatewayRoutesCommandInput extends DescribeVirtualEdgeNetworkGatewayRoutesRequest {}
/**
 * @public
 *
 * The output of {@link DescribeVirtualEdgeNetworkGatewayRoutesCommand}.
 */
export interface DescribeVirtualEdgeNetworkGatewayRoutesCommandOutput extends DescribeVirtualEdgeNetworkGatewayRoutesResult, __MetadataBearer {}

/**
 * <p>Describes the static routes in your virtual edge network gateway route tables.</p>
 *          <p>This operation returns only static routes. For more information about viewing all routes in a route table, including routes learned from route server peers, see <a>DescribeVirtualEdgeNetworkGatewayRouteTableRib</a>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { EC2Client, DescribeVirtualEdgeNetworkGatewayRoutesCommand } from "@aws-sdk/client-ec2"; // ES Modules import
 * // const { EC2Client, DescribeVirtualEdgeNetworkGatewayRoutesCommand } = require("@aws-sdk/client-ec2"); // CommonJS import
 * // import type { EC2ClientConfig } from "@aws-sdk/client-ec2";
 * const config = {}; // type is EC2ClientConfig
 * const client = new EC2Client(config);
 * const input = { // DescribeVirtualEdgeNetworkGatewayRoutesRequest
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
 * const command = new DescribeVirtualEdgeNetworkGatewayRoutesCommand(input);
 * const response = await client.send(command);
 * // { // DescribeVirtualEdgeNetworkGatewayRoutesResult
 * //   VirtualEdgeNetworkGatewayRoutes: [ // VirtualEdgeNetworkGatewayRouteList
 * //     { // VirtualEdgeNetworkGatewayRoute
 * //       VirtualEdgeNetworkGatewayRouteTableId: "STRING_VALUE",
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
 * //       ReachabilityScopes: [ // VirtualEdgeNetworkGatewayRouteReachabilityScopeList
 * //         "internet" || "aws-global-network",
 * //       ],
 * //       RoutePreference: Number("int"),
 * //       Mtu: Number("int"),
 * //       OwnerId: "STRING_VALUE",
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param DescribeVirtualEdgeNetworkGatewayRoutesCommandInput - {@link DescribeVirtualEdgeNetworkGatewayRoutesCommandInput}
 * @returns {@link DescribeVirtualEdgeNetworkGatewayRoutesCommandOutput}
 * @see {@link DescribeVirtualEdgeNetworkGatewayRoutesCommandInput} for command's `input` shape.
 * @see {@link DescribeVirtualEdgeNetworkGatewayRoutesCommandOutput} for command's `response` shape.
 * @see {@link EC2ClientResolvedConfig | config} for EC2Client's `config` shape.
 *
 * @throws {@link EC2ServiceException}
 * <p>Base exception class for all service exceptions from EC2 service.</p>
 *
 *
 * @example To describe the static routes in a route table
 * ```javascript
 * // This example describes the static routes in the specified route table.
 * const input = {
 *   Filters: [
 *     {
 *       Name: "virtual-edge-network-gateway-route-table-id",
 *       Values: [
 *         "vengw-rtb-1234567890abcdef0"
 *       ]
 *     }
 *   ]
 * };
 * const command = new DescribeVirtualEdgeNetworkGatewayRoutesCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   VirtualEdgeNetworkGatewayRoutes: [
 *     {
 *       Ipv4DestinationCidrBlock: "203.0.113.0/24",
 *       Mtu: 8500,
 *       OwnerId: "111122223333",
 *       ReachabilityScopes: [
 *         "internet"
 *       ],
 *       RoutePreference: 1,
 *       TargetType: "subnet",
 *       Targets: [
 *         {
 *           SecondaryInterfaceId: "si-1234567890abcdef0",
 *           Weight: 1
 *         }
 *       ],
 *       VirtualEdgeNetworkGatewayRouteTableId: "vengw-rtb-1234567890abcdef0"
 *     },
 *     {
 *       Ipv4DestinationCidrBlock: "0.0.0.0/0",
 *       Mtu: 1500,
 *       OwnerId: "111122223333",
 *       RoutePreference: 1,
 *       TargetType: "internet",
 *       VirtualEdgeNetworkGatewayRouteTableId: "vengw-rtb-1234567890abcdef0"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class DescribeVirtualEdgeNetworkGatewayRoutesCommand extends command<DescribeVirtualEdgeNetworkGatewayRoutesCommandInput, DescribeVirtualEdgeNetworkGatewayRoutesCommandOutput>(
  _ep0,
  _mw0,
  "DescribeVirtualEdgeNetworkGatewayRoutes",
  DescribeVirtualEdgeNetworkGatewayRoutes$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DescribeVirtualEdgeNetworkGatewayRoutesRequest;
      output: DescribeVirtualEdgeNetworkGatewayRoutesResult;
    };
    sdk: {
      input: DescribeVirtualEdgeNetworkGatewayRoutesCommandInput;
      output: DescribeVirtualEdgeNetworkGatewayRoutesCommandOutput;
    };
  };
}
