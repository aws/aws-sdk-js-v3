// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  DeleteVirtualEdgeNetworkGatewayRoutesRequest,
  DeleteVirtualEdgeNetworkGatewayRoutesResult,
} from "../models/models_3";
import { DeleteVirtualEdgeNetworkGatewayRoutes$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteVirtualEdgeNetworkGatewayRoutesCommand}.
 */
export interface DeleteVirtualEdgeNetworkGatewayRoutesCommandInput extends DeleteVirtualEdgeNetworkGatewayRoutesRequest {}
/**
 * @public
 *
 * The output of {@link DeleteVirtualEdgeNetworkGatewayRoutesCommand}.
 */
export interface DeleteVirtualEdgeNetworkGatewayRoutesCommandOutput extends DeleteVirtualEdgeNetworkGatewayRoutesResult, __MetadataBearer {}

/**
 * <p>Deletes one or more static routes from a virtual edge network gateway route table.</p>
 *          <p>You identify each route by its destination CIDR block. Route deletions are atomic: either all of the specified routes are deleted or none of them are.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { EC2Client, DeleteVirtualEdgeNetworkGatewayRoutesCommand } from "@aws-sdk/client-ec2"; // ES Modules import
 * // const { EC2Client, DeleteVirtualEdgeNetworkGatewayRoutesCommand } = require("@aws-sdk/client-ec2"); // CommonJS import
 * // import type { EC2ClientConfig } from "@aws-sdk/client-ec2";
 * const config = {}; // type is EC2ClientConfig
 * const client = new EC2Client(config);
 * const input = { // DeleteVirtualEdgeNetworkGatewayRoutesRequest
 *   VirtualEdgeNetworkGatewayRouteTableId: "STRING_VALUE", // required
 *   DryRun: true || false,
 *   Ipv4DestinationCidrBlocks: [ // VirtualEdgeNetworkGatewayDestinationCidrBlockList
 *     "STRING_VALUE",
 *   ],
 *   Ipv6DestinationCidrBlocks: [
 *     "STRING_VALUE",
 *   ],
 * };
 * const command = new DeleteVirtualEdgeNetworkGatewayRoutesCommand(input);
 * const response = await client.send(command);
 * // { // DeleteVirtualEdgeNetworkGatewayRoutesResult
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
 * @param DeleteVirtualEdgeNetworkGatewayRoutesCommandInput - {@link DeleteVirtualEdgeNetworkGatewayRoutesCommandInput}
 * @returns {@link DeleteVirtualEdgeNetworkGatewayRoutesCommandOutput}
 * @see {@link DeleteVirtualEdgeNetworkGatewayRoutesCommandInput} for command's `input` shape.
 * @see {@link DeleteVirtualEdgeNetworkGatewayRoutesCommandOutput} for command's `response` shape.
 * @see {@link EC2ClientResolvedConfig | config} for EC2Client's `config` shape.
 *
 * @throws {@link EC2ServiceException}
 * <p>Base exception class for all service exceptions from EC2 service.</p>
 *
 *
 * @example To delete a route from a route table
 * ```javascript
 * // This example deletes the default route from a route table.
 * const input = {
 *   Ipv4DestinationCidrBlocks: [
 *     "0.0.0.0/0"
 *   ],
 *   VirtualEdgeNetworkGatewayRouteTableId: "vengw-rtb-1234567890abcdef0"
 * };
 * const command = new DeleteVirtualEdgeNetworkGatewayRoutesCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   VirtualEdgeNetworkGatewayRoutes: [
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
export class DeleteVirtualEdgeNetworkGatewayRoutesCommand extends command<DeleteVirtualEdgeNetworkGatewayRoutesCommandInput, DeleteVirtualEdgeNetworkGatewayRoutesCommandOutput>(
  _ep0,
  _mw0,
  "DeleteVirtualEdgeNetworkGatewayRoutes",
  DeleteVirtualEdgeNetworkGatewayRoutes$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteVirtualEdgeNetworkGatewayRoutesRequest;
      output: DeleteVirtualEdgeNetworkGatewayRoutesResult;
    };
    sdk: {
      input: DeleteVirtualEdgeNetworkGatewayRoutesCommandInput;
      output: DeleteVirtualEdgeNetworkGatewayRoutesCommandOutput;
    };
  };
}
