// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  CreateSecondaryNetworkAclAssociationRequest,
  CreateSecondaryNetworkAclAssociationResult,
} from "../models/models_2";
import { CreateSecondaryNetworkAclAssociation$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateSecondaryNetworkAclAssociationCommand}.
 */
export interface CreateSecondaryNetworkAclAssociationCommandInput extends CreateSecondaryNetworkAclAssociationRequest {}
/**
 * @public
 *
 * The output of {@link CreateSecondaryNetworkAclAssociationCommand}.
 */
export interface CreateSecondaryNetworkAclAssociationCommandOutput extends CreateSecondaryNetworkAclAssociationResult, __MetadataBearer {}

/**
 * <p>Associates a secondary network ACL with a secondary subnet. The secondary network ACL and the secondary subnet must belong to the same secondary network. The address family of the secondary network ACL must match the address family of the secondary subnet's CIDR block. This operation is supported only for secondary subnets in <code>virtual-edge</code> secondary networks.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { EC2Client, CreateSecondaryNetworkAclAssociationCommand } from "@aws-sdk/client-ec2"; // ES Modules import
 * // const { EC2Client, CreateSecondaryNetworkAclAssociationCommand } = require("@aws-sdk/client-ec2"); // CommonJS import
 * // import type { EC2ClientConfig } from "@aws-sdk/client-ec2";
 * const config = {}; // type is EC2ClientConfig
 * const client = new EC2Client(config);
 * const input = { // CreateSecondaryNetworkAclAssociationRequest
 *   ClientToken: "STRING_VALUE",
 *   DryRun: true || false,
 *   SecondaryNetworkAclId: "STRING_VALUE", // required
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
 * const command = new CreateSecondaryNetworkAclAssociationCommand(input);
 * const response = await client.send(command);
 * // { // CreateSecondaryNetworkAclAssociationResult
 * //   SecondaryNetworkAclAssociation: { // SecondaryNetworkAclAssociation
 * //     SecondaryNetworkAclAssociationId: "STRING_VALUE",
 * //     SecondaryNetworkAclAssociationArn: "STRING_VALUE",
 * //     SecondaryNetworkAclId: "STRING_VALUE",
 * //     SecondarySubnetId: "STRING_VALUE",
 * //     OwnerId: "STRING_VALUE",
 * //     AvailabilityZoneId: "STRING_VALUE",
 * //     AvailabilityZone: "STRING_VALUE",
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
 * @param CreateSecondaryNetworkAclAssociationCommandInput - {@link CreateSecondaryNetworkAclAssociationCommandInput}
 * @returns {@link CreateSecondaryNetworkAclAssociationCommandOutput}
 * @see {@link CreateSecondaryNetworkAclAssociationCommandInput} for command's `input` shape.
 * @see {@link CreateSecondaryNetworkAclAssociationCommandOutput} for command's `response` shape.
 * @see {@link EC2ClientResolvedConfig | config} for EC2Client's `config` shape.
 *
 * @throws {@link EC2ServiceException}
 * <p>Base exception class for all service exceptions from EC2 service.</p>
 *
 *
 * @example To associate a secondary network ACL with a secondary subnet
 * ```javascript
 * // This example associates a secondary network ACL with a secondary subnet.
 * const input = {
 *   ClientToken: "550e8400-e29b-41d4-a716-446655440000",
 *   SecondaryNetworkAclId: "snacl-1234567890abcdef0",
 *   SecondarySubnetId: "ss-1234567890abcdef0",
 *   TagSpecifications: [
 *     {
 *       ResourceType: "secondary-network-acl-association",
 *       Tags: [
 *         {
 *           Key: "Name",
 *           Value: "Prod Network ACL Association"
 *         },
 *         {
 *           Key: "Environment",
 *           Value: "Production"
 *         }
 *       ]
 *     }
 *   ]
 * };
 * const command = new CreateSecondaryNetworkAclAssociationCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   ClientToken: "550e8400-e29b-41d4-a716-446655440000",
 *   SecondaryNetworkAclAssociation: {
 *     AvailabilityZone: "us-east-1a",
 *     AvailabilityZoneId: "use1-az1",
 *     OwnerId: "111122223333",
 *     SecondaryNetworkAclAssociationArn: "arn:aws:ec2:us-east-1:111122223333:secondary-network-acl-association/snacl-assoc-1234567890abcdef0",
 *     SecondaryNetworkAclAssociationId: "snacl-assoc-1234567890abcdef0",
 *     SecondaryNetworkAclId: "snacl-1234567890abcdef0",
 *     SecondarySubnetId: "ss-1234567890abcdef0",
 *     State: "create-in-progress",
 *     Tags: [
 *       {
 *         Key: "Name",
 *         Value: "Prod Network ACL Association"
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
export class CreateSecondaryNetworkAclAssociationCommand extends command<CreateSecondaryNetworkAclAssociationCommandInput, CreateSecondaryNetworkAclAssociationCommandOutput>(
  _ep0,
  _mw0,
  "CreateSecondaryNetworkAclAssociation",
  CreateSecondaryNetworkAclAssociation$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateSecondaryNetworkAclAssociationRequest;
      output: CreateSecondaryNetworkAclAssociationResult;
    };
    sdk: {
      input: CreateSecondaryNetworkAclAssociationCommandInput;
      output: CreateSecondaryNetworkAclAssociationCommandOutput;
    };
  };
}
