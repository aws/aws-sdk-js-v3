// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  CreateVirtualEdgeNetworkGatewayRouteTableAssociationRequest,
  CreateVirtualEdgeNetworkGatewayRouteTableAssociationResult,
} from "../models/models_2";
import { CreateVirtualEdgeNetworkGatewayRouteTableAssociation$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateVirtualEdgeNetworkGatewayRouteTableAssociationCommand}.
 */
export interface CreateVirtualEdgeNetworkGatewayRouteTableAssociationCommandInput extends CreateVirtualEdgeNetworkGatewayRouteTableAssociationRequest {}
/**
 * @public
 *
 * The output of {@link CreateVirtualEdgeNetworkGatewayRouteTableAssociationCommand}.
 */
export interface CreateVirtualEdgeNetworkGatewayRouteTableAssociationCommandOutput extends CreateVirtualEdgeNetworkGatewayRouteTableAssociationResult, __MetadataBearer {}

/**
 * <p>Associates a virtual edge network gateway route table with a secondary subnet.</p>
 *          <p>The secondary subnet must be in the same secondary network as the route table. The address family of the route table must match the address family of the secondary subnet CIDR block.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { EC2Client, CreateVirtualEdgeNetworkGatewayRouteTableAssociationCommand } from "@aws-sdk/client-ec2"; // ES Modules import
 * // const { EC2Client, CreateVirtualEdgeNetworkGatewayRouteTableAssociationCommand } = require("@aws-sdk/client-ec2"); // CommonJS import
 * // import type { EC2ClientConfig } from "@aws-sdk/client-ec2";
 * const config = {}; // type is EC2ClientConfig
 * const client = new EC2Client(config);
 * const input = { // CreateVirtualEdgeNetworkGatewayRouteTableAssociationRequest
 *   BgpOptions: { // VirtualEdgeNetworkGatewayRouteTableAssociationBgpOptionsRequest
 *     RoutePropagationEnabled: true || false,
 *     RouteFilter: { // VirtualEdgeNetworkGatewayRouteTableAssociationRouteFilterRequest
 *       MaxPrefixLength: Number("int"),
 *     },
 *   },
 *   ClientToken: "STRING_VALUE",
 *   VirtualEdgeNetworkGatewayRouteTableId: "STRING_VALUE", // required
 *   DryRun: true || false,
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
 * };
 * const command = new CreateVirtualEdgeNetworkGatewayRouteTableAssociationCommand(input);
 * const response = await client.send(command);
 * // { // CreateVirtualEdgeNetworkGatewayRouteTableAssociationResult
 * //   VirtualEdgeNetworkGatewayRouteTableAssociation: { // VirtualEdgeNetworkGatewayRouteTableAssociation
 * //     VirtualEdgeNetworkGatewayRouteTableAssociationId: "STRING_VALUE",
 * //     VirtualEdgeNetworkGatewayRouteTableAssociationArn: "STRING_VALUE",
 * //     VirtualEdgeNetworkGatewayRouteTableId: "STRING_VALUE",
 * //     SecondarySubnetId: "STRING_VALUE",
 * //     OwnerId: "STRING_VALUE",
 * //     AvailabilityZoneId: "STRING_VALUE",
 * //     AvailabilityZone: "STRING_VALUE",
 * //     BgpOptions: { // VirtualEdgeNetworkGatewayRouteTableAssociationBgpOptions
 * //       RoutePropagationEnabled: true || false,
 * //       RouteFilter: { // VirtualEdgeNetworkGatewayRouteTableAssociationRouteFilter
 * //         MaxPrefixLength: Number("int"),
 * //       },
 * //     },
 * //     State: "create-in-progress" || "create-complete" || "create-failed" || "update-in-progress" || "update-complete" || "update-failed" || "delete-in-progress" || "delete-complete" || "delete-failed",
 * //     StateReason: "STRING_VALUE",
 * //     Tags: [ // TagList
 * //       { // Tag
 * //         Key: "STRING_VALUE",
 * //         Value: "STRING_VALUE",
 * //       },
 * //     ],
 * //   },
 * //   ClientToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param CreateVirtualEdgeNetworkGatewayRouteTableAssociationCommandInput - {@link CreateVirtualEdgeNetworkGatewayRouteTableAssociationCommandInput}
 * @returns {@link CreateVirtualEdgeNetworkGatewayRouteTableAssociationCommandOutput}
 * @see {@link CreateVirtualEdgeNetworkGatewayRouteTableAssociationCommandInput} for command's `input` shape.
 * @see {@link CreateVirtualEdgeNetworkGatewayRouteTableAssociationCommandOutput} for command's `response` shape.
 * @see {@link EC2ClientResolvedConfig | config} for EC2Client's `config` shape.
 *
 * @throws {@link EC2ServiceException}
 * <p>Base exception class for all service exceptions from EC2 service.</p>
 *
 *
 * @example To associate a route table with a secondary subnet
 * ```javascript
 * // This example associates a route table with a secondary subnet, with route propagation enabled and a maximum prefix length of /28.
 * const input = {
 *   BgpOptions: {
 *     RouteFilter: {
 *       MaxPrefixLength: 28
 *     },
 *     RoutePropagationEnabled: true
 *   },
 *   ClientToken: "550e8400-e29b-41d4-a716-446655440000",
 *   SecondarySubnetId: "ss-1234567890abcdef0",
 *   TagSpecifications: [
 *     {
 *       ResourceType: "virtual-edge-network-gateway-route-table-association",
 *       Tags: [
 *         {
 *           Key: "Name",
 *           Value: "Prod Route Table Association"
 *         },
 *         {
 *           Key: "Environment",
 *           Value: "Production"
 *         }
 *       ]
 *     }
 *   ],
 *   VirtualEdgeNetworkGatewayRouteTableId: "vengw-rtb-1234567890abcdef0"
 * };
 * const command = new CreateVirtualEdgeNetworkGatewayRouteTableAssociationCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   ClientToken: "550e8400-e29b-41d4-a716-446655440000",
 *   VirtualEdgeNetworkGatewayRouteTableAssociation: {
 *     AvailabilityZone: "us-east-1a",
 *     AvailabilityZoneId: "use1-az1",
 *     BgpOptions: {
 *       RouteFilter: {
 *         MaxPrefixLength: 28
 *       },
 *       RoutePropagationEnabled: true
 *     },
 *     OwnerId: "111122223333",
 *     SecondarySubnetId: "ss-1234567890abcdef0",
 *     State: "create-in-progress",
 *     Tags: [
 *       {
 *         Key: "Name",
 *         Value: "Prod Route Table Association"
 *       },
 *       {
 *         Key: "Environment",
 *         Value: "Production"
 *       }
 *     ],
 *     VirtualEdgeNetworkGatewayRouteTableAssociationArn: "arn:aws:ec2:us-east-1:111122223333:virtual-edge-network-gateway-route-table-association/vengw-rtb-assoc-1234567890abcdef0",
 *     VirtualEdgeNetworkGatewayRouteTableAssociationId: "vengw-rtb-assoc-1234567890abcdef0",
 *     VirtualEdgeNetworkGatewayRouteTableId: "vengw-rtb-1234567890abcdef0"
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class CreateVirtualEdgeNetworkGatewayRouteTableAssociationCommand extends command<CreateVirtualEdgeNetworkGatewayRouteTableAssociationCommandInput, CreateVirtualEdgeNetworkGatewayRouteTableAssociationCommandOutput>(
  _ep0,
  _mw0,
  "CreateVirtualEdgeNetworkGatewayRouteTableAssociation",
  CreateVirtualEdgeNetworkGatewayRouteTableAssociation$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateVirtualEdgeNetworkGatewayRouteTableAssociationRequest;
      output: CreateVirtualEdgeNetworkGatewayRouteTableAssociationResult;
    };
    sdk: {
      input: CreateVirtualEdgeNetworkGatewayRouteTableAssociationCommandInput;
      output: CreateVirtualEdgeNetworkGatewayRouteTableAssociationCommandOutput;
    };
  };
}
