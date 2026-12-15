// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateSecondaryNetworkAclRequest, CreateSecondaryNetworkAclResult } from "../models/models_2";
import { CreateSecondaryNetworkAcl$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateSecondaryNetworkAclCommand}.
 */
export interface CreateSecondaryNetworkAclCommandInput extends CreateSecondaryNetworkAclRequest {}
/**
 * @public
 *
 * The output of {@link CreateSecondaryNetworkAclCommand}.
 */
export interface CreateSecondaryNetworkAclCommandOutput extends CreateSecondaryNetworkAclResult, __MetadataBearer {}

/**
 * <p>Creates a secondary network ACL in a secondary network.</p>
 *          <p>A secondary network ACL provides stateless filtering of inbound and outbound traffic for the secondary subnets that it is associated with.</p>
 *          <p>A secondary network ACL doesn't filter traffic between instances in the same secondary subnet. Traffic that matches no entry is denied. This operation is supported only for <code>virtual-edge</code> secondary networks.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { EC2Client, CreateSecondaryNetworkAclCommand } from "@aws-sdk/client-ec2"; // ES Modules import
 * // const { EC2Client, CreateSecondaryNetworkAclCommand } = require("@aws-sdk/client-ec2"); // CommonJS import
 * // import type { EC2ClientConfig } from "@aws-sdk/client-ec2";
 * const config = {}; // type is EC2ClientConfig
 * const client = new EC2Client(config);
 * const input = { // CreateSecondaryNetworkAclRequest
 *   AddressType: "ipv4" || "ipv6",
 *   ClientToken: "STRING_VALUE",
 *   DryRun: true || false,
 *   SecondaryNetworkId: "STRING_VALUE", // required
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
 * const command = new CreateSecondaryNetworkAclCommand(input);
 * const response = await client.send(command);
 * // { // CreateSecondaryNetworkAclResult
 * //   SecondaryNetworkAcl: { // SecondaryNetworkAcl
 * //     SecondaryNetworkAclId: "STRING_VALUE",
 * //     SecondaryNetworkAclArn: "STRING_VALUE",
 * //     SecondaryNetworkId: "STRING_VALUE",
 * //     OwnerId: "STRING_VALUE",
 * //     AvailabilityZoneId: "STRING_VALUE",
 * //     AvailabilityZone: "STRING_VALUE",
 * //     AddressType: "ipv4" || "ipv6",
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
 * @param CreateSecondaryNetworkAclCommandInput - {@link CreateSecondaryNetworkAclCommandInput}
 * @returns {@link CreateSecondaryNetworkAclCommandOutput}
 * @see {@link CreateSecondaryNetworkAclCommandInput} for command's `input` shape.
 * @see {@link CreateSecondaryNetworkAclCommandOutput} for command's `response` shape.
 * @see {@link EC2ClientResolvedConfig | config} for EC2Client's `config` shape.
 *
 * @throws {@link EC2ServiceException}
 * <p>Base exception class for all service exceptions from EC2 service.</p>
 *
 *
 * @example To create a secondary network ACL
 * ```javascript
 * // This example creates an IPv4 secondary network ACL in a secondary network.
 * const input = {
 *   AddressType: "ipv4",
 *   ClientToken: "550e8400-e29b-41d4-a716-446655440000",
 *   SecondaryNetworkId: "sn-1234567890abcdef0",
 *   TagSpecifications: [
 *     {
 *       ResourceType: "secondary-network-acl",
 *       Tags: [
 *         {
 *           Key: "Name",
 *           Value: "Prod Network ACL"
 *         },
 *         {
 *           Key: "Environment",
 *           Value: "Production"
 *         }
 *       ]
 *     }
 *   ]
 * };
 * const command = new CreateSecondaryNetworkAclCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   ClientToken: "550e8400-e29b-41d4-a716-446655440000",
 *   SecondaryNetworkAcl: {
 *     AddressType: "ipv4",
 *     AvailabilityZone: "us-east-1a",
 *     AvailabilityZoneId: "use1-az1",
 *     OwnerId: "111122223333",
 *     SecondaryNetworkAclArn: "arn:aws:ec2:us-east-1:111122223333:secondary-network-acl/snacl-1234567890abcdef0",
 *     SecondaryNetworkAclId: "snacl-1234567890abcdef0",
 *     SecondaryNetworkId: "sn-1234567890abcdef0",
 *     State: "create-in-progress",
 *     Tags: [
 *       {
 *         Key: "Name",
 *         Value: "Prod Network ACL"
 *       },
 *       {
 *         Key: "Environment",
 *         Value: "Production"
 *       }
 *     ]
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class CreateSecondaryNetworkAclCommand extends command<CreateSecondaryNetworkAclCommandInput, CreateSecondaryNetworkAclCommandOutput>(
  _ep0,
  _mw0,
  "CreateSecondaryNetworkAcl",
  CreateSecondaryNetworkAcl$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateSecondaryNetworkAclRequest;
      output: CreateSecondaryNetworkAclResult;
    };
    sdk: {
      input: CreateSecondaryNetworkAclCommandInput;
      output: CreateSecondaryNetworkAclCommandOutput;
    };
  };
}
