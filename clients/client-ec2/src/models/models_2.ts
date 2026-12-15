// smithy-typescript generated code
import type {
  ApplianceModeSupportValue,
  AttachmentStatus,
  AutoAcceptSharedAssociationsValue,
  AutoAcceptSharedAttachmentsValue,
  AutoProvisionZonesState,
  AutoScalingIpsState,
  AvailabilityMode,
  BgpStatus,
  ConnectionNotificationState,
  ConnectionNotificationType,
  ConnectivityType,
  CopyTagsFromSource,
  CurrencyCodeValues,
  DatafeedSubscriptionState,
  DefaultRouteTableAssociationValue,
  DefaultRouteTablePropagationValue,
  DeviceTrustProviderType,
  DnsNameState,
  DnsRecordIpType,
  DnsSupportValue,
  DynamicRoutingValue,
  EncryptionStateValue,
  FirewallOnboardingStatus,
  FlexCostAllocationCostDimension,
  FlexCostAllocationNetworkResourceType,
  FlexCostAllocationReportingGranularity,
  Igmpv2SupportValue,
  InterfacePermissionType,
  InternetGatewayExclusionMode,
  IpAddressType,
  Ipv6SupportValue,
  MulticastSupportValue,
  MultipathResilienceMode,
  NatGatewayApplianceModifyState,
  NatGatewayApplianceState,
  NatGatewayApplianceType,
  NatGatewayState,
  NetworkInterfaceCreationType,
  NetworkInterfacePermissionStateCode,
  NetworkInterfaceStatus,
  NetworkInterfaceType,
  PayerResponsibility,
  PayerResponsibilityScope,
  PayerResponsibilityType,
  PlacementGroupState,
  PlacementStrategy,
  Protocol,
  ProtocolValue,
  ReplaceRootVolumeTaskState,
  RouteOrigin,
  RouteServerBfdState,
  RouteServerBgpState,
  RouteServerEndpointState,
  RouteServerPeerLivenessMode,
  RouteServerPeerState,
  RouteServerPersistRoutesAction,
  RouteServerPersistRoutesState,
  RouteServerState,
  RouteState,
  RuleAction,
  SecondaryNetworkAclAddressType,
  SecondaryNetworkAclAssociationState,
  SecondaryNetworkAclEntryAction,
  SecondaryNetworkAclEntryDirection,
  SecondaryNetworkAclState,
  SecondaryNetworkCidrBlockAssociationState,
  SecondaryNetworkState,
  SecondaryNetworkType,
  SecondaryNetworkVlanMode,
  SecondarySubnetCidrBlockAssociationState,
  SecondarySubnetState,
  SecurityGroupReferencingSupportValue,
  ServiceConnectivityType,
  ServiceState,
  ServiceType,
  SnapshotLocationEnum,
  SnapshotState,
  SpreadLevel,
  SSEType,
  State,
  StaticSourcesSupportValue,
  StorageTier,
  SubnetCidrReservationType,
  Tenancy,
  TrafficDirection,
  TrafficMirrorNetworkService,
  TrafficMirrorRuleAction,
  TrafficMirrorTargetType,
  TransferType,
  TransitGatewayAttachmentResourceType,
  TransitGatewayAttachmentState,
  TransitGatewayConnectPeerState,
  TransitGatewayMeteringPayerType,
  TransitGatewayMeteringPolicyEntryState,
  TransitGatewayMeteringPolicyState,
  TransitGatewayMulticastDomainState,
  TransitGatewayPeeringAttachmentMultipathResilienceMode,
  TransitGatewayPolicyTableEntryState,
  TransitGatewayPolicyTableState,
  TransitGatewayPrefixListReferenceState,
  TransitGatewayRouteState,
  TransitGatewayRouteTableAnnouncementDirection,
  TransitGatewayRouteTableAnnouncementState,
  TransitGatewayRouteTableState,
  TransitGatewayRouteType,
  TransitGatewayState,
  TrimOnAttach,
  TrustProviderType,
  UserTrustProviderType,
  VerifiedAccessEndpointAttachmentType,
  VerifiedAccessEndpointProtocol,
  VerifiedAccessEndpointStatusCode,
  VerifiedAccessEndpointType,
  VirtualEdgeNetworkGatewayAllowedAdvertisementState,
  VirtualEdgeNetworkGatewayAllowedAdvertisementType,
  VirtualEdgeNetworkGatewayRouteReachabilityScope,
  VirtualEdgeNetworkGatewayRouteTableAddressType,
  VirtualEdgeNetworkGatewayRouteTableAssociationState,
  VirtualEdgeNetworkGatewayRouteTableState,
  VirtualEdgeNetworkGatewayRouteTargetType,
  VirtualEdgeNetworkGatewayState,
  VirtualEdgeNetworkRouteServerPeerEndpoint,
  VirtualEdgeNetworkRouteServerPeerLivenessDetection,
  VirtualEdgeNetworkRouteServerPeerState,
  VolumeType,
  VpcBlockPublicAccessExclusionState,
  VpcEncryptionControlExclusionStateInput,
  VpcEncryptionControlMode,
  VpcEndpointType,
  VpnConcentratorType,
  VpnEcmpSupportValue,
} from "./enums";
import type {
  AccessScopePath,
  AccessScopePathRequest,
  Ipv4PrefixSpecification,
  NatGatewayAddress,
  OperatorResponse,
  PortRange,
  ReservedInstancesListing,
  RouteTableAssociationState,
  Tag,
  TagSpecification,
  TransitGatewayPeeringAttachment,
  TransitGatewayVpcAttachment,
  VerifiedAccessInstance,
  VerifiedAccessSseSpecificationResponse,
  VerifiedAccessTrustProvider,
  VpcPeeringConnection,
} from "./models_0";
import type {
  ConnectionTrackingSpecificationRequest,
  InstanceIpv6Address,
  Ipv4PrefixSpecificationRequest,
  Ipv6PrefixSpecificationRequest,
  MetricCategory,
  MultiAvailabilityZoneVolumeConfigurationRequest,
  OperatorRequest,
  PrivateIpAddressSpecification,
  Subnet,
  VolumePlacement,
  Vpc,
  VpcEncryptionControl,
} from "./models_1";

/**
 * @public
 */
export interface CreateMetricCategoryResult {
  /**
   * <p>Information about the metric category.</p>
   * @public
   */
  MetricCategory?: MetricCategory | undefined;
}

/**
 * <p>For regional NAT gateways only: The configuration specifying which Elastic IP address (EIP) to use for handling outbound NAT traffic from a specific Availability Zone. </p>
 *          <p>A regional NAT gateway is a single NAT Gateway that works across multiple availability zones (AZs) in your VPC, providing redundancy, scalability and availability across all the AZs in a Region.</p>
 *          <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateways-regional.html">Regional NAT gateways for automatic multi-AZ expansion</a> in the <i>Amazon VPC User Guide</i>.</p>
 * @public
 */
export interface AvailabilityZoneAddress {
  /**
   * <p>For regional NAT gateways only: The Availability Zone where this specific NAT gateway configuration will be active. Each AZ in a regional NAT gateway has its own configuration to handle outbound NAT traffic from that AZ. </p>
   *          <p>A regional NAT gateway is a single NAT Gateway that works across multiple availability zones (AZs) in your VPC, providing redundancy, scalability and availability across all the AZs in a Region.</p>
   * @public
   */
  AvailabilityZone?: string | undefined;

  /**
   * <p>For regional NAT gateways only: The ID of the Availability Zone where this specific NAT gateway configuration will be active. Each AZ in a regional NAT gateway has its own configuration to handle outbound NAT traffic from that AZ. Use this instead of AvailabilityZone for consistent identification of AZs across Amazon Web Services Regions. </p>
   *          <p>A regional NAT gateway is a single NAT Gateway that works across multiple availability zones (AZs) in your VPC, providing redundancy, scalability and availability across all the AZs in a Region.</p>
   * @public
   */
  AvailabilityZoneId?: string | undefined;

  /**
   * <p>The allocation IDs of the Elastic IP addresses (EIPs) to be used for handling outbound NAT traffic in this specific Availability Zone.</p>
   * @public
   */
  AllocationIds?: string[] | undefined;
}

/**
 * @public
 */
export interface CreateNatGatewayRequest {
  /**
   * <p>Specifies whether to create a zonal (single-AZ) or regional (multi-AZ) NAT gateway. Defaults to <code>zonal</code>.</p>
   *          <p>A zonal NAT gateway is a NAT Gateway that provides redundancy and scalability within a single availability zone. A regional NAT gateway is a single NAT Gateway that works across multiple availability zones (AZs) in your VPC, providing redundancy, scalability and availability across all the AZs in a Region.</p>
   *          <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateways-regional.html">Regional NAT gateways for automatic multi-AZ expansion</a> in the <i>Amazon VPC User Guide</i>.</p>
   * @public
   */
  AvailabilityMode?: AvailabilityMode | undefined;

  /**
   * <p>[Public NAT gateways only] The allocation ID of an Elastic IP address to associate
   *           with the NAT gateway. You cannot specify an Elastic IP address with a private NAT gateway.
   *           If the Elastic IP address is associated with another resource, you must first disassociate it.</p>
   * @public
   */
  AllocationId?: string | undefined;

  /**
   * <p>Unique, case-sensitive identifier that you provide to ensure the idempotency of the
   * 			request. For more information, see <a href="https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html">Ensuring idempotency</a>.</p>
   *          <p>Constraint: Maximum 64 ASCII characters.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request,
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>The ID of the subnet in which to create the NAT gateway.</p>
   * @public
   */
  SubnetId?: string | undefined;

  /**
   * <p>The ID of the VPC where you want to create a regional NAT gateway.</p>
   * @public
   */
  VpcId?: string | undefined;

  /**
   * <p>For regional NAT gateways only: Specifies which Availability Zones you want the NAT gateway to support and the Elastic IP addresses (EIPs) to use in each AZ. The regional NAT gateway uses these EIPs to handle outbound NAT traffic from their respective AZs. If not specified, the NAT gateway will automatically expand to new AZs and associate EIPs upon detection of an elastic network interface. If you specify this parameter, auto-expansion is disabled and you must manually manage AZ coverage.</p>
   *          <p>A regional NAT gateway is a single NAT Gateway that works across multiple availability zones (AZs) in your VPC, providing redundancy, scalability and availability across all the AZs in a Region.</p>
   *          <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateways-regional.html">Regional NAT gateways for automatic multi-AZ expansion</a> in the <i>Amazon VPC User Guide</i>.</p>
   * @public
   */
  AvailabilityZoneAddresses?: AvailabilityZoneAddress[] | undefined;

  /**
   * <p>The tags to assign to the NAT gateway.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * <p>Indicates whether the NAT gateway supports public or private connectivity.
   *           The default is public connectivity.</p>
   * @public
   */
  ConnectivityType?: ConnectivityType | undefined;

  /**
   * <p>The private IPv4 address to assign to the NAT gateway. If you don't provide an address, a private IPv4 address will be automatically assigned.</p>
   * @public
   */
  PrivateIpAddress?: string | undefined;

  /**
   * <p>Secondary EIP allocation IDs. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-working-with.html">Create a NAT gateway</a>
   *             in the <i>Amazon VPC User Guide</i>.</p>
   * @public
   */
  SecondaryAllocationIds?: string[] | undefined;

  /**
   * <p>Secondary private IPv4 addresses. For more information about secondary addresses, see
   *             <a href="https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-working-with.html">Create a NAT gateway</a> in the <i>Amazon VPC User Guide</i>.</p>
   * @public
   */
  SecondaryPrivateIpAddresses?: string[] | undefined;

  /**
   * <p>[Private NAT gateway only] The number of secondary private IPv4 addresses you want to assign to the NAT gateway.
   *             For more information about secondary addresses, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-working-with.html">Create a NAT gateway</a>
   *             in the <i>Amazon VPC User Guide</i>.</p>
   * @public
   */
  SecondaryPrivateIpAddressCount?: number | undefined;
}

/**
 * <p>Information about an appliance attached to a NAT Gateway, providing managed security solutions for traffic filtering and inspection.</p>
 * @public
 */
export interface NatGatewayAttachedAppliance {
  /**
   * <p>The type of appliance attached to the NAT Gateway. For network firewall proxy functionality, this will be "network-firewall-proxy".</p>
   * @public
   */
  Type?: NatGatewayApplianceType | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the attached appliance, identifying the specific proxy or security appliance resource.</p>
   * @public
   */
  ApplianceArn?: string | undefined;

  /**
   * <p>The VPC endpoint ID used to route traffic from application VPCs to the proxy for inspection and filtering.</p>
   * @public
   */
  VpcEndpointId?: string | undefined;

  /**
   * <p>The current attachment state of the appliance.</p>
   * @public
   */
  AttachmentState?: NatGatewayApplianceState | undefined;

  /**
   * <p>The current modification state of the appliance.</p>
   * @public
   */
  ModificationState?: NatGatewayApplianceModifyState | undefined;

  /**
   * <p>The failure code if the appliance attachment or modification operation failed.</p>
   * @public
   */
  FailureCode?: string | undefined;

  /**
   * <p>A descriptive message explaining the failure if the appliance attachment or modification operation failed.</p>
   * @public
   */
  FailureMessage?: string | undefined;
}

/**
 * <p>Reserved. If you need to sustain traffic greater than the <a href="https://docs.aws.amazon.com/vpc/latest/userguide/amazon-vpc-limits.html#vpc-limits-gateways">documented limits</a>,
 *           contact Amazon Web Services Support.</p>
 * @public
 */
export interface ProvisionedBandwidth {
  /**
   * <p>Reserved.</p>
   * @public
   */
  ProvisionTime?: Date | undefined;

  /**
   * <p>Reserved.</p>
   * @public
   */
  Provisioned?: string | undefined;

  /**
   * <p>Reserved.</p>
   * @public
   */
  RequestTime?: Date | undefined;

  /**
   * <p>Reserved.</p>
   * @public
   */
  Requested?: string | undefined;

  /**
   * <p>Reserved.</p>
   * @public
   */
  Status?: string | undefined;
}

/**
 * <p>Describes a NAT gateway.</p>
 * @public
 */
export interface NatGateway {
  /**
   * <p>The date and time the NAT gateway was created.</p>
   * @public
   */
  CreateTime?: Date | undefined;

  /**
   * <p>The date and time the NAT gateway was deleted, if applicable.</p>
   * @public
   */
  DeleteTime?: Date | undefined;

  /**
   * <p>If the NAT gateway could not be created, specifies the error code for the failure.
   *         (<code>InsufficientFreeAddressesInSubnet</code> | <code>Gateway.NotAttached</code> |
   *          <code>InvalidAllocationID.NotFound</code> | <code>Resource.AlreadyAssociated</code> |
   *          <code>InternalError</code> | <code>InvalidSubnetID.NotFound</code>)</p>
   * @public
   */
  FailureCode?: string | undefined;

  /**
   * <p>If the NAT gateway could not be created, specifies the error message for the failure, that corresponds to the error code.</p>
   *          <ul>
   *             <li>
   *                <p>For InsufficientFreeAddressesInSubnet: "Subnet has insufficient free addresses to create this NAT gateway"</p>
   *             </li>
   *             <li>
   *                <p>For Gateway.NotAttached: "Network vpc-xxxxxxxx has no Internet gateway attached"</p>
   *             </li>
   *             <li>
   *                <p>For InvalidAllocationID.NotFound: "Elastic IP address eipalloc-xxxxxxxx could not be associated with this NAT gateway"</p>
   *             </li>
   *             <li>
   *                <p>For Resource.AlreadyAssociated: "Elastic IP address eipalloc-xxxxxxxx is already associated"</p>
   *             </li>
   *             <li>
   *                <p>For InternalError: "Network interface eni-xxxxxxxx, created and used internally by this NAT gateway is in an invalid state. Please try again."</p>
   *             </li>
   *             <li>
   *                <p>For InvalidSubnetID.NotFound: "The specified subnet subnet-xxxxxxxx does not exist or could not be found."</p>
   *             </li>
   *          </ul>
   * @public
   */
  FailureMessage?: string | undefined;

  /**
   * <p>Information about the IP addresses and network interface associated with the NAT gateway.</p>
   * @public
   */
  NatGatewayAddresses?: NatGatewayAddress[] | undefined;

  /**
   * <p>The ID of the NAT gateway.</p>
   * @public
   */
  NatGatewayId?: string | undefined;

  /**
   * <p>Reserved. If you need to sustain traffic greater than the <a href="https://docs.aws.amazon.com/vpc/latest/userguide/amazon-vpc-limits.html#vpc-limits-gateways">documented limits</a>,
   *           contact Amazon Web Services Support.</p>
   * @public
   */
  ProvisionedBandwidth?: ProvisionedBandwidth | undefined;

  /**
   * <p>The state of the NAT gateway.</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>pending</code>: The NAT gateway is being created and is not ready to process
   *           traffic.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>failed</code>: The NAT gateway could not be created. Check the
   *             <code>failureCode</code> and <code>failureMessage</code> fields for the reason.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>available</code>: The NAT gateway is able to process traffic. This status remains
   *           until you delete the NAT gateway, and does not indicate the health of the NAT gateway.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>deleting</code>: The NAT gateway is in the process of being terminated and may
   *           still be processing traffic.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>deleted</code>: The NAT gateway has been terminated and is no longer processing
   *           traffic.</p>
   *             </li>
   *          </ul>
   * @public
   */
  State?: NatGatewayState | undefined;

  /**
   * <p>The ID of the subnet in which the NAT gateway is located.</p>
   * @public
   */
  SubnetId?: string | undefined;

  /**
   * <p>The ID of the VPC in which the NAT gateway is located.</p>
   * @public
   */
  VpcId?: string | undefined;

  /**
   * <p>The tags for the NAT gateway.</p>
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * <p>Indicates whether the NAT gateway supports public or private connectivity.</p>
   * @public
   */
  ConnectivityType?: ConnectivityType | undefined;

  /**
   * <p>Indicates whether this is a zonal (single-AZ) or regional (multi-AZ) NAT gateway.</p>
   *          <p>A zonal NAT gateway is a NAT Gateway that provides redundancy and scalability within a single availability zone. A regional NAT gateway is a single NAT Gateway that works across multiple availability zones (AZs) in your VPC, providing redundancy, scalability and availability across all the AZs in a Region.</p>
   *          <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateways-regional.html">Regional NAT gateways for automatic multi-AZ expansion</a> in the <i>Amazon VPC User Guide</i>.</p>
   * @public
   */
  AvailabilityMode?: AvailabilityMode | undefined;

  /**
   * <p>For regional NAT gateways only: Indicates whether Amazon Web Services automatically allocates additional Elastic IP addresses (EIPs) in an AZ when the NAT gateway needs more ports due to increased concurrent connections to a single destination from that AZ.</p>
   *          <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateways-regional.html">Regional NAT gateways for automatic multi-AZ expansion</a> in the <i>Amazon VPC User Guide</i>.</p>
   * @public
   */
  AutoScalingIps?: AutoScalingIpsState | undefined;

  /**
   * <p>For regional NAT gateways only: Indicates whether Amazon Web Services automatically manages AZ coverage. When enabled, the NAT gateway associates EIPs in all AZs where your VPC has subnets to handle outbound NAT traffic, expands to new AZs when you create subnets there, and retracts from AZs where you've removed all subnets. When disabled, you must manually manage which AZs the NAT gateway supports and their corresponding EIPs.</p>
   *          <p>A regional NAT gateway is a single NAT Gateway that works across multiple availability zones (AZs) in your VPC, providing redundancy, scalability and availability across all the AZs in a Region.</p>
   *          <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateways-regional.html">Regional NAT gateways for automatic multi-AZ expansion</a> in the <i>Amazon VPC User Guide</i>.</p>
   * @public
   */
  AutoProvisionZones?: AutoProvisionZonesState | undefined;

  /**
   * <p>The proxy appliances attached to the NAT Gateway for filtering and inspecting traffic to prevent data exfiltration.</p>
   * @public
   */
  AttachedAppliances?: NatGatewayAttachedAppliance[] | undefined;

  /**
   * <p>For regional NAT gateways only, this is the ID of the NAT gateway.</p>
   * @public
   */
  RouteTableId?: string | undefined;
}

/**
 * @public
 */
export interface CreateNatGatewayResult {
  /**
   * <p>Unique, case-sensitive identifier to ensure the idempotency of the request. Only returned if a client token was provided in the request.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>Information about the NAT gateway.</p>
   * @public
   */
  NatGateway?: NatGateway | undefined;
}

/**
 * @public
 */
export interface CreateNetworkAclRequest {
  /**
   * <p>The tags to assign to the network ACL.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * <p>Unique, case-sensitive identifier that you provide to ensure the idempotency of the
   *             request. For more information, see <a href="https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html">Ensuring idempotency</a>.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request,
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>The ID of the VPC.</p>
   * @public
   */
  VpcId: string | undefined;
}

/**
 * <p>Describes an association between a network ACL and a subnet.</p>
 * @public
 */
export interface NetworkAclAssociation {
  /**
   * <p>The ID of the association between a network ACL and a subnet.</p>
   * @public
   */
  NetworkAclAssociationId?: string | undefined;

  /**
   * <p>The ID of the network ACL.</p>
   * @public
   */
  NetworkAclId?: string | undefined;

  /**
   * <p>The ID of the subnet.</p>
   * @public
   */
  SubnetId?: string | undefined;
}

/**
 * <p>Describes the ICMP type and code.</p>
 * @public
 */
export interface IcmpTypeCode {
  /**
   * <p>The ICMP code. A value of -1 means all codes for the specified ICMP type.</p>
   * @public
   */
  Code?: number | undefined;

  /**
   * <p>The ICMP type. A value of -1 means all types.</p>
   * @public
   */
  Type?: number | undefined;
}

/**
 * <p>Describes an entry in a network ACL.</p>
 * @public
 */
export interface NetworkAclEntry {
  /**
   * <p>The IPv4 network range to allow or deny, in CIDR notation.</p>
   * @public
   */
  CidrBlock?: string | undefined;

  /**
   * <p>Indicates whether the rule is an egress rule (applied to traffic leaving the subnet).</p>
   * @public
   */
  Egress?: boolean | undefined;

  /**
   * <p>ICMP protocol: The ICMP type and code.</p>
   * @public
   */
  IcmpTypeCode?: IcmpTypeCode | undefined;

  /**
   * <p>The IPv6 network range to allow or deny, in CIDR notation.</p>
   * @public
   */
  Ipv6CidrBlock?: string | undefined;

  /**
   * <p>TCP or UDP protocols: The range of ports the rule applies to.</p>
   * @public
   */
  PortRange?: PortRange | undefined;

  /**
   * <p>The protocol number. A value of "-1" means all protocols.</p>
   * @public
   */
  Protocol?: string | undefined;

  /**
   * <p>Indicates whether to allow or deny the traffic that matches the rule.</p>
   * @public
   */
  RuleAction?: RuleAction | undefined;

  /**
   * <p>The rule number for the entry. ACL entries are processed in ascending order by rule number.</p>
   * @public
   */
  RuleNumber?: number | undefined;
}

/**
 * <p>Describes a network ACL.</p>
 * @public
 */
export interface NetworkAcl {
  /**
   * <p>Any associations between the network ACL and your subnets</p>
   * @public
   */
  Associations?: NetworkAclAssociation[] | undefined;

  /**
   * <p>The entries (rules) in the network ACL.</p>
   * @public
   */
  Entries?: NetworkAclEntry[] | undefined;

  /**
   * <p>Indicates whether this is the default network ACL for the VPC.</p>
   * @public
   */
  IsDefault?: boolean | undefined;

  /**
   * <p>The ID of the network ACL.</p>
   * @public
   */
  NetworkAclId?: string | undefined;

  /**
   * <p>Any tags assigned to the network ACL.</p>
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * <p>The ID of the VPC for the network ACL.</p>
   * @public
   */
  VpcId?: string | undefined;

  /**
   * <p>The ID of the Amazon Web Services account that owns the network ACL.</p>
   * @public
   */
  OwnerId?: string | undefined;
}

/**
 * @public
 */
export interface CreateNetworkAclResult {
  /**
   * <p>Information about the network ACL.</p>
   * @public
   */
  NetworkAcl?: NetworkAcl | undefined;

  /**
   * <p>Unique, case-sensitive identifier to ensure the idempotency of the request. Only returned if a client token was provided in the request.</p>
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface CreateNetworkAclEntryRequest {
  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request,
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>The ID of the network ACL.</p>
   * @public
   */
  NetworkAclId: string | undefined;

  /**
   * <p>The rule number for the entry (for example, 100). ACL entries are processed in ascending order by rule number.</p>
   *          <p>Constraints: Positive integer from 1 to 32766. The range 32767 to 65535 is reserved for internal use.</p>
   * @public
   */
  RuleNumber: number | undefined;

  /**
   * <p>The protocol number. A value of "-1" means all protocols. If you specify "-1" or a
   *   			protocol number other than "6" (TCP), "17" (UDP), or "1" (ICMP), traffic on all ports is
   * 			allowed, regardless of any ports or ICMP types or codes that you specify. If you specify
   * 			protocol "58" (ICMPv6) and specify an IPv4 CIDR block, traffic for all ICMP types and
   * 			codes allowed, regardless of any that you specify. If you specify protocol "58" (ICMPv6)
   * 			and specify an IPv6 CIDR block, you must specify an ICMP type and code.</p>
   * @public
   */
  Protocol: string | undefined;

  /**
   * <p>Indicates whether to allow or deny the traffic that matches the rule.</p>
   * @public
   */
  RuleAction: RuleAction | undefined;

  /**
   * <p>Indicates whether this is an egress rule (rule is applied to traffic leaving the subnet).</p>
   * @public
   */
  Egress: boolean | undefined;

  /**
   * <p>The IPv4 network range to allow or deny, in CIDR notation (for example
   * 		        <code>172.16.0.0/24</code>). We modify the specified CIDR block to its canonical form; for example, if you specify <code>100.68.0.18/18</code>, we modify it to <code>100.68.0.0/18</code>.</p>
   * @public
   */
  CidrBlock?: string | undefined;

  /**
   * <p>The IPv6 network range to allow or deny, in CIDR notation (for example
   *                 <code>2001:db8:1234:1a00::/64</code>).</p>
   * @public
   */
  Ipv6CidrBlock?: string | undefined;

  /**
   * <p>ICMP protocol: The ICMP or ICMPv6 type and code. Required if specifying protocol
   * 		        1 (ICMP) or protocol 58 (ICMPv6) with an IPv6 CIDR block.</p>
   * @public
   */
  IcmpTypeCode?: IcmpTypeCode | undefined;

  /**
   * <p>TCP or UDP protocols: The range of ports the rule applies to.
   * 		        Required if specifying protocol 6 (TCP) or 17 (UDP).</p>
   * @public
   */
  PortRange?: PortRange | undefined;
}

/**
 * <p>Maps a CIDR range to a label for cost allocation reporting.</p>
 * @public
 */
export interface FlexCostAllocationCidrMapping {
  /**
   * <p>The CIDR range. This parameter is required.</p>
   * @public
   */
  CidrRange: string | undefined;

  /**
   * <p>The label to assign to the CIDR range. The label can be up to 64 characters long. It can
   *             contain letters, numbers, hyphens (<code>-</code>), and underscores (<code>_</code>), and must
   *             start with a letter or a number. This parameter is required.</p>
   * @public
   */
  CidrLabel: string | undefined;
}

/**
 * <p>Specifies the CIDR ranges and labels to use for cost allocation when the reporting granularity is
 *             <code>cidr</code>.</p>
 * @public
 */
export interface FlexCostAllocationCidrRangeSpecifications {
  /**
   * <p>The type of prefixes to use. This parameter is required. Valid values are
   *             <code>source-prefixes</code> and <code>destination-prefixes</code>.</p>
   * @public
   */
  PrefixesType: string | undefined;

  /**
   * <p>The CIDR range to label mappings. You can specify from 1 to 100 mappings. This parameter is required.</p>
   * @public
   */
  Prefixes: FlexCostAllocationCidrMapping[] | undefined;
}

/**
 * <p>Describes the cost allocation policy document for EC2 instances.</p>
 * @public
 */
export interface InstanceFlexCostAllocationPolicyDocument {
  /**
   * <p>The resource granularity level at which networking costs are allocated. This parameter is required. Specify exactly
   *             one value. Valid values are <code>eni</code>, <code>ec2</code>, <code>subnet</code>, <code>vpc</code>,
   *             <code>account</code>, and <code>cidr</code>.</p>
   * @public
   */
  ReportingGranularity: FlexCostAllocationReportingGranularity[] | undefined;

  /**
   * <p>The cost dimensions to report. This parameter is required. The only valid value is
   *             <code>data-transfer</code>.</p>
   * @public
   */
  Dimensions: FlexCostAllocationCostDimension[] | undefined;

  /**
   * <p>The CIDR range mappings to use for cost allocation. Specify this value when
   *             <code>ReportingGranularity</code> is <code>cidr</code>, and omit it otherwise.</p>
   * @public
   */
  CidrRangeSpecifications?: FlexCostAllocationCidrRangeSpecifications | undefined;
}

/**
 * <p>Describes the cost allocation policy document for NAT gateways.</p>
 * @public
 */
export interface NatFlexCostAllocationPolicyDocument {
  /**
   * <p>The resource granularity level at which networking costs are allocated. This parameter is required. Specify exactly
   *             one value. Valid values are <code>eni</code>, <code>ec2</code>, <code>subnet</code>, <code>vpc</code>,
   *             <code>account</code>, and <code>cidr</code>.</p>
   * @public
   */
  ReportingGranularity: FlexCostAllocationReportingGranularity[] | undefined;

  /**
   * <p>The cost dimensions to report. This parameter is required. Valid values are <code>data-transfer</code>
   *             and <code>data-processing</code>.</p>
   * @public
   */
  Dimensions: FlexCostAllocationCostDimension[] | undefined;

  /**
   * <p>The CIDR range mappings to use for cost allocation. Specify this value when
   *             <code>ReportingGranularity</code> is <code>cidr</code>, and omit it otherwise.</p>
   * @public
   */
  CidrRangeSpecifications?: FlexCostAllocationCidrRangeSpecifications | undefined;
}

/**
 * <p>Describes the cost allocation policy document for Amazon VPC peering connections.</p>
 * @public
 */
export interface PcxFlexCostAllocationPolicyDocument {
  /**
   * <p>The resource granularity level at which networking costs are allocated. This parameter is required. Specify exactly
   *             one value. Valid values are <code>eni</code>, <code>ec2</code>, <code>subnet</code>, <code>vpc</code>,
   *             <code>account</code>, <code>peering-id</code>, and <code>cidr</code>.</p>
   * @public
   */
  ReportingGranularity: FlexCostAllocationReportingGranularity[] | undefined;

  /**
   * <p>The cost dimensions to report. This parameter is required. The only valid value is
   *             <code>data-transfer</code>.</p>
   * @public
   */
  Dimensions: FlexCostAllocationCostDimension[] | undefined;

  /**
   * <p>The CIDR range mappings to use for cost allocation. Specify this value when
   *             <code>ReportingGranularity</code> is <code>cidr</code>, and omit it otherwise.</p>
   * @public
   */
  CidrRangeSpecifications?: FlexCostAllocationCidrRangeSpecifications | undefined;
}

/**
 * @public
 */
export interface CreateNetworkingFlexCostAllocationPolicyRequest {
  /**
   * <p>The type of network resource that the policy applies to. This parameter is required. Valid
   *             values are <code>natgw</code> (NAT gateway), <code>pcx</code> (Amazon VPC peering connection),
   *             and <code>ec2</code> (EC2 instance).</p>
   *          <p>Specify the policy document that matches the resource type: <code>NatFcaPolicyDocument</code>
   *             for <code>natgw</code>, <code>InstanceFcaPolicyDocument</code> for <code>ec2</code>, or
   *             <code>PcxFcaPolicyDocument</code> for <code>pcx</code>. Don't specify a policy document for a different
   *             resource type.</p>
   * @public
   */
  NetworkResourceType: FlexCostAllocationNetworkResourceType | undefined;

  /**
   * <p>The policy document that defines cost allocation for NAT gateways. Provide this document when
   *             <code>NetworkResourceType</code> is <code>natgw</code>.</p>
   * @public
   */
  NatFcaPolicyDocument?: NatFlexCostAllocationPolicyDocument | undefined;

  /**
   * <p>The policy document that defines cost allocation for EC2 instances. Provide this document when
   *             <code>NetworkResourceType</code> is <code>ec2</code>.</p>
   * @public
   */
  InstanceFcaPolicyDocument?: InstanceFlexCostAllocationPolicyDocument | undefined;

  /**
   * <p>The policy document that defines cost allocation for Amazon VPC peering connections. Provide this
   *             document when <code>NetworkResourceType</code> is <code>pcx</code>.</p>
   * @public
   */
  PcxFcaPolicyDocument?: PcxFlexCostAllocationPolicyDocument | undefined;

  /**
   * <p>Specifies whether showback reporting is enabled for the policy.</p>
   *          <p>Default: <code>true</code>
   *          </p>
   * @public
   */
  ShowBackEnabled?: boolean | undefined;

  /**
   * <p>A description for the policy. The description can be up to 1024 characters long.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The tags to assign to the policy.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * <p>Unique, case-sensitive identifier that you provide to ensure the idempotency of the
   *             request. For more information, see <a href="https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html">Ensuring idempotency</a>.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request,
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface CreateNetworkingFlexCostAllocationPolicyResult {
  /**
   * <p>The ID of the flex cost allocation policy.</p>
   * @public
   */
  FcaPolicyId?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the flex cost allocation policy.</p>
   * @public
   */
  FcaPolicyArn?: string | undefined;

  /**
   * <p>The date and time when the policy was created.</p>
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * <p>The date and time when the policy is expected to apply to network traffic.</p>
   * @public
   */
  ExpectedEffectiveAt?: Date | undefined;
}

/**
 * @public
 */
export interface CreateNetworkInsightsAccessScopeRequest {
  /**
   * <p>The paths to match.</p>
   * @public
   */
  MatchPaths?: AccessScopePathRequest[] | undefined;

  /**
   * <p>The paths to exclude.</p>
   * @public
   */
  ExcludePaths?: AccessScopePathRequest[] | undefined;

  /**
   * <p>Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. For more information,
   *    see <a href="https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html">How to ensure idempotency</a>.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>The tags to apply.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request,
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * <p>Describes a Network Access Scope.</p>
 * @public
 */
export interface NetworkInsightsAccessScope {
  /**
   * <p>The ID of the Network Access Scope.</p>
   * @public
   */
  NetworkInsightsAccessScopeId?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the Network Access Scope.</p>
   * @public
   */
  NetworkInsightsAccessScopeArn?: string | undefined;

  /**
   * <p>The creation date.</p>
   * @public
   */
  CreatedDate?: Date | undefined;

  /**
   * <p>The last updated date.</p>
   * @public
   */
  UpdatedDate?: Date | undefined;

  /**
   * <p>The tags.</p>
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * <p>Describes the Network Access Scope content.</p>
 * @public
 */
export interface NetworkInsightsAccessScopeContent {
  /**
   * <p>The ID of the Network Access Scope.</p>
   * @public
   */
  NetworkInsightsAccessScopeId?: string | undefined;

  /**
   * <p>The paths to match.</p>
   * @public
   */
  MatchPaths?: AccessScopePath[] | undefined;

  /**
   * <p>The paths to exclude.</p>
   * @public
   */
  ExcludePaths?: AccessScopePath[] | undefined;
}

/**
 * @public
 */
export interface CreateNetworkInsightsAccessScopeResult {
  /**
   * <p>The Network Access Scope.</p>
   * @public
   */
  NetworkInsightsAccessScope?: NetworkInsightsAccessScope | undefined;

  /**
   * <p>The Network Access Scope content.</p>
   * @public
   */
  NetworkInsightsAccessScopeContent?: NetworkInsightsAccessScopeContent | undefined;
}

/**
 * <p>Describes a port range.</p>
 * @public
 */
export interface RequestFilterPortRange {
  /**
   * <p>The first port in the range.</p>
   * @public
   */
  FromPort?: number | undefined;

  /**
   * <p>The last port in the range.</p>
   * @public
   */
  ToPort?: number | undefined;
}

/**
 * <p>Describes a set of filters for a path analysis. Use path filters to scope the analysis when
 *          there can be multiple resulting paths.</p>
 * @public
 */
export interface PathRequestFilter {
  /**
   * <p>The source IPv4 address.</p>
   * @public
   */
  SourceAddress?: string | undefined;

  /**
   * <p>The source port range.</p>
   * @public
   */
  SourcePortRange?: RequestFilterPortRange | undefined;

  /**
   * <p>The destination IPv4 address.</p>
   * @public
   */
  DestinationAddress?: string | undefined;

  /**
   * <p>The destination port range.</p>
   * @public
   */
  DestinationPortRange?: RequestFilterPortRange | undefined;
}

/**
 * @public
 */
export interface CreateNetworkInsightsPathRequest {
  /**
   * <p>The IP address of the source.</p>
   * @public
   */
  SourceIp?: string | undefined;

  /**
   * <p>The IP address of the destination.</p>
   * @public
   */
  DestinationIp?: string | undefined;

  /**
   * <p>The ID or ARN of the source. If the resource is in another account, you must specify an ARN.</p>
   * @public
   */
  Source: string | undefined;

  /**
   * <p>The ID or ARN of the destination. If the resource is in another account, you must specify an ARN.</p>
   * @public
   */
  Destination?: string | undefined;

  /**
   * <p>The protocol.</p>
   * @public
   */
  Protocol: Protocol | undefined;

  /**
   * <p>The destination port.</p>
   * @public
   */
  DestinationPort?: number | undefined;

  /**
   * <p>The tags to add to the path.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request,
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. For more information,
   *    see <a href="https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html">How to ensure idempotency</a>.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>Scopes the analysis to network paths that match specific filters at the source. If you specify
   *           this parameter, you can't specify the parameters for the source IP address or the destination port.</p>
   * @public
   */
  FilterAtSource?: PathRequestFilter | undefined;

  /**
   * <p>Scopes the analysis to network paths that match specific filters at the destination. If you specify
   *           this parameter, you can't specify the parameter for the destination IP address.</p>
   * @public
   */
  FilterAtDestination?: PathRequestFilter | undefined;
}

/**
 * <p>Describes a port range.</p>
 * @public
 */
export interface FilterPortRange {
  /**
   * <p>The first port in the range.</p>
   * @public
   */
  FromPort?: number | undefined;

  /**
   * <p>The last port in the range.</p>
   * @public
   */
  ToPort?: number | undefined;
}

/**
 * <p>Describes a set of filters for a path analysis. Use path filters to scope the analysis when
 *           there can be multiple resulting paths.</p>
 * @public
 */
export interface PathFilter {
  /**
   * <p>The source IPv4 address.</p>
   * @public
   */
  SourceAddress?: string | undefined;

  /**
   * <p>The source port range.</p>
   * @public
   */
  SourcePortRange?: FilterPortRange | undefined;

  /**
   * <p>The destination IPv4 address.</p>
   * @public
   */
  DestinationAddress?: string | undefined;

  /**
   * <p>The destination port range.</p>
   * @public
   */
  DestinationPortRange?: FilterPortRange | undefined;
}

/**
 * <p>Describes a path.</p>
 * @public
 */
export interface NetworkInsightsPath {
  /**
   * <p>The ID of the path.</p>
   * @public
   */
  NetworkInsightsPathId?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the path.</p>
   * @public
   */
  NetworkInsightsPathArn?: string | undefined;

  /**
   * <p>The time stamp when the path was created.</p>
   * @public
   */
  CreatedDate?: Date | undefined;

  /**
   * <p>The ID of the source.</p>
   * @public
   */
  Source?: string | undefined;

  /**
   * <p>The ID of the destination.</p>
   * @public
   */
  Destination?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the source.</p>
   * @public
   */
  SourceArn?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the destination.</p>
   * @public
   */
  DestinationArn?: string | undefined;

  /**
   * <p>The IP address of the source.</p>
   * @public
   */
  SourceIp?: string | undefined;

  /**
   * <p>The IP address of the destination.</p>
   * @public
   */
  DestinationIp?: string | undefined;

  /**
   * <p>The protocol.</p>
   * @public
   */
  Protocol?: Protocol | undefined;

  /**
   * <p>The destination port.</p>
   * @public
   */
  DestinationPort?: number | undefined;

  /**
   * <p>The tags associated with the path.</p>
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * <p>Scopes the analysis to network paths that match specific filters at the source.</p>
   * @public
   */
  FilterAtSource?: PathFilter | undefined;

  /**
   * <p>Scopes the analysis to network paths that match specific filters at the destination.</p>
   * @public
   */
  FilterAtDestination?: PathFilter | undefined;
}

/**
 * @public
 */
export interface CreateNetworkInsightsPathResult {
  /**
   * <p>Information about the path.</p>
   * @public
   */
  NetworkInsightsPath?: NetworkInsightsPath | undefined;
}

/**
 * @public
 */
export interface CreateNetworkInterfaceRequest {
  /**
   * <p>The IPv4 prefixes assigned to the network interface.</p>
   *          <p>You can't specify IPv4 prefixes if you've specified one of the following: a count of
   *             IPv4 prefixes, specific private IPv4 addresses, or a count of private IPv4
   *             addresses.</p>
   * @public
   */
  Ipv4Prefixes?: Ipv4PrefixSpecificationRequest[] | undefined;

  /**
   * <p>The number of IPv4 prefixes that Amazon Web Services automatically assigns to the
   *             network interface.</p>
   *          <p>You can't specify a count of IPv4 prefixes if you've specified one of the following:
   *             specific IPv4 prefixes, specific private IPv4 addresses, or a count of private IPv4
   *             addresses.</p>
   * @public
   */
  Ipv4PrefixCount?: number | undefined;

  /**
   * <p>The IPv6 prefixes assigned to the network interface.</p>
   *          <p>You can't specify IPv6 prefixes if you've specified one of the following: a count of
   *             IPv6 prefixes, specific IPv6 addresses, or a count of IPv6 addresses.</p>
   * @public
   */
  Ipv6Prefixes?: Ipv6PrefixSpecificationRequest[] | undefined;

  /**
   * <p>The number of IPv6 prefixes that Amazon Web Services automatically assigns to the
   *             network interface.</p>
   *          <p>You can't specify a count of IPv6 prefixes if you've specified one of the following:
   *             specific IPv6 prefixes, specific IPv6 addresses, or a count of IPv6 addresses.</p>
   * @public
   */
  Ipv6PrefixCount?: number | undefined;

  /**
   * <p>The type of network interface. The default is <code>interface</code>.</p>
   *          <p>If you specify <code>efa-only</code>, do not assign any IP addresses to the network
   *             interface. EFA-only network interfaces do not support IP addresses.</p>
   *          <p>The only supported values are <code>interface</code>, <code>efa</code>,
   *                 <code>efa-only</code>, and <code>trunk</code>.</p>
   * @public
   */
  InterfaceType?: NetworkInterfaceCreationType | undefined;

  /**
   * <p>The tags to apply to the new network interface.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * <p>Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. For more information, see <a href="https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html">Ensuring idempotency</a>.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>If you’re creating a network interface in a dual-stack or IPv6-only subnet, you have
   *             the option to assign a primary IPv6 IP address. A primary IPv6 address is an IPv6 GUA
   *             address associated with an ENI that you have enabled to use a primary IPv6 address. Use
   *             this option if the instance that this ENI will be attached to relies on its IPv6 address
   *             not changing. Amazon Web Services will automatically assign an IPv6 address associated
   *             with the ENI attached to your instance to be the primary IPv6 address. Once you enable
   *             an IPv6 GUA address to be a primary IPv6, you cannot disable it. When you enable an IPv6
   *             GUA address to be a primary IPv6, the first IPv6 GUA will be made the primary IPv6
   *             address until the instance is terminated or the network interface is detached. If you
   *             have multiple IPv6 addresses associated with an ENI attached to your instance and you
   *             enable a primary IPv6 address, the first IPv6 GUA address associated with the ENI
   *             becomes the primary IPv6 address.</p>
   * @public
   */
  EnablePrimaryIpv6?: boolean | undefined;

  /**
   * <p>A connection tracking specification for the network interface.</p>
   * @public
   */
  ConnectionTrackingSpecification?: ConnectionTrackingSpecificationRequest | undefined;

  /**
   * <p>Reserved for internal use.</p>
   * @public
   */
  Operator?: OperatorRequest | undefined;

  /**
   * <p>The ID of the subnet to associate with the network interface.</p>
   * @public
   */
  SubnetId: string | undefined;

  /**
   * <p>A description for the network interface.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The primary private IPv4 address of the network interface. If you don't specify an
   *             IPv4 address, Amazon EC2 selects one for you from the subnet's IPv4 CIDR range. If you
   *             specify an IP address, you cannot indicate any IP addresses specified in
   *                 <code>privateIpAddresses</code> as primary (only one IP address can be designated as
   *             primary).</p>
   * @public
   */
  PrivateIpAddress?: string | undefined;

  /**
   * <p>The IDs of the security groups.</p>
   * @public
   */
  Groups?: string[] | undefined;

  /**
   * <p>The private IPv4 addresses.</p>
   *          <p>You can't specify private IPv4 addresses if you've specified one of the following: a
   *             count of private IPv4 addresses, specific IPv4 prefixes, or a count of IPv4
   *             prefixes.</p>
   * @public
   */
  PrivateIpAddresses?: PrivateIpAddressSpecification[] | undefined;

  /**
   * <p>The number of secondary private IPv4 addresses to assign to a network interface. When
   *             you specify a number of secondary IPv4 addresses, Amazon EC2 selects these IP addresses
   *             within the subnet's IPv4 CIDR range. You can't specify this option and specify more than
   *             one private IP address using <code>privateIpAddresses</code>.</p>
   *          <p>You can't specify a count of private IPv4 addresses if you've specified one of the
   *             following: specific private IPv4 addresses, specific IPv4 prefixes, or a count of IPv4
   *             prefixes.</p>
   * @public
   */
  SecondaryPrivateIpAddressCount?: number | undefined;

  /**
   * <p>The IPv6 addresses from the IPv6 CIDR block range of your subnet.</p>
   *          <p>You can't specify IPv6 addresses using this parameter if you've specified one of the
   *             following: a count of IPv6 addresses, specific IPv6 prefixes, or a count of IPv6
   *             prefixes.</p>
   * @public
   */
  Ipv6Addresses?: InstanceIpv6Address[] | undefined;

  /**
   * <p>The number of IPv6 addresses to assign to a network interface. Amazon EC2
   *             automatically selects the IPv6 addresses from the subnet range.</p>
   *          <p>You can't specify a count of IPv6 addresses using this parameter if you've specified
   *             one of the following: specific IPv6 addresses, specific IPv6 prefixes, or a count of
   *             IPv6 prefixes.</p>
   *          <p>If your subnet has the <code>AssignIpv6AddressOnCreation</code> attribute set, you can
   *             override that setting by specifying 0 as the IPv6 address count.</p>
   * @public
   */
  Ipv6AddressCount?: number | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually
   *             making the request, and provides an error response. If you have the required
   *             permissions, the error response is <code>DryRunOperation</code>. Otherwise, it is
   *                 <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * <p>Describes association information for an Elastic IP address (IPv4 only), or a Carrier
 *             IP address (for a network interface which resides in a subnet in a Wavelength
 *             Zone).</p>
 * @public
 */
export interface NetworkInterfaceAssociation {
  /**
   * <p>The allocation ID.</p>
   * @public
   */
  AllocationId?: string | undefined;

  /**
   * <p>The association ID.</p>
   * @public
   */
  AssociationId?: string | undefined;

  /**
   * <p>The ID of the Elastic IP address owner.</p>
   * @public
   */
  IpOwnerId?: string | undefined;

  /**
   * <p>The public DNS name.</p>
   * @public
   */
  PublicDnsName?: string | undefined;

  /**
   * <p>The address of the Elastic IP address bound to the network interface.</p>
   * @public
   */
  PublicIp?: string | undefined;

  /**
   * <p>The customer-owned IP address associated with the network interface.</p>
   * @public
   */
  CustomerOwnedIp?: string | undefined;

  /**
   * <p>The carrier IP address associated with the network interface.</p>
   *          <p>This option is only available when the network interface is in a subnet which is
   *             associated with a Wavelength Zone.</p>
   * @public
   */
  CarrierIp?: string | undefined;
}

/**
 * <p>ENA Express is compatible with both TCP and UDP transport protocols. When it's enabled, TCP traffic
 * 			automatically uses it. However, some UDP-based applications are designed to handle network packets that are
 * 			out of order, without a need for retransmission, such as live video broadcasting or other near-real-time
 * 			applications. For UDP traffic, you can specify whether to use ENA Express, based on your application
 * 			environment needs.</p>
 * @public
 */
export interface AttachmentEnaSrdUdpSpecification {
  /**
   * <p>Indicates whether UDP traffic to and from the instance uses ENA Express. To specify this setting,
   * 			you must first enable ENA Express.</p>
   * @public
   */
  EnaSrdUdpEnabled?: boolean | undefined;
}

/**
 * <p>ENA Express uses Amazon Web Services Scalable Reliable Datagram (SRD) technology to increase the
 * 			maximum bandwidth used per stream and minimize tail latency of network traffic between EC2 instances.
 * 			With ENA Express, you can communicate between two EC2 instances in the same subnet within the same
 * 			account, or in different accounts. Both sending and receiving instances must have ENA Express enabled.</p>
 *          <p>To improve the reliability of network packet delivery, ENA Express reorders network packets on the
 * 			receiving end by default. However, some UDP-based applications are designed to handle network packets
 * 			that are out of order to reduce the overhead for packet delivery at the network layer. When ENA Express
 * 			is enabled, you can specify whether UDP network traffic uses it.</p>
 * @public
 */
export interface AttachmentEnaSrdSpecification {
  /**
   * <p>Indicates whether ENA Express is enabled for the network interface.</p>
   * @public
   */
  EnaSrdEnabled?: boolean | undefined;

  /**
   * <p>Configures ENA Express for UDP network traffic.</p>
   * @public
   */
  EnaSrdUdpSpecification?: AttachmentEnaSrdUdpSpecification | undefined;
}

/**
 * <p>Describes a network interface attachment.</p>
 * @public
 */
export interface NetworkInterfaceAttachment {
  /**
   * <p>The timestamp indicating when the attachment initiated.</p>
   * @public
   */
  AttachTime?: Date | undefined;

  /**
   * <p>The ID of the network interface attachment.</p>
   * @public
   */
  AttachmentId?: string | undefined;

  /**
   * <p>Indicates whether the network interface is deleted when the instance is
   *             terminated.</p>
   * @public
   */
  DeleteOnTermination?: boolean | undefined;

  /**
   * <p>The device index of the network interface attachment on the instance.</p>
   * @public
   */
  DeviceIndex?: number | undefined;

  /**
   * <p>The index of the network card.</p>
   * @public
   */
  NetworkCardIndex?: number | undefined;

  /**
   * <p>The ID of the instance.</p>
   * @public
   */
  InstanceId?: string | undefined;

  /**
   * <p>The Amazon Web Services account ID of the owner of the instance.</p>
   * @public
   */
  InstanceOwnerId?: string | undefined;

  /**
   * <p>The attachment state.</p>
   * @public
   */
  Status?: AttachmentStatus | undefined;

  /**
   * <p>Configures ENA Express for the network interface that this action attaches to the
   *             instance.</p>
   * @public
   */
  EnaSrdSpecification?: AttachmentEnaSrdSpecification | undefined;

  /**
   * <p>The number of ENA queues created with the instance.</p>
   * @public
   */
  EnaQueueCount?: number | undefined;
}

/**
 * <p>A security group connection tracking configuration that enables you to set the idle
 *             timeout for connection tracking on an Elastic network interface. For more information,
 *             see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/security-group-connection-tracking.html#connection-tracking-timeouts">Connection tracking timeouts</a> in the
 *             <i>Amazon EC2 User Guide</i>.</p>
 * @public
 */
export interface ConnectionTrackingConfiguration {
  /**
   * <p>Timeout (in seconds) for idle TCP
   * 						connections in an established state. Min: 60 seconds. Max: 432000 seconds (5
   * 						days). Default: 350 seconds for Nitro v6 instance types (excluding
   * 						P6e-GB200); 432000 seconds for all other instance types (including
   * 						P6e-GB200). Recommended: Less than 432000 seconds.</p>
   * @public
   */
  TcpEstablishedTimeout?: number | undefined;

  /**
   * <p>Timeout (in seconds) for idle UDP
   * 						flows classified as streams which have seen more than one request-response
   * 						transaction. Min: 60 seconds. Max: 180 seconds (3 minutes). Default: 180
   * 						seconds.</p>
   * @public
   */
  UdpStreamTimeout?: number | undefined;

  /**
   * <p>Timeout (in seconds) for idle UDP flows that
   * 						have seen traffic only in a single direction or a single request-response
   * 						transaction. Min: 30 seconds. Max: 60 seconds. Default: 30 seconds.</p>
   * @public
   */
  UdpTimeout?: number | undefined;
}

/**
 * <p>Describes a security group.</p>
 * @public
 */
export interface GroupIdentifier {
  /**
   * <p>The ID of the security group.</p>
   * @public
   */
  GroupId?: string | undefined;

  /**
   * <p>The name of the security group.</p>
   * @public
   */
  GroupName?: string | undefined;
}

/**
 * <p>Describes an IPv6 address associated with a network interface.</p>
 * @public
 */
export interface NetworkInterfaceIpv6Address {
  /**
   * <p>The IPv6 address.</p>
   * @public
   */
  Ipv6Address?: string | undefined;

  /**
   * <p>An IPv6-enabled public hostname for a network interface. Requests from within the VPC or from the internet resolve to the IPv6 GUA of the network interface. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-naming.html">EC2 instance hostnames, DNS names, and domains</a> in the <i>Amazon EC2 User Guide</i>.</p>
   * @public
   */
  PublicIpv6DnsName?: string | undefined;

  /**
   * <p>Determines if an IPv6 address associated with a network interface is the primary IPv6
   *             address. When you enable an IPv6 GUA address to be a primary IPv6, the first IPv6 GUA
   *             will be made the primary IPv6 address until the instance is terminated or the network
   *             interface is detached. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ModifyNetworkInterfaceAttribute.html">ModifyNetworkInterfaceAttribute</a>.</p>
   * @public
   */
  IsPrimaryIpv6?: boolean | undefined;
}

/**
 * <p>Describes the IPv6 prefix.</p>
 * @public
 */
export interface Ipv6PrefixSpecification {
  /**
   * <p>The IPv6 prefix.</p>
   * @public
   */
  Ipv6Prefix?: string | undefined;
}

/**
 * <p>Describes the private IPv4 address of a network interface.</p>
 * @public
 */
export interface NetworkInterfacePrivateIpAddress {
  /**
   * <p>The association information for an Elastic IP address (IPv4) associated with the
   *             network interface.</p>
   * @public
   */
  Association?: NetworkInterfaceAssociation | undefined;

  /**
   * <p>Indicates whether this IPv4 address is the primary private IPv4 address of the network
   *             interface.</p>
   * @public
   */
  Primary?: boolean | undefined;

  /**
   * <p>The private DNS name.</p>
   * @public
   */
  PrivateDnsName?: string | undefined;

  /**
   * <p>The private IPv4 address.</p>
   * @public
   */
  PrivateIpAddress?: string | undefined;
}

/**
 * <p>Public hostname type options. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-naming.html">EC2 instance hostnames, DNS names, and domains</a> in the <i>Amazon EC2 User Guide</i>.</p>
 * @public
 */
export interface PublicIpDnsNameOptions {
  /**
   * <p>The public hostname type. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-naming.html">EC2 instance hostnames, DNS names, and domains</a> in the <i>Amazon EC2 User Guide</i>.</p>
   * @public
   */
  DnsHostnameType?: string | undefined;

  /**
   * <p>An IPv4-enabled public hostname for a network interface. Requests from within the VPC resolve to the private primary IPv4 address of the network interface. Requests from the internet resolve to the public IPv4 address of the network interface.</p>
   * @public
   */
  PublicIpv4DnsName?: string | undefined;

  /**
   * <p>An IPv6-enabled public hostname for a network interface. Requests from within the VPC or from the internet resolve to the IPv6 GUA of the network interface.</p>
   * @public
   */
  PublicIpv6DnsName?: string | undefined;

  /**
   * <p>A dual-stack public hostname for a network interface. Requests from within the VPC resolve to both the private IPv4 address and the IPv6 Global Unicast Address of the network interface. Requests from the internet resolve to both the public IPv4 and the IPv6 GUA address of the network interface.</p>
   * @public
   */
  PublicDualStackDnsName?: string | undefined;
}

/**
 * <p>Describes a network interface.</p>
 * @public
 */
export interface NetworkInterface {
  /**
   * <p>The association information for an Elastic IP address (IPv4) associated with the
   *             network interface.</p>
   * @public
   */
  Association?: NetworkInterfaceAssociation | undefined;

  /**
   * <p>The network interface attachment.</p>
   * @public
   */
  Attachment?: NetworkInterfaceAttachment | undefined;

  /**
   * <p>The Availability Zone.</p>
   * @public
   */
  AvailabilityZone?: string | undefined;

  /**
   * <p>A security group connection tracking configuration that enables you to set the timeout
   *             for connection tracking on an Elastic network interface. For more information, see
   *                 <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/security-group-connection-tracking.html#connection-tracking-timeouts">Connection tracking timeouts</a> in the
   *             <i>Amazon EC2 User Guide</i>.</p>
   * @public
   */
  ConnectionTrackingConfiguration?: ConnectionTrackingConfiguration | undefined;

  /**
   * <p>A description.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>Any security groups for the network interface.</p>
   * @public
   */
  Groups?: GroupIdentifier[] | undefined;

  /**
   * <p>The type of network interface.</p>
   * @public
   */
  InterfaceType?: NetworkInterfaceType | undefined;

  /**
   * <p>The IPv6 addresses associated with the network interface.</p>
   * @public
   */
  Ipv6Addresses?: NetworkInterfaceIpv6Address[] | undefined;

  /**
   * <p>The MAC address.</p>
   * @public
   */
  MacAddress?: string | undefined;

  /**
   * <p>The ID of the network interface.</p>
   * @public
   */
  NetworkInterfaceId?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the Outpost.</p>
   * @public
   */
  OutpostArn?: string | undefined;

  /**
   * <p>The Amazon Web Services account ID of the owner of the network interface.</p>
   * @public
   */
  OwnerId?: string | undefined;

  /**
   * <p>The private hostname. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-naming.html">EC2 instance hostnames, DNS names, and domains</a> in the <i>Amazon EC2 User Guide</i>.</p>
   * @public
   */
  PrivateDnsName?: string | undefined;

  /**
   * <p>A public hostname. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-naming.html">EC2 instance hostnames, DNS names, and domains</a> in the <i>Amazon EC2 User Guide</i>.</p>
   * @public
   */
  PublicDnsName?: string | undefined;

  /**
   * <p>Public hostname type options. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-naming.html">EC2 instance hostnames, DNS names, and domains</a> in the <i>Amazon EC2 User Guide</i>.</p>
   * @public
   */
  PublicIpDnsNameOptions?: PublicIpDnsNameOptions | undefined;

  /**
   * <p>The IPv4 address of the network interface within the subnet.</p>
   * @public
   */
  PrivateIpAddress?: string | undefined;

  /**
   * <p>The private IPv4 addresses associated with the network interface.</p>
   * @public
   */
  PrivateIpAddresses?: NetworkInterfacePrivateIpAddress[] | undefined;

  /**
   * <p>The IPv4 prefixes that are assigned to the network interface.</p>
   * @public
   */
  Ipv4Prefixes?: Ipv4PrefixSpecification[] | undefined;

  /**
   * <p>The IPv6 prefixes that are assigned to the network interface.</p>
   * @public
   */
  Ipv6Prefixes?: Ipv6PrefixSpecification[] | undefined;

  /**
   * <p>The alias or Amazon Web Services account ID of the principal or service that created
   *             the network interface.</p>
   * @public
   */
  RequesterId?: string | undefined;

  /**
   * <p>Indicates whether the network interface is being managed by Amazon Web Services.</p>
   * @public
   */
  RequesterManaged?: boolean | undefined;

  /**
   * <p>Indicates whether source/destination checking is enabled.</p>
   * @public
   */
  SourceDestCheck?: boolean | undefined;

  /**
   * <p>The status of the network interface.</p>
   * @public
   */
  Status?: NetworkInterfaceStatus | undefined;

  /**
   * <p>The ID of the subnet.</p>
   * @public
   */
  SubnetId?: string | undefined;

  /**
   * <p>Any tags assigned to the network interface.</p>
   * @public
   */
  TagSet?: Tag[] | undefined;

  /**
   * <p>The ID of the VPC.</p>
   * @public
   */
  VpcId?: string | undefined;

  /**
   * <p>Indicates whether a network interface with an IPv6 address is unreachable from the
   *             public internet. If the value is <code>true</code>, inbound traffic from the internet is
   *             dropped and you cannot assign an elastic IP address to the network interface. The
   *             network interface is reachable from peered VPCs and resources connected through a
   *             transit gateway, including on-premises networks.</p>
   * @public
   */
  DenyAllIgwTraffic?: boolean | undefined;

  /**
   * <p>Indicates whether this is an IPv6 only network interface.</p>
   * @public
   */
  Ipv6Native?: boolean | undefined;

  /**
   * <p>The IPv6 globally unique address associated with the network interface.</p>
   * @public
   */
  Ipv6Address?: string | undefined;

  /**
   * <p>The service provider that manages the network interface.</p>
   * @public
   */
  Operator?: OperatorResponse | undefined;

  /**
   * <p>The subnets associated with this network interface.</p>
   * @public
   */
  AssociatedSubnets?: string[] | undefined;

  /**
   * <p>The ID of the Availability Zone.</p>
   * @public
   */
  AvailabilityZoneId?: string | undefined;
}

/**
 * @public
 */
export interface CreateNetworkInterfaceResult {
  /**
   * <p>Information about the network interface.</p>
   * @public
   */
  NetworkInterface?: NetworkInterface | undefined;

  /**
   * <p>The token to use to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.</p>
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * <p>Contains the parameters for CreateNetworkInterfacePermission.</p>
 * @public
 */
export interface CreateNetworkInterfacePermissionRequest {
  /**
   * <p>The ID of the network interface.</p>
   * @public
   */
  NetworkInterfaceId: string | undefined;

  /**
   * <p>The Amazon Web Services account ID.</p>
   * @public
   */
  AwsAccountId?: string | undefined;

  /**
   * <p>The Amazon Web Services service. Currently not supported.</p>
   * @public
   */
  AwsService?: string | undefined;

  /**
   * <p>The type of permission to grant.</p>
   * @public
   */
  Permission: InterfacePermissionType | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually
   *             making the request, and provides an error response. If you have the required
   *             permissions, the error response is <code>DryRunOperation</code>. Otherwise, it is
   *                 <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * <p>Describes the state of a network interface permission.</p>
 * @public
 */
export interface NetworkInterfacePermissionState {
  /**
   * <p>The state of the permission.</p>
   * @public
   */
  State?: NetworkInterfacePermissionStateCode | undefined;

  /**
   * <p>A status message, if applicable.</p>
   * @public
   */
  StatusMessage?: string | undefined;
}

/**
 * <p>Describes a permission for a network interface.</p>
 * @public
 */
export interface NetworkInterfacePermission {
  /**
   * <p>The ID of the network interface permission.</p>
   * @public
   */
  NetworkInterfacePermissionId?: string | undefined;

  /**
   * <p>The ID of the network interface.</p>
   * @public
   */
  NetworkInterfaceId?: string | undefined;

  /**
   * <p>The Amazon Web Services account ID.</p>
   * @public
   */
  AwsAccountId?: string | undefined;

  /**
   * <p>The Amazon Web Services service.</p>
   * @public
   */
  AwsService?: string | undefined;

  /**
   * <p>The type of permission.</p>
   * @public
   */
  Permission?: InterfacePermissionType | undefined;

  /**
   * <p>Information about the state of the permission.</p>
   * @public
   */
  PermissionState?: NetworkInterfacePermissionState | undefined;
}

/**
 * <p>Contains the output of CreateNetworkInterfacePermission.</p>
 * @public
 */
export interface CreateNetworkInterfacePermissionResult {
  /**
   * <p>Information about the permission for the network interface.</p>
   * @public
   */
  InterfacePermission?: NetworkInterfacePermission | undefined;
}

/**
 * @public
 */
export interface CreatePlacementGroupRequest {
  /**
   * <p>The number of partitions. Valid only when <b>Strategy</b> is
   *             set to <code>partition</code>.</p>
   * @public
   */
  PartitionCount?: number | undefined;

  /**
   * <p>The tags to apply to the new placement group.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * <p>Determines how placement groups spread instances. </p>
   *          <ul>
   *             <li>
   *                <p>Host – You can use <code>host</code> only with Outpost placement
   *                     groups.</p>
   *             </li>
   *             <li>
   *                <p>Rack – No usage restrictions.</p>
   *             </li>
   *          </ul>
   * @public
   */
  SpreadLevel?: SpreadLevel | undefined;

  /**
   * <p>Reserved for future use.</p>
   * @public
   */
  LinkedGroupId?: string | undefined;

  /**
   * <p>Reserved for internal use.</p>
   * @public
   */
  Operator?: OperatorRequest | undefined;

  /**
   * <p>The ID of a parent placement group. Valid only when <b>Strategy</b>
   *             is set to <code>cluster</code>.</p>
   * @public
   */
  ParentGroupId?: string | undefined;

  /**
   * <p>Checks whether you have the required permissions for the operation, without actually making the
   *   request, and provides an error response. If you have the required permissions, the error response is
   *   <code>DryRunOperation</code>. Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>A name for the placement group. Must be unique within the scope of your account for
   *             the Region.</p>
   *          <p>Constraints: Up to 255 ASCII characters</p>
   * @public
   */
  GroupName?: string | undefined;

  /**
   * <p>The placement strategy.</p>
   * @public
   */
  Strategy?: PlacementStrategy | undefined;
}

/**
 * <p>Describes a placement group.</p>
 * @public
 */
export interface PlacementGroup {
  /**
   * <p>The name of the placement group.</p>
   * @public
   */
  GroupName?: string | undefined;

  /**
   * <p>The state of the placement group.</p>
   * @public
   */
  State?: PlacementGroupState | undefined;

  /**
   * <p>The placement strategy.</p>
   * @public
   */
  Strategy?: PlacementStrategy | undefined;

  /**
   * <p>The number of partitions. Valid only if <b>strategy</b> is
   *             set to <code>partition</code>.</p>
   * @public
   */
  PartitionCount?: number | undefined;

  /**
   * <p>The ID of the placement group.</p>
   * @public
   */
  GroupId?: string | undefined;

  /**
   * <p>Any tags applied to the placement group.</p>
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the placement group.</p>
   * @public
   */
  GroupArn?: string | undefined;

  /**
   * <p>The spread level for the placement group. <i>Only</i> Outpost placement
   *             groups can be spread across hosts.</p>
   * @public
   */
  SpreadLevel?: SpreadLevel | undefined;

  /**
   * <p>Reserved for future use.</p>
   * @public
   */
  LinkedGroupId?: string | undefined;

  /**
   * <p>The service provider that manages the Placement Group.</p>
   * @public
   */
  Operator?: OperatorResponse | undefined;

  /**
   * <p>The ID of the parent placement group.</p>
   * @public
   */
  ParentGroupId?: string | undefined;
}

/**
 * @public
 */
export interface CreatePlacementGroupResult {
  /**
   * <p>Information about the placement group.</p>
   * @public
   */
  PlacementGroup?: PlacementGroup | undefined;
}

/**
 * @public
 */
export interface CreatePublicIpv4PoolRequest {
  /**
   * <p>A check for whether you have the required permissions for the action without actually making the request
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>The key/value combination of a tag assigned to the resource. Use the tag key in the filter name and the tag value as the filter value.
   *     For example, to find all resources that have a tag with the key <code>Owner</code> and the value <code>TeamA</code>, specify <code>tag:Owner</code> for the filter name and <code>TeamA</code> for the filter value.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * <p>The Availability Zone (AZ) or Local Zone (LZ) network border group that the resource that the IP address is assigned to is in. Defaults to an AZ network border group. For more information on available Local Zones, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-byoip.html#byoip-zone-avail">Local Zone availability</a> in the <i>Amazon EC2 User Guide</i>.</p>
   * @public
   */
  NetworkBorderGroup?: string | undefined;
}

/**
 * @public
 */
export interface CreatePublicIpv4PoolResult {
  /**
   * <p>The ID of the public IPv4 pool.</p>
   * @public
   */
  PoolId?: string | undefined;
}

/**
 * @public
 */
export interface CreateReplaceRootVolumeTaskRequest {
  /**
   * <p>The ID of the instance for which to replace the root volume.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The ID of the snapshot from which to restore the replacement root volume. The
   *       specified snapshot must be a snapshot that you previously created from the original
   *       root volume.</p>
   *          <p>If you want to restore the replacement root volume to the initial launch state,
   *       if you want to restore the replacement root volume from an AMI, or if you want to
   *       replace the root volume with a specified volume, omit this parameter.</p>
   * @public
   */
  SnapshotId?: string | undefined;

  /**
   * <p>Unique, case-sensitive identifier you provide to ensure the idempotency of the request.
   *       If you do not specify a client token, a randomly generated token is used for the request
   *       to ensure idempotency. For more information, see <a href="https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html">Ensuring idempotency</a>.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request,
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>The tags to apply to the root volume replacement task.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * <p>The ID of the AMI to use to restore the root volume. The specified AMI must have the
   *       same product code, billing information, architecture type, and virtualization type as
   *       that of the instance.</p>
   *          <p>If you want to restore the replacement volume from a specific snapshot, if you want
   *       to restore it to its launch state, or if you want to replace the root volume with a
   *       specified volume, omit this parameter.</p>
   * @public
   */
  ImageId?: string | undefined;

  /**
   * <p>Indicates whether to automatically delete the original root volume after the root volume
   *       replacement task completes. To delete the original root volume, specify <code>true</code>.
   *       If you choose to keep the original root volume after the replacement task completes, you must
   *       manually delete it when you no longer need it.</p>
   * @public
   */
  DeleteReplacedRootVolume?: boolean | undefined;

  /**
   * <p>Specifies the Amazon EBS Provisioned Rate for Volume Initialization (volume initialization rate), in MiB/s, at which to download
   *       the snapshot blocks from Amazon S3 to the replacement root volume. This is also known as
   *       <i>volume initialization</i>. Specifying a volume initialization rate ensures that
   *       the volume is initialized at a predictable and consistent rate after creation.</p>
   *          <p>Omit this parameter if:</p>
   *          <ul>
   *             <li>
   *                <p>You want to create the volume using fast snapshot restore. You must specify a snapshot
   *           that is enabled for fast snapshot restore. In this case, the volume is fully initialized at
   *           creation.</p>
   *                <note>
   *                   <p>If you specify a snapshot that is enabled for fast snapshot restore and a volume initialization rate,
   *             the volume will be initialized at the specified rate instead of fast snapshot restore.</p>
   *                </note>
   *             </li>
   *             <li>
   *                <p>You want to create a volume that is initialized at the default rate.</p>
   *             </li>
   *          </ul>
   *          <p>For more information, see <a href="https://docs.aws.amazon.com/ebs/latest/userguide/initalize-volume.html">
   *       Initialize Amazon EBS volumes</a> in the <i>Amazon EC2 User Guide</i>.</p>
   *          <p>Valid range: 100 - 300 MiB/s</p>
   * @public
   */
  VolumeInitializationRate?: number | undefined;

  /**
   * <p>The ID of the volume to use as the replacement root volume. The specified volume must
   *       be in the same Availability Zone as the instance, must be in the <code>available</code>
   *       state, and must not be attached to an instance. If the original root volume is encrypted,
   *       the specified volume must also be encrypted.</p>
   *          <p>If you want to restore the replacement root volume from a specific snapshot, an AMI,
   *       or to its launch state, omit this parameter.</p>
   * @public
   */
  VolumeId?: string | undefined;
}

/**
 * <p>Information about a root volume replacement task.</p>
 * @public
 */
export interface ReplaceRootVolumeTask {
  /**
   * <p>The ID of the root volume replacement task.</p>
   * @public
   */
  ReplaceRootVolumeTaskId?: string | undefined;

  /**
   * <p>The ID of the instance for which the root volume replacement task was created.</p>
   * @public
   */
  InstanceId?: string | undefined;

  /**
   * <p>The state of the task. The task can be in one of the following states:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>pending</code> - the replacement volume is being created.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>in-progress</code> - the original volume is being detached and the
   *           replacement volume is being attached.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>succeeded</code> - the replacement volume has been successfully attached
   *           to the instance and the instance is available.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>failing</code> - the replacement task is in the process of failing.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>failed</code> - the replacement task has failed but the original root
   *           volume is still attached.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>failing-detached</code> - the replacement task is in the process of failing.
   *           The instance might have no root volume attached.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>failed-detached</code> - the replacement task has failed and the instance
   *           has no root volume attached.</p>
   *             </li>
   *          </ul>
   * @public
   */
  TaskState?: ReplaceRootVolumeTaskState | undefined;

  /**
   * <p>The time the task was started.</p>
   * @public
   */
  StartTime?: string | undefined;

  /**
   * <p>The time the task completed.</p>
   * @public
   */
  CompleteTime?: string | undefined;

  /**
   * <p>The tags assigned to the task.</p>
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * <p>The ID of the AMI used to create the replacement root volume.</p>
   * @public
   */
  ImageId?: string | undefined;

  /**
   * <p>The ID of the snapshot used to create the replacement root volume.</p>
   * @public
   */
  SnapshotId?: string | undefined;

  /**
   * <p>Indicates whether the original root volume is to be deleted after the root volume
   *       replacement task completes.</p>
   * @public
   */
  DeleteReplacedRootVolume?: boolean | undefined;
}

/**
 * @public
 */
export interface CreateReplaceRootVolumeTaskResult {
  /**
   * <p>Information about the root volume replacement task.</p>
   * @public
   */
  ReplaceRootVolumeTask?: ReplaceRootVolumeTask | undefined;
}

/**
 * <p>Describes the price for a Reserved Instance.</p>
 * @public
 */
export interface PriceScheduleSpecification {
  /**
   * <p>The number of months remaining in the reservation. For example, 2 is the second to the
   *       last month before the capacity reservation expires.</p>
   * @public
   */
  Term?: number | undefined;

  /**
   * <p>The fixed price for the term.</p>
   * @public
   */
  Price?: number | undefined;

  /**
   * <p>The currency for transacting the Reserved Instance resale. At this time, the only
   *       supported currency is <code>USD</code>.</p>
   * @public
   */
  CurrencyCode?: CurrencyCodeValues | undefined;
}

/**
 * <p>Contains the parameters for CreateReservedInstancesListing.</p>
 * @public
 */
export interface CreateReservedInstancesListingRequest {
  /**
   * <p>The ID of the active Standard Reserved Instance.</p>
   * @public
   */
  ReservedInstancesId: string | undefined;

  /**
   * <p>The number of instances that are a part of a Reserved Instance account to be listed in the
   *       Reserved Instance Marketplace. This number should be less than or equal to the instance count
   *       associated with the Reserved Instance ID specified in this call.</p>
   * @public
   */
  InstanceCount: number | undefined;

  /**
   * <p>A list specifying the price of the Standard Reserved Instance for each month remaining in
   *       the Reserved Instance term.</p>
   * @public
   */
  PriceSchedules: PriceScheduleSpecification[] | undefined;

  /**
   * <p>Unique, case-sensitive identifier you provide to ensure idempotency of your listings. This
   *       helps avoid duplicate listings. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html">Ensuring
   *       Idempotency</a>.</p>
   * @public
   */
  ClientToken: string | undefined;
}

/**
 * <p>Contains the output of CreateReservedInstancesListing.</p>
 * @public
 */
export interface CreateReservedInstancesListingResult {
  /**
   * <p>Information about the Standard Reserved Instance listing.</p>
   * @public
   */
  ReservedInstancesListings?: ReservedInstancesListing[] | undefined;
}

/**
 * @public
 */
export interface CreateRestoreImageTaskRequest {
  /**
   * <p>The name of the Amazon S3 bucket that contains the stored AMI object.</p>
   * @public
   */
  Bucket: string | undefined;

  /**
   * <p>The name of the stored AMI object in the bucket.</p>
   * @public
   */
  ObjectKey: string | undefined;

  /**
   * <p>The name for the restored AMI. The name must be unique for AMIs in the Region for this
   *       account. If you do not provide a name, the new AMI gets the same name as the original
   *       AMI.</p>
   * @public
   */
  Name?: string | undefined;

  /**
   * <p>The tags to apply to the AMI and snapshots on restoration. You can tag the AMI, the
   *       snapshots, or both.</p>
   *          <ul>
   *             <li>
   *                <p>To tag the AMI, the value for <code>ResourceType</code> must be
   *           <code>image</code>.</p>
   *             </li>
   *             <li>
   *                <p>To tag the snapshots, the value for <code>ResourceType</code> must be
   *           <code>snapshot</code>. The same tag is applied to all of the snapshots that are
   *           created.</p>
   *             </li>
   *          </ul>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request,
   * 			and provides an error response. If you have the required permissions, the error response is
   * 			<code>DryRunOperation</code>. Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface CreateRestoreImageTaskResult {
  /**
   * <p>The AMI ID.</p>
   * @public
   */
  ImageId?: string | undefined;
}

/**
 * @public
 */
export interface CreateRouteRequest {
  /**
   * <p>The ID of a prefix list used for the destination match.</p>
   * @public
   */
  DestinationPrefixListId?: string | undefined;

  /**
   * <p>The ID of a VPC endpoint. Supported for Gateway Load Balancer endpoints only.</p>
   * @public
   */
  VpcEndpointId?: string | undefined;

  /**
   * <p>The ID of a transit gateway.</p>
   * @public
   */
  TransitGatewayId?: string | undefined;

  /**
   * <p>The ID of the local gateway.</p>
   * @public
   */
  LocalGatewayId?: string | undefined;

  /**
   * <p>The ID of the carrier gateway.</p>
   *          <p>You can only use this option when the VPC contains a subnet which is associated with a Wavelength Zone.</p>
   * @public
   */
  CarrierGatewayId?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the core network.</p>
   * @public
   */
  CoreNetworkArn?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the ODB network.</p>
   * @public
   */
  OdbNetworkArn?: string | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request,
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>The ID of the route table for the route.</p>
   * @public
   */
  RouteTableId: string | undefined;

  /**
   * <p>The IPv4 CIDR address block used for the destination match. Routing decisions are based on the most specific match. We modify the specified CIDR block to its canonical form; for example, if you specify <code>100.68.0.18/18</code>, we modify it to <code>100.68.0.0/18</code>.</p>
   * @public
   */
  DestinationCidrBlock?: string | undefined;

  /**
   * <p>The ID of an internet gateway or virtual private gateway attached to your
   * 			VPC.</p>
   * @public
   */
  GatewayId?: string | undefined;

  /**
   * <p>The IPv6 CIDR block used for the destination match. Routing decisions are based on the most specific match.</p>
   * @public
   */
  DestinationIpv6CidrBlock?: string | undefined;

  /**
   * <p>[IPv6 traffic only] The ID of an egress-only internet gateway.</p>
   * @public
   */
  EgressOnlyInternetGatewayId?: string | undefined;

  /**
   * <p>The ID of a NAT instance in your VPC. The operation fails if you specify an instance ID unless exactly one network interface is attached.</p>
   * @public
   */
  InstanceId?: string | undefined;

  /**
   * <p>The ID of a network interface.</p>
   * @public
   */
  NetworkInterfaceId?: string | undefined;

  /**
   * <p>The ID of a VPC peering connection.</p>
   * @public
   */
  VpcPeeringConnectionId?: string | undefined;

  /**
   * <p>[IPv4 traffic only] The ID of a NAT gateway.</p>
   * @public
   */
  NatGatewayId?: string | undefined;
}

/**
 * @public
 */
export interface CreateRouteResult {
  /**
   * <p>Returns <code>true</code> if the request succeeds; otherwise, it returns an error.</p>
   * @public
   */
  Return?: boolean | undefined;
}

/**
 * @public
 */
export interface CreateRouteServerRequest {
  /**
   * <p>The private Autonomous System Number (ASN) for the Amazon side of the BGP session. Valid values are from 1 to 4294967295. We recommend using a private ASN in the 64512–65534 (16-bit ASN) or 4200000000–4294967294 (32-bit ASN) range.</p>
   * @public
   */
  AmazonSideAsn: number | undefined;

  /**
   * <p>Unique, case-sensitive identifier to ensure idempotency of the request.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>A check for whether you have the required permissions for the action without actually making the request
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>Indicates whether routes should be persisted after all BGP sessions are terminated.</p>
   * @public
   */
  PersistRoutes?: RouteServerPersistRoutesAction | undefined;

  /**
   * <p>The number of minutes a route server will wait after BGP is re-established to unpersist the routes in the FIB and RIB. Value must be in the range of 1-5. Required if PersistRoutes is <code>enabled</code>.</p>
   *          <p>If you set the duration to 1 minute, then when your network appliance re-establishes BGP with route server, it has 1 minute to relearn it's adjacent network and advertise those routes to route server before route server resumes normal functionality. In most cases, 1 minute is probably sufficient. If, however, you have concerns that your BGP network may not be capable of fully re-establishing and re-learning everything in 1 minute, you can increase the duration up to 5 minutes.</p>
   * @public
   */
  PersistRoutesDuration?: number | undefined;

  /**
   * <p>Indicates whether SNS notifications should be enabled for route server events. Enabling SNS notifications persists BGP status changes to an SNS topic provisioned by Amazon Web Services.</p>
   * @public
   */
  SnsNotificationsEnabled?: boolean | undefined;

  /**
   * <p>The tags to apply to the route server during creation.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;
}

/**
 * <p>Describes a route server and its configuration.</p>
 *          <p>Amazon VPC Route Server simplifies routing for traffic between workloads that are deployed within a VPC and its internet gateways. With this feature,
 * VPC Route Server dynamically updates VPC and internet gateway route tables with your preferred IPv4 or IPv6 routes to achieve routing fault tolerance for those workloads. This enables you to automatically reroute traffic within a VPC, which increases the manageability of VPC routing and interoperability with third-party workloads.</p>
 *          <p>Route server supports the follow route table types:</p>
 *          <ul>
 *             <li>
 *                <p>VPC route tables not associated with subnets</p>
 *             </li>
 *             <li>
 *                <p>Subnet route tables</p>
 *             </li>
 *             <li>
 *                <p>Internet gateway route tables</p>
 *             </li>
 *          </ul>
 *          <p>Route server does not support route tables associated with virtual private gateways. To propagate routes into a transit gateway route table, use <a href="https://docs.aws.amazon.com/vpc/latest/tgw/tgw-connect.html">Transit Gateway Connect</a>.</p>
 * @public
 */
export interface RouteServer {
  /**
   * <p>The unique identifier of the route server.</p>
   * @public
   */
  RouteServerId?: string | undefined;

  /**
   * <p>The Border Gateway Protocol (BGP) Autonomous System Number (ASN) for the appliance. Valid values are from 1 to 4294967295. We recommend using a private ASN in the 64512–65534 (16-bit ASN) or 4200000000–4294967294 (32-bit ASN) range.</p>
   * @public
   */
  AmazonSideAsn?: number | undefined;

  /**
   * <p>The current state of the route server.</p>
   * @public
   */
  State?: RouteServerState | undefined;

  /**
   * <p>Any tags assigned to the route server.</p>
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * <p>The current state of route persistence for the route server.</p>
   * @public
   */
  PersistRoutesState?: RouteServerPersistRoutesState | undefined;

  /**
   * <p>The number of minutes a route server will wait after BGP is re-established to unpersist the routes in the FIB and RIB. Value must be in the range of 1-5. The default value is 1. Only valid if <code>persistRoutesState</code> is 'enabled'.</p>
   *          <p>If you set the duration to 1 minute, then when your network appliance re-establishes BGP with route server, it has 1 minute to relearn it's adjacent network and advertise those routes to route server before route server resumes normal functionality. In most cases, 1 minute is probably sufficient. If, however, you have concerns that your BGP network may not be capable of fully re-establishing and re-learning everything in 1 minute, you can increase the duration up to 5 minutes.</p>
   * @public
   */
  PersistRoutesDuration?: number | undefined;

  /**
   * <p>Indicates whether SNS notifications are enabled for the route server. Enabling SNS notifications persists BGP status changes to an SNS topic provisioned by Amazon Web Services.</p>
   * @public
   */
  SnsNotificationsEnabled?: boolean | undefined;

  /**
   * <p>The ARN of the SNS topic where notifications are published.</p>
   * @public
   */
  SnsTopicArn?: string | undefined;
}

/**
 * @public
 */
export interface CreateRouteServerResult {
  /**
   * <p>Information about the created route server.</p>
   * @public
   */
  RouteServer?: RouteServer | undefined;
}

/**
 * @public
 */
export interface CreateRouteServerEndpointRequest {
  /**
   * <p>The ID of the route server for which to create an endpoint.</p>
   * @public
   */
  RouteServerId: string | undefined;

  /**
   * <p>The ID of the subnet in which to create the route server endpoint.</p>
   * @public
   */
  SubnetId: string | undefined;

  /**
   * <p>Unique, case-sensitive identifier to ensure idempotency of the request.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>A check for whether you have the required permissions for the action without actually making the request
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>The tags to apply to the route server endpoint during creation.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;
}

/**
 * <p>Describes a route server endpoint and its properties.</p>
 *          <p>A route server endpoint is an Amazon Web Services-managed component inside a subnet that facilitates <a href="https://en.wikipedia.org/wiki/Border_Gateway_Protocol">BGP (Border Gateway Protocol)</a> connections between your route server and your BGP peers.</p>
 * @public
 */
export interface RouteServerEndpoint {
  /**
   * <p>The ID of the route server associated with this endpoint.</p>
   * @public
   */
  RouteServerId?: string | undefined;

  /**
   * <p>The unique identifier of the route server endpoint.</p>
   * @public
   */
  RouteServerEndpointId?: string | undefined;

  /**
   * <p>The ID of the VPC containing the endpoint.</p>
   * @public
   */
  VpcId?: string | undefined;

  /**
   * <p>The ID of the subnet to place the route server endpoint into.</p>
   * @public
   */
  SubnetId?: string | undefined;

  /**
   * <p>The ID of the Elastic network interface for the endpoint.</p>
   * @public
   */
  EniId?: string | undefined;

  /**
   * <p>The IP address of the Elastic network interface for the endpoint.</p>
   * @public
   */
  EniAddress?: string | undefined;

  /**
   * <p>The current state of the route server endpoint.</p>
   * @public
   */
  State?: RouteServerEndpointState | undefined;

  /**
   * <p>The reason for any failure in endpoint creation or operation.</p>
   * @public
   */
  FailureReason?: string | undefined;

  /**
   * <p>Any tags assigned to the route server endpoint.</p>
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateRouteServerEndpointResult {
  /**
   * <p>Information about the created route server endpoint.</p>
   * @public
   */
  RouteServerEndpoint?: RouteServerEndpoint | undefined;
}

/**
 * <p>The BGP configuration options requested for a route server peer.</p>
 * @public
 */
export interface RouteServerBgpOptionsRequest {
  /**
   * <p>The Border Gateway Protocol (BGP) Autonomous System Number (ASN) for the appliance. Valid values are from 1 to 4294967295. We recommend using a private ASN in the 64512–65534 (16-bit ASN) or 4200000000–4294967294 (32-bit ASN) range.</p>
   * @public
   */
  PeerAsn: number | undefined;

  /**
   * <p>The requested liveness detection protocol for the BGP peer.</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>bgp-keepalive</code>: The standard BGP keep alive mechanism (<a href="https://www.rfc-editor.org/rfc/rfc4271#page-21">RFC4271</a>) that is stable but may take longer to fail-over in cases of network impact or router failure.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>bfd</code>: An additional Bidirectional Forwarding Detection (BFD) protocol (<a href="https://www.rfc-editor.org/rfc/rfc5880">RFC5880</a>) that enables fast failover by using more sensitive liveness detection.</p>
   *             </li>
   *          </ul>
   *          <p>Defaults to <code>bgp-keepalive</code>.</p>
   * @public
   */
  PeerLivenessDetection?: RouteServerPeerLivenessMode | undefined;
}

/**
 * @public
 */
export interface CreateRouteServerPeerRequest {
  /**
   * <p>The ID of the route server endpoint for which to create a peer.</p>
   * @public
   */
  RouteServerEndpointId: string | undefined;

  /**
   * <p>The IPv4 address of the peer device.</p>
   * @public
   */
  PeerAddress: string | undefined;

  /**
   * <p>The BGP options for the peer, including ASN (Autonomous System Number) and BFD (Bidrectional Forwarding Detection) settings.</p>
   * @public
   */
  BgpOptions: RouteServerBgpOptionsRequest | undefined;

  /**
   * <p>A check for whether you have the required permissions for the action without actually making the request
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>The tags to apply to the route server peer during creation.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;
}

/**
 * <p>The current status of Bidirectional Forwarding Detection (BFD) for a BGP session.</p>
 * @public
 */
export interface RouteServerBfdStatus {
  /**
   * <p>The operational status of the BFD session.</p>
   * @public
   */
  Status?: RouteServerBfdState | undefined;
}

/**
 * <p>The BGP configuration options for a route server peer.</p>
 * @public
 */
export interface RouteServerBgpOptions {
  /**
   * <p>The Border Gateway Protocol (BGP) Autonomous System Number (ASN) for the appliance. Valid values are from 1 to 4294967295. We recommend using a private ASN in the 64512–65534 (16-bit ASN) or 4200000000–4294967294 (32-bit ASN) range.</p>
   * @public
   */
  PeerAsn?: number | undefined;

  /**
   * <p>The liveness detection protocol used for the BGP peer.</p>
   *          <p>The requested liveness detection protocol for the BGP peer.</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>bgp-keepalive</code>: The standard BGP keep alive mechanism (<a href="https://www.rfc-editor.org/rfc/rfc4271#page-21">RFC4271</a>) that is stable but may take longer to fail-over in cases of network impact or router failure.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>bfd</code>: An additional Bidirectional Forwarding Detection (BFD) protocol (<a href="https://www.rfc-editor.org/rfc/rfc5880">RFC5880</a>) that enables fast failover by using more sensitive liveness detection.</p>
   *             </li>
   *          </ul>
   *          <p>Defaults to <code>bgp-keepalive</code>.</p>
   * @public
   */
  PeerLivenessDetection?: RouteServerPeerLivenessMode | undefined;
}

/**
 * <p>The current status of a BGP session.</p>
 * @public
 */
export interface RouteServerBgpStatus {
  /**
   * <p>The operational status of the BGP session. The status enables you to monitor session liveness if you lack monitoring on your router/appliance.</p>
   * @public
   */
  Status?: RouteServerBgpState | undefined;
}

/**
 * <p>Describes a BGP peer configuration for a route server endpoint.</p>
 *          <p>A route server peer is a session between a route server endpoint and the device deployed in Amazon Web Services (such as a firewall appliance or other network security function running on an EC2 instance). The device must meet these requirements:</p>
 *          <ul>
 *             <li>
 *                <p>Have an elastic network interface in the VPC</p>
 *             </li>
 *             <li>
 *                <p>Support BGP (Border Gateway Protocol)</p>
 *             </li>
 *             <li>
 *                <p>Can initiate BGP sessions</p>
 *             </li>
 *          </ul>
 * @public
 */
export interface RouteServerPeer {
  /**
   * <p>The unique identifier of the route server peer.</p>
   * @public
   */
  RouteServerPeerId?: string | undefined;

  /**
   * <p>The ID of the route server endpoint associated with this peer.</p>
   * @public
   */
  RouteServerEndpointId?: string | undefined;

  /**
   * <p>The ID of the route server associated with this peer.</p>
   * @public
   */
  RouteServerId?: string | undefined;

  /**
   * <p>The ID of the VPC containing the route server peer.</p>
   * @public
   */
  VpcId?: string | undefined;

  /**
   * <p>The ID of the subnet containing the route server peer.</p>
   * @public
   */
  SubnetId?: string | undefined;

  /**
   * <p>The current state of the route server peer.</p>
   * @public
   */
  State?: RouteServerPeerState | undefined;

  /**
   * <p>The reason for any failure in peer creation or operation.</p>
   * @public
   */
  FailureReason?: string | undefined;

  /**
   * <p>The ID of the Elastic network interface for the route server endpoint.</p>
   * @public
   */
  EndpointEniId?: string | undefined;

  /**
   * <p>The IP address of the Elastic network interface for the route server endpoint.</p>
   * @public
   */
  EndpointEniAddress?: string | undefined;

  /**
   * <p>The IPv4 address of the peer device.</p>
   * @public
   */
  PeerAddress?: string | undefined;

  /**
   * <p>The BGP configuration options for this peer, including ASN (Autonomous System Number) and BFD (Bidrectional Forwarding Detection) settings.</p>
   * @public
   */
  BgpOptions?: RouteServerBgpOptions | undefined;

  /**
   * <p>The current status of the BGP session with this peer.</p>
   * @public
   */
  BgpStatus?: RouteServerBgpStatus | undefined;

  /**
   * <p>The current status of the BFD session with this peer.</p>
   * @public
   */
  BfdStatus?: RouteServerBfdStatus | undefined;

  /**
   * <p>Any tags assigned to the route server peer.</p>
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateRouteServerPeerResult {
  /**
   * <p>Information about the created route server peer.</p>
   * @public
   */
  RouteServerPeer?: RouteServerPeer | undefined;
}

/**
 * @public
 */
export interface CreateRouteTableRequest {
  /**
   * <p>The tags to assign to the route table.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * <p>Unique, case-sensitive identifier that you provide to ensure the idempotency of the
   *             request. For more information, see <a href="https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html">Ensuring idempotency</a>.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request,
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>The ID of the VPC.</p>
   * @public
   */
  VpcId: string | undefined;
}

/**
 * <p>Describes an association between a route table and a subnet or gateway.</p>
 * @public
 */
export interface RouteTableAssociation {
  /**
   * <p>Indicates whether this is the main route table.</p>
   * @public
   */
  Main?: boolean | undefined;

  /**
   * <p>The ID of the association.</p>
   * @public
   */
  RouteTableAssociationId?: string | undefined;

  /**
   * <p>The ID of the route table.</p>
   * @public
   */
  RouteTableId?: string | undefined;

  /**
   * <p>The ID of the subnet. A subnet ID is not returned for an implicit association.</p>
   * @public
   */
  SubnetId?: string | undefined;

  /**
   * <p>The ID of the internet gateway or virtual private gateway.</p>
   * @public
   */
  GatewayId?: string | undefined;

  /**
   * <p>The ID of a public IPv4 pool. A public IPv4 pool is a pool of IPv4 addresses that you've brought to Amazon Web Services with BYOIP.</p>
   * @public
   */
  PublicIpv4Pool?: string | undefined;

  /**
   * <p>The state of the association.</p>
   * @public
   */
  AssociationState?: RouteTableAssociationState | undefined;
}

/**
 * <p>Describes a virtual private gateway propagating route.</p>
 * @public
 */
export interface PropagatingVgw {
  /**
   * <p>The ID of the virtual private gateway.</p>
   * @public
   */
  GatewayId?: string | undefined;
}

/**
 * <p>Describes the Automated Internet Firewall that inspects traffic for an internet gateway or egress-only internet gateway route.</p>
 * @public
 */
export interface IgwFirewall {
  /**
   * <p>The ARN of the firewall that inspects traffic for this route.</p>
   * @public
   */
  FirewallArn?: string | undefined;

  /**
   * <p>The status of the firewall that inspects traffic for this route. Uses the same values as <code>NetworkFirewallAssociation$firewallOnboardingStatus</code>: <code>active</code>, <code>disabling</code>, or <code>pending</code>.</p>
   * @public
   */
  Status?: FirewallOnboardingStatus | undefined;
}

/**
 * <p>Describes a route in a route table.</p>
 * @public
 */
export interface Route {
  /**
   * <p>The IPv4 CIDR block used for the destination match.</p>
   * @public
   */
  DestinationCidrBlock?: string | undefined;

  /**
   * <p>The IPv6 CIDR block used for the destination match.</p>
   * @public
   */
  DestinationIpv6CidrBlock?: string | undefined;

  /**
   * <p>The prefix of the Amazon Web Services service.</p>
   * @public
   */
  DestinationPrefixListId?: string | undefined;

  /**
   * <p>The ID of the egress-only internet gateway.</p>
   * @public
   */
  EgressOnlyInternetGatewayId?: string | undefined;

  /**
   * <p>The ID of a gateway attached to your VPC.</p>
   * @public
   */
  GatewayId?: string | undefined;

  /**
   * <p>The ID of a NAT instance in your VPC.</p>
   * @public
   */
  InstanceId?: string | undefined;

  /**
   * <p>The ID of Amazon Web Services account that owns the instance.</p>
   * @public
   */
  InstanceOwnerId?: string | undefined;

  /**
   * <p>The ID of a NAT gateway.</p>
   * @public
   */
  NatGatewayId?: string | undefined;

  /**
   * <p>The ID of a transit gateway.</p>
   * @public
   */
  TransitGatewayId?: string | undefined;

  /**
   * <p>The ID of the local gateway.</p>
   * @public
   */
  LocalGatewayId?: string | undefined;

  /**
   * <p>The ID of the carrier gateway.</p>
   * @public
   */
  CarrierGatewayId?: string | undefined;

  /**
   * <p>The ID of the network interface.</p>
   * @public
   */
  NetworkInterfaceId?: string | undefined;

  /**
   * <p>Describes how the route was created.</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>CreateRouteTable</code> - The route was automatically created when the route table was created.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>CreateRoute</code> - The route was manually added to the route table.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>EnableVgwRoutePropagation</code> - The route was propagated by route propagation.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>Advertisement</code> - The route was created dynamically by Amazon VPC Route Server.</p>
   *             </li>
   *          </ul>
   * @public
   */
  Origin?: RouteOrigin | undefined;

  /**
   * <p>The state of the route. The <code>blackhole</code> state indicates that the
   * 				route's target isn't available (for example, the specified gateway isn't attached to the
   * 				VPC, or the specified NAT instance has been terminated).</p>
   * @public
   */
  State?: RouteState | undefined;

  /**
   * <p>The ID of a VPC peering connection.</p>
   * @public
   */
  VpcPeeringConnectionId?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the core network.</p>
   * @public
   */
  CoreNetworkArn?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the ODB network.</p>
   * @public
   */
  OdbNetworkArn?: string | undefined;

  /**
   * <p>The next hop IP address for routes propagated by VPC Route
   *             Server into VPC route tables.</p>
   * @public
   */
  IpAddress?: string | undefined;

  /**
   * <p>Information about the Automated Internet Firewall that inspects traffic for this route. The response includes this value only for routes that target an internet gateway or egress-only internet gateway in a VPC that has a firewall. The route target remains the internet gateway or egress-only internet gateway.</p>
   * @public
   */
  IgwFirewall?: IgwFirewall | undefined;
}

/**
 * <p>Describes a route table.</p>
 * @public
 */
export interface RouteTable {
  /**
   * <p>The associations between the route table and your subnets or gateways.</p>
   * @public
   */
  Associations?: RouteTableAssociation[] | undefined;

  /**
   * <p>Any virtual private gateway (VGW) propagating routes.</p>
   * @public
   */
  PropagatingVgws?: PropagatingVgw[] | undefined;

  /**
   * <p>The ID of the route table.</p>
   * @public
   */
  RouteTableId?: string | undefined;

  /**
   * <p>The routes in the route table.</p>
   * @public
   */
  Routes?: Route[] | undefined;

  /**
   * <p>Any tags assigned to the route table.</p>
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * <p>The ID of the VPC.</p>
   * @public
   */
  VpcId?: string | undefined;

  /**
   * <p>The ID of the Amazon Web Services account that owns the route table.</p>
   * @public
   */
  OwnerId?: string | undefined;
}

/**
 * @public
 */
export interface CreateRouteTableResult {
  /**
   * <p>Information about the route table.</p>
   * @public
   */
  RouteTable?: RouteTable | undefined;

  /**
   * <p>Unique, case-sensitive identifier to ensure the idempotency of the request. Only returned if a client token was provided in the request.</p>
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface CreateSecondaryNetworkRequest {
  /**
   * <p>Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. For more information, see <a href="https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html">Ensure Idempotency</a>.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request, and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>. Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>The IPv4 CIDR block for the secondary network. The allowed size for the CIDR block is between /28 netmask (16 IP addresses) and /12 netmask (1,048,576 IP addresses). Required for <code>rdma</code> secondary networks, and not supported for <code>virtual-edge</code> secondary networks.</p>
   * @public
   */
  Ipv4CidrBlock?: string | undefined;

  /**
   * <p>The type of secondary network. To create a virtual edge network, specify <code>virtual-edge</code>.</p>
   * @public
   */
  NetworkType: SecondaryNetworkType | undefined;

  /**
   * <p>The VLAN mode of the secondary network. Required for <code>virtual-edge</code> secondary networks, and not supported for <code>rdma</code> secondary networks.</p>
   * @public
   */
  VlanMode?: SecondaryNetworkVlanMode | undefined;

  /**
   * <p>The tags to assign to the secondary network.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * <p>The Availability Zone or Local Zone where you run the secondary network. You must specify either <code>AvailabilityZone</code> or <code>AvailabilityZoneId</code>, but not both. Supported only for <code>virtual-edge</code> secondary networks.</p>
   * @public
   */
  AvailabilityZone?: string | undefined;

  /**
   * <p>The ID of the Availability Zone or Local Zone where you run the secondary network. You must specify either <code>AvailabilityZone</code> or <code>AvailabilityZoneId</code>, but not both. This option is preferred over <code>AvailabilityZone</code> because it provides a consistent identifier across Amazon Web Services accounts. Supported only for <code>virtual-edge</code> secondary networks.</p>
   * @public
   */
  AvailabilityZoneId?: string | undefined;

  /**
   * <p>The default native VLAN ID for the secondary network. Secondary subnets that you create in the secondary network use this VLAN. Valid values are from 1 to 4094. The default is 1. Supported only for <code>virtual-edge</code> secondary networks.</p>
   * @public
   */
  DefaultNativeVlan?: number | undefined;
}

/**
 * <p>Describes an IPv4 CIDR block associated with a secondary network.</p>
 * @public
 */
export interface SecondaryNetworkIpv4CidrBlockAssociation {
  /**
   * <p>The association ID for the IPv4 CIDR block.</p>
   * @public
   */
  AssociationId?: string | undefined;

  /**
   * <p>The IPv4 CIDR block.</p>
   * @public
   */
  CidrBlock?: string | undefined;

  /**
   * <p>The state of the CIDR block association.</p>
   * @public
   */
  State?: SecondaryNetworkCidrBlockAssociationState | undefined;

  /**
   * <p>The reason for the current state of the CIDR block association.</p>
   * @public
   */
  StateReason?: string | undefined;
}

/**
 * <p>Describes a secondary network.</p>
 * @public
 */
export interface SecondaryNetwork {
  /**
   * <p>The ID of the secondary network.</p>
   * @public
   */
  SecondaryNetworkId?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the secondary network.</p>
   * @public
   */
  SecondaryNetworkArn?: string | undefined;

  /**
   * <p>The ID of the Amazon Web Services account that owns the secondary network.</p>
   * @public
   */
  OwnerId?: string | undefined;

  /**
   * <p>The type of the secondary network.</p>
   * @public
   */
  Type?: SecondaryNetworkType | undefined;

  /**
   * <p>The VLAN mode of the secondary network. This value is returned only for <code>virtual-edge</code> secondary networks.</p>
   * @public
   */
  VlanMode?: SecondaryNetworkVlanMode | undefined;

  /**
   * <p>The state of the secondary network.</p>
   * @public
   */
  State?: SecondaryNetworkState | undefined;

  /**
   * <p>The reason for the current state of the secondary network.</p>
   * @public
   */
  StateReason?: string | undefined;

  /**
   * <p>Information about the IPv4 CIDR blocks associated with the secondary network. This value is returned only for <code>rdma</code> secondary networks.</p>
   * @public
   */
  Ipv4CidrBlockAssociations?: SecondaryNetworkIpv4CidrBlockAssociation[] | undefined;

  /**
   * <p>The tags assigned to the secondary network.</p>
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * <p>The Availability Zone of the secondary network. This value is returned only for <code>virtual-edge</code> secondary networks.</p>
   * @public
   */
  AvailabilityZone?: string | undefined;

  /**
   * <p>The ID of the Availability Zone of the secondary network. This value is returned only for <code>virtual-edge</code> secondary networks.</p>
   * @public
   */
  AvailabilityZoneId?: string | undefined;

  /**
   * <p>The default native VLAN ID for the secondary network. This value is returned only for <code>virtual-edge</code> secondary networks.</p>
   * @public
   */
  DefaultNativeVlan?: number | undefined;
}

/**
 * @public
 */
export interface CreateSecondaryNetworkResult {
  /**
   * <p>Information about the secondary network.</p>
   * @public
   */
  SecondaryNetwork?: SecondaryNetwork | undefined;

  /**
   * <p>Unique, case-sensitive identifier to ensure the idempotency of the request. Only returned if a client token was provided in the request.</p>
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface CreateSecondaryNetworkAclRequest {
  /**
   * <p>The address family of the secondary network ACL.</p>
   * @public
   */
  AddressType?: SecondaryNetworkAclAddressType | undefined;

  /**
   * <p>Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. For more information, see <a href="https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html">Ensure Idempotency</a>.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request, and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>. Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>The ID of the secondary network in which to create the secondary network ACL.</p>
   * @public
   */
  SecondaryNetworkId: string | undefined;

  /**
   * <p>The tags to assign to the secondary network ACL.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;
}

/**
 * <p>Describes a secondary network ACL.</p>
 * @public
 */
export interface SecondaryNetworkAcl {
  /**
   * <p>The ID of the secondary network ACL.</p>
   * @public
   */
  SecondaryNetworkAclId?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the secondary network ACL.</p>
   * @public
   */
  SecondaryNetworkAclArn?: string | undefined;

  /**
   * <p>The ID of the secondary network that contains the secondary network ACL.</p>
   * @public
   */
  SecondaryNetworkId?: string | undefined;

  /**
   * <p>The ID of the Amazon Web Services account that owns the secondary network ACL.</p>
   * @public
   */
  OwnerId?: string | undefined;

  /**
   * <p>The ID of the Availability Zone of the secondary network ACL.</p>
   * @public
   */
  AvailabilityZoneId?: string | undefined;

  /**
   * <p>The Availability Zone of the secondary network ACL.</p>
   * @public
   */
  AvailabilityZone?: string | undefined;

  /**
   * <p>The address family of the secondary network ACL.</p>
   * @public
   */
  AddressType?: SecondaryNetworkAclAddressType | undefined;

  /**
   * <p>The state of the secondary network ACL.</p>
   * @public
   */
  State?: SecondaryNetworkAclState | undefined;

  /**
   * <p>The reason for the current state of the secondary network ACL.</p>
   * @public
   */
  StateReason?: string | undefined;

  /**
   * <p>The tags assigned to the secondary network ACL.</p>
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateSecondaryNetworkAclResult {
  /**
   * <p>Information about the secondary network ACL.</p>
   * @public
   */
  SecondaryNetworkAcl?: SecondaryNetworkAcl | undefined;

  /**
   * <p>Unique, case-sensitive identifier to ensure the idempotency of the request. Only returned if a client token was provided in the request.</p>
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface CreateSecondaryNetworkAclAssociationRequest {
  /**
   * <p>Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. For more information, see <a href="https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html">Ensure Idempotency</a>.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request, and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>. Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>The ID of the secondary network ACL.</p>
   * @public
   */
  SecondaryNetworkAclId: string | undefined;

  /**
   * <p>The ID of the secondary subnet.</p>
   * @public
   */
  SecondarySubnetId: string | undefined;

  /**
   * <p>The tags to assign to the secondary network ACL association.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;
}

/**
 * <p>Describes an association between a secondary network ACL and a secondary subnet.</p>
 * @public
 */
export interface SecondaryNetworkAclAssociation {
  /**
   * <p>The ID of the association.</p>
   * @public
   */
  SecondaryNetworkAclAssociationId?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the association.</p>
   * @public
   */
  SecondaryNetworkAclAssociationArn?: string | undefined;

  /**
   * <p>The ID of the secondary network ACL.</p>
   * @public
   */
  SecondaryNetworkAclId?: string | undefined;

  /**
   * <p>The ID of the secondary subnet.</p>
   * @public
   */
  SecondarySubnetId?: string | undefined;

  /**
   * <p>The ID of the Amazon Web Services account that owns the association.</p>
   * @public
   */
  OwnerId?: string | undefined;

  /**
   * <p>The ID of the Availability Zone of the association.</p>
   * @public
   */
  AvailabilityZoneId?: string | undefined;

  /**
   * <p>The Availability Zone of the association.</p>
   * @public
   */
  AvailabilityZone?: string | undefined;

  /**
   * <p>The state of the association.</p>
   * @public
   */
  State?: SecondaryNetworkAclAssociationState | undefined;

  /**
   * <p>The reason for the current state of the association.</p>
   * @public
   */
  StateReason?: string | undefined;

  /**
   * <p>The tags assigned to the association.</p>
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateSecondaryNetworkAclAssociationResult {
  /**
   * <p>Information about the secondary network ACL association.</p>
   * @public
   */
  SecondaryNetworkAclAssociation?: SecondaryNetworkAclAssociation | undefined;

  /**
   * <p>Unique, case-sensitive identifier to ensure the idempotency of the request. Only returned if a client token was provided in the request.</p>
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * <p>Describes the ICMP type and code that a secondary network ACL entry applies to.</p>
 * @public
 */
export interface SecondaryNetworkAclEntryIcmpTypeCodeRequest {
  /**
   * <p>The ICMP code. Specify <code>-1</code> for all codes for the ICMP type, or a code from 0 to 255. <code>Code</code> is required when you specify <code>IcmpTypeCode</code>.</p>
   * @public
   */
  Code?: number | undefined;

  /**
   * <p>The ICMP type. Specify <code>-1</code> for all types, or a type from 0 to 255. <code>Type</code> is required when you specify <code>IcmpTypeCode</code>.</p>
   * @public
   */
  Type?: number | undefined;
}

/**
 * <p>Describes a range of ports for a secondary network ACL entry.</p>
 * @public
 */
export interface SecondaryNetworkAclEntryPortRangeRequest {
  /**
   * <p>The first port in the range. Valid values are from 0 to 65535. The value must be less than or equal to <code>To</code>.</p>
   * @public
   */
  From?: number | undefined;

  /**
   * <p>The last port in the range. Valid values are from 0 to 65535.</p>
   * @public
   */
  To?: number | undefined;
}

/**
 * <p>Describes an entry to add to a secondary network ACL.</p>
 * @public
 */
export interface SecondaryNetworkAclEntryRequest {
  /**
   * <p>The action to take on traffic that matches the entry.</p>
   * @public
   */
  Action?: SecondaryNetworkAclEntryAction | undefined;

  /**
   * <p>The direction of traffic that the entry applies to.</p>
   * @public
   */
  Direction?: SecondaryNetworkAclEntryDirection | undefined;

  /**
   * <p>The ICMP type and code that the entry applies to. An ICMP type and code is required for ICMP (protocol 1) and ICMPv6 (protocol 58), and isn't accepted for any other protocol.</p>
   * @public
   */
  IcmpTypeCode?: SecondaryNetworkAclEntryIcmpTypeCodeRequest | undefined;

  /**
   * <p>The IPv4 CIDR block that the entry matches. You must specify either <code>Ipv4CidrBlock</code> or <code>Ipv6CidrBlock</code>, but not both, and it must match the address family of the secondary network ACL.</p>
   * @public
   */
  Ipv4CidrBlock?: string | undefined;

  /**
   * <p>The IPv6 CIDR block that the entry matches. You must specify either <code>Ipv4CidrBlock</code> or <code>Ipv6CidrBlock</code>, but not both, and it must match the address family of the secondary network ACL.</p>
   * @public
   */
  Ipv6CidrBlock?: string | undefined;

  /**
   * <p>The range of ports that the entry applies to. A port range is required for TCP (protocol 6) and UDP (protocol 17), and isn't accepted for any other protocol.</p>
   * @public
   */
  PortRange?: SecondaryNetworkAclEntryPortRangeRequest | undefined;

  /**
   * <p>The protocol number that the entry applies to. Specify <code>-1</code> for all protocols, or a protocol number from 0 to 255.</p>
   * @public
   */
  Protocol?: number | undefined;

  /**
   * <p>The rule number of the entry. Entries are evaluated in order, starting with the lowest rule number.</p>
   *          <p>Constraints: Positive integer from 1 to 32766.</p>
   * @public
   */
  RuleNumber?: number | undefined;
}

/**
 * @public
 */
export interface CreateSecondaryNetworkAclEntriesRequest {
  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request, and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>. Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>The entries to create.</p>
   * @public
   */
  Entries: SecondaryNetworkAclEntryRequest[] | undefined;

  /**
   * <p>The ID of the secondary network ACL.</p>
   * @public
   */
  SecondaryNetworkAclId: string | undefined;
}

/**
 * <p>Describes the ICMP type and code that a secondary network ACL entry applies to.</p>
 * @public
 */
export interface SecondaryNetworkAclEntryIcmpTypeCode {
  /**
   * <p>The ICMP code. <code>-1</code> indicates all codes for the ICMP type.</p>
   * @public
   */
  Code?: number | undefined;

  /**
   * <p>The ICMP type. <code>-1</code> indicates all types.</p>
   * @public
   */
  Type?: number | undefined;
}

/**
 * <p>Describes a range of ports for a secondary network ACL entry.</p>
 * @public
 */
export interface SecondaryNetworkAclEntryPortRange {
  /**
   * <p>The first port in the range, or <code>-1</code> (all ports) for a protocol other than TCP (protocol 6) or UDP (protocol 17).</p>
   * @public
   */
  From?: number | undefined;

  /**
   * <p>The last port in the range, or <code>-1</code> (all ports) for a protocol other than TCP (protocol 6) or UDP (protocol 17).</p>
   * @public
   */
  To?: number | undefined;
}

/**
 * <p>Describes an entry in a secondary network ACL.</p>
 * @public
 */
export interface SecondaryNetworkAclEntry {
  /**
   * <p>The ID of the secondary network ACL.</p>
   * @public
   */
  SecondaryNetworkAclId?: string | undefined;

  /**
   * <p>The rule number of the entry. Entries are evaluated in order, starting with the lowest rule number.</p>
   * @public
   */
  RuleNumber?: number | undefined;

  /**
   * <p>The protocol number that the entry applies to.</p>
   * @public
   */
  Protocol?: number | undefined;

  /**
   * <p>The range of ports that the entry applies to. For a protocol other than TCP (protocol 6) or UDP (protocol 17), <code>from</code> and <code>to</code> are both <code>-1</code>.</p>
   * @public
   */
  PortRange?: SecondaryNetworkAclEntryPortRange | undefined;

  /**
   * <p>The ICMP type and code that the entry applies to. Returned only for entries that specify the ICMP (protocol 1) or ICMPv6 (protocol 58) protocol.</p>
   * @public
   */
  IcmpTypeCode?: SecondaryNetworkAclEntryIcmpTypeCode | undefined;

  /**
   * <p>The IPv4 CIDR block that the entry matches.</p>
   * @public
   */
  Ipv4CidrBlock?: string | undefined;

  /**
   * <p>The IPv6 CIDR block that the entry matches.</p>
   * @public
   */
  Ipv6CidrBlock?: string | undefined;

  /**
   * <p>The direction of traffic that the entry applies to.</p>
   * @public
   */
  Direction?: SecondaryNetworkAclEntryDirection | undefined;

  /**
   * <p>The action to take on traffic that matches the entry.</p>
   * @public
   */
  Action?: SecondaryNetworkAclEntryAction | undefined;

  /**
   * <p>The ID of the Amazon Web Services account that owns the secondary network ACL.</p>
   * @public
   */
  OwnerId?: string | undefined;
}

/**
 * @public
 */
export interface CreateSecondaryNetworkAclEntriesResult {
  /**
   * <p>Information about the entries that were created.</p>
   * @public
   */
  SecondaryNetworkAclEntries?: SecondaryNetworkAclEntry[] | undefined;
}

/**
 * @public
 */
export interface CreateSecondarySubnetRequest {
  /**
   * <p>Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. For more information, see <a href="https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html">Ensure Idempotency</a>.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>The Availability Zone for the secondary subnet. You must specify either <code>AvailabilityZone</code> or <code>AvailabilityZoneId</code>, but not both. For a secondary subnet in a <code>virtual-edge</code> secondary network, specify the Availability Zone that you specified when you created the secondary network.</p>
   * @public
   */
  AvailabilityZone?: string | undefined;

  /**
   * <p>The ID of the Availability Zone for the secondary subnet. You must specify either <code>AvailabilityZone</code> or <code>AvailabilityZoneId</code>, but not both. For a secondary subnet in a <code>virtual-edge</code> secondary network, specify the Availability Zone that you specified when you created the secondary network. This option is preferred over <code>AvailabilityZone</code> because it provides a consistent identifier across Amazon Web Services accounts.</p>
   * @public
   */
  AvailabilityZoneId?: string | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request, and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>. Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>The IPv4 CIDR block for the secondary subnet. The allowed size for the CIDR block is between /28 netmask and /12 netmask.</p>
   * @public
   */
  Ipv4CidrBlock?: string | undefined;

  /**
   * <p>The ID of the secondary network in which to create the secondary subnet.</p>
   * @public
   */
  SecondaryNetworkId: string | undefined;

  /**
   * <p>The tags to assign to the secondary subnet.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * <p>The IPv6 CIDR block for the secondary subnet. The CIDR block size must be between /44 and /64. Supported only for <code>virtual-edge</code> secondary networks.</p>
   * @public
   */
  Ipv6CidrBlock?: string | undefined;
}

/**
 * <p>Describes an IPv4 CIDR block associated with a secondary subnet.</p>
 * @public
 */
export interface SecondarySubnetIpv4CidrBlockAssociation {
  /**
   * <p>The association ID for the IPv4 CIDR block.</p>
   * @public
   */
  AssociationId?: string | undefined;

  /**
   * <p>The IPv4 CIDR block.</p>
   * @public
   */
  CidrBlock?: string | undefined;

  /**
   * <p>The state of the CIDR block association.</p>
   * @public
   */
  State?: SecondarySubnetCidrBlockAssociationState | undefined;

  /**
   * <p>The reason for the current state of the CIDR block association.</p>
   * @public
   */
  StateReason?: string | undefined;
}

/**
 * <p>Describes an IPv6 CIDR block associated with a secondary subnet.</p>
 * @public
 */
export interface SecondarySubnetIpv6CidrBlockAssociation {
  /**
   * <p>The association ID for the IPv6 CIDR block.</p>
   * @public
   */
  AssociationId?: string | undefined;

  /**
   * <p>The IPv6 CIDR block.</p>
   * @public
   */
  Ipv6CidrBlock?: string | undefined;

  /**
   * <p>The state of the CIDR block association.</p>
   * @public
   */
  State?: SecondarySubnetCidrBlockAssociationState | undefined;

  /**
   * <p>The reason for the current state of the CIDR block association.</p>
   * @public
   */
  StateReason?: string | undefined;
}

/**
 * <p>Describes a secondary subnet.</p>
 * @public
 */
export interface SecondarySubnet {
  /**
   * <p>The ID of the secondary subnet.</p>
   * @public
   */
  SecondarySubnetId?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the secondary subnet.</p>
   * @public
   */
  SecondarySubnetArn?: string | undefined;

  /**
   * <p>The ID of the secondary network.</p>
   * @public
   */
  SecondaryNetworkId?: string | undefined;

  /**
   * <p>The type of the secondary network.</p>
   * @public
   */
  SecondaryNetworkType?: SecondaryNetworkType | undefined;

  /**
   * <p>The ID of the Amazon Web Services account that owns the secondary subnet.</p>
   * @public
   */
  OwnerId?: string | undefined;

  /**
   * <p>The ID of the Availability Zone of the secondary subnet.</p>
   * @public
   */
  AvailabilityZoneId?: string | undefined;

  /**
   * <p>The Availability Zone of the secondary subnet.</p>
   * @public
   */
  AvailabilityZone?: string | undefined;

  /**
   * <p>Information about the IPv4 CIDR blocks associated with the secondary subnet.</p>
   * @public
   */
  Ipv4CidrBlockAssociations?: SecondarySubnetIpv4CidrBlockAssociation[] | undefined;

  /**
   * <p>The state of the secondary subnet.</p>
   * @public
   */
  State?: SecondarySubnetState | undefined;

  /**
   * <p>The reason for the current state of the secondary subnet.</p>
   * @public
   */
  StateReason?: string | undefined;

  /**
   * <p>The tags assigned to the secondary subnet.</p>
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * <p>Information about the IPv6 CIDR blocks associated with the secondary subnet. This value is returned only for secondary subnets in <code>virtual-edge</code> secondary networks.</p>
   * @public
   */
  Ipv6CidrBlockAssociations?: SecondarySubnetIpv6CidrBlockAssociation[] | undefined;
}

/**
 * @public
 */
export interface CreateSecondarySubnetResult {
  /**
   * <p>Information about the secondary subnet.</p>
   * @public
   */
  SecondarySubnet?: SecondarySubnet | undefined;

  /**
   * <p>Unique, case-sensitive identifier to ensure the idempotency of the request. Only returned if a client token was provided in the request.</p>
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface CreateSecurityGroupRequest {
  /**
   * <p>A description for the security group.</p>
   *          <p>Constraints: Up to 255 characters in length</p>
   *          <p>Valid characters: a-z, A-Z, 0-9, spaces, and ._-:/()#,@[]+=&;\{\}!$*</p>
   * @public
   */
  Description: string | undefined;

  /**
   * <p>The name of the security group. Names are case-insensitive and must be unique within the VPC.</p>
   *          <p>Constraints: Up to 255 characters in length. Can't start with <code>sg-</code>.</p>
   *          <p>Valid characters: a-z, A-Z, 0-9, spaces, and ._-:/()#,@[]+=&;\{\}!$*</p>
   * @public
   */
  GroupName: string | undefined;

  /**
   * <p>The ID of the VPC. Required for a nondefault VPC.</p>
   * @public
   */
  VpcId?: string | undefined;

  /**
   * <p>The tags to assign to the security group.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request,
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface CreateSecurityGroupResult {
  /**
   * <p>The ID of the security group.</p>
   * @public
   */
  GroupId?: string | undefined;

  /**
   * <p>The tags assigned to the security group.</p>
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * <p>The security group ARN.</p>
   * @public
   */
  SecurityGroupArn?: string | undefined;
}

/**
 * @public
 */
export interface CreateSnapshotRequest {
  /**
   * <p>A description for the snapshot.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <note>
   *             <p>Only supported for volumes on Outposts. If the source volume is not on an Outpost,
   *         omit this parameter.</p>
   *          </note>
   *          <ul>
   *             <li>
   *                <p>To create the snapshot on the same Outpost as the source volume, specify the
   *           ARN of that Outpost. The snapshot must be created on the same Outpost as the volume.</p>
   *             </li>
   *             <li>
   *                <p>To create the snapshot in the parent Region of the Outpost, omit this parameter.</p>
   *             </li>
   *          </ul>
   *          <p>For more information, see <a href="https://docs.aws.amazon.com/ebs/latest/userguide/snapshots-outposts.html#create-snapshot">Create local snapshots from volumes on an Outpost</a> in the <i>Amazon EBS User Guide</i>.</p>
   * @public
   */
  OutpostArn?: string | undefined;

  /**
   * <p>The ID of the Amazon EBS volume.</p>
   * @public
   */
  VolumeId: string | undefined;

  /**
   * <p>The tags to apply to the snapshot during creation.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * <note>
   *             <p>Only supported for volumes in Local Zones. If the source volume is not in a Local Zone,
   *         omit this parameter.</p>
   *          </note>
   *          <ul>
   *             <li>
   *                <p>To create a local snapshot in the same Local Zone as the source volume, specify
   *           <code>local</code>.</p>
   *             </li>
   *             <li>
   *                <p>To create a regional snapshot in the parent Region of the Local Zone, specify
   *           <code>regional</code> or omit this parameter.</p>
   *             </li>
   *          </ul>
   *          <p>Default value: <code>regional</code>
   *          </p>
   * @public
   */
  Location?: SnapshotLocationEnum | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request,
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * <p>Describes an KMS key that is associated with an Amazon EBS snapshot, in addition to the
 *       key the snapshot is encrypted under. An associated key provides a second way to access the
 *       snapshot's data for cross-account sharing and copying.</p>
 * @public
 */
export interface AssociatedKmsKey {
  /**
   * <p>The Amazon Resource Name (ARN) of the associated KMS key.</p>
   * @public
   */
  KmsKeyId?: string | undefined;
}

/**
 * <p>Describes a snapshot.</p>
 * @public
 */
export interface Snapshot {
  /**
   * <p>The Amazon Web Services owner alias, from an Amazon-maintained list (<code>amazon</code>). This is not
   *       the user-configured Amazon Web Services account alias set using the IAM console.</p>
   * @public
   */
  OwnerAlias?: string | undefined;

  /**
   * <p>The ARN of the Outpost on which the snapshot is stored. For more information, see <a href="https://docs.aws.amazon.com/ebs/latest/userguide/snapshots-outposts.html">Amazon EBS local snapshots on Outposts</a> in the
   *   		<i>Amazon EBS User Guide</i>.</p>
   * @public
   */
  OutpostArn?: string | undefined;

  /**
   * <p>Any tags assigned to the snapshot.</p>
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * <p>The storage tier in which the snapshot is stored. <code>standard</code> indicates
   *       that the snapshot is stored in the standard snapshot storage tier and that it is ready
   *       for use. <code>archive</code> indicates that the snapshot is currently archived and that
   *       it must be restored before it can be used.</p>
   * @public
   */
  StorageTier?: StorageTier | undefined;

  /**
   * <p>Only for archived snapshots that are temporarily restored. Indicates the date and
   *       time when a temporarily restored snapshot will be automatically re-archived.</p>
   * @public
   */
  RestoreExpiryTime?: Date | undefined;

  /**
   * <p>Reserved for future use.</p>
   * @public
   */
  SseType?: SSEType | undefined;

  /**
   * <p>The Availability Zone or Local Zone of the snapshot. For example, <code>us-west-1a</code>
   *       (Availability Zone) or <code>us-west-2-lax-1a</code> (Local Zone).</p>
   * @public
   */
  AvailabilityZone?: string | undefined;

  /**
   * <note>
   *             <p>Only for snapshot copies.</p>
   *          </note>
   *          <p>Indicates whether the snapshot copy was created with a standard or time-based
   *       snapshot copy operation. Time-based snapshot copy operations complete within the
   *       completion duration specified in the request. Standard snapshot copy operations
   *       are completed on a best-effort basis.</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>standard</code> - The snapshot copy was created with a standard
   *           snapshot copy operation.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>time-based</code> - The snapshot copy was created with a time-based
   *           snapshot copy operation.</p>
   *             </li>
   *          </ul>
   * @public
   */
  TransferType?: TransferType | undefined;

  /**
   * <note>
   *             <p>Only for snapshot copies created with time-based snapshot copy operations.</p>
   *          </note>
   *          <p>The completion duration requested for the time-based snapshot copy operation.</p>
   * @public
   */
  CompletionDurationMinutes?: number | undefined;

  /**
   * <p>The time stamp when the snapshot was completed.</p>
   * @public
   */
  CompletionTime?: Date | undefined;

  /**
   * <p>The full size of the snapshot, in bytes.</p>
   *          <important>
   *             <p>This is <b>not</b> the incremental size of the snapshot.
   *         This is the full snapshot size and represents the size of all the blocks that were
   *         written to the source volume at the time the snapshot was created.</p>
   *          </important>
   * @public
   */
  FullSnapshotSizeInBytes?: number | undefined;

  /**
   * <p>The additional KMS keys that are associated with the snapshot.</p>
   * @public
   */
  AssociatedKmsKeys?: AssociatedKmsKey[] | undefined;

  /**
   * <p>The ID of the snapshot. Each snapshot receives a unique identifier when it is
   *       created.</p>
   * @public
   */
  SnapshotId?: string | undefined;

  /**
   * <p>The ID of the volume that was used to create the snapshot. Snapshots created by a copy
   *       snapshot operation have an arbitrary volume ID that you should not use for any purpose.</p>
   * @public
   */
  VolumeId?: string | undefined;

  /**
   * <p>The snapshot state.</p>
   * @public
   */
  State?: SnapshotState | undefined;

  /**
   * <p>Encrypted Amazon EBS snapshots are copied asynchronously. If a snapshot copy operation fails
   *       (for example, if the proper KMS permissions are not obtained) this field displays error
   *       state details to help you diagnose why the error occurred. This parameter is only returned by
   *       <a>DescribeSnapshots</a>.</p>
   * @public
   */
  StateMessage?: string | undefined;

  /**
   * <p>The time stamp when the snapshot was initiated.</p>
   * @public
   */
  StartTime?: Date | undefined;

  /**
   * <p>The progress of the snapshot, as a percentage.</p>
   * @public
   */
  Progress?: string | undefined;

  /**
   * <p>The ID of the Amazon Web Services account that owns the EBS snapshot.</p>
   * @public
   */
  OwnerId?: string | undefined;

  /**
   * <p>The description for the snapshot.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The size of the volume, in GiB.</p>
   * @public
   */
  VolumeSize?: number | undefined;

  /**
   * <p>Indicates whether the snapshot is encrypted.</p>
   * @public
   */
  Encrypted?: boolean | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the KMS key that was used to protect the
   *       volume encryption key for the parent volume.</p>
   * @public
   */
  KmsKeyId?: string | undefined;

  /**
   * <p>The data encryption key identifier for the snapshot. This value is a unique identifier
   *       that corresponds to the data encryption key that was used to encrypt the original volume or
   *       snapshot copy. Because data encryption keys are inherited by volumes created from snapshots,
   *       and vice versa, if snapshots share the same data encryption key identifier, then they belong
   *       to the same volume/snapshot lineage. This parameter is only returned by <a>DescribeSnapshots</a>.</p>
   * @public
   */
  DataEncryptionKeyId?: string | undefined;
}

/**
 * <p>The instance details to specify which volumes should be snapshotted.</p>
 * @public
 */
export interface InstanceSpecification {
  /**
   * <p>The instance to specify which volumes should be snapshotted.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>Excludes the root volume from being snapshotted.</p>
   * @public
   */
  ExcludeBootVolume?: boolean | undefined;

  /**
   * <p>The IDs of the data (non-root) volumes to exclude from the multi-volume snapshot set.
   *       If you specify the ID of the root volume, the request fails. To exclude the root volume,
   *       use <b>ExcludeBootVolume</b>.</p>
   *          <p>You can specify up to 40 volume IDs per request.</p>
   * @public
   */
  ExcludeDataVolumeIds?: string[] | undefined;
}

/**
 * @public
 */
export interface CreateSnapshotsRequest {
  /**
   * <p> A description propagated to every snapshot specified by the instance.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The instance to specify which volumes should be included in the snapshots.</p>
   * @public
   */
  InstanceSpecification: InstanceSpecification | undefined;

  /**
   * <note>
   *             <p>Only supported for instances on Outposts. If the source instance is not on an Outpost,
   *         omit this parameter.</p>
   *          </note>
   *          <ul>
   *             <li>
   *                <p>To create the snapshots on the same Outpost as the source instance, specify the
   *           ARN of that Outpost. The snapshots must be created on the same Outpost as the instance.</p>
   *             </li>
   *             <li>
   *                <p>To create the snapshots in the parent Region of the Outpost, omit this parameter.</p>
   *             </li>
   *          </ul>
   *          <p>For more information, see <a href="https://docs.aws.amazon.com/ebs/latest/userguide/snapshots-outposts.html#create-snapshot">
   *       Create local snapshots from volumes on an Outpost</a> in the <i>Amazon EBS User Guide</i>.</p>
   * @public
   */
  OutpostArn?: string | undefined;

  /**
   * <p>Tags to apply to every snapshot specified by the instance.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request,
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>Copies the tags from the specified volume to corresponding snapshot.</p>
   * @public
   */
  CopyTagsFromSource?: CopyTagsFromSource | undefined;

  /**
   * <note>
   *             <p>Only supported for instances in Local Zones. If the source instance is not in a Local Zone,
   *         omit this parameter.</p>
   *          </note>
   *          <ul>
   *             <li>
   *                <p>To create local snapshots in the same Local Zone as the source instance, specify
   *           <code>local</code>.</p>
   *             </li>
   *             <li>
   *                <p>To create regional snapshots in the parent Region of the Local Zone, specify
   *           <code>regional</code> or omit this parameter.</p>
   *             </li>
   *          </ul>
   *          <p>Default value: <code>regional</code>
   *          </p>
   * @public
   */
  Location?: SnapshotLocationEnum | undefined;
}

/**
 * <p>Information about a snapshot.</p>
 * @public
 */
export interface SnapshotInfo {
  /**
   * <p>Description specified by the CreateSnapshotRequest that has been applied to all
   *     snapshots.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>Tags associated with this snapshot.</p>
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * <p>Indicates whether the snapshot is encrypted.</p>
   * @public
   */
  Encrypted?: boolean | undefined;

  /**
   * <p>Source volume from which this snapshot was created.</p>
   * @public
   */
  VolumeId?: string | undefined;

  /**
   * <p>Current state of the snapshot.</p>
   * @public
   */
  State?: SnapshotState | undefined;

  /**
   * <p>Size of the volume from which this snapshot was created.</p>
   * @public
   */
  VolumeSize?: number | undefined;

  /**
   * <p>Time this snapshot was started. This is the same for all snapshots initiated by the
   *     same request.</p>
   * @public
   */
  StartTime?: Date | undefined;

  /**
   * <p>Progress this snapshot has made towards completing.</p>
   * @public
   */
  Progress?: string | undefined;

  /**
   * <p>Account id used when creating this snapshot.</p>
   * @public
   */
  OwnerId?: string | undefined;

  /**
   * <p>Snapshot id that can be used to describe this snapshot.</p>
   * @public
   */
  SnapshotId?: string | undefined;

  /**
   * <p>The ARN of the Outpost on which the snapshot is stored. For more information, see <a href="https://docs.aws.amazon.com/ebs/latest/userguide/snapshots-outposts.html">Amazon EBS local snapshots on Outposts</a> in the
   *   		<i>Amazon EBS User Guide</i>.</p>
   * @public
   */
  OutpostArn?: string | undefined;

  /**
   * <p>Reserved for future use.</p>
   * @public
   */
  SseType?: SSEType | undefined;

  /**
   * <p>The Availability Zone or Local Zone of the snapshots. For example, <code>us-west-1a</code>
   *       (Availability Zone) or <code>us-west-2-lax-1a</code> (Local Zone).</p>
   * @public
   */
  AvailabilityZone?: string | undefined;
}

/**
 * @public
 */
export interface CreateSnapshotsResult {
  /**
   * <p>List of snapshots.</p>
   * @public
   */
  Snapshots?: SnapshotInfo[] | undefined;
}

/**
 * <p>Contains the parameters for CreateSpotDatafeedSubscription.</p>
 * @public
 */
export interface CreateSpotDatafeedSubscriptionRequest {
  /**
   * <p>Checks whether you have the required permissions for the action, without actually
   *             making the request, and provides an error response. If you have the required
   *             permissions, the error response is <code>DryRunOperation</code>. Otherwise, it is
   *             <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>The name of the Amazon S3 bucket in which to store the Spot Instance data feed. For
   *             more information about bucket names, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/bucketnamingrules.html">Bucket naming rules</a>
   *             in the <i>Amazon S3 User Guide</i>.</p>
   * @public
   */
  Bucket: string | undefined;

  /**
   * <p>The prefix for the data feed file names.</p>
   * @public
   */
  Prefix?: string | undefined;
}

/**
 * <p>Describes a Spot Instance state change.</p>
 * @public
 */
export interface SpotInstanceStateFault {
  /**
   * <p>The reason code for the Spot Instance state change.</p>
   * @public
   */
  Code?: string | undefined;

  /**
   * <p>The message for the Spot Instance state change.</p>
   * @public
   */
  Message?: string | undefined;
}

/**
 * <p>Describes the data feed for a Spot Instance.</p>
 * @public
 */
export interface SpotDatafeedSubscription {
  /**
   * <p>The name of the Amazon S3 bucket where the Spot Instance data feed is located.</p>
   * @public
   */
  Bucket?: string | undefined;

  /**
   * <p>The fault codes for the Spot Instance request, if any.</p>
   * @public
   */
  Fault?: SpotInstanceStateFault | undefined;

  /**
   * <p>The Amazon Web Services account ID of the account.</p>
   * @public
   */
  OwnerId?: string | undefined;

  /**
   * <p>The prefix for the data feed files.</p>
   * @public
   */
  Prefix?: string | undefined;

  /**
   * <p>The state of the Spot Instance data feed subscription.</p>
   * @public
   */
  State?: DatafeedSubscriptionState | undefined;
}

/**
 * <p>Contains the output of CreateSpotDatafeedSubscription.</p>
 * @public
 */
export interface CreateSpotDatafeedSubscriptionResult {
  /**
   * <p>The Spot Instance data feed subscription.</p>
   * @public
   */
  SpotDatafeedSubscription?: SpotDatafeedSubscription | undefined;
}

/**
 * <p>The tags to apply to the AMI object that will be stored in the Amazon S3 bucket. For more
 *       information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-tagging.html">Categorizing your storage using
 *         tags</a> in the <i>Amazon Simple Storage Service User Guide</i>.</p>
 * @public
 */
export interface S3ObjectTag {
  /**
   * <p>The key of the tag.</p>
   *          <p>Constraints: Tag keys are case-sensitive and can be up to 128 Unicode characters in
   *       length. May not begin with <code>aws</code>:.</p>
   * @public
   */
  Key?: string | undefined;

  /**
   * <p>The value of the tag.</p>
   *          <p>Constraints: Tag values are case-sensitive and can be up to 256 Unicode characters in
   *       length.</p>
   * @public
   */
  Value?: string | undefined;
}

/**
 * @public
 */
export interface CreateStoreImageTaskRequest {
  /**
   * <p>The ID of the AMI.</p>
   * @public
   */
  ImageId: string | undefined;

  /**
   * <p>The name of the Amazon S3 bucket in which the AMI object will be stored. The bucket must be in
   *       the Region in which the request is being made. The AMI object appears in the bucket only after
   *       the upload task has completed. </p>
   * @public
   */
  Bucket: string | undefined;

  /**
   * <p>The tags to apply to the AMI object that will be stored in the Amazon S3 bucket. </p>
   * @public
   */
  S3ObjectTags?: S3ObjectTag[] | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request,
   * 			and provides an error response. If you have the required permissions, the error response is
   * 			<code>DryRunOperation</code>. Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface CreateStoreImageTaskResult {
  /**
   * <p>The name of the stored AMI object in the S3 bucket.</p>
   * @public
   */
  ObjectKey?: string | undefined;
}

/**
 * @public
 */
export interface CreateSubnetRequest {
  /**
   * <p>The tags to assign to the subnet.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * <p>The Availability Zone or Local Zone for the subnet.</p>
   *          <p>Default: Amazon Web Services selects one for you. If you create more than one subnet in your VPC, we
   *           do not necessarily select a different zone for each subnet.</p>
   *          <p>To create a subnet in a Local Zone, set this value to the Local Zone ID, for example
   *           <code>us-west-2-lax-1a</code>. For information about the Regions that support Local Zones,
   *            see <a href="https://docs.aws.amazon.com/local-zones/latest/ug/available-local-zones.html">Available Local Zones</a>.</p>
   *          <p>To create a subnet in an Outpost, set this value to the Availability Zone for the
   *            Outpost and specify the Outpost ARN.</p>
   * @public
   */
  AvailabilityZone?: string | undefined;

  /**
   * <p>The AZ ID or the Local Zone ID of the subnet.</p>
   * @public
   */
  AvailabilityZoneId?: string | undefined;

  /**
   * <p>The IPv4 network range for the subnet, in CIDR notation. For example, <code>10.0.0.0/24</code>.
   *            We modify the specified CIDR block to its canonical form; for example, if you specify
   *            <code>100.68.0.18/18</code>, we modify it to <code>100.68.0.0/18</code>.</p>
   *          <p>This parameter is not supported for an IPv6 only subnet.</p>
   * @public
   */
  CidrBlock?: string | undefined;

  /**
   * <p>The IPv6 network range for the subnet, in CIDR notation. This parameter is required
   *             for an IPv6 only subnet.</p>
   * @public
   */
  Ipv6CidrBlock?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the Outpost. If you specify an Outpost ARN, you must also
   *         specify the Availability Zone of the Outpost subnet.</p>
   * @public
   */
  OutpostArn?: string | undefined;

  /**
   * <p>The ID of the VPC.</p>
   * @public
   */
  VpcId: string | undefined;

  /**
   * <p>Indicates whether to create an IPv6 only subnet.</p>
   * @public
   */
  Ipv6Native?: boolean | undefined;

  /**
   * <p>An IPv4 IPAM pool ID for the subnet.</p>
   * @public
   */
  Ipv4IpamPoolId?: string | undefined;

  /**
   * <p>An IPv4 netmask length for the subnet.</p>
   * @public
   */
  Ipv4NetmaskLength?: number | undefined;

  /**
   * <p>An IPv6 IPAM pool ID for the subnet.</p>
   * @public
   */
  Ipv6IpamPoolId?: string | undefined;

  /**
   * <p>An IPv6 netmask length for the subnet.</p>
   * @public
   */
  Ipv6NetmaskLength?: number | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request,
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface CreateSubnetResult {
  /**
   * <p>Information about the subnet.</p>
   * @public
   */
  Subnet?: Subnet | undefined;
}

/**
 * @public
 */
export interface CreateSubnetCidrReservationRequest {
  /**
   * <p>The ID of the subnet.</p>
   * @public
   */
  SubnetId: string | undefined;

  /**
   * <p>The IPv4 or IPV6 CIDR range to reserve.</p>
   * @public
   */
  Cidr: string | undefined;

  /**
   * <p>The type of reservation. The reservation type determines how the reserved IP addresses are
   *             assigned to resources.</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>prefix</code> - Amazon Web Services assigns the reserved IP addresses to
   *                     network interfaces.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>explicit</code> - You assign the reserved IP addresses to network interfaces.</p>
   *             </li>
   *          </ul>
   * @public
   */
  ReservationType: SubnetCidrReservationType | undefined;

  /**
   * <p>The description to assign to the subnet CIDR reservation.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request,
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>The tags to assign to the subnet CIDR reservation.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;
}

/**
 * <p>Describes a subnet CIDR reservation.</p>
 * @public
 */
export interface SubnetCidrReservation {
  /**
   * <p>The ID of the subnet CIDR reservation.</p>
   * @public
   */
  SubnetCidrReservationId?: string | undefined;

  /**
   * <p>The ID of the subnet.</p>
   * @public
   */
  SubnetId?: string | undefined;

  /**
   * <p>The CIDR that has been reserved.</p>
   * @public
   */
  Cidr?: string | undefined;

  /**
   * <p>The type of reservation. </p>
   * @public
   */
  ReservationType?: SubnetCidrReservationType | undefined;

  /**
   * <p>The ID of the account that owns the subnet CIDR reservation. </p>
   * @public
   */
  OwnerId?: string | undefined;

  /**
   * <p>The description assigned to the subnet CIDR reservation.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The tags assigned to the subnet CIDR reservation.</p>
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateSubnetCidrReservationResult {
  /**
   * <p>Information about the created subnet CIDR reservation.</p>
   * @public
   */
  SubnetCidrReservation?: SubnetCidrReservation | undefined;
}

/**
 * @public
 */
export interface CreateTagsRequest {
  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request,
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>The IDs of the resources, separated by spaces.</p>
   *          <p>Constraints: Up to 1000 resource IDs. We recommend breaking up this request into smaller batches.</p>
   * @public
   */
  Resources: string[] | undefined;

  /**
   * <p>The tags. The <code>value</code> parameter is required, but if you don't want the tag to have a value,
   *         specify the parameter with no value, and we set the value to an empty string.</p>
   * @public
   */
  Tags: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateTrafficMirrorFilterRequest {
  /**
   * <p>The description of the Traffic Mirror filter.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The tags to assign to a Traffic Mirror filter.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request,
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. For more information, see <a href="https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html">How to ensure idempotency</a>.</p>
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * <p>Describes the Traffic Mirror port range.</p>
 * @public
 */
export interface TrafficMirrorPortRange {
  /**
   * <p>The start of the Traffic Mirror port range. This applies to the TCP and UDP protocols.</p>
   * @public
   */
  FromPort?: number | undefined;

  /**
   * <p>The end of the Traffic Mirror port range. This applies to the TCP and UDP protocols.</p>
   * @public
   */
  ToPort?: number | undefined;
}

/**
 * <p>Describes the Traffic Mirror rule.</p>
 * @public
 */
export interface TrafficMirrorFilterRule {
  /**
   * <p>The ID of the Traffic Mirror rule.</p>
   * @public
   */
  TrafficMirrorFilterRuleId?: string | undefined;

  /**
   * <p>The ID of the Traffic Mirror filter that the rule is associated with.</p>
   * @public
   */
  TrafficMirrorFilterId?: string | undefined;

  /**
   * <p>The traffic direction assigned to the Traffic Mirror rule.</p>
   * @public
   */
  TrafficDirection?: TrafficDirection | undefined;

  /**
   * <p>The rule number of the Traffic Mirror rule.</p>
   * @public
   */
  RuleNumber?: number | undefined;

  /**
   * <p>The action assigned to the Traffic Mirror rule.</p>
   * @public
   */
  RuleAction?: TrafficMirrorRuleAction | undefined;

  /**
   * <p>The protocol assigned to the Traffic Mirror rule.</p>
   * @public
   */
  Protocol?: number | undefined;

  /**
   * <p>The destination port range assigned to the Traffic Mirror rule.</p>
   * @public
   */
  DestinationPortRange?: TrafficMirrorPortRange | undefined;

  /**
   * <p>The source port range assigned to the Traffic Mirror rule.</p>
   * @public
   */
  SourcePortRange?: TrafficMirrorPortRange | undefined;

  /**
   * <p>The destination CIDR block assigned to the Traffic Mirror rule.</p>
   * @public
   */
  DestinationCidrBlock?: string | undefined;

  /**
   * <p>The source CIDR block assigned to the Traffic Mirror rule.</p>
   * @public
   */
  SourceCidrBlock?: string | undefined;

  /**
   * <p>The description of the Traffic Mirror rule.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>Tags on Traffic Mirroring filter rules.</p>
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * <p>Describes the Traffic Mirror filter.</p>
 * @public
 */
export interface TrafficMirrorFilter {
  /**
   * <p>The ID of the Traffic Mirror filter.</p>
   * @public
   */
  TrafficMirrorFilterId?: string | undefined;

  /**
   * <p>Information about the ingress rules that are associated with the Traffic Mirror filter.</p>
   * @public
   */
  IngressFilterRules?: TrafficMirrorFilterRule[] | undefined;

  /**
   * <p>Information about the egress rules that are associated with the Traffic Mirror filter.</p>
   * @public
   */
  EgressFilterRules?: TrafficMirrorFilterRule[] | undefined;

  /**
   * <p>The network service traffic that is associated with the Traffic Mirror filter.</p>
   * @public
   */
  NetworkServices?: TrafficMirrorNetworkService[] | undefined;

  /**
   * <p>The description of the Traffic Mirror filter.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The tags assigned to the Traffic Mirror filter.</p>
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateTrafficMirrorFilterResult {
  /**
   * <p>Information about the Traffic Mirror filter.</p>
   * @public
   */
  TrafficMirrorFilter?: TrafficMirrorFilter | undefined;

  /**
   * <p>Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. For more information, see <a href="https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html">How to ensure idempotency</a>.</p>
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * <p>Information about the Traffic Mirror filter rule port range.</p>
 * @public
 */
export interface TrafficMirrorPortRangeRequest {
  /**
   * <p>The first port in the Traffic Mirror port range. This applies to the TCP and UDP protocols.</p>
   * @public
   */
  FromPort?: number | undefined;

  /**
   * <p>The last port in the Traffic Mirror port range. This applies to the TCP and UDP protocols.</p>
   * @public
   */
  ToPort?: number | undefined;
}

/**
 * @public
 */
export interface CreateTrafficMirrorFilterRuleRequest {
  /**
   * <p>The ID of the filter that this rule is associated with.</p>
   * @public
   */
  TrafficMirrorFilterId: string | undefined;

  /**
   * <p>The type of traffic.</p>
   * @public
   */
  TrafficDirection: TrafficDirection | undefined;

  /**
   * <p>The number of the Traffic Mirror rule. This number must be unique for each Traffic Mirror rule in a given
   *          direction. The rules are processed in ascending order by rule number.</p>
   * @public
   */
  RuleNumber: number | undefined;

  /**
   * <p>The action to take on the filtered traffic.</p>
   * @public
   */
  RuleAction: TrafficMirrorRuleAction | undefined;

  /**
   * <p>The destination port range.</p>
   * @public
   */
  DestinationPortRange?: TrafficMirrorPortRangeRequest | undefined;

  /**
   * <p>The source port range.</p>
   * @public
   */
  SourcePortRange?: TrafficMirrorPortRangeRequest | undefined;

  /**
   * <p>The protocol, for example UDP, to assign to the Traffic Mirror rule.</p>
   *          <p>For information about the protocol value, see <a href="https://www.iana.org/assignments/protocol-numbers/protocol-numbers.xhtml">Protocol Numbers</a> on the  Internet Assigned Numbers Authority (IANA) website.</p>
   * @public
   */
  Protocol?: number | undefined;

  /**
   * <p>The destination CIDR block to assign to the Traffic Mirror rule.</p>
   * @public
   */
  DestinationCidrBlock: string | undefined;

  /**
   * <p>The source CIDR block to assign to the Traffic Mirror rule.</p>
   * @public
   */
  SourceCidrBlock: string | undefined;

  /**
   * <p>The description of the Traffic Mirror rule.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request,
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. For more information, see <a href="https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html">How to ensure idempotency</a>.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>Traffic Mirroring tags specifications.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;
}

/**
 * @public
 */
export interface CreateTrafficMirrorFilterRuleResult {
  /**
   * <p>The Traffic Mirror rule.</p>
   * @public
   */
  TrafficMirrorFilterRule?: TrafficMirrorFilterRule | undefined;

  /**
   * <p>Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. For more information, see <a href="https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html">How to ensure idempotency</a>.</p>
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface CreateTrafficMirrorSessionRequest {
  /**
   * <p>The ID of the source network interface.</p>
   * @public
   */
  NetworkInterfaceId: string | undefined;

  /**
   * <p>The ID of the Traffic Mirror target.</p>
   * @public
   */
  TrafficMirrorTargetId: string | undefined;

  /**
   * <p>The ID of the Traffic Mirror filter.</p>
   * @public
   */
  TrafficMirrorFilterId: string | undefined;

  /**
   * <p>The number of bytes in each packet to mirror. These are bytes after the VXLAN header. Do
   *          not specify this parameter when you want to mirror the entire packet. To mirror a subset of
   *          the packet, set this to the length (in bytes) that you want to mirror. For example, if you
   *          set this value to 100, then the first 100 bytes that meet the filter criteria are copied to
   *          the target.</p>
   *          <p>If you do not want to mirror the entire packet, use the <code>PacketLength</code> parameter to specify the number of bytes in each packet to mirror.</p>
   *          <p>For sessions with Network Load Balancer (NLB) Traffic Mirror targets the default <code>PacketLength</code> will be set to 8500. Valid values are 1-8500. Setting a <code>PacketLength</code> greater than 8500 will result in an error response.</p>
   * @public
   */
  PacketLength?: number | undefined;

  /**
   * <p>The session number determines the order in which sessions are evaluated when an interface is used by multiple sessions. The first session with a matching filter is the one that mirrors the packets.</p>
   *          <p>Valid values are 1-32766.</p>
   * @public
   */
  SessionNumber: number | undefined;

  /**
   * <p>The VXLAN ID for the Traffic Mirror session. For more information about the VXLAN
   *          protocol, see <a href="https://datatracker.ietf.org/doc/html/rfc7348">RFC 7348</a>. If you do
   *          not specify a <code>VirtualNetworkId</code>, an account-wide unique ID is chosen at
   *          random.</p>
   * @public
   */
  VirtualNetworkId?: number | undefined;

  /**
   * <p>The description of the Traffic Mirror session.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The tags to assign to a Traffic Mirror session.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request,
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. For more information, see <a href="https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html">How to ensure idempotency</a>.</p>
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * <p>Describes a Traffic Mirror session.</p>
 * @public
 */
export interface TrafficMirrorSession {
  /**
   * <p>The ID for the Traffic Mirror session.</p>
   * @public
   */
  TrafficMirrorSessionId?: string | undefined;

  /**
   * <p>The ID of the Traffic Mirror target.</p>
   * @public
   */
  TrafficMirrorTargetId?: string | undefined;

  /**
   * <p>The ID of the Traffic Mirror filter.</p>
   * @public
   */
  TrafficMirrorFilterId?: string | undefined;

  /**
   * <p>The ID of the Traffic Mirror session's network interface.</p>
   * @public
   */
  NetworkInterfaceId?: string | undefined;

  /**
   * <p>The ID of the account that owns the Traffic Mirror session.</p>
   * @public
   */
  OwnerId?: string | undefined;

  /**
   * <p>The number of bytes in each packet to mirror. These are the bytes after the VXLAN header. To mirror a subset, set this to the length (in bytes) to mirror. For example, if you set this value to 100, then the first 100 bytes that meet the filter criteria are copied to the target. Do not specify this parameter when you want to mirror the entire packet</p>
   * @public
   */
  PacketLength?: number | undefined;

  /**
   * <p>The session number determines the order in which sessions are evaluated when an interface is used by multiple sessions. The first session with a matching filter is the one that mirrors the packets.</p>
   *          <p>Valid values are 1-32766.</p>
   * @public
   */
  SessionNumber?: number | undefined;

  /**
   * <p>The virtual network ID associated with the Traffic Mirror session.</p>
   * @public
   */
  VirtualNetworkId?: number | undefined;

  /**
   * <p>The description of the Traffic Mirror session.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The tags assigned to the Traffic Mirror session.</p>
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateTrafficMirrorSessionResult {
  /**
   * <p>Information about the Traffic Mirror session.</p>
   * @public
   */
  TrafficMirrorSession?: TrafficMirrorSession | undefined;

  /**
   * <p>Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. For more information, see <a href="https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html">How to ensure idempotency</a>.</p>
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface CreateTrafficMirrorTargetRequest {
  /**
   * <p>The network interface ID that is associated with the target.</p>
   * @public
   */
  NetworkInterfaceId?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the Network Load Balancer that is associated with the target.</p>
   * @public
   */
  NetworkLoadBalancerArn?: string | undefined;

  /**
   * <p>The description of the Traffic Mirror target.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The tags to assign to the Traffic Mirror target.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request,
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. For more information, see <a href="https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html">How to ensure idempotency</a>.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>The ID of the Gateway Load Balancer endpoint.</p>
   * @public
   */
  GatewayLoadBalancerEndpointId?: string | undefined;
}

/**
 * <p>Describes a Traffic Mirror target.</p>
 * @public
 */
export interface TrafficMirrorTarget {
  /**
   * <p>The ID of the Traffic Mirror target.</p>
   * @public
   */
  TrafficMirrorTargetId?: string | undefined;

  /**
   * <p>The network interface ID that is attached to the target.</p>
   * @public
   */
  NetworkInterfaceId?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the Network Load Balancer.</p>
   * @public
   */
  NetworkLoadBalancerArn?: string | undefined;

  /**
   * <p>The type of Traffic Mirror target.</p>
   * @public
   */
  Type?: TrafficMirrorTargetType | undefined;

  /**
   * <p>Information about the Traffic Mirror target.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The ID of the account that owns the Traffic Mirror target.</p>
   * @public
   */
  OwnerId?: string | undefined;

  /**
   * <p>The tags assigned to the Traffic Mirror target.</p>
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * <p>The ID of the Gateway Load Balancer endpoint.</p>
   * @public
   */
  GatewayLoadBalancerEndpointId?: string | undefined;
}

/**
 * @public
 */
export interface CreateTrafficMirrorTargetResult {
  /**
   * <p>Information about the Traffic Mirror target.</p>
   * @public
   */
  TrafficMirrorTarget?: TrafficMirrorTarget | undefined;

  /**
   * <p>Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. For more information, see <a href="https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html">How to ensure idempotency</a>.</p>
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * <p>Describes the options for a transit gateway.</p>
 * @public
 */
export interface TransitGatewayRequestOptions {
  /**
   * <p>A private Autonomous System Number (ASN) for the Amazon side of a BGP session.
   *          The range is 64512 to 65534 for 16-bit ASNs and 4200000000 to 4294967294 for 32-bit ASNs. The default is <code>64512</code>.</p>
   * @public
   */
  AmazonSideAsn?: number | undefined;

  /**
   * <p>Enable or disable automatic acceptance of attachment requests. Disabled by default.</p>
   * @public
   */
  AutoAcceptSharedAttachments?: AutoAcceptSharedAttachmentsValue | undefined;

  /**
   * <p>Enable or disable automatic association with the default association route table. Enabled by default.</p>
   * @public
   */
  DefaultRouteTableAssociation?: DefaultRouteTableAssociationValue | undefined;

  /**
   * <p>Enable or disable automatic propagation of routes to the default propagation route table. Enabled by default.</p>
   * @public
   */
  DefaultRouteTablePropagation?: DefaultRouteTablePropagationValue | undefined;

  /**
   * <p>Enable or disable Equal Cost Multipath Protocol support. Enabled by default.</p>
   * @public
   */
  VpnEcmpSupport?: VpnEcmpSupportValue | undefined;

  /**
   * <p>Enable or disable DNS support. Enabled by default.</p>
   * @public
   */
  DnsSupport?: DnsSupportValue | undefined;

  /**
   * <p>Enables you to reference a security group across VPCs attached to a transit gateway to simplify security group management.
   *
   * </p>
   *          <p>This option is disabled by default.</p>
   *          <p>For more information about security group referencing, see  <a href="https://docs.aws.amazon.com/vpc/latest/tgw/tgw-vpc-attachments.html#vpc-attachment-security">Security group referencing</a> in the <i>Amazon Web Services Transit Gateways Guide</i>.</p>
   * @public
   */
  SecurityGroupReferencingSupport?: SecurityGroupReferencingSupportValue | undefined;

  /**
   * <p>Indicates whether multicast is enabled on the transit gateway</p>
   * @public
   */
  MulticastSupport?: MulticastSupportValue | undefined;

  /**
   * <p>One or more IPv4 or IPv6 CIDR blocks for the transit gateway. Must be a size /24 CIDR block or larger for IPv4, or a size /64 CIDR block or larger for IPv6.</p>
   * @public
   */
  TransitGatewayCidrBlocks?: string[] | undefined;
}

/**
 * @public
 */
export interface CreateTransitGatewayRequest {
  /**
   * <p>A description of the transit gateway.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The transit gateway options.</p>
   * @public
   */
  Options?: TransitGatewayRequestOptions | undefined;

  /**
   * <p>The tags to apply to the transit gateway.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request,
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * <p>Describes the encryption support status for a transit gateway.</p>
 * @public
 */
export interface EncryptionSupport {
  /**
   * <p>The current encryption state of the resource.</p>
   * @public
   */
  EncryptionState?: EncryptionStateValue | undefined;

  /**
   * <p>A message describing the encryption state.</p>
   * @public
   */
  StateMessage?: string | undefined;
}

/**
 * <p>Describes the options for a transit gateway.</p>
 * @public
 */
export interface TransitGatewayOptions {
  /**
   * <p>A private Autonomous System Number (ASN) for the Amazon side of a BGP session.
   *          The range is 64512 to 65534 for 16-bit ASNs and 4200000000 to 4294967294 for 32-bit ASNs.</p>
   * @public
   */
  AmazonSideAsn?: number | undefined;

  /**
   * <p>The transit gateway CIDR blocks.</p>
   * @public
   */
  TransitGatewayCidrBlocks?: string[] | undefined;

  /**
   * <p>Indicates whether attachment requests are automatically accepted.</p>
   * @public
   */
  AutoAcceptSharedAttachments?: AutoAcceptSharedAttachmentsValue | undefined;

  /**
   * <p>Indicates whether resource attachments are automatically associated with the default
   *          association route table. Enabled by default. Either <code>defaultRouteTableAssociation</code> or <code>defaultRouteTablePropagation</code> must be set to <code>enable</code> for Amazon Web Services Transit Gateway to create the default transit gateway route table.</p>
   * @public
   */
  DefaultRouteTableAssociation?: DefaultRouteTableAssociationValue | undefined;

  /**
   * <p>The ID of the default association route table.</p>
   * @public
   */
  AssociationDefaultRouteTableId?: string | undefined;

  /**
   * <p>Indicates whether resource attachments automatically propagate routes to the default
   *          propagation route table. Enabled by default. If <code>defaultRouteTablePropagation</code>
   *          is set to <code>enable</code>,
   *          Amazon Web Services Transit Gateway creates the default transit gateway route
   *          table.</p>
   * @public
   */
  DefaultRouteTablePropagation?: DefaultRouteTablePropagationValue | undefined;

  /**
   * <p>The ID of the default propagation route table.</p>
   * @public
   */
  PropagationDefaultRouteTableId?: string | undefined;

  /**
   * <p>Indicates whether Equal Cost Multipath Protocol support is enabled.</p>
   * @public
   */
  VpnEcmpSupport?: VpnEcmpSupportValue | undefined;

  /**
   * <p>Indicates whether DNS support is enabled.</p>
   * @public
   */
  DnsSupport?: DnsSupportValue | undefined;

  /**
   * <p>Enables you to reference a security group across VPCs attached to a transit gateway to simplify security group management.
   *
   * </p>
   *          <p>This option is disabled by default.</p>
   * @public
   */
  SecurityGroupReferencingSupport?: SecurityGroupReferencingSupportValue | undefined;

  /**
   * <p>Indicates whether multicast is enabled on the transit gateway</p>
   * @public
   */
  MulticastSupport?: MulticastSupportValue | undefined;

  /**
   * <p>Defines if the Transit Gateway supports VPC Encryption Control.</p>
   * @public
   */
  EncryptionSupport?: EncryptionSupport | undefined;
}

/**
 * <p>Describes a transit gateway.</p>
 * @public
 */
export interface TransitGateway {
  /**
   * <p>The ID of the transit gateway.</p>
   * @public
   */
  TransitGatewayId?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the transit gateway.</p>
   * @public
   */
  TransitGatewayArn?: string | undefined;

  /**
   * <p>The state of the transit gateway.</p>
   * @public
   */
  State?: TransitGatewayState | undefined;

  /**
   * <p>The ID of the Amazon Web Services account that owns the transit gateway.</p>
   * @public
   */
  OwnerId?: string | undefined;

  /**
   * <p>The description of the transit gateway.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The creation time.</p>
   * @public
   */
  CreationTime?: Date | undefined;

  /**
   * <p>The transit gateway options.</p>
   * @public
   */
  Options?: TransitGatewayOptions | undefined;

  /**
   * <p>The tags for the transit gateway.</p>
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateTransitGatewayResult {
  /**
   * <p>Information about the transit gateway.</p>
   * @public
   */
  TransitGateway?: TransitGateway | undefined;
}

/**
 * <p>The options for a Connect attachment.</p>
 * @public
 */
export interface CreateTransitGatewayConnectRequestOptions {
  /**
   * <p>The tunnel protocol.</p>
   * @public
   */
  Protocol: ProtocolValue | undefined;
}

/**
 * @public
 */
export interface CreateTransitGatewayConnectRequest {
  /**
   * <p>The ID of the transit gateway attachment. You can specify a VPC attachment or Amazon Web Services Direct Connect attachment.</p>
   * @public
   */
  TransportTransitGatewayAttachmentId: string | undefined;

  /**
   * <p>The Connect attachment options.</p>
   * @public
   */
  Options: CreateTransitGatewayConnectRequestOptions | undefined;

  /**
   * <p>The tags to apply to the Connect attachment.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request,
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * <p>Describes the Connect attachment options.</p>
 * @public
 */
export interface TransitGatewayConnectOptions {
  /**
   * <p>The tunnel protocol.</p>
   * @public
   */
  Protocol?: ProtocolValue | undefined;
}

/**
 * <p>Describes a transit gateway Connect attachment.</p>
 * @public
 */
export interface TransitGatewayConnect {
  /**
   * <p>The ID of the Connect attachment.</p>
   * @public
   */
  TransitGatewayAttachmentId?: string | undefined;

  /**
   * <p>The ID of the attachment from which the Connect attachment was created.</p>
   * @public
   */
  TransportTransitGatewayAttachmentId?: string | undefined;

  /**
   * <p>The ID of the transit gateway.</p>
   * @public
   */
  TransitGatewayId?: string | undefined;

  /**
   * <p>The state of the attachment.</p>
   * @public
   */
  State?: TransitGatewayAttachmentState | undefined;

  /**
   * <p>The creation time.</p>
   * @public
   */
  CreationTime?: Date | undefined;

  /**
   * <p>The Connect attachment options.</p>
   * @public
   */
  Options?: TransitGatewayConnectOptions | undefined;

  /**
   * <p>The tags for the attachment.</p>
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateTransitGatewayConnectResult {
  /**
   * <p>Information about the Connect attachment.</p>
   * @public
   */
  TransitGatewayConnect?: TransitGatewayConnect | undefined;
}

/**
 * <p>The BGP options for the Connect attachment.</p>
 * @public
 */
export interface TransitGatewayConnectRequestBgpOptions {
  /**
   * <p>The peer Autonomous System Number (ASN).</p>
   * @public
   */
  PeerAsn?: number | undefined;
}

/**
 * @public
 */
export interface CreateTransitGatewayConnectPeerRequest {
  /**
   * <p>The ID of the Connect attachment.</p>
   * @public
   */
  TransitGatewayAttachmentId: string | undefined;

  /**
   * <p>The peer IP address (GRE outer IP address) on the transit gateway side of the Connect peer, which must be
   *             specified from a transit gateway CIDR block. If not specified, Amazon automatically assigns
   *             the first available IP address from the transit gateway CIDR block.</p>
   * @public
   */
  TransitGatewayAddress?: string | undefined;

  /**
   * <p>The peer IP address (GRE outer IP address) on the appliance side of the Connect peer.</p>
   * @public
   */
  PeerAddress: string | undefined;

  /**
   * <p>The BGP options for the Connect peer.</p>
   * @public
   */
  BgpOptions?: TransitGatewayConnectRequestBgpOptions | undefined;

  /**
   * <p>The range of inside IP addresses that are used for BGP peering. You must specify a
   *             size /29 IPv4 CIDR block from the <code>169.254.0.0/16</code> range. The first address
   *             from the range must be configured on the appliance as the BGP IP address. You can also
   *             optionally specify a size /125 IPv6 CIDR block from the <code>fd00::/8</code>
   *             range.</p>
   * @public
   */
  InsideCidrBlocks: string[] | undefined;

  /**
   * <p>The tags to apply to the Connect peer.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request,
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * <p>The BGP configuration information.</p>
 * @public
 */
export interface TransitGatewayAttachmentBgpConfiguration {
  /**
   * <p>The transit gateway Autonomous System Number (ASN).</p>
   * @public
   */
  TransitGatewayAsn?: number | undefined;

  /**
   * <p>The peer Autonomous System Number (ASN).</p>
   * @public
   */
  PeerAsn?: number | undefined;

  /**
   * <p>The interior BGP peer IP address for the transit gateway.</p>
   * @public
   */
  TransitGatewayAddress?: string | undefined;

  /**
   * <p>The interior BGP peer IP address for the appliance.</p>
   * @public
   */
  PeerAddress?: string | undefined;

  /**
   * <p>The BGP status.</p>
   * @public
   */
  BgpStatus?: BgpStatus | undefined;
}

/**
 * <p>Describes the Connect peer details.</p>
 * @public
 */
export interface TransitGatewayConnectPeerConfiguration {
  /**
   * <p>The Connect peer IP address on the transit gateway side of the tunnel.</p>
   * @public
   */
  TransitGatewayAddress?: string | undefined;

  /**
   * <p>The Connect peer IP address on the appliance side of the tunnel.</p>
   * @public
   */
  PeerAddress?: string | undefined;

  /**
   * <p>The range of interior BGP peer IP addresses.</p>
   * @public
   */
  InsideCidrBlocks?: string[] | undefined;

  /**
   * <p>The tunnel protocol.</p>
   * @public
   */
  Protocol?: ProtocolValue | undefined;

  /**
   * <p>The BGP configuration details.</p>
   * @public
   */
  BgpConfigurations?: TransitGatewayAttachmentBgpConfiguration[] | undefined;
}

/**
 * <p>Describes a transit gateway Connect peer.</p>
 * @public
 */
export interface TransitGatewayConnectPeer {
  /**
   * <p>The ID of the Connect attachment.</p>
   * @public
   */
  TransitGatewayAttachmentId?: string | undefined;

  /**
   * <p>The ID of the Connect peer.</p>
   * @public
   */
  TransitGatewayConnectPeerId?: string | undefined;

  /**
   * <p>The state of the Connect peer.</p>
   * @public
   */
  State?: TransitGatewayConnectPeerState | undefined;

  /**
   * <p>The creation time.</p>
   * @public
   */
  CreationTime?: Date | undefined;

  /**
   * <p>The Connect peer details.</p>
   * @public
   */
  ConnectPeerConfiguration?: TransitGatewayConnectPeerConfiguration | undefined;

  /**
   * <p>The tags for the Connect peer.</p>
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateTransitGatewayConnectPeerResult {
  /**
   * <p>Information about the Connect peer.</p>
   * @public
   */
  TransitGatewayConnectPeer?: TransitGatewayConnectPeer | undefined;
}

/**
 * @public
 */
export interface CreateTransitGatewayMeteringPolicyRequest {
  /**
   * <p>The ID of the transit gateway for which to create the metering policy.</p>
   * @public
   */
  TransitGatewayId: string | undefined;

  /**
   * <p>The IDs of the middlebox attachments to include in the metering policy.</p>
   * @public
   */
  MiddleboxAttachmentIds?: string[] | undefined;

  /**
   * <p>The tags to assign to the metering policy.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request,
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * <p>Describes a transit gateway metering policy.</p>
 * @public
 */
export interface TransitGatewayMeteringPolicy {
  /**
   * <p>The ID of the transit gateway metering policy.</p>
   * @public
   */
  TransitGatewayMeteringPolicyId?: string | undefined;

  /**
   * <p>The ID of the transit gateway associated with the metering policy.</p>
   * @public
   */
  TransitGatewayId?: string | undefined;

  /**
   * <p>The IDs of the middlebox attachments associated with the metering policy.</p>
   * @public
   */
  MiddleboxAttachmentIds?: string[] | undefined;

  /**
   * <p>The state of the transit gateway metering policy.</p>
   * @public
   */
  State?: TransitGatewayMeteringPolicyState | undefined;

  /**
   * <p>The date and time when the metering policy update becomes effective.</p>
   * @public
   */
  UpdateEffectiveAt?: Date | undefined;

  /**
   * <p>The tags assigned to the transit gateway metering policy.</p>
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateTransitGatewayMeteringPolicyResult {
  /**
   * <p>Information about the created transit gateway metering policy.</p>
   * @public
   */
  TransitGatewayMeteringPolicy?: TransitGatewayMeteringPolicy | undefined;
}

/**
 * @public
 */
export interface CreateTransitGatewayMeteringPolicyEntryRequest {
  /**
   * <p>The ID of the transit gateway metering policy to add the entry to.</p>
   * @public
   */
  TransitGatewayMeteringPolicyId: string | undefined;

  /**
   * <p>The rule number for the metering policy entry. Rules are processed in order from lowest to highest number.</p>
   * @public
   */
  PolicyRuleNumber: number | undefined;

  /**
   * <p>The ID of the source transit gateway attachment for traffic matching.</p>
   * @public
   */
  SourceTransitGatewayAttachmentId?: string | undefined;

  /**
   * <p>The type of the source transit gateway attachment for traffic matching. Note that the <code>tgw-peering</code> resource type has been deprecated. To configure metering policies for Connect, use the transport attachment type.</p>
   * @public
   */
  SourceTransitGatewayAttachmentType?: TransitGatewayAttachmentResourceType | undefined;

  /**
   * <p>The source CIDR block for traffic matching.</p>
   * @public
   */
  SourceCidrBlock?: string | undefined;

  /**
   * <p>The source port range for traffic matching.</p>
   * @public
   */
  SourcePortRange?: string | undefined;

  /**
   * <p>The ID of the destination transit gateway attachment for traffic matching.</p>
   * @public
   */
  DestinationTransitGatewayAttachmentId?: string | undefined;

  /**
   * <p>The type of the destination transit gateway attachment for traffic matching. Note that the <code>tgw-peering</code> resource type has been deprecated. To configure metering policies for Connect, use the transport attachment type.</p>
   * @public
   */
  DestinationTransitGatewayAttachmentType?: TransitGatewayAttachmentResourceType | undefined;

  /**
   * <p>The destination CIDR block for traffic matching.</p>
   * @public
   */
  DestinationCidrBlock?: string | undefined;

  /**
   * <p>The destination port range for traffic matching.</p>
   * @public
   */
  DestinationPortRange?: string | undefined;

  /**
   * <p>The protocol for traffic matching (1, 6, 17, etc.).</p>
   * @public
   */
  Protocol?: string | undefined;

  /**
   * <p>The Amazon Web Services account ID to which the metered traffic should be attributed.</p>
   * @public
   */
  MeteredAccount: TransitGatewayMeteringPayerType | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request,
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * <p>Describes the traffic matching criteria for a transit gateway metering policy rule.</p>
 * @public
 */
export interface TransitGatewayMeteringPolicyRule {
  /**
   * <p>The ID of the source transit gateway attachment.</p>
   * @public
   */
  SourceTransitGatewayAttachmentId?: string | undefined;

  /**
   * <p>The type of the source transit gateway attachment. Note that the <code>tgw-peering</code> resource type has been deprecated. To configure metering policies for Connect, use the transport attachment type.</p>
   * @public
   */
  SourceTransitGatewayAttachmentType?: TransitGatewayAttachmentResourceType | undefined;

  /**
   * <p>The source CIDR block for the rule.</p>
   * @public
   */
  SourceCidrBlock?: string | undefined;

  /**
   * <p>The source port range for the rule.</p>
   * @public
   */
  SourcePortRange?: string | undefined;

  /**
   * <p>The ID of the destination transit gateway attachment.</p>
   * @public
   */
  DestinationTransitGatewayAttachmentId?: string | undefined;

  /**
   * <p>The type of the destination transit gateway attachment. Note that the <code>tgw-peering</code> resource type has been deprecated. To configure metering policies for Connect, use the transport attachment type.</p>
   * @public
   */
  DestinationTransitGatewayAttachmentType?: TransitGatewayAttachmentResourceType | undefined;

  /**
   * <p>The destination CIDR block for the rule.</p>
   * @public
   */
  DestinationCidrBlock?: string | undefined;

  /**
   * <p>The destination port range for the rule.</p>
   * @public
   */
  DestinationPortRange?: string | undefined;

  /**
   * <p>The protocol for the rule (1, 6, 17, etc.).</p>
   * @public
   */
  Protocol?: string | undefined;
}

/**
 * <p>Describes an entry in a transit gateway metering policy.</p>
 * @public
 */
export interface TransitGatewayMeteringPolicyEntry {
  /**
   * <p>The rule number of the metering policy entry.</p>
   * @public
   */
  PolicyRuleNumber?: string | undefined;

  /**
   * <p>The Amazon Web Services account ID to which the metered traffic is attributed.</p>
   * @public
   */
  MeteredAccount?: TransitGatewayMeteringPayerType | undefined;

  /**
   * <p>The state of the metering policy entry.</p>
   * @public
   */
  State?: TransitGatewayMeteringPolicyEntryState | undefined;

  /**
   * <p>The date and time when the metering policy entry was last updated.</p>
   * @public
   */
  UpdatedAt?: Date | undefined;

  /**
   * <p>The date and time when the metering policy entry update becomes effective.</p>
   * @public
   */
  UpdateEffectiveAt?: Date | undefined;

  /**
   * <p>The metering policy rule that defines traffic matching criteria.</p>
   * @public
   */
  MeteringPolicyRule?: TransitGatewayMeteringPolicyRule | undefined;
}

/**
 * @public
 */
export interface CreateTransitGatewayMeteringPolicyEntryResult {
  /**
   * <p>Information about the created transit gateway metering policy entry.</p>
   * @public
   */
  TransitGatewayMeteringPolicyEntry?: TransitGatewayMeteringPolicyEntry | undefined;
}

/**
 * <p>The options for the transit gateway multicast domain.</p>
 * @public
 */
export interface CreateTransitGatewayMulticastDomainRequestOptions {
  /**
   * <p>Specify whether to enable Internet Group Management Protocol (IGMP) version 2 for the transit gateway multicast domain.</p>
   * @public
   */
  Igmpv2Support?: Igmpv2SupportValue | undefined;

  /**
   * <p>Specify whether to enable support for statically configuring multicast group sources for a domain.</p>
   * @public
   */
  StaticSourcesSupport?: StaticSourcesSupportValue | undefined;

  /**
   * <p>Indicates whether to automatically accept cross-account subnet associations that are associated with the transit gateway multicast domain.</p>
   * @public
   */
  AutoAcceptSharedAssociations?: AutoAcceptSharedAssociationsValue | undefined;
}

/**
 * @public
 */
export interface CreateTransitGatewayMulticastDomainRequest {
  /**
   * <p>The ID of the transit gateway.</p>
   * @public
   */
  TransitGatewayId: string | undefined;

  /**
   * <p>The options for the transit gateway multicast domain.</p>
   * @public
   */
  Options?: CreateTransitGatewayMulticastDomainRequestOptions | undefined;

  /**
   * <p>The tags for the transit gateway multicast domain.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request,
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * <p>Describes the options for a transit gateway multicast domain.</p>
 * @public
 */
export interface TransitGatewayMulticastDomainOptions {
  /**
   * <p>Indicates whether Internet Group Management Protocol (IGMP) version 2 is turned on for the transit gateway multicast domain.</p>
   * @public
   */
  Igmpv2Support?: Igmpv2SupportValue | undefined;

  /**
   * <p>Indicates whether support for statically configuring transit gateway multicast group sources is turned on.</p>
   * @public
   */
  StaticSourcesSupport?: StaticSourcesSupportValue | undefined;

  /**
   * <p>Indicates whether to automatically cross-account subnet associations that are associated with the transit gateway multicast domain.</p>
   * @public
   */
  AutoAcceptSharedAssociations?: AutoAcceptSharedAssociationsValue | undefined;
}

/**
 * <p>Describes the transit gateway multicast domain.</p>
 * @public
 */
export interface TransitGatewayMulticastDomain {
  /**
   * <p>The ID of the transit gateway multicast domain.</p>
   * @public
   */
  TransitGatewayMulticastDomainId?: string | undefined;

  /**
   * <p>The ID of the transit gateway.</p>
   * @public
   */
  TransitGatewayId?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the transit gateway multicast domain.</p>
   * @public
   */
  TransitGatewayMulticastDomainArn?: string | undefined;

  /**
   * <p> The ID of the Amazon Web Services account that owns the transit gateway multicast domain.</p>
   * @public
   */
  OwnerId?: string | undefined;

  /**
   * <p>The options for the transit gateway multicast domain.</p>
   * @public
   */
  Options?: TransitGatewayMulticastDomainOptions | undefined;

  /**
   * <p>The state of the transit gateway multicast domain.</p>
   * @public
   */
  State?: TransitGatewayMulticastDomainState | undefined;

  /**
   * <p>The time the transit gateway multicast domain was created.</p>
   * @public
   */
  CreationTime?: Date | undefined;

  /**
   * <p>The tags for the transit gateway multicast domain.</p>
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateTransitGatewayMulticastDomainResult {
  /**
   * <p>Information about the transit gateway multicast domain.</p>
   * @public
   */
  TransitGatewayMulticastDomain?: TransitGatewayMulticastDomain | undefined;
}

/**
 * @public
 */
export interface CreateTransitGatewayNetworkFunctionAttachmentRequest {
  /**
   * <p>The ID of the transit gateway. The transit gateway must be in the <code>available</code> state.</p>
   * @public
   */
  TransitGatewayId: string | undefined;

  /**
   * <p>The name of the Gateway Load Balancer endpoint service.</p>
   * @public
   */
  ServiceName: string | undefined;

  /**
   * <p>The names of the Availability Zones for the attachment. You must specify at least one Availability Zone,
   *             using this parameter, <code>AvailabilityZoneIds</code>, or both.
   *             Each Availability Zone must be supported by both the transit gateway and the endpoint service.</p>
   * @public
   */
  AvailabilityZones?: string[] | undefined;

  /**
   * <p>The IDs of the Availability Zones for the attachment. You must specify at least one Availability Zone,
   *             using this parameter, <code>AvailabilityZones</code>, or both.
   *             Each Availability Zone must be supported by both the transit gateway and the endpoint service.</p>
   * @public
   */
  AvailabilityZoneIds?: string[] | undefined;

  /**
   * <p>The tags to apply to the network function attachment.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request,
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * <p>Contains information about a transit gateway network function attachment, including the attachment ID, the transit gateway, the endpoint service,
 *             the Availability Zones, and the state of the attachment.</p>
 * @public
 */
export interface TransitGatewayNetworkFunctionAttachment {
  /**
   * <p>The ID of the attachment.</p>
   * @public
   */
  TransitGatewayAttachmentId?: string | undefined;

  /**
   * <p>The ID of the transit gateway.</p>
   * @public
   */
  TransitGatewayId?: string | undefined;

  /**
   * <p>The ID of the Amazon Web Services account that owns the transit gateway.</p>
   * @public
   */
  TransitGatewayOwnerId?: string | undefined;

  /**
   * <p>The ID of the Amazon Web Services account that owns the attachment.</p>
   * @public
   */
  ResourceOwnerId?: string | undefined;

  /**
   * <p>The name of the Gateway Load Balancer endpoint service.</p>
   * @public
   */
  ResourceId?: string | undefined;

  /**
   * <p>The names of the Availability Zones for the attachment.</p>
   * @public
   */
  AvailabilityZones?: string[] | undefined;

  /**
   * <p>The IDs of the Availability Zones for the attachment.</p>
   * @public
   */
  AvailabilityZoneIds?: string[] | undefined;

  /**
   * <p>The state of the attachment.</p>
   * @public
   */
  State?: TransitGatewayAttachmentState | undefined;

  /**
   * <p>The date and time the attachment was created.</p>
   * @public
   */
  CreationTime?: Date | undefined;

  /**
   * <p>The tags for the attachment.</p>
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateTransitGatewayNetworkFunctionAttachmentResult {
  /**
   * <p>Information about the network function attachment.</p>
   * @public
   */
  TransitGatewayNetworkFunctionAttachment?: TransitGatewayNetworkFunctionAttachment | undefined;
}

/**
 * <p>Describes whether dynamic routing is enabled or disabled for the transit gateway peering request.</p>
 * @public
 */
export interface CreateTransitGatewayPeeringAttachmentRequestOptions {
  /**
   * <p>Indicates whether dynamic routing is enabled or disabled.</p>
   * @public
   */
  DynamicRouting?: DynamicRoutingValue | undefined;

  /**
   * <p>Specifies whether you allow multipath resilience for the requester side of the transit gateway peering attachment.
   *             Multipath resilience is supported only for inter-Region transit gateway peering attachments between supported Regions. It takes effect
   *             only when both the requester and the accepter allow it. If you don't specify this parameter, the default is <code>false</code>.</p>
   * @public
   */
  AllowMultipathResilience?: boolean | undefined;

  /**
   * <p>The multipath resilience mode. You can specify this parameter only if
   *             <code>AllowMultipathResilience</code> is <code>true</code>.</p>
   *          <p>The following value is valid:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>always-on</code> – Replicates traffic across multiple network paths while multipath resilience is in effect.</p>
   *             </li>
   *          </ul>
   *          <p>If <code>AllowMultipathResilience</code> is <code>true</code> and you don't specify a mode, the default is <code>always-on</code>.</p>
   * @public
   */
  MultipathResilienceMode?: TransitGatewayPeeringAttachmentMultipathResilienceMode | undefined;
}

/**
 * @public
 */
export interface CreateTransitGatewayPeeringAttachmentRequest {
  /**
   * <p>The ID of the transit gateway.</p>
   * @public
   */
  TransitGatewayId: string | undefined;

  /**
   * <p>The ID of the peer transit gateway with which to create the peering attachment.</p>
   * @public
   */
  PeerTransitGatewayId: string | undefined;

  /**
   * <p>The ID of the Amazon Web Services account that owns the peer transit gateway.</p>
   * @public
   */
  PeerAccountId: string | undefined;

  /**
   * <p>The Region where the peer transit gateway is located.</p>
   * @public
   */
  PeerRegion: string | undefined;

  /**
   * <p>Requests a transit gateway peering attachment.</p>
   * @public
   */
  Options?: CreateTransitGatewayPeeringAttachmentRequestOptions | undefined;

  /**
   * <p>The tags to apply to the transit gateway peering attachment.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request,
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface CreateTransitGatewayPeeringAttachmentResult {
  /**
   * <p>The transit gateway peering attachment.</p>
   * @public
   */
  TransitGatewayPeeringAttachment?: TransitGatewayPeeringAttachment | undefined;
}

/**
 * @public
 */
export interface CreateTransitGatewayPolicyTableRequest {
  /**
   * <p>The ID of the transit gateway used for the policy table.</p>
   * @public
   */
  TransitGatewayId: string | undefined;

  /**
   * <p>The tags specification for the transit gateway policy table created during the request.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request,
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * <p>Describes a transit gateway policy table.</p>
 * @public
 */
export interface TransitGatewayPolicyTable {
  /**
   * <p>The ID of the transit gateway policy table.</p>
   * @public
   */
  TransitGatewayPolicyTableId?: string | undefined;

  /**
   * <p>The ID of the transit gateway.</p>
   * @public
   */
  TransitGatewayId?: string | undefined;

  /**
   * <p>The state of the transit gateway policy table</p>
   * @public
   */
  State?: TransitGatewayPolicyTableState | undefined;

  /**
   * <p>The timestamp when the transit gateway policy table was created.</p>
   * @public
   */
  CreationTime?: Date | undefined;

  /**
   * <p>he key-value pairs associated with the transit gateway policy table.</p>
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateTransitGatewayPolicyTableResult {
  /**
   * <p>Describes the created transit gateway policy table.</p>
   * @public
   */
  TransitGatewayPolicyTable?: TransitGatewayPolicyTable | undefined;
}

/**
 * <p>A metadata key-value pair for a transit gateway policy rule.</p>
 * @public
 */
export interface TransitGatewayRequestPolicyRuleMetaData {
  /**
   * <p>The key of the metadata pair for the policy rule.</p>
   * @public
   */
  MetaDataKey?: string | undefined;

  /**
   * <p>The value of the metadata pair for the policy rule.</p>
   * @public
   */
  MetaDataValue?: string | undefined;
}

/**
 * <p>The matching criteria for a transit gateway policy table entry.</p>
 * @public
 */
export interface TransitGatewayRequestPolicyRule {
  /**
   * <p>The source CIDR block for the policy rule.</p>
   * @public
   */
  SourceCidrBlock?: string | undefined;

  /**
   * <p>The source port or port range for the policy rule. You can specify a port range only when <code>Protocol</code> is <code>6</code> (TCP) or <code>17</code> (UDP); for all other protocols, this value must be <code>*</code>.</p>
   * @public
   */
  SourcePortRange?: string | undefined;

  /**
   * <p>The destination CIDR block for the policy rule.</p>
   * @public
   */
  DestinationCidrBlock?: string | undefined;

  /**
   * <p>The destination port or port range for the policy rule. You can specify a port range only when <code>Protocol</code> is <code>6</code> (TCP) or <code>17</code> (UDP); for all other protocols, this value must be <code>*</code>.</p>
   * @public
   */
  DestinationPortRange?: string | undefined;

  /**
   * <p>The protocol for the policy rule. Valid values are <code>1</code> (ICMP), <code>6</code> (TCP), <code>17</code> (UDP), <code>47</code> (GRE), or <code>*</code> for all protocols.</p>
   * @public
   */
  Protocol?: string | undefined;

  /**
   * <p>The metadata key-value pair for the policy rule.</p>
   * @public
   */
  MetaData?: TransitGatewayRequestPolicyRuleMetaData | undefined;
}

/**
 * @public
 */
export interface CreateTransitGatewayPolicyTableEntryRequest {
  /**
   * <p>The ID of the transit gateway policy table.</p>
   * @public
   */
  TransitGatewayPolicyTableId: string | undefined;

  /**
   * <p>The rule number for the policy table entry. Lower rule numbers are evaluated first and take precedence.</p>
   * @public
   */
  PolicyRuleNumber: string | undefined;

  /**
   * <p>The matching criteria for the policy table entry.</p>
   * @public
   */
  PolicyRule?: TransitGatewayRequestPolicyRule | undefined;

  /**
   * <p>The ID of the transit gateway route table to use for traffic matching this rule.</p>
   * @public
   */
  TargetRouteTableId: string | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request,
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * <p>Describes the meta data tags associated with a transit gateway policy rule.</p>
 * @public
 */
export interface TransitGatewayPolicyRuleMetaData {
  /**
   * <p>The key name for the transit gateway policy rule meta data tag.</p>
   * @public
   */
  MetaDataKey?: string | undefined;

  /**
   * <p>The value of the key for the transit gateway policy rule meta data tag.</p>
   * @public
   */
  MetaDataValue?: string | undefined;
}

/**
 * <p>Describes a rule associated with a transit gateway policy.</p>
 * @public
 */
export interface TransitGatewayPolicyRule {
  /**
   * <p>The source CIDR block for the transit gateway policy rule.</p>
   * @public
   */
  SourceCidrBlock?: string | undefined;

  /**
   * <p>The source port or port range for the transit gateway policy rule.</p>
   * @public
   */
  SourcePortRange?: string | undefined;

  /**
   * <p>The destination CIDR block for the transit gateway policy rule.</p>
   * @public
   */
  DestinationCidrBlock?: string | undefined;

  /**
   * <p>The destination port or port range for the transit gateway policy rule.</p>
   * @public
   */
  DestinationPortRange?: string | undefined;

  /**
   * <p>The protocol used by the transit gateway policy rule.</p>
   * @public
   */
  Protocol?: string | undefined;

  /**
   * <p>The meta data tags used for the transit gateway policy rule.</p>
   * @public
   */
  MetaData?: TransitGatewayPolicyRuleMetaData | undefined;
}

/**
 * <p>Describes a transit gateway policy table entry</p>
 * @public
 */
export interface TransitGatewayPolicyTableEntry {
  /**
   * <p>The rule number for the transit gateway policy table entry.</p>
   * @public
   */
  PolicyRuleNumber?: string | undefined;

  /**
   * <p>The policy rule associated with the transit gateway policy table.</p>
   * @public
   */
  PolicyRule?: TransitGatewayPolicyRule | undefined;

  /**
   * <p>The ID of the target route table.</p>
   * @public
   */
  TargetRouteTableId?: string | undefined;

  /**
   * <p>The state of the transit gateway policy table entry.</p>
   * @public
   */
  State?: TransitGatewayPolicyTableEntryState | undefined;
}

/**
 * @public
 */
export interface CreateTransitGatewayPolicyTableEntryResult {
  /**
   * <p>Describes a transit gateway policy table entry</p>
   * @public
   */
  TransitGatewayPolicyTableEntry?: TransitGatewayPolicyTableEntry | undefined;
}

/**
 * @public
 */
export interface CreateTransitGatewayPrefixListReferenceRequest {
  /**
   * <p>The ID of the transit gateway route table.</p>
   * @public
   */
  TransitGatewayRouteTableId: string | undefined;

  /**
   * <p>The ID of the prefix list that is used for destination matches.</p>
   * @public
   */
  PrefixListId: string | undefined;

  /**
   * <p>The ID of the attachment to which traffic is routed.</p>
   * @public
   */
  TransitGatewayAttachmentId?: string | undefined;

  /**
   * <p>Indicates whether to drop traffic that matches this route.</p>
   * @public
   */
  Blackhole?: boolean | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request,
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * <p>Describes a transit gateway prefix list attachment.</p>
 * @public
 */
export interface TransitGatewayPrefixListAttachment {
  /**
   * <p>The ID of the attachment.</p>
   * @public
   */
  TransitGatewayAttachmentId?: string | undefined;

  /**
   * <p>The resource type. Note that the <code>tgw-peering</code> resource type has been deprecated.</p>
   * @public
   */
  ResourceType?: TransitGatewayAttachmentResourceType | undefined;

  /**
   * <p>The ID of the resource.</p>
   * @public
   */
  ResourceId?: string | undefined;
}

/**
 * <p>Describes a prefix list reference.</p>
 * @public
 */
export interface TransitGatewayPrefixListReference {
  /**
   * <p>The ID of the transit gateway route table.</p>
   * @public
   */
  TransitGatewayRouteTableId?: string | undefined;

  /**
   * <p>The ID of the prefix list.</p>
   * @public
   */
  PrefixListId?: string | undefined;

  /**
   * <p>The ID of the prefix list owner.</p>
   * @public
   */
  PrefixListOwnerId?: string | undefined;

  /**
   * <p>The state of the prefix list reference.</p>
   * @public
   */
  State?: TransitGatewayPrefixListReferenceState | undefined;

  /**
   * <p>Indicates whether traffic that matches this route is dropped.</p>
   * @public
   */
  Blackhole?: boolean | undefined;

  /**
   * <p>Information about the transit gateway attachment.</p>
   * @public
   */
  TransitGatewayAttachment?: TransitGatewayPrefixListAttachment | undefined;
}

/**
 * @public
 */
export interface CreateTransitGatewayPrefixListReferenceResult {
  /**
   * <p>Information about the prefix list reference.</p>
   * @public
   */
  TransitGatewayPrefixListReference?: TransitGatewayPrefixListReference | undefined;
}

/**
 * @public
 */
export interface CreateTransitGatewayRouteRequest {
  /**
   * <p>The CIDR range used for destination matches. Routing decisions are based on the
   *          most specific match.</p>
   * @public
   */
  DestinationCidrBlock: string | undefined;

  /**
   * <p>The ID of the transit gateway route table.</p>
   * @public
   */
  TransitGatewayRouteTableId: string | undefined;

  /**
   * <p>The ID of the attachment.</p>
   * @public
   */
  TransitGatewayAttachmentId?: string | undefined;

  /**
   * <p>Indicates whether to drop traffic that matches this route.</p>
   * @public
   */
  Blackhole?: boolean | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request,
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * <p>Describes a route attachment.</p>
 * @public
 */
export interface TransitGatewayRouteAttachment {
  /**
   * <p>The ID of the resource.</p>
   * @public
   */
  ResourceId?: string | undefined;

  /**
   * <p>The ID of the attachment.</p>
   * @public
   */
  TransitGatewayAttachmentId?: string | undefined;

  /**
   * <p>The resource type. Note that the <code>tgw-peering</code> resource type has been deprecated. </p>
   * @public
   */
  ResourceType?: TransitGatewayAttachmentResourceType | undefined;
}

/**
 * <p>Describes a route for a transit gateway route table.</p>
 * @public
 */
export interface TransitGatewayRoute {
  /**
   * <p>The CIDR block used for destination matches.</p>
   * @public
   */
  DestinationCidrBlock?: string | undefined;

  /**
   * <p>The ID of the prefix list used for destination matches.</p>
   * @public
   */
  PrefixListId?: string | undefined;

  /**
   * <p>The ID of the transit gateway route table announcement. </p>
   * @public
   */
  TransitGatewayRouteTableAnnouncementId?: string | undefined;

  /**
   * <p>The attachments.</p>
   * @public
   */
  TransitGatewayAttachments?: TransitGatewayRouteAttachment[] | undefined;

  /**
   * <p>The route type.</p>
   * @public
   */
  Type?: TransitGatewayRouteType | undefined;

  /**
   * <p>The state of the route.</p>
   * @public
   */
  State?: TransitGatewayRouteState | undefined;
}

/**
 * @public
 */
export interface CreateTransitGatewayRouteResult {
  /**
   * <p>Information about the route.</p>
   * @public
   */
  Route?: TransitGatewayRoute | undefined;
}

/**
 * @public
 */
export interface CreateTransitGatewayRouteTableRequest {
  /**
   * <p>The ID of the transit gateway.</p>
   * @public
   */
  TransitGatewayId: string | undefined;

  /**
   * <p>The tags to apply to the transit gateway route table.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request,
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * <p>Describes a transit gateway route table.</p>
 * @public
 */
export interface TransitGatewayRouteTable {
  /**
   * <p>The ID of the transit gateway route table.</p>
   * @public
   */
  TransitGatewayRouteTableId?: string | undefined;

  /**
   * <p>The ID of the transit gateway.</p>
   * @public
   */
  TransitGatewayId?: string | undefined;

  /**
   * <p>The state of the transit gateway route table.</p>
   * @public
   */
  State?: TransitGatewayRouteTableState | undefined;

  /**
   * <p>Indicates whether this is the default association route table for the transit gateway.</p>
   * @public
   */
  DefaultAssociationRouteTable?: boolean | undefined;

  /**
   * <p>Indicates whether this is the default propagation route table for the transit gateway.</p>
   * @public
   */
  DefaultPropagationRouteTable?: boolean | undefined;

  /**
   * <p>The creation time.</p>
   * @public
   */
  CreationTime?: Date | undefined;

  /**
   * <p>Any tags assigned to the route table.</p>
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateTransitGatewayRouteTableResult {
  /**
   * <p>Information about the transit gateway route table.</p>
   * @public
   */
  TransitGatewayRouteTable?: TransitGatewayRouteTable | undefined;
}

/**
 * @public
 */
export interface CreateTransitGatewayRouteTableAnnouncementRequest {
  /**
   * <p>The ID of the transit gateway route table.</p>
   * @public
   */
  TransitGatewayRouteTableId: string | undefined;

  /**
   * <p>The ID of the peering attachment.</p>
   * @public
   */
  PeeringAttachmentId: string | undefined;

  /**
   * <p>The tags specifications applied to the transit gateway route table announcement.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request,
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * <p>Describes a transit gateway route table announcement.</p>
 * @public
 */
export interface TransitGatewayRouteTableAnnouncement {
  /**
   * <p>The ID of the transit gateway route table announcement.</p>
   * @public
   */
  TransitGatewayRouteTableAnnouncementId?: string | undefined;

  /**
   * <p>The ID of the transit gateway.</p>
   * @public
   */
  TransitGatewayId?: string | undefined;

  /**
   * <p>The ID of the core network for the transit gateway route table announcement.</p>
   * @public
   */
  CoreNetworkId?: string | undefined;

  /**
   * <p>The ID of the peer transit gateway.</p>
   * @public
   */
  PeerTransitGatewayId?: string | undefined;

  /**
   * <p>The ID of the core network ID for the peer.</p>
   * @public
   */
  PeerCoreNetworkId?: string | undefined;

  /**
   * <p>The ID of the peering attachment.</p>
   * @public
   */
  PeeringAttachmentId?: string | undefined;

  /**
   * <p>The direction for the route table announcement.</p>
   * @public
   */
  AnnouncementDirection?: TransitGatewayRouteTableAnnouncementDirection | undefined;

  /**
   * <p>The ID of the transit gateway route table.</p>
   * @public
   */
  TransitGatewayRouteTableId?: string | undefined;

  /**
   * <p>The state of the transit gateway announcement.</p>
   * @public
   */
  State?: TransitGatewayRouteTableAnnouncementState | undefined;

  /**
   * <p>The timestamp when the transit gateway route table announcement was created.</p>
   * @public
   */
  CreationTime?: Date | undefined;

  /**
   * <p>The key-value pairs associated with the route table announcement.</p>
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateTransitGatewayRouteTableAnnouncementResult {
  /**
   * <p>Provides details about the transit gateway route table announcement.</p>
   * @public
   */
  TransitGatewayRouteTableAnnouncement?: TransitGatewayRouteTableAnnouncement | undefined;
}

/**
 * <p>Describes the options for a VPC attachment.</p>
 * @public
 */
export interface CreateTransitGatewayVpcAttachmentRequestOptions {
  /**
   * <p>Enable or disable DNS support. The default is <code>enable</code>.</p>
   * @public
   */
  DnsSupport?: DnsSupportValue | undefined;

  /**
   * <p>Enables you to reference a security group across VPCs attached to a transit gateway to simplify security group management.</p>
   *          <p>This option is set to <code>enable</code> by default. However, at the transit gateway level the default is set to <code>disable</code>.</p>
   *          <p>For more information about security group referencing, see  <a href="https://docs.aws.amazon.com/vpc/latest/tgw/tgw-vpc-attachments.html#vpc-attachment-security">Security group referencing </a> in the <i>Amazon Web Services Transit Gateways Guide</i>.</p>
   * @public
   */
  SecurityGroupReferencingSupport?: SecurityGroupReferencingSupportValue | undefined;

  /**
   * <p>Specifies whether IPv6 support is enabled for the attachment. When enabled, the transit gateway network interface receives an IPv6 address. When you enable route propagation, IPv6 VPC CIDRs propagate to the transit gateway route tables. When disabled, the network interface does not receive an IPv6 address, and IPv6 routes do not propagate. The setting does not filter IPv6 traffic. The default is <code>disable</code>.</p>
   * @public
   */
  Ipv6Support?: Ipv6SupportValue | undefined;

  /**
   * <p>Enable or disable support for appliance mode. If enabled, a traffic flow between a source and destination uses the same Availability Zone for the VPC attachment for the lifetime of that flow. The default is <code>disable</code>.</p>
   * @public
   */
  ApplianceModeSupport?: ApplianceModeSupportValue | undefined;
}

/**
 * @public
 */
export interface CreateTransitGatewayVpcAttachmentRequest {
  /**
   * <p>The ID of the transit gateway.</p>
   * @public
   */
  TransitGatewayId: string | undefined;

  /**
   * <p>The ID of the VPC.</p>
   * @public
   */
  VpcId: string | undefined;

  /**
   * <p>The IDs of one or more subnets. You can specify only one subnet per Availability Zone.
   *          You must specify at least one subnet, but we recommend that you specify two subnets for better availability.
   *          The transit gateway uses one IP address from each specified subnet.</p>
   * @public
   */
  SubnetIds: string[] | undefined;

  /**
   * <p>The VPC attachment options.</p>
   * @public
   */
  Options?: CreateTransitGatewayVpcAttachmentRequestOptions | undefined;

  /**
   * <p>The tags to apply to the VPC attachment.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request,
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface CreateTransitGatewayVpcAttachmentResult {
  /**
   * <p>Information about the VPC attachment.</p>
   * @public
   */
  TransitGatewayVpcAttachment?: TransitGatewayVpcAttachment | undefined;
}

/**
 * <p>Describes the port range for a Verified Access endpoint.</p>
 * @public
 */
export interface CreateVerifiedAccessEndpointPortRange {
  /**
   * <p>The start of the port range.</p>
   * @public
   */
  FromPort?: number | undefined;

  /**
   * <p>The end of the port range.</p>
   * @public
   */
  ToPort?: number | undefined;
}

/**
 * <p>Describes the CIDR options for a Verified Access endpoint.</p>
 * @public
 */
export interface CreateVerifiedAccessEndpointCidrOptions {
  /**
   * <p>The protocol.</p>
   * @public
   */
  Protocol?: VerifiedAccessEndpointProtocol | undefined;

  /**
   * <p>The IDs of the subnets.</p>
   * @public
   */
  SubnetIds?: string[] | undefined;

  /**
   * <p>The CIDR.</p>
   * @public
   */
  Cidr?: string | undefined;

  /**
   * <p>The port ranges.</p>
   * @public
   */
  PortRanges?: CreateVerifiedAccessEndpointPortRange[] | undefined;
}

/**
 * <p>Describes the load balancer options when creating an Amazon Web Services Verified Access endpoint using the
 *             <code>load-balancer</code> type.</p>
 * @public
 */
export interface CreateVerifiedAccessEndpointLoadBalancerOptions {
  /**
   * <p>The IP protocol.</p>
   * @public
   */
  Protocol?: VerifiedAccessEndpointProtocol | undefined;

  /**
   * <p>The IP port number.</p>
   * @public
   */
  Port?: number | undefined;

  /**
   * <p>The ARN of the load balancer.</p>
   * @public
   */
  LoadBalancerArn?: string | undefined;

  /**
   * <p>The IDs of the subnets. You can specify only one subnet per Availability Zone.</p>
   * @public
   */
  SubnetIds?: string[] | undefined;

  /**
   * <p>The port ranges.</p>
   * @public
   */
  PortRanges?: CreateVerifiedAccessEndpointPortRange[] | undefined;
}

/**
 * <p>Describes the network interface options when creating an Amazon Web Services Verified Access endpoint using the
 *             <code>network-interface</code> type.</p>
 * @public
 */
export interface CreateVerifiedAccessEndpointEniOptions {
  /**
   * <p>The ID of the network interface.</p>
   * @public
   */
  NetworkInterfaceId?: string | undefined;

  /**
   * <p>The IP protocol.</p>
   * @public
   */
  Protocol?: VerifiedAccessEndpointProtocol | undefined;

  /**
   * <p>The IP port number.</p>
   * @public
   */
  Port?: number | undefined;

  /**
   * <p>The port ranges.</p>
   * @public
   */
  PortRanges?: CreateVerifiedAccessEndpointPortRange[] | undefined;
}

/**
 * <p>Describes the RDS options for a Verified Access endpoint.</p>
 * @public
 */
export interface CreateVerifiedAccessEndpointRdsOptions {
  /**
   * <p>The protocol.</p>
   * @public
   */
  Protocol?: VerifiedAccessEndpointProtocol | undefined;

  /**
   * <p>The port.</p>
   * @public
   */
  Port?: number | undefined;

  /**
   * <p>The ARN of the RDS instance.</p>
   * @public
   */
  RdsDbInstanceArn?: string | undefined;

  /**
   * <p>The ARN of the DB cluster.</p>
   * @public
   */
  RdsDbClusterArn?: string | undefined;

  /**
   * <p>The ARN of the RDS proxy.</p>
   * @public
   */
  RdsDbProxyArn?: string | undefined;

  /**
   * <p>The RDS endpoint.</p>
   * @public
   */
  RdsEndpoint?: string | undefined;

  /**
   * <p>The IDs of the subnets. You can specify only one subnet per Availability Zone.</p>
   * @public
   */
  SubnetIds?: string[] | undefined;
}

/**
 * <p>
 *          Verified Access provides server side encryption by default to data at rest using Amazon Web Services-owned KMS keys. You also have the option of using customer managed KMS keys, which can be specified using the options below.
 *       </p>
 * @public
 */
export interface VerifiedAccessSseSpecificationRequest {
  /**
   * <p>
   *          Enable or disable the use of customer managed KMS keys for server side encryption.
   *       </p>
   *          <p>Valid values: <code>True</code> | <code>False</code>
   *          </p>
   * @public
   */
  CustomerManagedKeyEnabled?: boolean | undefined;

  /**
   * <p>
   *          The ARN of the KMS key.
   *       </p>
   * @public
   */
  KmsKeyArn?: string | undefined;
}

/**
 * @public
 */
export interface CreateVerifiedAccessEndpointRequest {
  /**
   * <p>The ID of the Verified Access group to associate the endpoint with.</p>
   * @public
   */
  VerifiedAccessGroupId: string | undefined;

  /**
   * <p>The type of Verified Access endpoint to create.</p>
   * @public
   */
  EndpointType: VerifiedAccessEndpointType | undefined;

  /**
   * <p>The type of attachment.</p>
   * @public
   */
  AttachmentType: VerifiedAccessEndpointAttachmentType | undefined;

  /**
   * <p>The ARN of the public TLS/SSL certificate in Amazon Web Services Certificate Manager to associate with the endpoint.
   *          The CN in the certificate must match the DNS name your end users will use to reach your
   *          application.</p>
   * @public
   */
  DomainCertificateArn?: string | undefined;

  /**
   * <p>The DNS name for users to reach your application.</p>
   * @public
   */
  ApplicationDomain?: string | undefined;

  /**
   * <p>A custom identifier that is prepended to the DNS name that is generated for the
   *          endpoint.</p>
   * @public
   */
  EndpointDomainPrefix?: string | undefined;

  /**
   * <p>The IDs of the security groups to associate with the Verified Access endpoint. Required if <code>AttachmentType</code> is set to <code>vpc</code>.</p>
   * @public
   */
  SecurityGroupIds?: string[] | undefined;

  /**
   * <p>The load balancer details. This parameter is required if the endpoint type is
   *             <code>load-balancer</code>.</p>
   * @public
   */
  LoadBalancerOptions?: CreateVerifiedAccessEndpointLoadBalancerOptions | undefined;

  /**
   * <p>The network interface details. This parameter is required if the endpoint type is
   *             <code>network-interface</code>.</p>
   * @public
   */
  NetworkInterfaceOptions?: CreateVerifiedAccessEndpointEniOptions | undefined;

  /**
   * <p>A description for the Verified Access endpoint.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The Verified Access policy document.</p>
   * @public
   */
  PolicyDocument?: string | undefined;

  /**
   * <p>The tags to assign to the Verified Access endpoint.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * <p>A unique, case-sensitive token that you provide to ensure idempotency of your
   *             modification request. For more information, see <a href="https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html">Ensuring idempotency</a>.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request,
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>The options for server side encryption.</p>
   * @public
   */
  SseSpecification?: VerifiedAccessSseSpecificationRequest | undefined;

  /**
   * <p>The RDS details. This parameter is required if the endpoint type is <code>rds</code>.</p>
   * @public
   */
  RdsOptions?: CreateVerifiedAccessEndpointRdsOptions | undefined;

  /**
   * <p>The CIDR options. This parameter is required if the endpoint type is <code>cidr</code>.</p>
   * @public
   */
  CidrOptions?: CreateVerifiedAccessEndpointCidrOptions | undefined;
}

/**
 * <p>Describes a port range.</p>
 * @public
 */
export interface VerifiedAccessEndpointPortRange {
  /**
   * <p>The start of the port range.</p>
   * @public
   */
  FromPort?: number | undefined;

  /**
   * <p>The end of the port range.</p>
   * @public
   */
  ToPort?: number | undefined;
}

/**
 * <p>Describes the CIDR options for a Verified Access endpoint.</p>
 * @public
 */
export interface VerifiedAccessEndpointCidrOptions {
  /**
   * <p>The CIDR.</p>
   * @public
   */
  Cidr?: string | undefined;

  /**
   * <p>The port ranges.</p>
   * @public
   */
  PortRanges?: VerifiedAccessEndpointPortRange[] | undefined;

  /**
   * <p>The protocol.</p>
   * @public
   */
  Protocol?: VerifiedAccessEndpointProtocol | undefined;

  /**
   * <p>The IDs of the subnets.</p>
   * @public
   */
  SubnetIds?: string[] | undefined;
}

/**
 * <p>Describes a load balancer when creating an Amazon Web Services Verified Access endpoint using the
 *             <code>load-balancer</code> type.</p>
 * @public
 */
export interface VerifiedAccessEndpointLoadBalancerOptions {
  /**
   * <p>The IP protocol.</p>
   * @public
   */
  Protocol?: VerifiedAccessEndpointProtocol | undefined;

  /**
   * <p>The IP port number.</p>
   * @public
   */
  Port?: number | undefined;

  /**
   * <p>The ARN of the load balancer.</p>
   * @public
   */
  LoadBalancerArn?: string | undefined;

  /**
   * <p>The IDs of the subnets.</p>
   * @public
   */
  SubnetIds?: string[] | undefined;

  /**
   * <p>The port ranges.</p>
   * @public
   */
  PortRanges?: VerifiedAccessEndpointPortRange[] | undefined;
}

/**
 * <p>Options for a network-interface type endpoint.</p>
 * @public
 */
export interface VerifiedAccessEndpointEniOptions {
  /**
   * <p>The ID of the network interface.</p>
   * @public
   */
  NetworkInterfaceId?: string | undefined;

  /**
   * <p>The IP protocol.</p>
   * @public
   */
  Protocol?: VerifiedAccessEndpointProtocol | undefined;

  /**
   * <p>The IP port number.</p>
   * @public
   */
  Port?: number | undefined;

  /**
   * <p>The port ranges.</p>
   * @public
   */
  PortRanges?: VerifiedAccessEndpointPortRange[] | undefined;
}

/**
 * <p>Describes the RDS options for a Verified Access endpoint.</p>
 * @public
 */
export interface VerifiedAccessEndpointRdsOptions {
  /**
   * <p>The protocol.</p>
   * @public
   */
  Protocol?: VerifiedAccessEndpointProtocol | undefined;

  /**
   * <p>The port.</p>
   * @public
   */
  Port?: number | undefined;

  /**
   * <p>The ARN of the RDS instance.</p>
   * @public
   */
  RdsDbInstanceArn?: string | undefined;

  /**
   * <p>The ARN of the DB cluster.</p>
   * @public
   */
  RdsDbClusterArn?: string | undefined;

  /**
   * <p>The ARN of the RDS proxy.</p>
   * @public
   */
  RdsDbProxyArn?: string | undefined;

  /**
   * <p>The RDS endpoint.</p>
   * @public
   */
  RdsEndpoint?: string | undefined;

  /**
   * <p>The IDs of the subnets.</p>
   * @public
   */
  SubnetIds?: string[] | undefined;
}

/**
 * <p>Describes the status of a Verified Access endpoint.</p>
 * @public
 */
export interface VerifiedAccessEndpointStatus {
  /**
   * <p>The status code of the Verified Access endpoint.</p>
   * @public
   */
  Code?: VerifiedAccessEndpointStatusCode | undefined;

  /**
   * <p>The status message of the Verified Access endpoint.</p>
   * @public
   */
  Message?: string | undefined;
}

/**
 * <p>An Amazon Web Services Verified Access endpoint specifies the application that Amazon Web Services Verified Access provides access to. It must be
 *          attached to an Amazon Web Services Verified Access group. An Amazon Web Services Verified Access endpoint must also have an attached access policy
 *          before you attached it to a group.</p>
 * @public
 */
export interface VerifiedAccessEndpoint {
  /**
   * <p>The ID of the Amazon Web Services Verified Access instance.</p>
   * @public
   */
  VerifiedAccessInstanceId?: string | undefined;

  /**
   * <p>The ID of the Amazon Web Services Verified Access group.</p>
   * @public
   */
  VerifiedAccessGroupId?: string | undefined;

  /**
   * <p>The ID of the Amazon Web Services Verified Access endpoint.</p>
   * @public
   */
  VerifiedAccessEndpointId?: string | undefined;

  /**
   * <p>The DNS name for users to reach your application.</p>
   * @public
   */
  ApplicationDomain?: string | undefined;

  /**
   * <p>The type of Amazon Web Services Verified Access endpoint. Incoming application requests will be sent to an IP
   *          address, load balancer or a network interface depending on the endpoint type
   *          specified.</p>
   * @public
   */
  EndpointType?: VerifiedAccessEndpointType | undefined;

  /**
   * <p>The type of attachment used to provide connectivity between the Amazon Web Services Verified Access endpoint and the
   *          application.</p>
   * @public
   */
  AttachmentType?: VerifiedAccessEndpointAttachmentType | undefined;

  /**
   * <p>The ARN of a public TLS/SSL certificate imported into or created with ACM.</p>
   * @public
   */
  DomainCertificateArn?: string | undefined;

  /**
   * <p>A DNS name that is generated for the endpoint.</p>
   * @public
   */
  EndpointDomain?: string | undefined;

  /**
   * <p>Returned if endpoint has a device trust provider attached.</p>
   * @public
   */
  DeviceValidationDomain?: string | undefined;

  /**
   * <p>The IDs of the security groups for the endpoint.</p>
   * @public
   */
  SecurityGroupIds?: string[] | undefined;

  /**
   * <p>The load balancer details if creating the Amazon Web Services Verified Access endpoint as
   *          <code>load-balancer</code>type.</p>
   * @public
   */
  LoadBalancerOptions?: VerifiedAccessEndpointLoadBalancerOptions | undefined;

  /**
   * <p>The options for network-interface type endpoint.</p>
   * @public
   */
  NetworkInterfaceOptions?: VerifiedAccessEndpointEniOptions | undefined;

  /**
   * <p>The endpoint status.</p>
   * @public
   */
  Status?: VerifiedAccessEndpointStatus | undefined;

  /**
   * <p>A description for the Amazon Web Services Verified Access endpoint.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The creation time.</p>
   * @public
   */
  CreationTime?: string | undefined;

  /**
   * <p>The last updated time.</p>
   * @public
   */
  LastUpdatedTime?: string | undefined;

  /**
   * <p>The deletion time.</p>
   * @public
   */
  DeletionTime?: string | undefined;

  /**
   * <p>The tags.</p>
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * <p>The options in use for server side encryption.</p>
   * @public
   */
  SseSpecification?: VerifiedAccessSseSpecificationResponse | undefined;

  /**
   * <p>The options for an RDS endpoint.</p>
   * @public
   */
  RdsOptions?: VerifiedAccessEndpointRdsOptions | undefined;

  /**
   * <p>The options for a CIDR endpoint.</p>
   * @public
   */
  CidrOptions?: VerifiedAccessEndpointCidrOptions | undefined;
}

/**
 * @public
 */
export interface CreateVerifiedAccessEndpointResult {
  /**
   * <p>Details about the Verified Access endpoint.</p>
   * @public
   */
  VerifiedAccessEndpoint?: VerifiedAccessEndpoint | undefined;
}

/**
 * @public
 */
export interface CreateVerifiedAccessGroupRequest {
  /**
   * <p>The ID of the Verified Access instance.</p>
   * @public
   */
  VerifiedAccessInstanceId: string | undefined;

  /**
   * <p>A description for the Verified Access group.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The Verified Access policy document.</p>
   * @public
   */
  PolicyDocument?: string | undefined;

  /**
   * <p>The tags to assign to the Verified Access group.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * <p>A unique, case-sensitive token that you provide to ensure idempotency of your
   *             modification request. For more information, see <a href="https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html">Ensuring idempotency</a>.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request,
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>The options for server side encryption.</p>
   * @public
   */
  SseSpecification?: VerifiedAccessSseSpecificationRequest | undefined;
}

/**
 * <p>Describes a Verified Access group.</p>
 * @public
 */
export interface VerifiedAccessGroup {
  /**
   * <p>The ID of the Verified Access group.</p>
   * @public
   */
  VerifiedAccessGroupId?: string | undefined;

  /**
   * <p>The ID of the Amazon Web Services Verified Access instance.</p>
   * @public
   */
  VerifiedAccessInstanceId?: string | undefined;

  /**
   * <p>A description for the Amazon Web Services Verified Access group.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The Amazon Web Services account number that owns the group.</p>
   * @public
   */
  Owner?: string | undefined;

  /**
   * <p>The ARN of the Verified Access group.</p>
   * @public
   */
  VerifiedAccessGroupArn?: string | undefined;

  /**
   * <p>The creation time.</p>
   * @public
   */
  CreationTime?: string | undefined;

  /**
   * <p>The last updated time.</p>
   * @public
   */
  LastUpdatedTime?: string | undefined;

  /**
   * <p>The deletion time.</p>
   * @public
   */
  DeletionTime?: string | undefined;

  /**
   * <p>The tags.</p>
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * <p>The options in use for server side encryption.</p>
   * @public
   */
  SseSpecification?: VerifiedAccessSseSpecificationResponse | undefined;
}

/**
 * @public
 */
export interface CreateVerifiedAccessGroupResult {
  /**
   * <p>Details about the Verified Access group.</p>
   * @public
   */
  VerifiedAccessGroup?: VerifiedAccessGroup | undefined;
}

/**
 * @public
 */
export interface CreateVerifiedAccessInstanceRequest {
  /**
   * <p>A description for the Verified Access instance.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The tags to assign to the Verified Access instance.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * <p>A unique, case-sensitive token that you provide to ensure idempotency of your
   *             modification request. For more information, see <a href="https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html">Ensuring idempotency</a>.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request,
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>Enable or disable support for Federal Information Processing Standards (FIPS) on the instance.</p>
   * @public
   */
  FIPSEnabled?: boolean | undefined;

  /**
   * <p>The custom subdomain.</p>
   * @public
   */
  CidrEndpointsCustomSubDomain?: string | undefined;
}

/**
 * @public
 */
export interface CreateVerifiedAccessInstanceResult {
  /**
   * <p>Details about the Verified Access instance.</p>
   * @public
   */
  VerifiedAccessInstance?: VerifiedAccessInstance | undefined;
}

/**
 * <p>Describes the options when creating an Amazon Web Services Verified Access trust provider using the
 *             <code>device</code> type.</p>
 * @public
 */
export interface CreateVerifiedAccessTrustProviderDeviceOptions {
  /**
   * <p>The ID of the tenant application with the device-identity provider.</p>
   * @public
   */
  TenantId?: string | undefined;

  /**
   * <p>
   *          The URL Amazon Web Services Verified Access will use to verify the authenticity of the device tokens.
   *       </p>
   * @public
   */
  PublicSigningKeyUrl?: string | undefined;
}

/**
 * <p>Describes the OpenID Connect (OIDC) options.</p>
 * @public
 */
export interface CreateVerifiedAccessNativeApplicationOidcOptions {
  /**
   * <p>The public signing key endpoint.</p>
   * @public
   */
  PublicSigningKeyEndpoint?: string | undefined;

  /**
   * <p>The OIDC issuer identifier of the IdP.</p>
   * @public
   */
  Issuer?: string | undefined;

  /**
   * <p>The authorization endpoint of the IdP.</p>
   * @public
   */
  AuthorizationEndpoint?: string | undefined;

  /**
   * <p>The token endpoint of the IdP.</p>
   * @public
   */
  TokenEndpoint?: string | undefined;

  /**
   * <p>The user info endpoint of the IdP.</p>
   * @public
   */
  UserInfoEndpoint?: string | undefined;

  /**
   * <p>The OAuth 2.0 client identifier.</p>
   * @public
   */
  ClientId?: string | undefined;

  /**
   * <p>The OAuth 2.0 client secret.</p>
   * @public
   */
  ClientSecret?: string | undefined;

  /**
   * <p>The set of user claims to be requested from the IdP.</p>
   * @public
   */
  Scope?: string | undefined;
}

/**
 * <p>Describes the options when creating an Amazon Web Services Verified Access trust provider using the <code>user</code>
 *          type.</p>
 * @public
 */
export interface CreateVerifiedAccessTrustProviderOidcOptions {
  /**
   * <p>The OIDC issuer.</p>
   * @public
   */
  Issuer?: string | undefined;

  /**
   * <p>The OIDC authorization endpoint.</p>
   * @public
   */
  AuthorizationEndpoint?: string | undefined;

  /**
   * <p>The OIDC token endpoint.</p>
   * @public
   */
  TokenEndpoint?: string | undefined;

  /**
   * <p>The OIDC user info endpoint.</p>
   * @public
   */
  UserInfoEndpoint?: string | undefined;

  /**
   * <p>The client identifier.</p>
   * @public
   */
  ClientId?: string | undefined;

  /**
   * <p>The client secret.</p>
   * @public
   */
  ClientSecret?: string | undefined;

  /**
   * <p>OpenID Connect (OIDC) scopes are used by an application during authentication to authorize access to a user's details. Each scope returns a specific set of user attributes.</p>
   * @public
   */
  Scope?: string | undefined;
}

/**
 * @public
 */
export interface CreateVerifiedAccessTrustProviderRequest {
  /**
   * <p>The type of trust provider.</p>
   * @public
   */
  TrustProviderType: TrustProviderType | undefined;

  /**
   * <p>The type of user-based trust provider. This parameter is required when the provider type
   *          is <code>user</code>.</p>
   * @public
   */
  UserTrustProviderType?: UserTrustProviderType | undefined;

  /**
   * <p>The type of device-based trust provider. This parameter is required when the provider
   *          type is <code>device</code>.</p>
   * @public
   */
  DeviceTrustProviderType?: DeviceTrustProviderType | undefined;

  /**
   * <p>The options for a OpenID Connect-compatible user-identity trust provider. This parameter
   *          is required when the provider type is <code>user</code>.</p>
   * @public
   */
  OidcOptions?: CreateVerifiedAccessTrustProviderOidcOptions | undefined;

  /**
   * <p>The options for a device-based trust provider. This parameter is required when the
   *          provider type is <code>device</code>.</p>
   * @public
   */
  DeviceOptions?: CreateVerifiedAccessTrustProviderDeviceOptions | undefined;

  /**
   * <p>The identifier to be used when working with policy rules.</p>
   * @public
   */
  PolicyReferenceName: string | undefined;

  /**
   * <p>A description for the Verified Access trust provider.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The tags to assign to the Verified Access trust provider.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * <p>A unique, case-sensitive token that you provide to ensure idempotency of your
   *             modification request. For more information, see <a href="https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html">Ensuring idempotency</a>.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request,
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>The options for server side encryption.</p>
   * @public
   */
  SseSpecification?: VerifiedAccessSseSpecificationRequest | undefined;

  /**
   * <p>The OpenID Connect (OIDC) options.</p>
   * @public
   */
  NativeApplicationOidcOptions?: CreateVerifiedAccessNativeApplicationOidcOptions | undefined;
}

/**
 * @public
 */
export interface CreateVerifiedAccessTrustProviderResult {
  /**
   * <p>Details about the Verified Access trust provider.</p>
   * @public
   */
  VerifiedAccessTrustProvider?: VerifiedAccessTrustProvider | undefined;
}

/**
 * @public
 */
export interface CreateVirtualEdgeNetworkGatewayRequest {
  /**
   * <p>Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. For more information, see <a href="https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html">Ensure Idempotency</a>.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request, and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>. Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>The ID of the secondary network in which to create the virtual edge network gateway.</p>
   * @public
   */
  SecondaryNetworkId: string | undefined;

  /**
   * <p>The tags to assign to the virtual edge network gateway.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;
}

/**
 * <p>Describes a virtual edge network gateway.</p>
 * @public
 */
export interface VirtualEdgeNetworkGateway {
  /**
   * <p>The ID of the virtual edge network gateway.</p>
   * @public
   */
  VirtualEdgeNetworkGatewayId?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the virtual edge network gateway.</p>
   * @public
   */
  VirtualEdgeNetworkGatewayArn?: string | undefined;

  /**
   * <p>The ID of the Amazon Web Services account that owns the virtual edge network gateway.</p>
   * @public
   */
  OwnerId?: string | undefined;

  /**
   * <p>The ID of the secondary network that contains the virtual edge network gateway.</p>
   * @public
   */
  SecondaryNetworkId?: string | undefined;

  /**
   * <p>The ID of the Availability Zone of the virtual edge network gateway.</p>
   * @public
   */
  AvailabilityZoneId?: string | undefined;

  /**
   * <p>The Availability Zone of the virtual edge network gateway.</p>
   * @public
   */
  AvailabilityZone?: string | undefined;

  /**
   * <p>The state of the virtual edge network gateway.</p>
   * @public
   */
  State?: VirtualEdgeNetworkGatewayState | undefined;

  /**
   * <p>The reason for the current state of the virtual edge network gateway.</p>
   * @public
   */
  StateReason?: string | undefined;

  /**
   * <p>The tags assigned to the virtual edge network gateway.</p>
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateVirtualEdgeNetworkGatewayResult {
  /**
   * <p>Information about the virtual edge network gateway.</p>
   * @public
   */
  VirtualEdgeNetworkGateway?: VirtualEdgeNetworkGateway | undefined;

  /**
   * <p>Unique, case-sensitive identifier to ensure the idempotency of the request. Only returned if a client token was provided in the request.</p>
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface CreateVirtualEdgeNetworkGatewayAllowedAdvertisementRequest {
  /**
   * <p>The ID of the virtual edge network gateway.</p>
   * @public
   */
  VirtualEdgeNetworkGatewayId: string | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request, and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>. Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>The ID of the IPAM pool that manages the CIDR block to advertise. If you specify <code>IpamPoolId</code>, you must also specify <code>Ipv4CidrBlock</code> or <code>Ipv6CidrBlock</code>.</p>
   * @public
   */
  IpamPoolId?: string | undefined;

  /**
   * <p>The IPv4 CIDR block that the virtual edge network gateway is allowed to advertise. The CIDR block must be within a CIDR provisioned to the IPAM pool that you specify in <code>IpamPoolId</code>, and its prefix length must be /24 or shorter. The CIDR block must not overlap with an existing allowed advertisement from the same IPAM pool in the same Availability Zone.</p>
   * @public
   */
  Ipv4CidrBlock?: string | undefined;

  /**
   * <p>The netmask length of the IPv4 CIDR block for Amazon to allocate. Valid values are from 28 to 30. You can't specify <code>Ipv4NetmaskLength</code> with <code>IpamPoolId</code> or a CIDR block. When you specify a netmask length, the only supported type is <code>internet</code>.</p>
   * @public
   */
  Ipv4NetmaskLength?: number | undefined;

  /**
   * <p>The IPv6 CIDR block that the virtual edge network gateway is allowed to advertise. The CIDR block must be within a CIDR provisioned to the IPAM pool that you specify in <code>IpamPoolId</code>, and its prefix length must be /48 or shorter. The CIDR block must not overlap with an existing allowed advertisement from the same IPAM pool in the same Availability Zone.</p>
   * @public
   */
  Ipv6CidrBlock?: string | undefined;

  /**
   * <p>The netmask length of the IPv6 CIDR block for Amazon to allocate. Valid values are from 52 to 64. You can't specify <code>Ipv6NetmaskLength</code> with <code>IpamPoolId</code> or a CIDR block. When you specify a netmask length, the only supported type is <code>internet</code>.</p>
   * @public
   */
  Ipv6NetmaskLength?: number | undefined;

  /**
   * <p>The locations where the CIDR block can be advertised. <code>internet</code> also includes <code>aws-global-network</code>, so you can't specify both.</p>
   *          <p>If you specify a netmask length instead of an IPAM pool and CIDR block, the only supported type is <code>internet</code>. The type defaults to <code>internet</code> if you omit this parameter. Otherwise, you must specify at least one type.</p>
   * @public
   */
  Types?: VirtualEdgeNetworkGatewayAllowedAdvertisementType[] | undefined;
}

/**
 * <p>Describes an allowed advertisement for a virtual edge network gateway.</p>
 * @public
 */
export interface VirtualEdgeNetworkGatewayAllowedAdvertisement {
  /**
   * <p>The ID of the virtual edge network gateway.</p>
   * @public
   */
  VirtualEdgeNetworkGatewayId?: string | undefined;

  /**
   * <p>The ID of the IPAM pool that manages the CIDR block.</p>
   * @public
   */
  IpamPoolId?: string | undefined;

  /**
   * <p>The IPv4 CIDR block that the virtual edge network gateway is allowed to advertise.</p>
   * @public
   */
  Ipv4CidrBlock?: string | undefined;

  /**
   * <p>The IPv6 CIDR block that the virtual edge network gateway is allowed to advertise.</p>
   * @public
   */
  Ipv6CidrBlock?: string | undefined;

  /**
   * <p>The ID of the Amazon Web Services account that owns the allowed advertisement.</p>
   * @public
   */
  OwnerId?: string | undefined;

  /**
   * <p>The state of the allowed advertisement.</p>
   * @public
   */
  State?: VirtualEdgeNetworkGatewayAllowedAdvertisementState | undefined;

  /**
   * <p>The reason for the current state of the allowed advertisement.</p>
   * @public
   */
  StateReason?: string | undefined;

  /**
   * <p>The locations where the CIDR block can be advertised.</p>
   * @public
   */
  Types?: VirtualEdgeNetworkGatewayAllowedAdvertisementType[] | undefined;
}

/**
 * @public
 */
export interface CreateVirtualEdgeNetworkGatewayAllowedAdvertisementResult {
  /**
   * <p>Information about the allowed advertisement.</p>
   * @public
   */
  VirtualEdgeNetworkGatewayAllowedAdvertisement?: VirtualEdgeNetworkGatewayAllowedAdvertisement | undefined;
}

/**
 * <p>Describes a target of a virtual edge network gateway route.</p>
 * @public
 */
export interface VirtualEdgeNetworkGatewayRouteTargetRequest {
  /**
   * <p>The ID of the secondary subnet.</p>
   * @public
   */
  SecondarySubnetId?: string | undefined;

  /**
   * <p>The ID of the secondary interface.</p>
   * @public
   */
  SecondaryInterfaceId?: string | undefined;

  /**
   * <p>The IPv4 address of the target.</p>
   * @public
   */
  Ipv4Address?: string | undefined;

  /**
   * <p>The IPv6 address of the target.</p>
   * @public
   */
  Ipv6Address?: string | undefined;

  /**
   * <p>The weight of the target. A weight of 1 sends traffic to the target. A weight of 0 stops sending traffic to the target. The default is 1.</p>
   * @public
   */
  Weight?: number | undefined;
}

/**
 * <p>Describes a static route to create in a virtual edge network gateway route table.</p>
 * @public
 */
export interface VirtualEdgeNetworkGatewayRouteRequest {
  /**
   * <p>The IPv4 CIDR block used for the destination match. You must specify either <code>Ipv4DestinationCidrBlock</code> or <code>Ipv6DestinationCidrBlock</code>, but not both, and it must match the address family of the route table.</p>
   * @public
   */
  Ipv4DestinationCidrBlock?: string | undefined;

  /**
   * <p>The IPv6 CIDR block used for the destination match. You must specify either <code>Ipv4DestinationCidrBlock</code> or <code>Ipv6DestinationCidrBlock</code>, but not both, and it must match the address family of the route table.</p>
   * @public
   */
  Ipv6DestinationCidrBlock?: string | undefined;

  /**
   * <p>The type of target for the route, which determines where the gateway forwards matching traffic. Valid values:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>blackhole</code> – Drops matching traffic.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>internet</code> – Forwards matching traffic to the internet.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>subnet</code> – Forwards matching traffic to a secondary subnet.</p>
   *             </li>
   *          </ul>
   * @public
   */
  TargetType?: VirtualEdgeNetworkGatewayRouteTargetType | undefined;

  /**
   * <p>The targets of the route. For the target type <code>subnet</code>, you must specify at least one target. For the target types <code>blackhole</code> and <code>internet</code>, you can't specify targets.</p>
   * @public
   */
  Targets?: VirtualEdgeNetworkGatewayRouteTargetRequest[] | undefined;

  /**
   * <p>The reachability scopes of the route, which determine where the route is advertised. You can specify reachability scopes only for routes with the target type <code>subnet</code>. If you don't specify a reachability scope, the route isn't advertised.</p>
   * @public
   */
  ReachabilityScopes?: VirtualEdgeNetworkGatewayRouteReachabilityScope[] | undefined;

  /**
   * <p>The route preference. The gateway uses the most specific route that matches a destination. When routes for the same destination conflict, the route with the lowest route preference takes precedence. Valid values are from 0 to 255. The default is 1.</p>
   * @public
   */
  RoutePreference?: number | undefined;
}

/**
 * @public
 */
export interface CreateVirtualEdgeNetworkGatewayRoutesRequest {
  /**
   * <p>The ID of the virtual edge network gateway route table.</p>
   * @public
   */
  VirtualEdgeNetworkGatewayRouteTableId: string | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request, and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>. Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>The routes to create.</p>
   * @public
   */
  Routes: VirtualEdgeNetworkGatewayRouteRequest[] | undefined;
}

/**
 * <p>Describes a target of a virtual edge network gateway route.</p>
 * @public
 */
export interface VirtualEdgeNetworkGatewayRouteTarget {
  /**
   * <p>The ID of the secondary subnet.</p>
   * @public
   */
  SecondarySubnetId?: string | undefined;

  /**
   * <p>The ID of the secondary interface.</p>
   * @public
   */
  SecondaryInterfaceId?: string | undefined;

  /**
   * <p>The IPv4 address of the target.</p>
   * @public
   */
  Ipv4Address?: string | undefined;

  /**
   * <p>The IPv6 address of the target.</p>
   * @public
   */
  Ipv6Address?: string | undefined;

  /**
   * <p>The weight of the target.</p>
   * @public
   */
  Weight?: number | undefined;
}

/**
 * <p>Describes a static route in a virtual edge network gateway route table.</p>
 * @public
 */
export interface VirtualEdgeNetworkGatewayRoute {
  /**
   * <p>The ID of the virtual edge network gateway route table.</p>
   * @public
   */
  VirtualEdgeNetworkGatewayRouteTableId?: string | undefined;

  /**
   * <p>The IPv4 CIDR block used for the destination match.</p>
   * @public
   */
  Ipv4DestinationCidrBlock?: string | undefined;

  /**
   * <p>The IPv6 CIDR block used for the destination match.</p>
   * @public
   */
  Ipv6DestinationCidrBlock?: string | undefined;

  /**
   * <p>The type of target for the route, which determines where the gateway forwards matching traffic. Valid values:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>blackhole</code> – Drops matching traffic.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>internet</code> – Forwards matching traffic to the internet.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>subnet</code> – Forwards matching traffic to a secondary subnet.</p>
   *             </li>
   *          </ul>
   * @public
   */
  TargetType?: VirtualEdgeNetworkGatewayRouteTargetType | undefined;

  /**
   * <p>The targets that the route forwards traffic to. A target is one of the following:</p>
   *          <ul>
   *             <li>
   *                <p>A blackhole, which drops the traffic.</p>
   *             </li>
   *             <li>
   *                <p>An IP address.</p>
   *             </li>
   *             <li>
   *                <p>A secondary subnet.</p>
   *             </li>
   *             <li>
   *                <p>The internet.</p>
   *             </li>
   *          </ul>
   * @public
   */
  Targets?: VirtualEdgeNetworkGatewayRouteTarget[] | undefined;

  /**
   * <p>The reachability scopes of the route, which determine where the route is advertised.</p>
   * @public
   */
  ReachabilityScopes?: VirtualEdgeNetworkGatewayRouteReachabilityScope[] | undefined;

  /**
   * <p>The route preference. The gateway uses the most specific route that matches a destination. When routes for the same destination conflict, the route with the lowest route preference takes precedence. The default is 1 for static routes and 100 for routes learned from route server peers.</p>
   * @public
   */
  RoutePreference?: number | undefined;

  /**
   * <p>The maximum transmission unit (MTU), in bytes, for the route. The MTU is 1500 for routes with the target type <code>internet</code>, and 8500 for other routes.</p>
   * @public
   */
  Mtu?: number | undefined;

  /**
   * <p>The ID of the Amazon Web Services account that owns the route.</p>
   * @public
   */
  OwnerId?: string | undefined;
}

/**
 * @public
 */
export interface CreateVirtualEdgeNetworkGatewayRoutesResult {
  /**
   * <p>Information about the routes that were created.</p>
   * @public
   */
  VirtualEdgeNetworkGatewayRoutes?: VirtualEdgeNetworkGatewayRoute[] | undefined;
}

/**
 * @public
 */
export interface CreateVirtualEdgeNetworkGatewayRouteTableRequest {
  /**
   * <p>Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. For more information, see <a href="https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html">Ensure Idempotency</a>.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>The ID of the virtual edge network gateway in which to create the route table.</p>
   * @public
   */
  VirtualEdgeNetworkGatewayId: string | undefined;

  /**
   * <p>The address family of the route table.</p>
   * @public
   */
  AddressType?: VirtualEdgeNetworkGatewayRouteTableAddressType | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request, and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>. Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>The tags to assign to the virtual edge network gateway route table.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;
}

/**
 * <p>Describes a virtual edge network gateway route table.</p>
 * @public
 */
export interface VirtualEdgeNetworkGatewayRouteTable {
  /**
   * <p>The ID of the route table.</p>
   * @public
   */
  VirtualEdgeNetworkGatewayRouteTableId?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the route table.</p>
   * @public
   */
  VirtualEdgeNetworkGatewayRouteTableArn?: string | undefined;

  /**
   * <p>The ID of the virtual edge network gateway that contains the route table.</p>
   * @public
   */
  VirtualEdgeNetworkGatewayId?: string | undefined;

  /**
   * <p>The ID of the Amazon Web Services account that owns the route table.</p>
   * @public
   */
  OwnerId?: string | undefined;

  /**
   * <p>The address family of the route table.</p>
   * @public
   */
  AddressType?: VirtualEdgeNetworkGatewayRouteTableAddressType | undefined;

  /**
   * <p>The ID of the Availability Zone of the route table.</p>
   * @public
   */
  AvailabilityZoneId?: string | undefined;

  /**
   * <p>The Availability Zone of the route table.</p>
   * @public
   */
  AvailabilityZone?: string | undefined;

  /**
   * <p>The state of the route table.</p>
   * @public
   */
  State?: VirtualEdgeNetworkGatewayRouteTableState | undefined;

  /**
   * <p>The reason for the current state of the route table.</p>
   * @public
   */
  StateReason?: string | undefined;

  /**
   * <p>The tags assigned to the route table.</p>
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateVirtualEdgeNetworkGatewayRouteTableResult {
  /**
   * <p>Information about the virtual edge network gateway route table.</p>
   * @public
   */
  VirtualEdgeNetworkGatewayRouteTable?: VirtualEdgeNetworkGatewayRouteTable | undefined;

  /**
   * <p>Unique, case-sensitive identifier to ensure the idempotency of the request. Only returned if a client token was provided in the request.</p>
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * <p>Describes a route filter for a virtual edge network gateway route table association.</p>
 * @public
 */
export interface VirtualEdgeNetworkGatewayRouteTableAssociationRouteFilterRequest {
  /**
   * <p>The maximum prefix length of routes that route server peers can advertise. Routes that are more specific are filtered out of the forwarding information base (FIB). For IPv4 route tables, the value must be between 12 and 28. For IPv6 route tables, the value must be between 44 and 64. If you don't specify a value, no maximum prefix length applies.</p>
   * @public
   */
  MaxPrefixLength?: number | undefined;
}

/**
 * <p>Describes the BGP options for routes advertised by route server peers in the associated secondary subnet.</p>
 * @public
 */
export interface VirtualEdgeNetworkGatewayRouteTableAssociationBgpOptionsRequest {
  /**
   * <p>Indicates whether to propagate routes that route server peers advertise to the forwarding information base (FIB). If <code>false</code>, route server peers can establish BGP sessions and their routes are added to the routing information base (RIB), but the routes are filtered out of the FIB. The default is <code>true</code>.</p>
   * @public
   */
  RoutePropagationEnabled?: boolean | undefined;

  /**
   * <p>The route filter for routes that route server peers advertise.</p>
   * @public
   */
  RouteFilter?: VirtualEdgeNetworkGatewayRouteTableAssociationRouteFilterRequest | undefined;
}

/**
 * @public
 */
export interface CreateVirtualEdgeNetworkGatewayRouteTableAssociationRequest {
  /**
   * <p>The BGP options for routes advertised by route server peers in the secondary subnet.</p>
   * @public
   */
  BgpOptions?: VirtualEdgeNetworkGatewayRouteTableAssociationBgpOptionsRequest | undefined;

  /**
   * <p>Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. For more information, see <a href="https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html">Ensure Idempotency</a>.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>The ID of the virtual edge network gateway route table.</p>
   * @public
   */
  VirtualEdgeNetworkGatewayRouteTableId: string | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request, and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>. Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>The ID of the secondary subnet.</p>
   * @public
   */
  SecondarySubnetId: string | undefined;

  /**
   * <p>The tags to assign to the virtual edge network gateway route table association.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;
}

/**
 * <p>Describes a route filter for a virtual edge network gateway route table association.</p>
 * @public
 */
export interface VirtualEdgeNetworkGatewayRouteTableAssociationRouteFilter {
  /**
   * <p>The maximum prefix length of routes that route server peers can advertise. Routes that are more specific are filtered out of the forwarding information base (FIB).</p>
   * @public
   */
  MaxPrefixLength?: number | undefined;
}

/**
 * <p>Describes the BGP options for routes advertised by route server peers in the associated secondary subnet.</p>
 * @public
 */
export interface VirtualEdgeNetworkGatewayRouteTableAssociationBgpOptions {
  /**
   * <p>Indicates whether routes that route server peers advertise are propagated to the forwarding information base (FIB).</p>
   * @public
   */
  RoutePropagationEnabled?: boolean | undefined;

  /**
   * <p>The route filter for routes that route server peers advertise.</p>
   * @public
   */
  RouteFilter?: VirtualEdgeNetworkGatewayRouteTableAssociationRouteFilter | undefined;
}

/**
 * <p>Describes an association between a virtual edge network gateway route table and a secondary subnet.</p>
 * @public
 */
export interface VirtualEdgeNetworkGatewayRouteTableAssociation {
  /**
   * <p>The ID of the association.</p>
   * @public
   */
  VirtualEdgeNetworkGatewayRouteTableAssociationId?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the association.</p>
   * @public
   */
  VirtualEdgeNetworkGatewayRouteTableAssociationArn?: string | undefined;

  /**
   * <p>The ID of the virtual edge network gateway route table.</p>
   * @public
   */
  VirtualEdgeNetworkGatewayRouteTableId?: string | undefined;

  /**
   * <p>The ID of the secondary subnet.</p>
   * @public
   */
  SecondarySubnetId?: string | undefined;

  /**
   * <p>The ID of the Amazon Web Services account that owns the association.</p>
   * @public
   */
  OwnerId?: string | undefined;

  /**
   * <p>The ID of the Availability Zone of the association.</p>
   * @public
   */
  AvailabilityZoneId?: string | undefined;

  /**
   * <p>The Availability Zone of the association.</p>
   * @public
   */
  AvailabilityZone?: string | undefined;

  /**
   * <p>The BGP options for routes advertised by route server peers in the secondary subnet.</p>
   * @public
   */
  BgpOptions?: VirtualEdgeNetworkGatewayRouteTableAssociationBgpOptions | undefined;

  /**
   * <p>The state of the association.</p>
   * @public
   */
  State?: VirtualEdgeNetworkGatewayRouteTableAssociationState | undefined;

  /**
   * <p>The reason for the current state of the association.</p>
   * @public
   */
  StateReason?: string | undefined;

  /**
   * <p>The tags assigned to the association.</p>
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateVirtualEdgeNetworkGatewayRouteTableAssociationResult {
  /**
   * <p>Information about the virtual edge network gateway route table association.</p>
   * @public
   */
  VirtualEdgeNetworkGatewayRouteTableAssociation?: VirtualEdgeNetworkGatewayRouteTableAssociation | undefined;

  /**
   * <p>Unique, case-sensitive identifier to ensure the idempotency of the request. Only returned if a client token was provided in the request.</p>
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * <p>Describes the Bidirectional Forwarding Detection (BFD) configuration for a virtual edge network route server peer.</p>
 * @public
 */
export interface VirtualEdgeNetworkRouteServerPeerBfdConfigurationRequest {
  /**
   * <p>The minimum interval, in milliseconds, between BFD control packets. Valid values are from 100 to 30000. The default is 100.</p>
   * @public
   */
  Duration?: number | undefined;

  /**
   * <p>The number of consecutive BFD control packets that can be missed before the peer is considered unavailable. Valid values are from 3 to 10. The default is 3.</p>
   * @public
   */
  Multiplier?: number | undefined;
}

/**
 * <p>Describes the BGP options for a virtual edge network route server peer.</p>
 * @public
 */
export interface VirtualEdgeNetworkRouteServerPeerBgpOptionsRequest {
  /**
   * <p>The autonomous system number (ASN) of the peer. The ASN must be a private ASN in the range 64512-65534 or 4200000000-4294967294.</p>
   * @public
   */
  PeerAsn: number | undefined;

  /**
   * <p>The method used to detect whether the peer is available. The default is <code>bgp-keepalive</code>.</p>
   * @public
   */
  PeerLivenessDetection?: VirtualEdgeNetworkRouteServerPeerLivenessDetection | undefined;

  /**
   * <p>The BFD configuration for the peer. You can specify this only when <code>PeerLivenessDetection</code> is <code>bfd</code>.</p>
   * @public
   */
  BfdConfiguration?: VirtualEdgeNetworkRouteServerPeerBfdConfigurationRequest | undefined;
}

/**
 * @public
 */
export interface CreateVirtualEdgeNetworkRouteServerPeerRequest {
  /**
   * <p>Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. For more information, see <a href="https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html">Ensure Idempotency</a>.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>The autonomous system number (ASN) for the Amazon side of the BGP session. The ASN must be a private ASN in the range 64512-65534 or 4200000000-4294967294.</p>
   * @public
   */
  AmazonSideAsn: number | undefined;

  /**
   * <p>The BGP options for the route server peer.</p>
   * @public
   */
  BgpOptions: VirtualEdgeNetworkRouteServerPeerBgpOptionsRequest | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request, and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>. Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>The IPv4 CIDR block of the instance IP addresses that are authorized to establish BGP sessions with the route server endpoint. Specify <code>Ipv4PeerAddressRange</code> for an IPv4 secondary subnet or <code>Ipv6PeerAddressRange</code> for an IPv6 secondary subnet, but not both. The range must be within the CIDR block of the secondary subnet and must not include the subnet's reserved IP addresses. It must not overlap the peer address range of another route server peer on the same route server endpoint. Route server peers on different endpoints can use the same range, which is the expected configuration for a redundant pair.</p>
   * @public
   */
  Ipv4PeerAddressRange?: string | undefined;

  /**
   * <p>The IPv6 CIDR block of the instance IP addresses that are authorized to establish BGP sessions with the route server endpoint. Specify <code>Ipv4PeerAddressRange</code> for an IPv4 secondary subnet or <code>Ipv6PeerAddressRange</code> for an IPv6 secondary subnet, but not both. The range must be within the CIDR block of the secondary subnet and must not include the subnet's reserved IP addresses. It must not overlap the peer address range of another route server peer on the same route server endpoint. Route server peers on different endpoints can use the same range, which is the expected configuration for a redundant pair.</p>
   * @public
   */
  Ipv6PeerAddressRange?: string | undefined;

  /**
   * <p>The ID of the secondary subnet in which to create the route server peer.</p>
   * @public
   */
  SecondarySubnetId: string | undefined;

  /**
   * <p>The tags to assign to the route server peer.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * <p>The route server endpoint in the secondary subnet to peer with. Each route server peer connects to one endpoint, and each endpoint is an independent BGP speaker.</p>
   *          <p>For redundancy, create a route server peer for each endpoint, with the same peer address range, ASNs, and BGP options. If you create a peer for only one endpoint, BGP sessions to the other endpoint don't come up and you have no route server redundancy.</p>
   * @public
   */
  RouteServerEndpoint?: VirtualEdgeNetworkRouteServerPeerEndpoint | undefined;
}

/**
 * <p>Describes the Bidirectional Forwarding Detection (BFD) configuration for a virtual edge network route server peer.</p>
 * @public
 */
export interface VirtualEdgeNetworkRouteServerPeerBfdConfiguration {
  /**
   * <p>The minimum interval, in milliseconds, between BFD control packets.</p>
   * @public
   */
  Duration?: number | undefined;

  /**
   * <p>The number of consecutive BFD control packets that can be missed before the peer is considered unavailable.</p>
   * @public
   */
  Multiplier?: number | undefined;
}

/**
 * <p>Describes the BGP options for a virtual edge network route server peer.</p>
 * @public
 */
export interface VirtualEdgeNetworkRouteServerPeerBgpOptions {
  /**
   * <p>The autonomous system number (ASN) of the peer.</p>
   * @public
   */
  PeerAsn?: number | undefined;

  /**
   * <p>The method used to detect whether the peer is available.</p>
   * @public
   */
  PeerLivenessDetection?: VirtualEdgeNetworkRouteServerPeerLivenessDetection | undefined;

  /**
   * <p>The BFD configuration for the peer.</p>
   * @public
   */
  BfdConfiguration?: VirtualEdgeNetworkRouteServerPeerBfdConfiguration | undefined;
}

/**
 * <p>Describes a virtual edge network route server peer. Routes that your instances advertise over its BGP sessions are added to the routing information base (RIB) of the associated gateway route table.</p>
 * @public
 */
export interface VirtualEdgeNetworkRouteServerPeer {
  /**
   * <p>The ID of the route server peer.</p>
   * @public
   */
  VirtualEdgeNetworkRouteServerPeerId?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the route server peer.</p>
   * @public
   */
  VirtualEdgeNetworkRouteServerPeerArn?: string | undefined;

  /**
   * <p>The ID of the secondary subnet.</p>
   * @public
   */
  SecondarySubnetId?: string | undefined;

  /**
   * <p>The ID of the Amazon Web Services account that owns the route server peer.</p>
   * @public
   */
  OwnerId?: string | undefined;

  /**
   * <p>The ID of the Availability Zone of the route server peer.</p>
   * @public
   */
  AvailabilityZoneId?: string | undefined;

  /**
   * <p>The Availability Zone of the route server peer.</p>
   * @public
   */
  AvailabilityZone?: string | undefined;

  /**
   * <p>The autonomous system number (ASN) for the Amazon side of the BGP session.</p>
   * @public
   */
  AmazonSideAsn?: number | undefined;

  /**
   * <p>The IPv4 CIDR block of the instance IP addresses that are authorized to establish BGP sessions with the route server endpoint.</p>
   * @public
   */
  Ipv4PeerAddressRange?: string | undefined;

  /**
   * <p>The IPv6 CIDR block of the instance IP addresses that are authorized to establish BGP sessions with the route server endpoint.</p>
   * @public
   */
  Ipv6PeerAddressRange?: string | undefined;

  /**
   * <p>The BGP options for the route server peer.</p>
   * @public
   */
  BgpOptions?: VirtualEdgeNetworkRouteServerPeerBgpOptions | undefined;

  /**
   * <p>The state of the route server peer.</p>
   * @public
   */
  State?: VirtualEdgeNetworkRouteServerPeerState | undefined;

  /**
   * <p>The reason for the current state of the route server peer.</p>
   * @public
   */
  StateReason?: string | undefined;

  /**
   * <p>The tags assigned to the route server peer.</p>
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * <p>The route server endpoint that the route server peer connects to.</p>
   * @public
   */
  RouteServerEndpoint?: VirtualEdgeNetworkRouteServerPeerEndpoint | undefined;
}

/**
 * @public
 */
export interface CreateVirtualEdgeNetworkRouteServerPeerResult {
  /**
   * <p>Information about the route server peer.</p>
   * @public
   */
  VirtualEdgeNetworkRouteServerPeer?: VirtualEdgeNetworkRouteServerPeer | undefined;

  /**
   * <p>Unique, case-sensitive identifier to ensure the idempotency of the request. Only returned if a client token was provided in the request.</p>
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface CreateVolumeRequest {
  /**
   * <p>The name of the Availability Zone in which to create the volume. For example, <code>us-east-1a</code>.</p>
   *          <p>Either <code>AvailabilityZone</code> or <code>AvailabilityZoneId</code> must be specified,
   *       but not both.</p>
   * @public
   */
  AvailabilityZone?: string | undefined;

  /**
   * <p>The ID of the Availability Zone in which to create the volume. For example, <code>use1-az1</code>.</p>
   *          <p>Either <code>AvailabilityZone</code> or <code>AvailabilityZoneId</code> must be specified,
   *       but not both.</p>
   * @public
   */
  AvailabilityZoneId?: string | undefined;

  /**
   * <p>Indicates whether the volume should be encrypted.
   *       The effect of setting the encryption state to <code>true</code> depends on
   * the volume origin (new or from a snapshot), starting encryption state, ownership, and whether encryption by default is enabled.
   *       For more information, see <a href="https://docs.aws.amazon.com/ebs/latest/userguide/work-with-ebs-encr.html#encryption-by-default">Encryption by default</a>
   *       in the <i>Amazon EBS User Guide</i>.</p>
   *          <p>Encrypted Amazon EBS volumes must be attached to instances that support Amazon EBS encryption.
   *       For more information, see <a href="https://docs.aws.amazon.com/ebs/latest/userguide/ebs-encryption-requirements.html#ebs-encryption_supported_instances">Supported
   *         instance types</a>.</p>
   * @public
   */
  Encrypted?: boolean | undefined;

  /**
   * <p>The number of I/O operations per second (IOPS) to provision for the volume.
   *       Required for <code>io1</code>, <code>io2</code>, and <code>io2a</code> volumes. Optional for
   *       <code>gp3</code> and <code>gp3a</code> volumes. Omit for all other volume types. </p>
   *          <p>Valid ranges:</p>
   *          <ul>
   *             <li>
   *                <p>gp3: <code>3,000 </code>(<i>default</i>)<code> - 80,000</code> IOPS</p>
   *             </li>
   *             <li>
   *                <p>gp3a: <code>1,000 - 80,000</code> IOPS. Default: <code>3,000</code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>io1: <code>100 - 64,000</code> IOPS</p>
   *             </li>
   *             <li>
   *                <p>io2: <code>100 - 256,000</code> IOPS</p>
   *             </li>
   *             <li>
   *                <p>io2a: <code>100 - 256,000</code> IOPS</p>
   *             </li>
   *          </ul>
   *          <note>
   *             <p>
   *                <a href="https://docs.aws.amazon.com/ec2/latest/instancetypes/ec2-nitro-instances.html">
   * Instances built on the Nitro System</a> can support up to 256,000 IOPS. Other instances can support up to 32,000
   * IOPS.</p>
   *          </note>
   * @public
   */
  Iops?: number | undefined;

  /**
   * <p>The identifier of the KMS key to use for Amazon EBS encryption.
   *       If this parameter is not specified, your KMS key for Amazon EBS is used. If <code>KmsKeyId</code> is
   *       specified, the encrypted state must be <code>true</code>.</p>
   *          <p>You can specify the KMS key using any of the following:</p>
   *          <ul>
   *             <li>
   *                <p>Key ID. For example, 1234abcd-12ab-34cd-56ef-1234567890ab.</p>
   *             </li>
   *             <li>
   *                <p>Key alias. For example, alias/ExampleAlias.</p>
   *             </li>
   *             <li>
   *                <p>Key ARN. For example, arn:aws:kms:us-east-1:012345678910:key/1234abcd-12ab-34cd-56ef-1234567890ab.</p>
   *             </li>
   *             <li>
   *                <p>Alias ARN. For example, arn:aws:kms:us-east-1:012345678910:alias/ExampleAlias.</p>
   *             </li>
   *          </ul>
   *          <p>Amazon Web Services authenticates the KMS key asynchronously. Therefore, if you specify an ID, alias, or ARN that is not valid,
   *       the action can appear to complete, but eventually fails.</p>
   * @public
   */
  KmsKeyId?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the Outpost on which to create the volume.</p>
   *          <p>If you intend to use a volume with an instance running on an outpost, then you must
   *          create the volume on the same outpost as the instance. You can't use a volume created
   *          in an Amazon Web Services Region with an instance on an Amazon Web Services outpost, or the other way around.</p>
   * @public
   */
  OutpostArn?: string | undefined;

  /**
   * <p>The size of the volume, in GiBs. You must specify either a snapshot ID or a volume size.
   *       If you specify a snapshot, the default is the snapshot size, and you can specify a volume size
   *       that is equal to or larger than the snapshot size.</p>
   *          <p>Valid sizes:</p>
   *          <ul>
   *             <li>
   *                <p>gp2: <code>1 - 16,384</code> GiB</p>
   *             </li>
   *             <li>
   *                <p>gp3: <code>1 - 65,536</code> GiB</p>
   *             </li>
   *             <li>
   *                <p>gp3a: <code>1 - 65,536</code> GiB</p>
   *             </li>
   *             <li>
   *                <p>io1: <code>4 - 16,384</code> GiB</p>
   *             </li>
   *             <li>
   *                <p>io2: <code>4 - 65,536</code> GiB</p>
   *             </li>
   *             <li>
   *                <p>io2a: <code>4 - 65,536</code> GiB</p>
   *             </li>
   *             <li>
   *                <p>st1 and sc1: <code>125 - 16,384</code> GiB</p>
   *             </li>
   *             <li>
   *                <p>standard: <code>1 - 1024</code> GiB</p>
   *             </li>
   *          </ul>
   * @public
   */
  Size?: number | undefined;

  /**
   * <p>The snapshot from which to create the volume. You must specify either a snapshot ID or a volume size.</p>
   * @public
   */
  SnapshotId?: string | undefined;

  /**
   * <p>The volume type. This parameter can be one of the following values:</p>
   *          <ul>
   *             <li>
   *                <p>General Purpose SSD: <code>gp2</code> | <code>gp3</code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>General Purpose Adaptive SSD: <code>gp3a</code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>Provisioned IOPS SSD: <code>io1</code> | <code>io2</code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>Provisioned IOPS Adaptive SSD: <code>io2a</code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>Throughput Optimized HDD: <code>st1</code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>Cold HDD: <code>sc1</code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>Magnetic: <code>standard</code>
   *                </p>
   *             </li>
   *          </ul>
   *          <important>
   *             <p>Throughput Optimized HDD (<code>st1</code>) and Cold HDD (<code>sc1</code>) volumes can't be used as boot volumes.</p>
   *          </important>
   *          <p>For more information, see <a href="https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volume-types.html">Amazon EBS volume types</a> in the
   *       <i>Amazon EBS User Guide</i>.</p>
   *          <p>Default: <code>gp2</code>
   *          </p>
   * @public
   */
  VolumeType?: VolumeType | undefined;

  /**
   * <p>The tags to apply to the volume during creation.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * <p>Indicates whether to enable Amazon EBS Multi-Attach. If you enable Multi-Attach, you can attach the
   *       volume to up to 16 <a href="https://docs.aws.amazon.com/ec2/latest/instancetypes/ec2-nitro-instances.html">Instances built on the Nitro System</a> in the same Availability Zone. This parameter is
   *     	supported with <code>io1</code>, <code>io2</code>, and <code>io2a</code> volumes only. For more information,
   *     	see <a href="https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volumes-multi.html">
   *     		Amazon EBS Multi-Attach</a> in the <i>Amazon EBS User Guide</i>.</p>
   * @public
   */
  MultiAttachEnabled?: boolean | undefined;

  /**
   * <p>The throughput to provision for the volume, in MiB/s. Supported for <code>gp3</code>
   *       and <code>gp3a</code> volumes only. Omit for all other volume types.</p>
   *          <p>Valid Range: <code>125 - 2000</code> MiB/s</p>
   * @public
   */
  Throughput?: number | undefined;

  /**
   * <p>Unique, case-sensitive identifier that you provide to ensure the idempotency
   *       of the request. For more information, see <a href="https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html">Ensure
   *         Idempotency</a>.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>Reserved for future use.</p>
   * @public
   */
  VolumePlacement?: VolumePlacement | undefined;

  /**
   * <p>Specifies the Amazon EBS Provisioned Rate for Volume Initialization (volume initialization rate), in MiB/s, at which to download
   *       the snapshot blocks from Amazon S3 to the volume. This is also known as <i>volume
   *         initialization</i>. Specifying a volume initialization rate ensures that the volume is
   *       initialized at a predictable and consistent rate after creation.</p>
   *          <p>This parameter is supported only for volumes created from snapshots. Omit this parameter
   *       if:</p>
   *          <ul>
   *             <li>
   *                <p>You want to create the volume using fast snapshot restore. You must specify a snapshot
   *           that is enabled for fast snapshot restore. In this case, the volume is fully initialized at
   *           creation.</p>
   *                <note>
   *                   <p>If you specify a snapshot that is enabled for fast snapshot restore and a volume initialization rate,
   *             the volume will be initialized at the specified rate instead of fast snapshot restore.</p>
   *                </note>
   *             </li>
   *             <li>
   *                <p>You want to create a volume that is initialized at the default rate.</p>
   *             </li>
   *          </ul>
   *          <p>For more information, see <a href="https://docs.aws.amazon.com/ebs/latest/userguide/initalize-volume.html">
   *       Initialize Amazon EBS volumes</a> in the <i>Amazon EC2 User Guide</i>.</p>
   *          <p>Valid range: 100 - 300 MiB/s</p>
   * @public
   */
  VolumeInitializationRate?: number | undefined;

  /**
   * <p>Reserved for internal use.</p>
   * @public
   */
  Operator?: OperatorRequest | undefined;

  /**
   * <p>The Multi-Availability Zone configuration for the volume. To create a Multi-Availability Zone
   *       volume, specify the configuration type and the standby Availability Zone.</p>
   * @public
   */
  MultiAvailabilityZoneConfiguration?: MultiAvailabilityZoneVolumeConfigurationRequest | undefined;

  /**
   * <p>Specifies whether the volume reports TRIM support to the operating system when the volume is attached to an EC2 instance. Amazon EBS applies this intent only when the volume attaches to an EC2 instance, and TRIM support on the volume stays the same for the life of the attachment. To check whether an attached volume is reporting TRIM support, use <code>TrimState</code> in the attachments of the volume using <code>DescribeVolumes</code>. Volumes created from a snapshot don't inherit the source volume's setting. For more information, see <a href="https://docs.aws.amazon.com/ebs/latest/userguide/ebs-trim.html">Amazon EBS TRIM</a> in the <i>Amazon EBS User Guide</i>.</p>
   *          <p>If you omit this parameter, the default is <code>enabled</code> for <code>gp3a</code> and <code>io2a</code> volumes, and <code>disabled</code> for <code>gp2</code>, <code>gp3</code>, <code>io1</code>, <code>io2</code>, <code>sc1</code>, and <code>st1</code> volumes.</p>
   *          <p>Valid values:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>enabled</code>: The volume reports TRIM support to the operating system.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>disabled</code>: The volume does not report TRIM support to the operating system.</p>
   *             </li>
   *          </ul>
   * @public
   */
  TrimOnAttach?: TrimOnAttach | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request,
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * <p>Describes the configuration settings for VPC Encryption Control.</p>
 *          <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/vpc-encryption-controls.html">Enforce VPC encryption in transit</a> in the <i>Amazon VPC User Guide</i>.</p>
 * @public
 */
export interface VpcEncryptionControlConfiguration {
  /**
   * <p>The encryption mode for the VPC Encryption Control configuration.</p>
   * @public
   */
  Mode: VpcEncryptionControlMode | undefined;

  /**
   * <p>Specifies whether to exclude internet gateway traffic from encryption enforcement.</p>
   * @public
   */
  InternetGatewayExclusion?: VpcEncryptionControlExclusionStateInput | undefined;

  /**
   * <p>Specifies whether to exclude egress-only internet gateway traffic from encryption enforcement.</p>
   * @public
   */
  EgressOnlyInternetGatewayExclusion?: VpcEncryptionControlExclusionStateInput | undefined;

  /**
   * <p>Specifies whether to exclude NAT gateway traffic from encryption enforcement.</p>
   * @public
   */
  NatGatewayExclusion?: VpcEncryptionControlExclusionStateInput | undefined;

  /**
   * <p>Specifies whether to exclude virtual private gateway traffic from encryption enforcement.</p>
   * @public
   */
  VirtualPrivateGatewayExclusion?: VpcEncryptionControlExclusionStateInput | undefined;

  /**
   * <p>Specifies whether to exclude VPC peering connection traffic from encryption enforcement.</p>
   * @public
   */
  VpcPeeringExclusion?: VpcEncryptionControlExclusionStateInput | undefined;

  /**
   * <p>Specifies whether to exclude Lambda function traffic from encryption enforcement.</p>
   * @public
   */
  LambdaExclusion?: VpcEncryptionControlExclusionStateInput | undefined;

  /**
   * <p>Specifies whether to exclude VPC Lattice traffic from encryption enforcement.</p>
   * @public
   */
  VpcLatticeExclusion?: VpcEncryptionControlExclusionStateInput | undefined;

  /**
   * <p>Specifies whether to exclude Elastic File System traffic from encryption enforcement.</p>
   * @public
   */
  ElasticFileSystemExclusion?: VpcEncryptionControlExclusionStateInput | undefined;

  /**
   * <p>Specifies whether to exclude Amazon Web Services Global Accelerator traffic from encryption enforcement.</p>
   * @public
   */
  GlobalAcceleratorExclusion?: VpcEncryptionControlExclusionStateInput | undefined;

  /**
   * <p>Specifies whether to exclude Amazon API Gateway V2 traffic from encryption enforcement.</p>
   * @public
   */
  ApiGatewayV2Exclusion?: VpcEncryptionControlExclusionStateInput | undefined;
}

/**
 * @public
 */
export interface CreateVpcRequest {
  /**
   * <p>The IPv4 network range for the VPC, in CIDR notation. For example,
   * 		        <code>10.0.0.0/16</code>. We modify the specified CIDR block to its canonical form; for example, if you specify <code>100.68.0.18/18</code>, we modify it to <code>100.68.0.0/18</code>.</p>
   * @public
   */
  CidrBlock?: string | undefined;

  /**
   * <p>The ID of an IPv6 address pool from which to allocate the IPv6 CIDR block.</p>
   * @public
   */
  Ipv6Pool?: string | undefined;

  /**
   * <p>The IPv6 CIDR block from the IPv6 address pool. You must also specify <code>Ipv6Pool</code> in the request.</p>
   *          <p>To let Amazon choose the IPv6 CIDR block for you, omit this parameter.</p>
   * @public
   */
  Ipv6CidrBlock?: string | undefined;

  /**
   * <p>The ID of an IPv4 IPAM pool you want to use for allocating this VPC's CIDR. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/what-is-it-ipam.html">What is IPAM?</a> in the <i>Amazon VPC IPAM User Guide</i>.
   *
   *       </p>
   * @public
   */
  Ipv4IpamPoolId?: string | undefined;

  /**
   * <p>The netmask length of the IPv4 CIDR you want to allocate to this VPC from an Amazon VPC IP Address Manager (IPAM) pool. For more information about IPAM, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/what-is-it-ipam.html">What is IPAM?</a> in the <i>Amazon VPC IPAM User Guide</i>.</p>
   * @public
   */
  Ipv4NetmaskLength?: number | undefined;

  /**
   * <p>The ID of an IPv6 IPAM pool which will be used to allocate this VPC an IPv6 CIDR. IPAM is a VPC feature that you can use to automate your IP address management workflows including assigning, tracking, troubleshooting, and auditing IP addresses across Amazon Web Services Regions and accounts throughout your Amazon Web Services Organization. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/what-is-it-ipam.html">What is IPAM?</a> in the <i>Amazon VPC IPAM User Guide</i>.</p>
   * @public
   */
  Ipv6IpamPoolId?: string | undefined;

  /**
   * <p>The netmask length of the IPv6 CIDR you want to allocate to this VPC from an Amazon VPC IP Address Manager (IPAM) pool. For more information about IPAM, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/what-is-it-ipam.html">What is IPAM?</a> in the <i>Amazon VPC IPAM User Guide</i>.</p>
   * @public
   */
  Ipv6NetmaskLength?: number | undefined;

  /**
   * <p>The name of the location from which we advertise the IPV6 CIDR block. Use this parameter to limit the address to this location.</p>
   *          <p> You must set <code>AmazonProvidedIpv6CidrBlock</code> to <code>true</code> to use this parameter.</p>
   * @public
   */
  Ipv6CidrBlockNetworkBorderGroup?: string | undefined;

  /**
   * <p>Specifies the encryption control configuration to apply to the VPC during creation. VPC Encryption Control enables you to enforce encryption for all data in transit within and between VPCs to meet compliance requirements.</p>
   *          <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/vpc-encryption-controls.html">Enforce VPC encryption in transit</a> in the <i>Amazon VPC User Guide</i>.</p>
   * @public
   */
  VpcEncryptionControl?: VpcEncryptionControlConfiguration | undefined;

  /**
   * <p>The tags to assign to the VPC.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request,
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>The tenancy options for instances launched into the VPC. For <code>default</code>, instances
   *       are launched with shared tenancy by default. You can launch instances with any tenancy into a
   *       shared tenancy VPC. For <code>dedicated</code>, instances are launched as dedicated tenancy
   *       instances by default. You can only launch instances with a tenancy of <code>dedicated</code>
   *       or <code>host</code> into a dedicated tenancy VPC. </p>
   *          <p>
   *             <b>Important:</b> The <code>host</code> value cannot be used with this parameter. Use the <code>default</code> or <code>dedicated</code> values only.</p>
   *          <p>Default: <code>default</code>
   *          </p>
   * @public
   */
  InstanceTenancy?: Tenancy | undefined;

  /**
   * <p>Requests an Amazon-provided IPv6 CIDR block with a /56 prefix length for the VPC.
   *             You cannot specify the range of IP addresses, or the size of the CIDR block.</p>
   * @public
   */
  AmazonProvidedIpv6CidrBlock?: boolean | undefined;
}

/**
 * @public
 */
export interface CreateVpcResult {
  /**
   * <p>Information about the VPC.</p>
   * @public
   */
  Vpc?: Vpc | undefined;
}

/**
 * @public
 */
export interface CreateVpcBlockPublicAccessExclusionRequest {
  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request,
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>A subnet ID.</p>
   * @public
   */
  SubnetId?: string | undefined;

  /**
   * <p>A VPC ID.</p>
   * @public
   */
  VpcId?: string | undefined;

  /**
   * <p>The exclusion mode for internet gateway traffic.</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>allow-bidirectional</code>: Allow all internet traffic to and from the excluded VPCs and subnets.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>allow-egress</code>: Allow outbound internet traffic from the excluded VPCs and subnets. Block inbound internet traffic to the excluded VPCs and subnets. Only applies when VPC Block Public Access is set to Bidirectional.</p>
   *             </li>
   *          </ul>
   * @public
   */
  InternetGatewayExclusionMode: InternetGatewayExclusionMode | undefined;

  /**
   * <p>
   *             <code>tag</code> - The key/value combination of a tag assigned to the resource. Use the tag key in the filter name and the tag value as the filter value.
   *     For example, to find all resources that have a tag with the key <code>Owner</code> and the value <code>TeamA</code>, specify <code>tag:Owner</code> for the filter name and <code>TeamA</code> for the filter value.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;
}

/**
 * <p>A VPC BPA exclusion is a mode that can be applied to a single VPC or subnet that exempts it from the account’s BPA mode and will allow bidirectional or egress-only access. You can create BPA exclusions for VPCs and subnets even when BPA is not enabled on the account to ensure that there is no traffic disruption to the exclusions when VPC BPA is turned on. To learn more about VPC BPA, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/security-vpc-bpa.html">Block public access to VPCs and subnets</a> in the <i>Amazon VPC User Guide</i>.</p>
 * @public
 */
export interface VpcBlockPublicAccessExclusion {
  /**
   * <p>The ID of the exclusion.</p>
   * @public
   */
  ExclusionId?: string | undefined;

  /**
   * <p>The exclusion mode for internet gateway traffic.</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>allow-bidirectional</code>: Allow all internet traffic to and from the excluded VPCs and subnets.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>allow-egress</code>: Allow outbound internet traffic from the excluded VPCs and subnets. Block inbound internet traffic to the excluded VPCs and subnets. Only applies when VPC Block Public Access is set to Bidirectional.</p>
   *             </li>
   *          </ul>
   * @public
   */
  InternetGatewayExclusionMode?: InternetGatewayExclusionMode | undefined;

  /**
   * <p>The ARN of the exclusion.</p>
   * @public
   */
  ResourceArn?: string | undefined;

  /**
   * <p>The state of the exclusion.</p>
   * @public
   */
  State?: VpcBlockPublicAccessExclusionState | undefined;

  /**
   * <p>The reason for the current exclusion state.</p>
   * @public
   */
  Reason?: string | undefined;

  /**
   * <p>When the exclusion was created.</p>
   * @public
   */
  CreationTimestamp?: Date | undefined;

  /**
   * <p>When the exclusion was last updated.</p>
   * @public
   */
  LastUpdateTimestamp?: Date | undefined;

  /**
   * <p>When the exclusion was deleted.</p>
   * @public
   */
  DeletionTimestamp?: Date | undefined;

  /**
   * <p>
   *             <code>tag</code> - The key/value combination of a tag assigned to the resource. Use the tag key in the filter name and the tag value as the filter value.
   *     For example, to find all resources that have a tag with the key <code>Owner</code> and the value <code>TeamA</code>, specify <code>tag:Owner</code> for the filter name and <code>TeamA</code> for the filter value.</p>
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateVpcBlockPublicAccessExclusionResult {
  /**
   * <p>Details about an exclusion.</p>
   * @public
   */
  VpcBlockPublicAccessExclusion?: VpcBlockPublicAccessExclusion | undefined;
}

/**
 * @public
 */
export interface CreateVpcEncryptionControlRequest {
  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request,
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>The ID of the VPC for which to create the encryption control configuration.</p>
   * @public
   */
  VpcId: string | undefined;

  /**
   * <p>The tags to apply to the VPC Encryption Control resource.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;
}

/**
 * @public
 */
export interface CreateVpcEncryptionControlResult {
  /**
   * <p>Information about the VPC Encryption Control configuration.</p>
   * @public
   */
  VpcEncryptionControl?: VpcEncryptionControl | undefined;
}

/**
 * <p>Describes the DNS options for an endpoint.</p>
 * @public
 */
export interface DnsOptionsSpecification {
  /**
   * <p>The DNS records created for the endpoint.</p>
   * @public
   */
  DnsRecordIpType?: DnsRecordIpType | undefined;

  /**
   * <p>Indicates whether to enable private DNS only for inbound endpoints. This option is
   *           available only for services that support both gateway and interface endpoints. It routes
   *           traffic that originates from the VPC to the gateway endpoint and traffic that originates
   *           from on-premises to the interface endpoint.</p>
   * @public
   */
  PrivateDnsOnlyForInboundResolverEndpoint?: boolean | undefined;

  /**
   * <p>
   *     The preference for which private domains have a private hosted zone created for and associated with the specified VPC. Only supported when private DNS is enabled and when the VPC endpoint type is ServiceNetwork or Resource.
   *   </p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>ALL_DOMAINS</code> - VPC Lattice provisions private hosted zones for all custom domain names.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>VERIFIED_DOMAINS_ONLY</code> - VPC Lattice provisions a private hosted zone only if custom domain name has been verified by the provider.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>VERIFIED_DOMAINS_AND_SPECIFIED_DOMAINS</code> - VPC Lattice provisions private hosted zones for all verified custom domain names and other domain names that the resource consumer specifies. The resource consumer specifies the domain names in the PrivateDnsSpecifiedDomains parameter.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>SPECIFIED_DOMAINS_ONLY</code> - VPC Lattice provisions a private hosted zone for domain names specified by the resource consumer. The resource consumer specifies the domain names in the PrivateDnsSpecifiedDomains parameter.</p>
   *             </li>
   *          </ul>
   * @public
   */
  PrivateDnsPreference?: string | undefined;

  /**
   * <p>
   * Indicates which of the private domains to create private hosted zones for and associate with the specified VPC. Only supported when private DNS is enabled and the private DNS preference is verified-domains-and-specified-domains or specified-domains-only.
   * </p>
   * @public
   */
  PrivateDnsSpecifiedDomains?: string[] | undefined;
}

/**
 * <p>Describes the configuration of a subnet for a VPC endpoint.</p>
 * @public
 */
export interface SubnetConfiguration {
  /**
   * <p>The ID of the subnet.</p>
   * @public
   */
  SubnetId?: string | undefined;

  /**
   * <p>The IPv4 address to assign to the endpoint network interface in the subnet. You must provide
   *             an IPv4 address if the VPC endpoint supports IPv4.</p>
   *          <p>If you specify an IPv4 address when modifying a VPC endpoint, we replace the existing
   *             endpoint network interface with a new endpoint network interface with this IP address.
   *             This process temporarily disconnects the subnet and the VPC endpoint.</p>
   * @public
   */
  Ipv4?: string | undefined;

  /**
   * <p>The IPv6 address to assign to the endpoint network interface in the subnet. You must provide
   *             an IPv6 address if the VPC endpoint supports IPv6.</p>
   *          <p>If you specify an IPv6 address when modifying a VPC endpoint, we replace the existing
   *             endpoint network interface with a new endpoint network interface with this IP address.
   *             This process temporarily disconnects the subnet and the VPC endpoint.</p>
   * @public
   */
  Ipv6?: string | undefined;
}

/**
 * @public
 */
export interface CreateVpcEndpointRequest {
  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request,
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>The type of endpoint.</p>
   *          <p>For more information about the types of VPC endpoints, see <a href="https://docs.aws.amazon.com/vpc/latest/privatelink/concepts.html#concepts-vpc-endpoints">VPC endpoints</a> in the <i>Amazon Web Services PrivateLink User Guide</i>.</p>
   *          <p>Default: Gateway</p>
   * @public
   */
  VpcEndpointType?: VpcEndpointType | undefined;

  /**
   * <p>The ID of the VPC.</p>
   * @public
   */
  VpcId: string | undefined;

  /**
   * <p>The name of the endpoint service.</p>
   * @public
   */
  ServiceName?: string | undefined;

  /**
   * <p>(Interface and gateway endpoints) A policy to attach to the endpoint that controls access to the
   *             service. The policy must be in valid JSON format. If this parameter is not specified, we
   *             attach a default policy that allows full access to the service.</p>
   * @public
   */
  PolicyDocument?: string | undefined;

  /**
   * <p>(Gateway endpoint) The route table IDs.</p>
   * @public
   */
  RouteTableIds?: string[] | undefined;

  /**
   * <p>(Interface, Gateway Load Balancer endpoints, Resource, ServiceNetwork, and Tunnel endpoints only) The IDs of the
   *             subnets in which to create endpoint network interfaces. For a Gateway Load Balancer endpoint, you can
   *             specify only one subnet. For a <code>Tunnel</code> endpoint, the subnets must be in the
   *             Availability Zones of the resource gateway associated with the shared resource
   *             configuration. An endpoint network interface is created only in an Availability Zone
   *             that the resource gateway is also in.</p>
   * @public
   */
  SubnetIds?: string[] | undefined;

  /**
   * <p>(Interface, Resource, ServiceNetwork, and Tunnel endpoints only) The IDs of the security groups
   *             to associate with the endpoint network interfaces. If this parameter is not specified,
   *             we use the default security group for the VPC.</p>
   * @public
   */
  SecurityGroupIds?: string[] | undefined;

  /**
   * <p>The IP address type for the endpoint.</p>
   * @public
   */
  IpAddressType?: IpAddressType | undefined;

  /**
   * <p>The DNS options for the endpoint.</p>
   * @public
   */
  DnsOptions?: DnsOptionsSpecification | undefined;

  /**
   * <p>Unique, case-sensitive identifier that you provide to ensure the idempotency of the
   *             request. For more information, see <a href="https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html">How to ensure
   *                 idempotency</a>.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>(Interface endpoint) Indicates whether to associate a private hosted zone with the
   *             specified VPC. The private hosted zone contains a record set for the default public DNS
   *             name for the service for the Region (for example,
   *                 <code>kinesis.us-east-1.amazonaws.com</code>), which resolves to the private IP
   *             addresses of the endpoint network interfaces in the VPC. This enables you to make
   *             requests to the default public DNS name for the service instead of the public DNS names
   *             that are automatically generated by the VPC endpoint service.</p>
   *          <p>To use a private hosted zone, you must set the following VPC attributes to
   *             <code>true</code>: <code>enableDnsHostnames</code> and
   *             <code>enableDnsSupport</code>. Use <a>ModifyVpcAttribute</a> to set the VPC
   *             attributes.</p>
   * @public
   */
  PrivateDnsEnabled?: boolean | undefined;

  /**
   * <p>The tags to associate with the endpoint.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * <p>The subnet configurations for the endpoint.</p>
   * @public
   */
  SubnetConfigurations?: SubnetConfiguration[] | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of a service network that will be associated with the VPC
   *          endpoint of type service-network.</p>
   * @public
   */
  ServiceNetworkArn?: string | undefined;

  /**
   * <p>(Resource and Tunnel endpoints only) The Amazon Resource Name (ARN) of a resource
   *          configuration associated with the VPC endpoint. The type of resource configuration depends
   *          on the endpoint type:</p>
   *          <ul>
   *             <li>
   *                <p>For a Resource endpoint, you can specify a resource configuration that is of type
   *                <code>SINGLE</code>, <code>GROUP</code>, or <code>ARN</code>. To reach a resource
   *                that belongs to a group, specify the parent <code>GROUP</code> resource
   *                configuration.</p>
   *             </li>
   *             <li>
   *                <p>For a Tunnel endpoint, you can specify a resource configuration that is of type
   *                <code>CIDR</code>.</p>
   *             </li>
   *          </ul>
   *          <p>For more information about the types of resource configurations, see <a href="https://docs.aws.amazon.com/vpc/latest/privatelink/resource-configuration.html">Types of resource configurations</a> in the <i>Amazon Web Services PrivateLink User Guide</i>.</p>
   *          <p>This request fails if a VPC endpoint owned by a different Amazon Web Services account
   *          already exists on a resource gateway that is enabled for <code>ResourceGatewayCharges</code>
   *          payer responsibility.</p>
   * @public
   */
  ResourceConfigurationArn?: string | undefined;

  /**
   * <p>The Region where the service is hosted. The default is the current Region.</p>
   * @public
   */
  ServiceRegion?: string | undefined;
}

/**
 * <p>Describes a DNS entry.</p>
 * @public
 */
export interface DnsEntry {
  /**
   * <p>The DNS name.</p>
   * @public
   */
  DnsName?: string | undefined;

  /**
   * <p>The ID of the private hosted zone.</p>
   * @public
   */
  HostedZoneId?: string | undefined;
}

/**
 * <p>Describes the DNS options for an endpoint.</p>
 * @public
 */
export interface DnsOptions {
  /**
   * <p>The DNS records created for the endpoint.</p>
   * @public
   */
  DnsRecordIpType?: DnsRecordIpType | undefined;

  /**
   * <p>Indicates whether to enable private DNS only for inbound endpoints.</p>
   * @public
   */
  PrivateDnsOnlyForInboundResolverEndpoint?: boolean | undefined;

  /**
   * <p>
   * The preference for which private domains have a private hosted zone created for and associated with the specified VPC. Only supported when private DNS is enabled and when the VPC endpoint type is ServiceNetwork or Resource.
   * </p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>ALL_DOMAINS</code> - VPC Lattice provisions private hosted zones for all custom domain names.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>VERIFIED_DOMAINS_ONLY</code> - VPC Lattice provisions a private hosted zone only if custom domain name has been verified by the provider.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>VERIFIED_DOMAINS_AND_SPECIFIED_DOMAINS</code> - VPC Lattice provisions private hosted zones for all verified custom domain names and other domain names that the resource consumer specifies. The resource consumer specifies the domain names in the PrivateDnsSpecifiedDomains parameter.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>SPECIFIED_DOMAINS_ONLY</code> - VPC Lattice provisions a private hosted zone for domain names specified by the resource consumer. The resource consumer specifies the domain names in the PrivateDnsSpecifiedDomains parameter.</p>
   *             </li>
   *          </ul>
   * @public
   */
  PrivateDnsPreference?: string | undefined;

  /**
   * <p>
   * Indicates which of the private domains to create private hosted zones for and associate with the specified VPC. Only supported when private DNS is enabled and the private DNS preference is <code>VERIFIED_DOMAINS_AND_SPECIFIED_DOMAINS</code> or <code>SPECIFIED_DOMAINS_ONLY</code>.
   * </p>
   * @public
   */
  PrivateDnsSpecifiedDomains?: string[] | undefined;
}

/**
 * <p>Describes a security group.</p>
 * @public
 */
export interface SecurityGroupIdentifier {
  /**
   * <p>The ID of the security group.</p>
   * @public
   */
  GroupId?: string | undefined;

  /**
   * <p>The name of the security group.</p>
   * @public
   */
  GroupName?: string | undefined;
}

/**
 * <p>Prefixes of the subnet IP.</p>
 * @public
 */
export interface SubnetIpPrefixes {
  /**
   * <p>ID of the subnet.</p>
   * @public
   */
  SubnetId?: string | undefined;

  /**
   * <p>Array of SubnetIpPrefixes objects.</p>
   * @public
   */
  IpPrefixes?: string[] | undefined;
}

/**
 * <p>The last error that occurred for a VPC endpoint.</p>
 * @public
 */
export interface LastError {
  /**
   * <p>The error message for the VPC endpoint error.</p>
   * @public
   */
  Message?: string | undefined;

  /**
   * <p>The error code for the VPC endpoint error.</p>
   * @public
   */
  Code?: string | undefined;
}

/**
 * <p>Describes a payer responsibility setting for a VPC endpoint.</p>
 * @public
 */
export interface PayerResponsibilityEntry {
  /**
   * <p>The scope of usage/charges.</p>
   * @public
   */
  Scope?: PayerResponsibilityScope | undefined;

  /**
   * <p>The Amazon Web Services account to which the usage is charged.</p>
   * @public
   */
  PayerResponsibilityType?: PayerResponsibilityType | undefined;
}

/**
 * <p>Describes a VPC endpoint.</p>
 * @public
 */
export interface VpcEndpoint {
  /**
   * <p>The ID of the endpoint.</p>
   * @public
   */
  VpcEndpointId?: string | undefined;

  /**
   * <p>The type of endpoint.</p>
   *          <p>For more information about the types of VPC endpoints, see <a href="https://docs.aws.amazon.com/vpc/latest/privatelink/concepts.html#concepts-vpc-endpoints">VPC endpoints</a> in the <i>Amazon Web Services PrivateLink User Guide</i>.</p>
   * @public
   */
  VpcEndpointType?: VpcEndpointType | undefined;

  /**
   * <p>The ID of the VPC to which the endpoint is associated.</p>
   * @public
   */
  VpcId?: string | undefined;

  /**
   * <p>The name of the service to which the endpoint is associated.</p>
   * @public
   */
  ServiceName?: string | undefined;

  /**
   * <p>The state of the endpoint.</p>
   * @public
   */
  State?: State | undefined;

  /**
   * <p>The policy document associated with the endpoint, if applicable.</p>
   * @public
   */
  PolicyDocument?: string | undefined;

  /**
   * <p>(Gateway endpoint) The IDs of the route tables associated with the endpoint.</p>
   * @public
   */
  RouteTableIds?: string[] | undefined;

  /**
   * <p>(Interface, Gateway Load Balancer endpoints, Resource, ServiceNetwork, and Tunnel endpoints only) The subnets for the endpoint.</p>
   * @public
   */
  SubnetIds?: string[] | undefined;

  /**
   * <p>(Interface, Resource, ServiceNetwork, and Tunnel endpoints only) Information about the security groups that are associated with
   *             the network interface.</p>
   * @public
   */
  Groups?: SecurityGroupIdentifier[] | undefined;

  /**
   * <p>The IP address type for the endpoint.</p>
   * @public
   */
  IpAddressType?: IpAddressType | undefined;

  /**
   * <p>The DNS options for the endpoint.</p>
   * @public
   */
  DnsOptions?: DnsOptions | undefined;

  /**
   * <p>(Interface endpoint) Indicates whether the VPC is associated with a private hosted zone.</p>
   * @public
   */
  PrivateDnsEnabled?: boolean | undefined;

  /**
   * <p>Indicates whether the endpoint is being managed by its service.</p>
   * @public
   */
  RequesterManaged?: boolean | undefined;

  /**
   * <p>(Interface, Gateway Load Balancer endpoints, Resource, ServiceNetwork, and Tunnel endpoints only) The network interfaces for the endpoint.</p>
   * @public
   */
  NetworkInterfaceIds?: string[] | undefined;

  /**
   * <p>(Interface endpoint) The DNS entries for the endpoint.</p>
   * @public
   */
  DnsEntries?: DnsEntry[] | undefined;

  /**
   * <p>The date and time that the endpoint was created.</p>
   * @public
   */
  CreationTimestamp?: Date | undefined;

  /**
   * <p>The tags assigned to the endpoint.</p>
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * <p>The ID of the Amazon Web Services account that owns the endpoint.</p>
   * @public
   */
  OwnerId?: string | undefined;

  /**
   * <p>The last error that occurred for endpoint.</p>
   * @public
   */
  LastError?: LastError | undefined;

  /**
   * <p>Array of IPv4 prefixes.</p>
   * @public
   */
  Ipv4Prefixes?: SubnetIpPrefixes[] | undefined;

  /**
   * <p>Array of IPv6 prefixes.</p>
   * @public
   */
  Ipv6Prefixes?: SubnetIpPrefixes[] | undefined;

  /**
   * <p>Reason for the failure.</p>
   * @public
   */
  FailureReason?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the service network.</p>
   * @public
   */
  ServiceNetworkArn?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the resource configuration.</p>
   * @public
   */
  ResourceConfigurationArn?: string | undefined;

  /**
   * <p>The Region where the service is hosted.</p>
   * @public
   */
  ServiceRegion?: string | undefined;

  /**
   * <p>The payer responsibility settings for the endpoint.</p>
   * @public
   */
  PayerResponsibilities?: PayerResponsibilityEntry[] | undefined;
}

/**
 * @public
 */
export interface CreateVpcEndpointResult {
  /**
   * <p>Information about the endpoint.</p>
   * @public
   */
  VpcEndpoint?: VpcEndpoint | undefined;

  /**
   * <p>Unique, case-sensitive identifier that you provide to ensure the idempotency of the
   *             request.</p>
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface CreateVpcEndpointConnectionNotificationRequest {
  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request,
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>The ID of the endpoint service.</p>
   * @public
   */
  ServiceId?: string | undefined;

  /**
   * <p>The ID of the endpoint.</p>
   * @public
   */
  VpcEndpointId?: string | undefined;

  /**
   * <p>The ARN of the SNS topic for the notifications.</p>
   * @public
   */
  ConnectionNotificationArn: string | undefined;

  /**
   * <p>The endpoint events for which to receive notifications. Valid values are
   *                 <code>Accept</code>, <code>Connect</code>, <code>Delete</code>, and
   *                 <code>Reject</code>.</p>
   * @public
   */
  ConnectionEvents: string[] | undefined;

  /**
   * <p>Unique, case-sensitive identifier that you provide to ensure the idempotency of the
   *             request. For more information, see <a href="https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html">How to ensure
   *                 idempotency</a>.</p>
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * <p>Describes a connection notification for a VPC endpoint or VPC endpoint
 *             service.</p>
 * @public
 */
export interface ConnectionNotification {
  /**
   * <p>The ID of the notification.</p>
   * @public
   */
  ConnectionNotificationId?: string | undefined;

  /**
   * <p>The ID of the endpoint service.</p>
   * @public
   */
  ServiceId?: string | undefined;

  /**
   * <p>The ID of the VPC endpoint.</p>
   * @public
   */
  VpcEndpointId?: string | undefined;

  /**
   * <p>The type of notification.</p>
   * @public
   */
  ConnectionNotificationType?: ConnectionNotificationType | undefined;

  /**
   * <p>The ARN of the SNS topic for the notification.</p>
   * @public
   */
  ConnectionNotificationArn?: string | undefined;

  /**
   * <p>The events for the notification. Valid values are <code>Accept</code>,
   *             <code>Connect</code>, <code>Delete</code>, and <code>Reject</code>.</p>
   * @public
   */
  ConnectionEvents?: string[] | undefined;

  /**
   * <p>The state of the notification.</p>
   * @public
   */
  ConnectionNotificationState?: ConnectionNotificationState | undefined;

  /**
   * <p>The Region for the endpoint service.</p>
   * @public
   */
  ServiceRegion?: string | undefined;
}

/**
 * @public
 */
export interface CreateVpcEndpointConnectionNotificationResult {
  /**
   * <p>Information about the notification.</p>
   * @public
   */
  ConnectionNotification?: ConnectionNotification | undefined;

  /**
   * <p>Unique, case-sensitive identifier that you provide to ensure the idempotency of the
   *             request.</p>
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface CreateVpcEndpointServiceConfigurationRequest {
  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request,
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>Indicates whether requests from service consumers to create an endpoint to your service must
   *             be accepted manually.</p>
   * @public
   */
  AcceptanceRequired?: boolean | undefined;

  /**
   * <p>(Interface endpoint configuration) The private DNS name to assign to the VPC endpoint service.</p>
   * @public
   */
  PrivateDnsName?: string | undefined;

  /**
   * <p>The Amazon Resource Names (ARNs) of the Network Load Balancers.</p>
   * @public
   */
  NetworkLoadBalancerArns?: string[] | undefined;

  /**
   * <p>The Amazon Resource Names (ARNs) of the Gateway Load Balancers.</p>
   * @public
   */
  GatewayLoadBalancerArns?: string[] | undefined;

  /**
   * <p>The supported IP address types. The possible values are <code>ipv4</code> and <code>ipv6</code>.</p>
   * @public
   */
  SupportedIpAddressTypes?: string[] | undefined;

  /**
   * <p>The Regions from which service consumers can access the service.</p>
   * @public
   */
  SupportedRegions?: string[] | undefined;

  /**
   * <p>Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   *             For more information, see <a href="https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html">How to ensure
   *                 idempotency</a>.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>The tags to associate with the service.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;
}

/**
 * <p>Information about the private DNS name for the service endpoint.</p>
 * @public
 */
export interface PrivateDnsNameConfiguration {
  /**
   * <p>The verification state of the VPC endpoint service.</p>
   *          <p>Consumers
   *             of the endpoint service can use the private name only when the state is
   *                 <code>verified</code>.</p>
   * @public
   */
  State?: DnsNameState | undefined;

  /**
   * <p>The endpoint service verification type, for example TXT.</p>
   * @public
   */
  Type?: string | undefined;

  /**
   * <p>The value the service provider adds to the private DNS name domain record before verification.</p>
   * @public
   */
  Value?: string | undefined;

  /**
   * <p>The name of the record subdomain the service provider needs to create. The service provider adds the <code>value</code> text to the <code>name</code>.</p>
   * @public
   */
  Name?: string | undefined;
}

/**
 * <p>Describes the type of service for a VPC endpoint.</p>
 * @public
 */
export interface ServiceTypeDetail {
  /**
   * <p>The type of service.</p>
   * @public
   */
  ServiceType?: ServiceType | undefined;
}

/**
 * <p>Describes a supported Region.</p>
 * @public
 */
export interface SupportedRegionDetail {
  /**
   * <p>The Region code.</p>
   * @public
   */
  Region?: string | undefined;

  /**
   * <p>The service state. The possible values are <code>Pending</code>, <code>Available</code>,
   *             <code>Deleting</code>, <code>Deleted</code>, <code>Failed</code>, and <code>Closed</code>.</p>
   * @public
   */
  ServiceState?: string | undefined;
}

/**
 * <p>Describes a service configuration for a VPC endpoint service.</p>
 * @public
 */
export interface ServiceConfiguration {
  /**
   * <p>The type of service.</p>
   * @public
   */
  ServiceType?: ServiceTypeDetail[] | undefined;

  /**
   * <p>The ID of the service.</p>
   * @public
   */
  ServiceId?: string | undefined;

  /**
   * <p>The name of the service.</p>
   * @public
   */
  ServiceName?: string | undefined;

  /**
   * <p>The service state.</p>
   * @public
   */
  ServiceState?: ServiceState | undefined;

  /**
   * <p>The IDs of the Availability Zones in which the service is available.</p>
   *          <p>Either <code>AvailabilityZone</code> or <code>AvailabilityZoneId</code> can be specified, but not both</p>
   * @public
   */
  AvailabilityZoneIds?: string[] | undefined;

  /**
   * <p>The Availability Zones in which the service is available.</p>
   *          <p>Either <code>AvailabilityZone</code> or <code>AvailabilityZoneId</code> can be specified, but not both</p>
   * @public
   */
  AvailabilityZones?: string[] | undefined;

  /**
   * <p>Indicates whether requests from other Amazon Web Services accounts to create an endpoint to the service must first be accepted.</p>
   * @public
   */
  AcceptanceRequired?: boolean | undefined;

  /**
   * <p>Indicates whether the service manages its VPC endpoints. Management of the service VPC
   *             endpoints using the VPC endpoint API is restricted.</p>
   * @public
   */
  ManagesVpcEndpoints?: boolean | undefined;

  /**
   * <p>The Amazon Resource Names (ARNs) of the Network Load Balancers for the service.</p>
   * @public
   */
  NetworkLoadBalancerArns?: string[] | undefined;

  /**
   * <p>The Amazon Resource Names (ARNs) of the Gateway Load Balancers for the service.</p>
   * @public
   */
  GatewayLoadBalancerArns?: string[] | undefined;

  /**
   * <p>The supported IP address types.</p>
   * @public
   */
  SupportedIpAddressTypes?: ServiceConnectivityType[] | undefined;

  /**
   * <p>The DNS names for the service.</p>
   * @public
   */
  BaseEndpointDnsNames?: string[] | undefined;

  /**
   * <p>The private DNS name for the service.</p>
   * @public
   */
  PrivateDnsName?: string | undefined;

  /**
   * <p>Information about the endpoint service private DNS name configuration.</p>
   * @public
   */
  PrivateDnsNameConfiguration?: PrivateDnsNameConfiguration | undefined;

  /**
   * <p>The payer responsibility.</p>
   * @public
   */
  PayerResponsibility?: PayerResponsibility | undefined;

  /**
   * <p>The tags assigned to the service.</p>
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * <p>The supported Regions.</p>
   * @public
   */
  SupportedRegions?: SupportedRegionDetail[] | undefined;

  /**
   * <p>Indicates whether consumers can access the service from a Region other than the
   *             Region where the service is hosted.</p>
   * @public
   */
  RemoteAccessEnabled?: boolean | undefined;
}

/**
 * @public
 */
export interface CreateVpcEndpointServiceConfigurationResult {
  /**
   * <p>Information about the service configuration.</p>
   * @public
   */
  ServiceConfiguration?: ServiceConfiguration | undefined;

  /**
   * <p>Unique, case-sensitive identifier that you provide to ensure the idempotency of the
   *             request.</p>
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * <p>The VPC peering connection options to apply to the requester VPC when you create a VPC peering connection.</p>
 * @public
 */
export interface CreatePeeringConnectionOptionsRequest {
  /**
   * <p>Specifies whether you allow multipath resilience for the requester VPC. Multipath resilience is supported only
   *             for inter-Region VPC peering connections between supported Regions. It takes effect only when both the requester and the
   *             accepter allow it. Accepting the VPC peering connection request also allows multipath resilience
   *             for the accepter VPC. If you don't specify this parameter, the default is <code>false</code>.</p>
   * @public
   */
  AllowMultipathResilience?: boolean | undefined;

  /**
   * <p>The multipath resilience mode. You can specify this parameter only if
   *             <code>AllowMultipathResilience</code> is <code>true</code>.</p>
   *          <p>The following value is valid:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>always-on</code> – Replicates traffic across multiple network paths while multipath resilience is in effect.</p>
   *             </li>
   *          </ul>
   *          <p>If <code>AllowMultipathResilience</code> is <code>true</code> and you don't specify a mode, the default is <code>always-on</code>.</p>
   * @public
   */
  MultipathResilienceMode?: MultipathResilienceMode | undefined;
}

/**
 * @public
 */
export interface CreateVpcPeeringConnectionRequest {
  /**
   * <p>The Region code for the accepter VPC, if the accepter VPC is located in a Region
   *             other than the Region in which you make the request.</p>
   *          <p>Default: The Region in which you make the request.</p>
   * @public
   */
  PeerRegion?: string | undefined;

  /**
   * <p>The tags to assign to the peering connection.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * <p>The VPC peering connection options to apply to the requester VPC.</p>
   * @public
   */
  RequesterPeeringConnectionOptions?: CreatePeeringConnectionOptionsRequest | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request,
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>The ID of the requester VPC. You must specify this parameter in the
   * 			request.</p>
   * @public
   */
  VpcId: string | undefined;

  /**
   * <p>The ID of the VPC with which you are creating the VPC peering connection. You must
   * 			specify this parameter in the request.</p>
   * @public
   */
  PeerVpcId?: string | undefined;

  /**
   * <p>The Amazon Web Services account ID of the owner of the accepter VPC.</p>
   *          <p>Default: Your Amazon Web Services account ID</p>
   * @public
   */
  PeerOwnerId?: string | undefined;
}

/**
 * @public
 */
export interface CreateVpcPeeringConnectionResult {
  /**
   * <p>Information about the VPC peering connection.</p>
   * @public
   */
  VpcPeeringConnection?: VpcPeeringConnection | undefined;
}

/**
 * @public
 */
export interface CreateVpnConcentratorRequest {
  /**
   * <p>The type of VPN concentrator to create.</p>
   * @public
   */
  Type: VpnConcentratorType | undefined;

  /**
   * <p>The ID of the transit gateway to attach the VPN concentrator to.</p>
   * @public
   */
  TransitGatewayId?: string | undefined;

  /**
   * <p>The tags to apply to the VPN concentrator during creation.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request,
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * <p>Describes a VPN concentrator.</p>
 * @public
 */
export interface VpnConcentrator {
  /**
   * <p>The ID of the VPN concentrator.</p>
   * @public
   */
  VpnConcentratorId?: string | undefined;

  /**
   * <p>The current state of the VPN concentrator.</p>
   * @public
   */
  State?: string | undefined;

  /**
   * <p>The ID of the transit gateway associated with the VPN concentrator.</p>
   * @public
   */
  TransitGatewayId?: string | undefined;

  /**
   * <p>The ID of the transit gateway attachment for the VPN concentrator.</p>
   * @public
   */
  TransitGatewayAttachmentId?: string | undefined;

  /**
   * <p>The type of VPN concentrator.</p>
   * @public
   */
  Type?: string | undefined;

  /**
   * <p>Any tags assigned to the VPN concentrator.</p>
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateVpnConcentratorResult {
  /**
   * <p>Information about the VPN concentrator.</p>
   * @public
   */
  VpnConcentrator?: VpnConcentrator | undefined;
}

/**
 * <p>The IKE version that is permitted for the VPN tunnel.</p>
 * @public
 */
export interface IKEVersionsRequestListValue {
  /**
   * <p>The IKE version.</p>
   * @public
   */
  Value?: string | undefined;
}

/**
 * <p>Options for sending VPN tunnel logs to CloudWatch.</p>
 * @public
 */
export interface CloudWatchLogOptionsSpecification {
  /**
   * <p>Enable or disable VPN tunnel logging feature. Default value is <code>False</code>.</p>
   *          <p>Valid values: <code>True</code> | <code>False</code>
   *          </p>
   * @public
   */
  LogEnabled?: boolean | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the CloudWatch log group to send logs to.</p>
   * @public
   */
  LogGroupArn?: string | undefined;

  /**
   * <p>Set log format. Default format is <code>json</code>.</p>
   *          <p>Valid values: <code>json</code> | <code>text</code>
   *          </p>
   * @public
   */
  LogOutputFormat?: string | undefined;

  /**
   * <p>Specifies whether to enable BGP logging for the VPN connection. Default value is <code>False</code>.</p>
   *          <p>Valid values: <code>True</code> | <code>False</code>
   *          </p>
   * @public
   */
  BgpLogEnabled?: boolean | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the CloudWatch log group where BGP logs will be sent.</p>
   * @public
   */
  BgpLogGroupArn?: string | undefined;

  /**
   * <p>The desired output format for BGP logs to be sent to CloudWatch. Default format is <code>json</code>.</p>
   *          <p>Valid values: <code>json</code> | <code>text</code>
   *          </p>
   * @public
   */
  BgpLogOutputFormat?: string | undefined;
}

/**
 * <p>Options for logging VPN tunnel activity.</p>
 * @public
 */
export interface VpnTunnelLogOptionsSpecification {
  /**
   * <p>Options for sending VPN tunnel logs to CloudWatch.</p>
   * @public
   */
  CloudWatchLogOptions?: CloudWatchLogOptionsSpecification | undefined;
}

/**
 * <p>Specifies a Diffie-Hellman group number for the VPN tunnel for phase 1 IKE
 *             negotiations.</p>
 * @public
 */
export interface Phase1DHGroupNumbersRequestListValue {
  /**
   * <p>The Diffie-Hellmann group number.</p>
   * @public
   */
  Value?: number | undefined;
}

/**
 * <p>Specifies the encryption algorithm for the VPN tunnel for phase 1 IKE
 *             negotiations.</p>
 * @public
 */
export interface Phase1EncryptionAlgorithmsRequestListValue {
  /**
   * <p>The value for the encryption algorithm.</p>
   * @public
   */
  Value?: string | undefined;
}

/**
 * <p>Specifies the integrity algorithm for the VPN tunnel for phase 1 IKE
 *             negotiations.</p>
 * @public
 */
export interface Phase1IntegrityAlgorithmsRequestListValue {
  /**
   * <p>The value for the integrity algorithm.</p>
   * @public
   */
  Value?: string | undefined;
}
