// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  DescribeVirtualEdgeNetworkRouteServerPeersRequest,
  DescribeVirtualEdgeNetworkRouteServerPeersResult,
} from "../models/models_5";
import { DescribeVirtualEdgeNetworkRouteServerPeers$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DescribeVirtualEdgeNetworkRouteServerPeersCommand}.
 */
export interface DescribeVirtualEdgeNetworkRouteServerPeersCommandInput extends DescribeVirtualEdgeNetworkRouteServerPeersRequest {}
/**
 * @public
 *
 * The output of {@link DescribeVirtualEdgeNetworkRouteServerPeersCommand}.
 */
export interface DescribeVirtualEdgeNetworkRouteServerPeersCommandOutput extends DescribeVirtualEdgeNetworkRouteServerPeersResult, __MetadataBearer {}

/**
 * <p>Describes one or more virtual edge network route server peers.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { EC2Client, DescribeVirtualEdgeNetworkRouteServerPeersCommand } from "@aws-sdk/client-ec2"; // ES Modules import
 * // const { EC2Client, DescribeVirtualEdgeNetworkRouteServerPeersCommand } = require("@aws-sdk/client-ec2"); // CommonJS import
 * // import type { EC2ClientConfig } from "@aws-sdk/client-ec2";
 * const config = {}; // type is EC2ClientConfig
 * const client = new EC2Client(config);
 * const input = { // DescribeVirtualEdgeNetworkRouteServerPeersRequest
 *   VirtualEdgeNetworkRouteServerPeerIds: [ // VirtualEdgeNetworkRouteServerPeerIdList
 *     "STRING_VALUE",
 *   ],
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
 * const command = new DescribeVirtualEdgeNetworkRouteServerPeersCommand(input);
 * const response = await client.send(command);
 * // { // DescribeVirtualEdgeNetworkRouteServerPeersResult
 * //   VirtualEdgeNetworkRouteServerPeers: [ // VirtualEdgeNetworkRouteServerPeerList
 * //     { // VirtualEdgeNetworkRouteServerPeer
 * //       VirtualEdgeNetworkRouteServerPeerId: "STRING_VALUE",
 * //       VirtualEdgeNetworkRouteServerPeerArn: "STRING_VALUE",
 * //       SecondarySubnetId: "STRING_VALUE",
 * //       OwnerId: "STRING_VALUE",
 * //       AvailabilityZoneId: "STRING_VALUE",
 * //       AvailabilityZone: "STRING_VALUE",
 * //       AmazonSideAsn: Number("long"),
 * //       Ipv4PeerAddressRange: "STRING_VALUE",
 * //       Ipv6PeerAddressRange: "STRING_VALUE",
 * //       BgpOptions: { // VirtualEdgeNetworkRouteServerPeerBgpOptions
 * //         PeerAsn: Number("long"),
 * //         PeerLivenessDetection: "bgp-keepalive" || "bfd",
 * //         BfdConfiguration: { // VirtualEdgeNetworkRouteServerPeerBfdConfiguration
 * //           Duration: Number("int"),
 * //           Multiplier: Number("int"),
 * //         },
 * //       },
 * //       State: "create-in-progress" || "create-complete" || "create-failed" || "delete-in-progress" || "delete-complete" || "delete-failed",
 * //       StateReason: "STRING_VALUE",
 * //       Tags: [ // TagList
 * //         { // Tag
 * //           Key: "STRING_VALUE",
 * //           Value: "STRING_VALUE",
 * //         },
 * //       ],
 * //       RouteServerEndpoint: "endpoint-1" || "endpoint-2",
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param DescribeVirtualEdgeNetworkRouteServerPeersCommandInput - {@link DescribeVirtualEdgeNetworkRouteServerPeersCommandInput}
 * @returns {@link DescribeVirtualEdgeNetworkRouteServerPeersCommandOutput}
 * @see {@link DescribeVirtualEdgeNetworkRouteServerPeersCommandInput} for command's `input` shape.
 * @see {@link DescribeVirtualEdgeNetworkRouteServerPeersCommandOutput} for command's `response` shape.
 * @see {@link EC2ClientResolvedConfig | config} for EC2Client's `config` shape.
 *
 * @throws {@link EC2ServiceException}
 * <p>Base exception class for all service exceptions from EC2 service.</p>
 *
 *
 * @example To describe specified route server peers
 * ```javascript
 * // This example describes the specified route server peers.
 * const input = {
 *   VirtualEdgeNetworkRouteServerPeerIds: [
 *     "venrsp-1234567890abcdef0",
 *     "venrsp-1234567890abcdef1"
 *   ]
 * };
 * const command = new DescribeVirtualEdgeNetworkRouteServerPeersCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   VirtualEdgeNetworkRouteServerPeers: [
 *     {
 *       AmazonSideAsn: 64512,
 *       AvailabilityZone: "us-east-1a",
 *       AvailabilityZoneId: "use1-az1",
 *       BgpOptions: {
 *         BfdConfiguration: {
 *           Duration: 100,
 *           Multiplier: 3
 *         },
 *         PeerAsn: 65001,
 *         PeerLivenessDetection: "bfd"
 *       },
 *       Ipv4PeerAddressRange: "10.0.0.16/29",
 *       OwnerId: "111122223333",
 *       RouteServerEndpoint: "endpoint-1",
 *       SecondarySubnetId: "ss-1234567890abcdef0",
 *       State: "create-complete",
 *       Tags: [
 *         {
 *           Key: "Name",
 *           Value: "Prod Route Server Peer"
 *         }
 *       ],
 *       VirtualEdgeNetworkRouteServerPeerArn: "arn:aws:ec2:us-east-1:111122223333:virtual-edge-network-route-server-peer/venrsp-1234567890abcdef0",
 *       VirtualEdgeNetworkRouteServerPeerId: "venrsp-1234567890abcdef0"
 *     },
 *     {
 *       AmazonSideAsn: 64512,
 *       AvailabilityZone: "us-east-1a",
 *       AvailabilityZoneId: "use1-az1",
 *       BgpOptions: {
 *         BfdConfiguration: {
 *           Duration: 100,
 *           Multiplier: 3
 *         },
 *         PeerAsn: 65001,
 *         PeerLivenessDetection: "bfd"
 *       },
 *       Ipv4PeerAddressRange: "10.0.0.16/29",
 *       OwnerId: "111122223333",
 *       RouteServerEndpoint: "endpoint-2",
 *       SecondarySubnetId: "ss-1234567890abcdef0",
 *       State: "create-complete",
 *       Tags: [
 *         {
 *           Key: "Name",
 *           Value: "Dev Route Server Peer"
 *         }
 *       ],
 *       VirtualEdgeNetworkRouteServerPeerArn: "arn:aws:ec2:us-east-1:111122223333:virtual-edge-network-route-server-peer/venrsp-1234567890abcdef1",
 *       VirtualEdgeNetworkRouteServerPeerId: "venrsp-1234567890abcdef1"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class DescribeVirtualEdgeNetworkRouteServerPeersCommand extends command<DescribeVirtualEdgeNetworkRouteServerPeersCommandInput, DescribeVirtualEdgeNetworkRouteServerPeersCommandOutput>(
  _ep0,
  _mw0,
  "DescribeVirtualEdgeNetworkRouteServerPeers",
  DescribeVirtualEdgeNetworkRouteServerPeers$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DescribeVirtualEdgeNetworkRouteServerPeersRequest;
      output: DescribeVirtualEdgeNetworkRouteServerPeersResult;
    };
    sdk: {
      input: DescribeVirtualEdgeNetworkRouteServerPeersCommandInput;
      output: DescribeVirtualEdgeNetworkRouteServerPeersCommandOutput;
    };
  };
}
