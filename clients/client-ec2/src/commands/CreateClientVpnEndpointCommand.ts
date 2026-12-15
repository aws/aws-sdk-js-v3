// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateClientVpnEndpointRequest, CreateClientVpnEndpointResult } from "../models/models_1";
import { CreateClientVpnEndpoint$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateClientVpnEndpointCommand}.
 */
export interface CreateClientVpnEndpointCommandInput extends CreateClientVpnEndpointRequest {}
/**
 * @public
 *
 * The output of {@link CreateClientVpnEndpointCommand}.
 */
export interface CreateClientVpnEndpointCommandOutput extends CreateClientVpnEndpointResult, __MetadataBearer {}

/**
 * <p>Creates a Client VPN endpoint. A Client VPN endpoint is the resource you create and configure to
 * 			enable and manage client VPN sessions. It is the destination endpoint at which all client VPN sessions
 * 			are terminated.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { EC2Client, CreateClientVpnEndpointCommand } from "@aws-sdk/client-ec2"; // ES Modules import
 * // const { EC2Client, CreateClientVpnEndpointCommand } = require("@aws-sdk/client-ec2"); // CommonJS import
 * // import type { EC2ClientConfig } from "@aws-sdk/client-ec2";
 * const config = {}; // type is EC2ClientConfig
 * const client = new EC2Client(config);
 * const input = { // CreateClientVpnEndpointRequest
 *   ClientCidrBlock: "STRING_VALUE",
 *   ServerCertificateArn: "STRING_VALUE", // required
 *   AuthenticationOptions: [ // ClientVpnAuthenticationRequestList // required
 *     { // ClientVpnAuthenticationRequest
 *       Type: "certificate-authentication" || "directory-service-authentication" || "federated-authentication",
 *       ActiveDirectory: { // DirectoryServiceAuthenticationRequest
 *         DirectoryId: "STRING_VALUE",
 *       },
 *       MutualAuthentication: { // CertificateAuthenticationRequest
 *         ClientRootCertificateChainArn: "STRING_VALUE",
 *       },
 *       FederatedAuthentication: { // FederatedAuthenticationRequest
 *         SAMLProviderArn: "STRING_VALUE",
 *         SelfServiceSAMLProviderArn: "STRING_VALUE",
 *       },
 *     },
 *   ],
 *   ConnectionLogOptions: { // ConnectionLogOptions
 *     Enabled: true || false,
 *     CloudwatchLogGroup: "STRING_VALUE",
 *     CloudwatchLogStream: "STRING_VALUE",
 *     IncludeAuthorizationPolicyContext: true || false,
 *   },
 *   DnsServers: [ // ValueStringList
 *     "STRING_VALUE",
 *   ],
 *   TransportProtocol: "tcp" || "udp",
 *   VpnPort: Number("int"),
 *   Description: "STRING_VALUE",
 *   SplitTunnel: true || false,
 *   DryRun: true || false,
 *   ClientToken: "STRING_VALUE",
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
 *   SecurityGroupIds: [ // ClientVpnSecurityGroupIdSet
 *     "STRING_VALUE",
 *   ],
 *   VpcId: "STRING_VALUE",
 *   SelfServicePortal: "enabled" || "disabled",
 *   ClientConnectOptions: { // ClientConnectOptions
 *     Enabled: true || false,
 *     LambdaFunctionArn: "STRING_VALUE",
 *   },
 *   SessionTimeoutHours: Number("int"),
 *   ClientLoginBannerOptions: { // ClientLoginBannerOptions
 *     Enabled: true || false,
 *     BannerText: "STRING_VALUE",
 *   },
 *   ClientRouteEnforcementOptions: { // ClientRouteEnforcementOptions
 *     Enforced: true || false,
 *   },
 *   DisconnectOnSessionTimeout: true || false,
 *   EndpointIpAddressType: "ipv4" || "ipv6" || "dual-stack",
 *   TrafficIpAddressType: "ipv4" || "ipv6" || "dual-stack",
 *   TransitGatewayConfiguration: { // TransitGatewayConfigurationInputStructure
 *     TransitGatewayId: "STRING_VALUE",
 *     AvailabilityZones: [ // ClientVpnAvailabilityZoneSet
 *       "STRING_VALUE",
 *     ],
 *     AvailabilityZoneIds: [ // ClientVpnAvailabilityZoneIdSet
 *       "STRING_VALUE",
 *     ],
 *   },
 *   DevicePostureOptions: { // DevicePostureOptions
 *     TrustProviders: [ // ClientVpnTrustProviderRequestList
 *       { // ClientVpnTrustProviderRequest
 *         TrustProviderType: "crowdstrike" || "jamf" || "jumpcloud",
 *         TenantId: "STRING_VALUE",
 *         PublicSigningKeyUrl: "STRING_VALUE",
 *       },
 *     ],
 *     Enabled: true || false,
 *   },
 * };
 * const command = new CreateClientVpnEndpointCommand(input);
 * const response = await client.send(command);
 * // { // CreateClientVpnEndpointResult
 * //   ClientVpnEndpointId: "STRING_VALUE",
 * //   Status: { // ClientVpnEndpointStatus
 * //     Code: "pending-associate" || "available" || "deleting" || "deleted" || "pending",
 * //     Message: "STRING_VALUE",
 * //   },
 * //   DnsName: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param CreateClientVpnEndpointCommandInput - {@link CreateClientVpnEndpointCommandInput}
 * @returns {@link CreateClientVpnEndpointCommandOutput}
 * @see {@link CreateClientVpnEndpointCommandInput} for command's `input` shape.
 * @see {@link CreateClientVpnEndpointCommandOutput} for command's `response` shape.
 * @see {@link EC2ClientResolvedConfig | config} for EC2Client's `config` shape.
 *
 * @throws {@link EC2ServiceException}
 * <p>Base exception class for all service exceptions from EC2 service.</p>
 *
 *
 * @public
 */
export class CreateClientVpnEndpointCommand extends command<CreateClientVpnEndpointCommandInput, CreateClientVpnEndpointCommandOutput>(
  _ep0,
  _mw0,
  "CreateClientVpnEndpoint",
  CreateClientVpnEndpoint$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateClientVpnEndpointRequest;
      output: CreateClientVpnEndpointResult;
    };
    sdk: {
      input: CreateClientVpnEndpointCommandInput;
      output: CreateClientVpnEndpointCommandOutput;
    };
  };
}
