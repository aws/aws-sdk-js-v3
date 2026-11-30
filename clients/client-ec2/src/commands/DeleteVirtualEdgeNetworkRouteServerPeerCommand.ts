// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  DeleteVirtualEdgeNetworkRouteServerPeerRequest,
  DeleteVirtualEdgeNetworkRouteServerPeerResult,
} from "../models/models_3";
import { DeleteVirtualEdgeNetworkRouteServerPeer$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteVirtualEdgeNetworkRouteServerPeerCommand}.
 */
export interface DeleteVirtualEdgeNetworkRouteServerPeerCommandInput extends DeleteVirtualEdgeNetworkRouteServerPeerRequest {}
/**
 * @public
 *
 * The output of {@link DeleteVirtualEdgeNetworkRouteServerPeerCommand}.
 */
export interface DeleteVirtualEdgeNetworkRouteServerPeerCommandOutput extends DeleteVirtualEdgeNetworkRouteServerPeerResult, __MetadataBearer {}

/**
 * <p>Deletes a virtual edge network route server peer.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { EC2Client, DeleteVirtualEdgeNetworkRouteServerPeerCommand } from "@aws-sdk/client-ec2"; // ES Modules import
 * // const { EC2Client, DeleteVirtualEdgeNetworkRouteServerPeerCommand } = require("@aws-sdk/client-ec2"); // CommonJS import
 * // import type { EC2ClientConfig } from "@aws-sdk/client-ec2";
 * const config = {}; // type is EC2ClientConfig
 * const client = new EC2Client(config);
 * const input = { // DeleteVirtualEdgeNetworkRouteServerPeerRequest
 *   ClientToken: "STRING_VALUE",
 *   VirtualEdgeNetworkRouteServerPeerId: "STRING_VALUE", // required
 *   DryRun: true || false,
 * };
 * const command = new DeleteVirtualEdgeNetworkRouteServerPeerCommand(input);
 * const response = await client.send(command);
 * // { // DeleteVirtualEdgeNetworkRouteServerPeerResult
 * //   VirtualEdgeNetworkRouteServerPeer: { // VirtualEdgeNetworkRouteServerPeer
 * //     VirtualEdgeNetworkRouteServerPeerId: "STRING_VALUE",
 * //     VirtualEdgeNetworkRouteServerPeerArn: "STRING_VALUE",
 * //     SecondarySubnetId: "STRING_VALUE",
 * //     OwnerId: "STRING_VALUE",
 * //     AvailabilityZoneId: "STRING_VALUE",
 * //     AvailabilityZone: "STRING_VALUE",
 * //     AmazonSideAsn: Number("long"),
 * //     Ipv4PeerAddressRange: "STRING_VALUE",
 * //     Ipv6PeerAddressRange: "STRING_VALUE",
 * //     BgpOptions: { // VirtualEdgeNetworkRouteServerPeerBgpOptions
 * //       PeerAsn: Number("long"),
 * //       PeerLivenessDetection: "bgp-keepalive" || "bfd",
 * //       BfdConfiguration: { // VirtualEdgeNetworkRouteServerPeerBfdConfiguration
 * //         Duration: Number("int"),
 * //         Multiplier: Number("int"),
 * //       },
 * //     },
 * //     State: "create-in-progress" || "create-complete" || "create-failed" || "delete-in-progress" || "delete-complete" || "delete-failed",
 * //     StateReason: "STRING_VALUE",
 * //     Tags: [ // TagList
 * //       { // Tag
 * //         Key: "STRING_VALUE",
 * //         Value: "STRING_VALUE",
 * //       },
 * //     ],
 * //     RouteServerEndpoint: "endpoint-1" || "endpoint-2",
 * //   },
 * //   ClientToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param DeleteVirtualEdgeNetworkRouteServerPeerCommandInput - {@link DeleteVirtualEdgeNetworkRouteServerPeerCommandInput}
 * @returns {@link DeleteVirtualEdgeNetworkRouteServerPeerCommandOutput}
 * @see {@link DeleteVirtualEdgeNetworkRouteServerPeerCommandInput} for command's `input` shape.
 * @see {@link DeleteVirtualEdgeNetworkRouteServerPeerCommandOutput} for command's `response` shape.
 * @see {@link EC2ClientResolvedConfig | config} for EC2Client's `config` shape.
 *
 * @throws {@link EC2ServiceException}
 * <p>Base exception class for all service exceptions from EC2 service.</p>
 *
 *
 * @example To delete a route server peer
 * ```javascript
 * // This example deletes a route server peer.
 * const input = {
 *   ClientToken: "550e8400-e29b-41d4-a716-446655440000",
 *   VirtualEdgeNetworkRouteServerPeerId: "venrsp-1234567890abcdef0"
 * };
 * const command = new DeleteVirtualEdgeNetworkRouteServerPeerCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   ClientToken: "550e8400-e29b-41d4-a716-446655440000",
 *   VirtualEdgeNetworkRouteServerPeer: {
 *     AmazonSideAsn: 64512,
 *     AvailabilityZone: "us-east-1a",
 *     AvailabilityZoneId: "use1-az1",
 *     BgpOptions: {
 *       BfdConfiguration: {
 *         Duration: 100,
 *         Multiplier: 3
 *       },
 *       PeerAsn: 65001,
 *       PeerLivenessDetection: "bfd"
 *     },
 *     Ipv4PeerAddressRange: "10.0.0.16/29",
 *     OwnerId: "111122223333",
 *     RouteServerEndpoint: "endpoint-1",
 *     SecondarySubnetId: "ss-1234567890abcdef0",
 *     State: "delete-in-progress",
 *     Tags: [
 *       {
 *         Key: "Name",
 *         Value: "Prod Route Server Peer"
 *       },
 *       {
 *         Key: "Environment",
 *         Value: "Production"
 *       }
 *     ],
 *     VirtualEdgeNetworkRouteServerPeerArn: "arn:aws:ec2:us-east-1:111122223333:virtual-edge-network-route-server-peer/venrsp-1234567890abcdef0",
 *     VirtualEdgeNetworkRouteServerPeerId: "venrsp-1234567890abcdef0"
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class DeleteVirtualEdgeNetworkRouteServerPeerCommand extends command<DeleteVirtualEdgeNetworkRouteServerPeerCommandInput, DeleteVirtualEdgeNetworkRouteServerPeerCommandOutput>(
  _ep0,
  _mw0,
  "DeleteVirtualEdgeNetworkRouteServerPeer",
  DeleteVirtualEdgeNetworkRouteServerPeer$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteVirtualEdgeNetworkRouteServerPeerRequest;
      output: DeleteVirtualEdgeNetworkRouteServerPeerResult;
    };
    sdk: {
      input: DeleteVirtualEdgeNetworkRouteServerPeerCommandInput;
      output: DeleteVirtualEdgeNetworkRouteServerPeerCommandOutput;
    };
  };
}
