// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  CreateVirtualEdgeNetworkGatewayRoutesRequest,
  CreateVirtualEdgeNetworkGatewayRoutesResult,
} from "../models/models_2";
import { CreateVirtualEdgeNetworkGatewayRoutes$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateVirtualEdgeNetworkGatewayRoutesCommand}.
 */
export interface CreateVirtualEdgeNetworkGatewayRoutesCommandInput extends CreateVirtualEdgeNetworkGatewayRoutesRequest {}
/**
 * @public
 *
 * The output of {@link CreateVirtualEdgeNetworkGatewayRoutesCommand}.
 */
export interface CreateVirtualEdgeNetworkGatewayRoutesCommandOutput extends CreateVirtualEdgeNetworkGatewayRoutesResult, __MetadataBearer {}

/**
 * <p>Creates one or more static routes in a virtual edge network gateway route table.</p>
 *          <p>The request creates all of the specified routes or none of them. Each destination CIDR block must be unique in the request and must not already exist in the route table.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { EC2Client, CreateVirtualEdgeNetworkGatewayRoutesCommand } from "@aws-sdk/client-ec2"; // ES Modules import
 * // const { EC2Client, CreateVirtualEdgeNetworkGatewayRoutesCommand } = require("@aws-sdk/client-ec2"); // CommonJS import
 * // import type { EC2ClientConfig } from "@aws-sdk/client-ec2";
 * const config = {}; // type is EC2ClientConfig
 * const client = new EC2Client(config);
 * const input = { // CreateVirtualEdgeNetworkGatewayRoutesRequest
 *   VirtualEdgeNetworkGatewayRouteTableId: "STRING_VALUE", // required
 *   DryRun: true || false,
 *   Routes: [ // VirtualEdgeNetworkGatewayRouteRequestList // required
 *     { // VirtualEdgeNetworkGatewayRouteRequest
 *       Ipv4DestinationCidrBlock: "STRING_VALUE",
 *       Ipv6DestinationCidrBlock: "STRING_VALUE",
 *       TargetType: "blackhole" || "internet" || "subnet",
 *       Targets: [ // VirtualEdgeNetworkGatewayRouteTargetRequestList
 *         { // VirtualEdgeNetworkGatewayRouteTargetRequest
 *           SecondarySubnetId: "STRING_VALUE",
 *           SecondaryInterfaceId: "STRING_VALUE",
 *           Ipv4Address: "STRING_VALUE",
 *           Ipv6Address: "STRING_VALUE",
 *           Weight: Number("int"),
 *         },
 *       ],
 *       ReachabilityScopes: [ // VirtualEdgeNetworkGatewayRouteReachabilityScopeList
 *         "internet" || "aws-global-network",
 *       ],
 *       RoutePreference: Number("int"),
 *     },
 *   ],
 * };
 * const command = new CreateVirtualEdgeNetworkGatewayRoutesCommand(input);
 * const response = await client.send(command);
 * // { // CreateVirtualEdgeNetworkGatewayRoutesResult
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
 * // };
 *
 * ```
 *
 * @param CreateVirtualEdgeNetworkGatewayRoutesCommandInput - {@link CreateVirtualEdgeNetworkGatewayRoutesCommandInput}
 * @returns {@link CreateVirtualEdgeNetworkGatewayRoutesCommandOutput}
 * @see {@link CreateVirtualEdgeNetworkGatewayRoutesCommandInput} for command's `input` shape.
 * @see {@link CreateVirtualEdgeNetworkGatewayRoutesCommandOutput} for command's `response` shape.
 * @see {@link EC2ClientResolvedConfig | config} for EC2Client's `config` shape.
 *
 * @throws {@link EC2ServiceException}
 * <p>Base exception class for all service exceptions from EC2 service.</p>
 *
 *
 * @example To create routes in a route table
 * ```javascript
 * // This example creates two routes in a route table. The first sends a public prefix to a secondary interface and announces it to the internet. The second is a default route to the internet.
 * const input = {
 *   Routes: [
 *     {
 *       Ipv4DestinationCidrBlock: "203.0.113.0/24",
 *       ReachabilityScopes: [
 *         "internet"
 *       ],
 *       TargetType: "subnet",
 *       Targets: [
 *         {
 *           SecondaryInterfaceId: "si-1234567890abcdef0",
 *           Weight: 1
 *         }
 *       ]
 *     },
 *     {
 *       Ipv4DestinationCidrBlock: "0.0.0.0/0",
 *       TargetType: "internet"
 *     }
 *   ],
 *   VirtualEdgeNetworkGatewayRouteTableId: "vengw-rtb-1234567890abcdef0"
 * };
 * const command = new CreateVirtualEdgeNetworkGatewayRoutesCommand(input);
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
export class CreateVirtualEdgeNetworkGatewayRoutesCommand extends command<CreateVirtualEdgeNetworkGatewayRoutesCommandInput, CreateVirtualEdgeNetworkGatewayRoutesCommandOutput>(
  _ep0,
  _mw0,
  "CreateVirtualEdgeNetworkGatewayRoutes",
  CreateVirtualEdgeNetworkGatewayRoutes$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateVirtualEdgeNetworkGatewayRoutesRequest;
      output: CreateVirtualEdgeNetworkGatewayRoutesResult;
    };
    sdk: {
      input: CreateVirtualEdgeNetworkGatewayRoutesCommandInput;
      output: CreateVirtualEdgeNetworkGatewayRoutesCommandOutput;
    };
  };
}
