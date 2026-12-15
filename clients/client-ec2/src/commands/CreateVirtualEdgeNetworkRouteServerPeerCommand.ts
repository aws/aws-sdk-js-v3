// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  CreateVirtualEdgeNetworkRouteServerPeerRequest,
  CreateVirtualEdgeNetworkRouteServerPeerResult,
} from "../models/models_2";
import { CreateVirtualEdgeNetworkRouteServerPeer$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateVirtualEdgeNetworkRouteServerPeerCommand}.
 */
export interface CreateVirtualEdgeNetworkRouteServerPeerCommandInput extends CreateVirtualEdgeNetworkRouteServerPeerRequest {}
/**
 * @public
 *
 * The output of {@link CreateVirtualEdgeNetworkRouteServerPeerCommand}.
 */
export interface CreateVirtualEdgeNetworkRouteServerPeerCommandOutput extends CreateVirtualEdgeNetworkRouteServerPeerResult, __MetadataBearer {}

/**
 * <p>Creates a virtual edge network route server peer in a secondary subnet.</p>
 *          <p>A route server peer authorizes Border Gateway Protocol (BGP) sessions between a route server endpoint and your instances that run a BGP daemon in the secondary subnet.</p>
 *          <p>Each secondary subnet has two route server endpoints, <code>endpoint-1</code> and <code>endpoint-2</code>. Each route server peer connects to one endpoint, so for redundancy, create a route server peer for each endpoint with the same settings.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { EC2Client, CreateVirtualEdgeNetworkRouteServerPeerCommand } from "@aws-sdk/client-ec2"; // ES Modules import
 * // const { EC2Client, CreateVirtualEdgeNetworkRouteServerPeerCommand } = require("@aws-sdk/client-ec2"); // CommonJS import
 * // import type { EC2ClientConfig } from "@aws-sdk/client-ec2";
 * const config = {}; // type is EC2ClientConfig
 * const client = new EC2Client(config);
 * const input = { // CreateVirtualEdgeNetworkRouteServerPeerRequest
 *   ClientToken: "STRING_VALUE",
 *   AmazonSideAsn: Number("long"), // required
 *   BgpOptions: { // VirtualEdgeNetworkRouteServerPeerBgpOptionsRequest
 *     PeerAsn: Number("long"), // required
 *     PeerLivenessDetection: "bgp-keepalive" || "bfd",
 *     BfdConfiguration: { // VirtualEdgeNetworkRouteServerPeerBfdConfigurationRequest
 *       Duration: Number("int"),
 *       Multiplier: Number("int"),
 *     },
 *   },
 *   DryRun: true || false,
 *   Ipv4PeerAddressRange: "STRING_VALUE",
 *   Ipv6PeerAddressRange: "STRING_VALUE",
 *   SecondarySubnetId: "STRING_VALUE", // required
 *   TagSpecifications: [ // TagSpecificationList
 *     { // TagSpecification
 *       ResourceType: "capacity-reservation" || "client-vpn-endpoint" || "customer-gateway" || "carrier-gateway" || "coip-pool" || "declarative-policies-report" || "dedicated-host" || "dhcp-options" || "egress-only-internet-gateway" || "elastic-ip" || "elastic-gpu" || "export-image-task" || "export-instance-task" || "fca-policy" || "fleet" || "fpga-image" || "host-reservation" || "image" || "image-usage-report" || "import-image-task" || "import-snapshot-task" || "instance" || "instance-event-window" || "internet-gateway" || "ipam" || "ipam-pool" || "ipam-scope" || "ipv4pool-ec2" || "ipv6pool-ec2" || "key-pair" || "launch-template" || "local-gateway" || "local-gateway-route-table" || "local-gateway-virtual-interface" || "local-gateway-virtual-interface-group" || "local-gateway-route-table-vpc-association" || "local-gateway-route-table-virtual-interface-group-association" || "natgateway" || "network-acl" || "network-interface" || "network-insights-analysis" || "network-insights-path" || "network-insights-access-scope" || "network-insights-access-scope-analysis" || "outpost-lag" || "placement-group" || "prefix-list" || "replace-root-volume-task" || "reserved-instances" || "route-table" || "security-group" || "security-group-rule" || "service-link-virtual-interface" || "snapshot" || "spot-fleet-request" || "spot-instances-request" || "subnet" || "subnet-cidr-reservation" || "traffic-mirror-filter" || "traffic-mirror-session" || "traffic-mirror-target" || "transit-gateway" || "transit-gateway-attachment" || "transit-gateway-connect-peer" || "transit-gateway-multicast-domain" || "transit-gateway-policy-table" || "transit-gateway-metering-policy" || "transit-gateway-route-table" || "transit-gateway-route-table-announcement" || "volume" || "vpc" || "vpc-endpoint" || "vpc-endpoint-connection" || "vpc-endpoint-service" || "vpc-endpoint-service-permission" || "vpc-peering-connection" || "vpn-connection" || "vpn-gateway" || "vpc-flow-log" || "capacity-reservation-fleet" || "traffic-mirror-filter-rule" || "vpc-endpoint-connection-device-type" || "verified-access-instance" || "verified-access-group" || "verified-access-endpoint" || "verified-access-policy" || "verified-access-trust-provider" || "vpn-connection-device-type" || "vpc-block-public-access-exclusion" || "vpc-encryption-control" || "route-server" || "route-server-endpoint" || "route-server-peer" || "ipam-resource-discovery" || "ipam-resource-discovery-association" || "instance-connect-endpoint" || "verified-access-endpoint-target" || "ipam-external-resource-verification-token" || "capacity-block" || "mac-modification-task" || "ipam-prefix-list-resolver" || "ipam-policy" || "ipam-prefix-list-resolver-target" || "ipam-internet-registry-association" || "secondary-interface" || "secondary-network" || "secondary-subnet" || "capacity-manager-data-export" || "vpn-concentrator" || "ipam-pool-allocation" || "capacity-reservation-cancellation-quote" || "application-status-check" || "capacity-reservation-modification-quote" || "secondary-network-acl" || "secondary-network-acl-association" || "metric-category" || "virtual-edge-network-gateway" || "virtual-edge-network-gateway-route-table" || "virtual-edge-network-gateway-route-table-association" || "virtual-edge-network-route-server-peer",
 *       Tags: [ // TagList
 *         { // Tag
 *           Key: "STRING_VALUE",
 *           Value: "STRING_VALUE",
 *         },
 *       ],
 *     },
 *   ],
 *   RouteServerEndpoint: "endpoint-1" || "endpoint-2",
 * };
 * const command = new CreateVirtualEdgeNetworkRouteServerPeerCommand(input);
 * const response = await client.send(command);
 * // { // CreateVirtualEdgeNetworkRouteServerPeerResult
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
 * @param CreateVirtualEdgeNetworkRouteServerPeerCommandInput - {@link CreateVirtualEdgeNetworkRouteServerPeerCommandInput}
 * @returns {@link CreateVirtualEdgeNetworkRouteServerPeerCommandOutput}
 * @see {@link CreateVirtualEdgeNetworkRouteServerPeerCommandInput} for command's `input` shape.
 * @see {@link CreateVirtualEdgeNetworkRouteServerPeerCommandOutput} for command's `response` shape.
 * @see {@link EC2ClientResolvedConfig | config} for EC2Client's `config` shape.
 *
 * @throws {@link EC2ServiceException}
 * <p>Base exception class for all service exceptions from EC2 service.</p>
 *
 *
 * @example To create a route server peer
 * ```javascript
 * // This example creates a route server peer for endpoint-1 (10.0.0.3) that uses BFD. For redundancy, make a second call with RouteServerEndpoint set to endpoint-2.
 * const input = {
 *   AmazonSideAsn: 64512,
 *   BgpOptions: {
 *     BfdConfiguration: {
 *       Duration: 100,
 *       Multiplier: 3
 *     },
 *     PeerAsn: 65001,
 *     PeerLivenessDetection: "bfd"
 *   },
 *   ClientToken: "550e8400-e29b-41d4-a716-446655440000",
 *   Ipv4PeerAddressRange: "10.0.0.16/29",
 *   RouteServerEndpoint: "endpoint-1",
 *   SecondarySubnetId: "ss-1234567890abcdef0",
 *   TagSpecifications: [
 *     {
 *       ResourceType: "virtual-edge-network-route-server-peer",
 *       Tags: [
 *         {
 *           Key: "Name",
 *           Value: "Prod Route Server Peer"
 *         },
 *         {
 *           Key: "Environment",
 *           Value: "Production"
 *         }
 *       ]
 *     }
 *   ]
 * };
 * const command = new CreateVirtualEdgeNetworkRouteServerPeerCommand(input);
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
 *     State: "create-in-progress",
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
export class CreateVirtualEdgeNetworkRouteServerPeerCommand extends command<CreateVirtualEdgeNetworkRouteServerPeerCommandInput, CreateVirtualEdgeNetworkRouteServerPeerCommandOutput>(
  _ep0,
  _mw0,
  "CreateVirtualEdgeNetworkRouteServerPeer",
  CreateVirtualEdgeNetworkRouteServerPeer$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateVirtualEdgeNetworkRouteServerPeerRequest;
      output: CreateVirtualEdgeNetworkRouteServerPeerResult;
    };
    sdk: {
      input: CreateVirtualEdgeNetworkRouteServerPeerCommandInput;
      output: CreateVirtualEdgeNetworkRouteServerPeerCommandOutput;
    };
  };
}
