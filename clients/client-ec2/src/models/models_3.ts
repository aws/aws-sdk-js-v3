// smithy-typescript generated code
import type {
  AccountAttributeName,
  AddressAttributeName,
  AggregationStatusEnum,
  ApplicationStatusCheckEnum,
  ApplicationStatusEnum,
  AsnState,
  AssociationTypeEnum,
  AvailabilityZoneOptInStatus,
  AvailabilityZoneState,
  ClientVpnAuthorizationPolicyStatus,
  DeleteFleetErrorCode,
  DeleteQueuedReservedInstancesErrorCode,
  FleetStateCode,
  GatewayAssociationState,
  GatewayType,
  InstanceEventWindowState,
  IpamPoolCidrFailureCode,
  IpamPoolCidrState,
  LaunchTemplateErrorCode,
  MetricType,
  PeriodType,
  SecondaryNetworkAclEntryDirection,
  SnapshotReturnCodes,
  StatisticType,
  TelemetryStatus,
  TunnelInsideIpVersion,
  VpnState,
  VpnStaticRouteSource,
  VpnTunnelBandwidth,
} from "./enums";
import type {
  AccountAttribute,
  AccountVpcEncryptionControl,
  Address,
  AddressAttribute,
  AddressTransfer,
  ApplicationStatusCheckResponseObject,
  BundleTask,
  ByoipCidr,
  FlexCostAllocationOperationFailure,
  IpamRoutingPolicyRegistrationDelta,
  Tag,
  TagSpecification,
  TransitGatewayClientVpnAttachment,
  TransitGatewayPeeringAttachment,
  TransitGatewayVpcAttachment,
  UnsuccessfulItem,
  VerifiedAccessInstance,
  VerifiedAccessTrustProvider,
  VpcAttachment,
  VpnAdditionalKeyExchange,
  VpnAdditionalKeyExchangeRequest,
} from "./models_0";
import type {
  CarrierGateway,
  ClientVpnEndpointStatus,
  ClientVpnRouteStatus,
  CoipCidr,
  CoipPool,
  Ec2InstanceConnectEndpoint,
  Ipam,
  IpamExternalResourceVerificationToken,
  IpamInternetRegistryAssociation,
  IpamPolicy,
  IpamPool,
  IpamPrefixListResolver,
  IpamPrefixListResolverTarget,
  IpamResourceDiscovery,
  IpamScope,
  LaunchTemplate,
  LocalGatewayRoute,
  LocalGatewayRouteTable,
  LocalGatewayRouteTableVirtualInterfaceGroupAssociation,
  LocalGatewayRouteTableVpcAssociation,
  LocalGatewayVirtualInterface,
  LocalGatewayVirtualInterfaceGroup,
  ManagedPrefixList,
  VpcEncryptionControl,
} from "./models_1";
import type {
  IKEVersionsRequestListValue,
  Phase1DHGroupNumbersRequestListValue,
  Phase1EncryptionAlgorithmsRequestListValue,
  Phase1IntegrityAlgorithmsRequestListValue,
  RouteServer,
  RouteServerEndpoint,
  RouteServerPeer,
  SecondaryNetwork,
  SecondaryNetworkAcl,
  SecondaryNetworkAclAssociation,
  SecondaryNetworkAclEntry,
  SecondarySubnet,
  SubnetCidrReservation,
  TransitGateway,
  TransitGatewayConnect,
  TransitGatewayConnectPeer,
  TransitGatewayMeteringPolicy,
  TransitGatewayMeteringPolicyEntry,
  TransitGatewayMulticastDomain,
  TransitGatewayNetworkFunctionAttachment,
  TransitGatewayPolicyTable,
  TransitGatewayPolicyTableEntry,
  TransitGatewayPrefixListReference,
  TransitGatewayRoute,
  TransitGatewayRouteTable,
  TransitGatewayRouteTableAnnouncement,
  VerifiedAccessEndpoint,
  VerifiedAccessGroup,
  VirtualEdgeNetworkGateway,
  VirtualEdgeNetworkGatewayAllowedAdvertisement,
  VirtualEdgeNetworkGatewayRoute,
  VirtualEdgeNetworkGatewayRouteTable,
  VirtualEdgeNetworkGatewayRouteTableAssociation,
  VirtualEdgeNetworkRouteServerPeer,
  VpcBlockPublicAccessExclusion,
  VpnTunnelLogOptionsSpecification,
} from "./models_2";

/**
 * Specifies a Diffie-Hellman group number for the VPN tunnel for phase 2 IKE negotiations.
 *
 * @public
 */
export interface Phase2DHGroupNumbersRequestListValue {
  /**
   * The Diffie-Hellmann group number.
   *
   * @public
   */
  Value?: number | undefined;
}

/**
 * Specifies the encryption algorithm for the VPN tunnel for phase 2 IKE negotiations.
 *
 * @public
 */
export interface Phase2EncryptionAlgorithmsRequestListValue {
  /**
   * The encryption algorithm.
   *
   * @public
   */
  Value?: string | undefined;
}

/**
 * Specifies the integrity algorithm for the VPN tunnel for phase 2 IKE negotiations.
 *
 * @public
 */
export interface Phase2IntegrityAlgorithmsRequestListValue {
  /**
   * The integrity algorithm.
   *
   * @public
   */
  Value?: string | undefined;
}

/**
 * The tunnel options for a single VPN tunnel.
 *
 * @public
 */
export interface VpnTunnelOptionsSpecification {
  /**
   * The range of inside IPv4 addresses for the tunnel. Any specified CIDR blocks must be unique across all VPN connections that use the
   * same virtual private gateway.
   *
   * Constraints: A size /30 CIDR block from the `169.254.0.0/16` range. The following CIDR blocks are reserved and cannot be used:
   *
   * - `169.254.0.0/30`
   * - `169.254.1.0/30`
   * - `169.254.2.0/30`
   * - `169.254.3.0/30`
   * - `169.254.4.0/30`
   * - `169.254.5.0/30`
   * - `169.254.169.252/30`
   *
   * @public
   */
  TunnelInsideCidr?: string | undefined;

  /**
   * The range of inside IPv6 addresses for the tunnel. Any specified CIDR blocks must be unique across all VPN connections that use the
   * same transit gateway.
   *
   * Constraints: A size /126 CIDR block from the local `fd00::/8` range.
   *
   * @public
   */
  TunnelInsideIpv6Cidr?: string | undefined;

  /**
   * The pre-shared key (PSK) to establish initial authentication between the virtual private gateway and customer gateway.
   *
   * Constraints: Allowed characters are alphanumeric characters, periods (.), and underscores (_). Must be between 8 and 64 characters in
   * length and cannot start with zero (0).
   *
   * @public
   */
  PreSharedKey?: string | undefined;

  /**
   * The lifetime for phase 1 of the IKE negotiation, in seconds.
   *
   * Constraints: A value between 900 and 28,800.
   *
   * Default: `28800`
   *
   * @public
   */
  Phase1LifetimeSeconds?: number | undefined;

  /**
   * The lifetime for phase 2 of the IKE negotiation, in seconds.
   *
   * Constraints: A value between 900 and 3,600. The value must be less than the value for `Phase1LifetimeSeconds`.
   *
   * Default: `3600`
   *
   * @public
   */
  Phase2LifetimeSeconds?: number | undefined;

  /**
   * The margin time, in seconds, before the phase 2 lifetime expires, during which the Amazon Web Services side of the VPN connection
   * performs an IKE rekey. The exact time of the rekey is randomly selected based on the value for `RekeyFuzzPercentage`.
   *
   * Constraints: A value between 60 and half of `Phase2LifetimeSeconds`.
   *
   * Default: `270`
   *
   * @public
   */
  RekeyMarginTimeSeconds?: number | undefined;

  /**
   * The percentage of the rekey window (determined by `RekeyMarginTimeSeconds`) during which the rekey time is randomly selected.
   *
   * Constraints: A value between 0 and 100.
   *
   * Default: `100`
   *
   * @public
   */
  RekeyFuzzPercentage?: number | undefined;

  /**
   * The number of packets in an IKE replay window.
   *
   * Constraints: A value between 64 and 2048.
   *
   * Default: `1024`
   *
   * @public
   */
  ReplayWindowSize?: number | undefined;

  /**
   * The number of seconds after which a DPD timeout occurs.
   *
   * Constraints: A value greater than or equal to 30.
   *
   * Default: `40`
   *
   * @public
   */
  DPDTimeoutSeconds?: number | undefined;

  /**
   * The action to take after DPD timeout occurs. Specify `restart` to restart the IKE initiation. Specify `clear` to end the IKE session.
   *
   * Valid Values: `clear` | `none` | `restart`
   *
   * Default: `clear`
   *
   * @public
   */
  DPDTimeoutAction?: string | undefined;

  /**
   * One or more encryption algorithms that are permitted for the VPN tunnel for phase 1 IKE negotiations.
   *
   * Valid values: `AES128` | `AES256` | `AES128-GCM-16` | `AES256-GCM-16`
   *
   * @public
   */
  Phase1EncryptionAlgorithms?: Phase1EncryptionAlgorithmsRequestListValue[] | undefined;

  /**
   * One or more encryption algorithms that are permitted for the VPN tunnel for phase 2 IKE negotiations.
   *
   * Valid values: `AES128` | `AES256` | `AES128-GCM-16` | `AES256-GCM-16`
   *
   * @public
   */
  Phase2EncryptionAlgorithms?: Phase2EncryptionAlgorithmsRequestListValue[] | undefined;

  /**
   * One or more integrity algorithms that are permitted for the VPN tunnel for phase 1 IKE negotiations.
   *
   * Valid values: `SHA1` | `SHA2-256` | `SHA2-384` | `SHA2-512`
   *
   * @public
   */
  Phase1IntegrityAlgorithms?: Phase1IntegrityAlgorithmsRequestListValue[] | undefined;

  /**
   * One or more integrity algorithms that are permitted for the VPN tunnel for phase 2 IKE negotiations.
   *
   * Valid values: `SHA1` | `SHA2-256` | `SHA2-384` | `SHA2-512`
   *
   * @public
   */
  Phase2IntegrityAlgorithms?: Phase2IntegrityAlgorithmsRequestListValue[] | undefined;

  /**
   * One or more Diffie-Hellman group numbers that are permitted for the VPN tunnel for phase 1 IKE negotiations.
   *
   * Valid values: `2` | `14` | `15` | `16` | `17` | `18` | `19` | `20` | `21` | `22` | `23` | `24` | `35`
   *
   * @public
   */
  Phase1DHGroupNumbers?: Phase1DHGroupNumbersRequestListValue[] | undefined;

  /**
   * One or more Diffie-Hellman group numbers that are permitted for the VPN tunnel for phase 2 IKE negotiations.
   *
   * Valid values: `2` | `5` | `14` | `15` | `16` | `17` | `18` | `19` | `20` | `21` | `22` | `23` | `24` | `35` | `36` | `37`
   *
   * @public
   */
  Phase2DHGroupNumbers?: Phase2DHGroupNumbersRequestListValue[] | undefined;

  /**
   * The IKE versions that are permitted for the VPN tunnel.
   *
   * Valid values: `ikev1` | `ikev2`
   *
   * @public
   */
  IKEVersions?: IKEVersionsRequestListValue[] | undefined;

  /**
   * The action to take when the establishing the tunnel for the VPN connection. By default, your customer gateway device must initiate the
   * IKE negotiation and bring up the tunnel. Specify `start` for Amazon Web Services to initiate the IKE negotiation.
   *
   * Valid Values: `add` | `start`
   *
   * Default: `add`
   *
   * @public
   */
  StartupAction?: string | undefined;

  /**
   * Options for logging VPN tunnel activity.
   *
   * @public
   */
  LogOptions?: VpnTunnelLogOptionsSpecification | undefined;

  /**
   * Turn on or off tunnel endpoint lifecycle control feature.
   *
   * @public
   */
  EnableTunnelLifecycleControl?: boolean | undefined;

  /**
   * One or more additional key exchange rounds that are permitted for the VPN tunnel for phase 1 IKE negotiations. Additional key exchanges
   * occur after the initial Diffie-Hellman exchange. Each round must have a unique round number.
   *
   * Additional key exchanges are supported only with IKEv2. You can't specify a `required` round if `IKEVersions` contains only `ikev1`.
   *
   * @public
   */
  Phase1AdditionalKeyExchanges?: VpnAdditionalKeyExchangeRequest[] | undefined;

  /**
   * One or more additional key exchange rounds that are permitted for the VPN tunnel for phase 2 IKE negotiations. Additional key exchanges
   * occur after the initial Diffie-Hellman exchange. Each round must have a unique round number.
   *
   * Additional key exchanges are supported only with IKEv2. You can't specify a `required` round if `IKEVersions` contains only `ikev1`.
   *
   * @public
   */
  Phase2AdditionalKeyExchanges?: VpnAdditionalKeyExchangeRequest[] | undefined;
}

/**
 * Describes VPN connection options.
 *
 * @public
 */
export interface VpnConnectionOptionsSpecification {
  /**
   * Indicate whether to enable acceleration for the VPN connection.
   *
   * Default: `false`
   *
   * @public
   */
  EnableAcceleration?: boolean | undefined;

  /**
   * Indicate whether the VPN tunnels process IPv4 or IPv6 traffic.
   *
   * Default: `ipv4`
   *
   * @public
   */
  TunnelInsideIpVersion?: TunnelInsideIpVersion | undefined;

  /**
   * The tunnel options for the VPN connection.
   *
   * @public
   */
  TunnelOptions?: VpnTunnelOptionsSpecification[] | undefined;

  /**
   * The IPv4 CIDR on the customer gateway (on-premises) side of the VPN connection.
   *
   * Default: `0.0.0.0/0`
   *
   * @public
   */
  LocalIpv4NetworkCidr?: string | undefined;

  /**
   * The IPv4 CIDR on the Amazon Web Services side of the VPN connection.
   *
   * Default: `0.0.0.0/0`
   *
   * @public
   */
  RemoteIpv4NetworkCidr?: string | undefined;

  /**
   * The IPv6 CIDR on the customer gateway (on-premises) side of the VPN connection.
   *
   * Default: `::/0`
   *
   * @public
   */
  LocalIpv6NetworkCidr?: string | undefined;

  /**
   * The IPv6 CIDR on the Amazon Web Services side of the VPN connection.
   *
   * Default: `::/0`
   *
   * @public
   */
  RemoteIpv6NetworkCidr?: string | undefined;

  /**
   * The type of IP address assigned to the outside interface of the customer gateway device.
   *
   * Valid values: `PrivateIpv4` | `PublicIpv4` | `Ipv6`
   *
   * Default: `PublicIpv4`
   *
   * @public
   */
  OutsideIpAddressType?: string | undefined;

  /**
   * The transit gateway attachment ID to use for the VPN tunnel.
   *
   * Required if `OutsideIpAddressType` is set to `PrivateIpv4`.
   *
   * @public
   */
  TransportTransitGatewayAttachmentId?: string | undefined;

  /**
   * The desired bandwidth specification for the VPN tunnel, used when creating or modifying VPN connection options to set the tunnel's
   * throughput capacity. `standard` supports up to 1.25 Gbps per tunnel, while `large` supports up to 5 Gbps per tunnel. The default value
   * is `standard`. Existing VPN connections without a bandwidth setting will automatically default to `standard`.
   *
   * @public
   */
  TunnelBandwidth?: VpnTunnelBandwidth | undefined;

  /**
   * Indicate whether the VPN connection uses static routes only. If you are creating a VPN connection for a device that does not support
   * BGP, you must specify `true`. Use CreateVpnConnectionRoute to create a static route.
   *
   * Default: `false`
   *
   * @public
   */
  StaticRoutesOnly?: boolean | undefined;
}

/**
 * Contains the parameters for CreateVpnConnection.
 *
 * @public
 */
export interface CreateVpnConnectionRequest {
  /**
   * The ID of the customer gateway.
   *
   * @public
   */
  CustomerGatewayId: string | undefined;

  /**
   * The type of VPN connection (`ipsec.1`).
   *
   * @public
   */
  Type: string | undefined;

  /**
   * The ID of the virtual private gateway. If you specify a virtual private gateway, you cannot specify a transit gateway.
   *
   * @public
   */
  VpnGatewayId?: string | undefined;

  /**
   * The ID of the transit gateway. If you specify a transit gateway, you cannot specify a virtual private gateway.
   *
   * @public
   */
  TransitGatewayId?: string | undefined;

  /**
   * The ID of the VPN concentrator to associate with the VPN connection.
   *
   * @public
   */
  VpnConcentratorId?: string | undefined;

  /**
   * The tags to apply to the VPN connection.
   *
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * Specifies the storage mode for the pre-shared key (PSK). Valid values are `Standard`" (stored in the Site-to-Site VPN service) or
   * `SecretsManager` (stored in Amazon Web Services Secrets Manager).
   *
   * @public
   */
  PreSharedKeyStorage?: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The options for the VPN connection.
   *
   * @public
   */
  Options?: VpnConnectionOptionsSpecification | undefined;
}

/**
 * The internet key exchange (IKE) version permitted for the VPN tunnel.
 *
 * @public
 */
export interface IKEVersionsListValue {
  /**
   * The IKE version.
   *
   * @public
   */
  Value?: string | undefined;
}

/**
 * Options for sending VPN tunnel logs to CloudWatch.
 *
 * @public
 */
export interface CloudWatchLogOptions {
  /**
   * Status of VPN tunnel logging feature. Default value is `False`.
   *
   * Valid values: `True` | `False`
   *
   * @public
   */
  LogEnabled?: boolean | undefined;

  /**
   * The Amazon Resource Name (ARN) of the CloudWatch log group to send logs to.
   *
   * @public
   */
  LogGroupArn?: string | undefined;

  /**
   * Configured log format. Default format is `json`.
   *
   * Valid values: `json` | `text`
   *
   * @public
   */
  LogOutputFormat?: string | undefined;

  /**
   * Indicates whether Border Gateway Protocol (BGP) logging is enabled for the VPN connection. Default value is `False`.
   *
   * Valid values: `True` | `False`
   *
   * @public
   */
  BgpLogEnabled?: boolean | undefined;

  /**
   * The Amazon Resource Name (ARN) of the CloudWatch log group for BGP logs.
   *
   * @public
   */
  BgpLogGroupArn?: string | undefined;

  /**
   * The output format for BGP logs sent to CloudWatch. Default format is `json`.
   *
   * Valid values: `json` | `text`
   *
   * @public
   */
  BgpLogOutputFormat?: string | undefined;
}

/**
 * Options for logging VPN tunnel activity.
 *
 * @public
 */
export interface VpnTunnelLogOptions {
  /**
   * Options for sending VPN tunnel logs to CloudWatch.
   *
   * @public
   */
  CloudWatchLogOptions?: CloudWatchLogOptions | undefined;
}

/**
 * The Diffie-Hellmann group number for phase 1 IKE negotiations.
 *
 * @public
 */
export interface Phase1DHGroupNumbersListValue {
  /**
   * The Diffie-Hellmann group number.
   *
   * @public
   */
  Value?: number | undefined;
}

/**
 * The encryption algorithm for phase 1 IKE negotiations.
 *
 * @public
 */
export interface Phase1EncryptionAlgorithmsListValue {
  /**
   * The value for the encryption algorithm.
   *
   * @public
   */
  Value?: string | undefined;
}

/**
 * The integrity algorithm for phase 1 IKE negotiations.
 *
 * @public
 */
export interface Phase1IntegrityAlgorithmsListValue {
  /**
   * The value for the integrity algorithm.
   *
   * @public
   */
  Value?: string | undefined;
}

/**
 * The Diffie-Hellmann group number for phase 2 IKE negotiations.
 *
 * @public
 */
export interface Phase2DHGroupNumbersListValue {
  /**
   * The Diffie-Hellmann group number.
   *
   * @public
   */
  Value?: number | undefined;
}

/**
 * The encryption algorithm for phase 2 IKE negotiations.
 *
 * @public
 */
export interface Phase2EncryptionAlgorithmsListValue {
  /**
   * The encryption algorithm.
   *
   * @public
   */
  Value?: string | undefined;
}

/**
 * The integrity algorithm for phase 2 IKE negotiations.
 *
 * @public
 */
export interface Phase2IntegrityAlgorithmsListValue {
  /**
   * The integrity algorithm.
   *
   * @public
   */
  Value?: string | undefined;
}

/**
 * The VPN tunnel options.
 *
 * @public
 */
export interface TunnelOption {
  /**
   * The external IP address of the VPN tunnel.
   *
   * @public
   */
  OutsideIpAddress?: string | undefined;

  /**
   * The range of inside IPv4 addresses for the tunnel.
   *
   * @public
   */
  TunnelInsideCidr?: string | undefined;

  /**
   * The range of inside IPv6 addresses for the tunnel.
   *
   * @public
   */
  TunnelInsideIpv6Cidr?: string | undefined;

  /**
   * The pre-shared key (PSK) to establish initial authentication between the virtual private gateway and the customer gateway.
   *
   * @public
   */
  PreSharedKey?: string | undefined;

  /**
   * The lifetime for phase 1 of the IKE negotiation, in seconds.
   *
   * @public
   */
  Phase1LifetimeSeconds?: number | undefined;

  /**
   * The lifetime for phase 2 of the IKE negotiation, in seconds.
   *
   * @public
   */
  Phase2LifetimeSeconds?: number | undefined;

  /**
   * The margin time, in seconds, before the phase 2 lifetime expires, during which the Amazon Web Services side of the VPN connection
   * performs an IKE rekey.
   *
   * @public
   */
  RekeyMarginTimeSeconds?: number | undefined;

  /**
   * The percentage of the rekey window determined by `RekeyMarginTimeSeconds` during which the rekey time is randomly selected.
   *
   * @public
   */
  RekeyFuzzPercentage?: number | undefined;

  /**
   * The number of packets in an IKE replay window.
   *
   * @public
   */
  ReplayWindowSize?: number | undefined;

  /**
   * The number of seconds after which a DPD timeout occurs.
   *
   * @public
   */
  DpdTimeoutSeconds?: number | undefined;

  /**
   * The action to take after a DPD timeout occurs.
   *
   * @public
   */
  DpdTimeoutAction?: string | undefined;

  /**
   * The permitted encryption algorithms for the VPN tunnel for phase 1 IKE negotiations.
   *
   * @public
   */
  Phase1EncryptionAlgorithms?: Phase1EncryptionAlgorithmsListValue[] | undefined;

  /**
   * The permitted encryption algorithms for the VPN tunnel for phase 2 IKE negotiations.
   *
   * @public
   */
  Phase2EncryptionAlgorithms?: Phase2EncryptionAlgorithmsListValue[] | undefined;

  /**
   * The permitted integrity algorithms for the VPN tunnel for phase 1 IKE negotiations.
   *
   * @public
   */
  Phase1IntegrityAlgorithms?: Phase1IntegrityAlgorithmsListValue[] | undefined;

  /**
   * The permitted integrity algorithms for the VPN tunnel for phase 2 IKE negotiations.
   *
   * @public
   */
  Phase2IntegrityAlgorithms?: Phase2IntegrityAlgorithmsListValue[] | undefined;

  /**
   * The permitted Diffie-Hellman group numbers for the VPN tunnel for phase 1 IKE negotiations.
   *
   * @public
   */
  Phase1DHGroupNumbers?: Phase1DHGroupNumbersListValue[] | undefined;

  /**
   * The permitted Diffie-Hellman group numbers for the VPN tunnel for phase 2 IKE negotiations.
   *
   * @public
   */
  Phase2DHGroupNumbers?: Phase2DHGroupNumbersListValue[] | undefined;

  /**
   * The IKE versions that are permitted for the VPN tunnel.
   *
   * @public
   */
  IkeVersions?: IKEVersionsListValue[] | undefined;

  /**
   * The action to take when the establishing the VPN tunnels for a VPN connection.
   *
   * @public
   */
  StartupAction?: string | undefined;

  /**
   * Options for logging VPN tunnel activity.
   *
   * @public
   */
  LogOptions?: VpnTunnelLogOptions | undefined;

  /**
   * Status of tunnel endpoint lifecycle control feature.
   *
   * @public
   */
  EnableTunnelLifecycleControl?: boolean | undefined;

  /**
   * The permitted additional key exchange rounds for the VPN tunnel for phase 1 IKE negotiations.
   *
   * @public
   */
  Phase1AdditionalKeyExchanges?: VpnAdditionalKeyExchange[] | undefined;

  /**
   * The permitted additional key exchange rounds for the VPN tunnel for phase 2 IKE negotiations.
   *
   * @public
   */
  Phase2AdditionalKeyExchanges?: VpnAdditionalKeyExchange[] | undefined;
}

/**
 * Describes VPN connection options.
 *
 * @public
 */
export interface VpnConnectionOptions {
  /**
   * Indicates whether acceleration is enabled for the VPN connection.
   *
   * @public
   */
  EnableAcceleration?: boolean | undefined;

  /**
   * Indicates whether the VPN connection uses static routes only. Static routes must be used for devices that don't support BGP.
   *
   * @public
   */
  StaticRoutesOnly?: boolean | undefined;

  /**
   * The IPv4 CIDR on the customer gateway (on-premises) side of the VPN connection.
   *
   * @public
   */
  LocalIpv4NetworkCidr?: string | undefined;

  /**
   * The IPv4 CIDR on the Amazon Web Services side of the VPN connection.
   *
   * @public
   */
  RemoteIpv4NetworkCidr?: string | undefined;

  /**
   * The IPv6 CIDR on the customer gateway (on-premises) side of the VPN connection.
   *
   * @public
   */
  LocalIpv6NetworkCidr?: string | undefined;

  /**
   * The IPv6 CIDR on the Amazon Web Services side of the VPN connection.
   *
   * @public
   */
  RemoteIpv6NetworkCidr?: string | undefined;

  /**
   * The type of IPv4 address assigned to the outside interface of the customer gateway.
   *
   * Valid values: `PrivateIpv4` | `PublicIpv4` | `Ipv6`
   *
   * Default: `PublicIpv4`
   *
   * @public
   */
  OutsideIpAddressType?: string | undefined;

  /**
   * The transit gateway attachment ID in use for the VPN tunnel.
   *
   * @public
   */
  TransportTransitGatewayAttachmentId?: string | undefined;

  /**
   * Indicates whether the VPN tunnels process IPv4 or IPv6 traffic.
   *
   * @public
   */
  TunnelInsideIpVersion?: TunnelInsideIpVersion | undefined;

  /**
   * Indicates the VPN tunnel options.
   *
   * @public
   */
  TunnelOptions?: TunnelOption[] | undefined;

  /**
   * The configured bandwidth for the VPN tunnel. Represents the current throughput capacity setting for the tunnel connection. `standard`
   * tunnel bandwidth supports up to 1.25 Gbps per tunnel while `large` supports up to 5 Gbps per tunnel. If no tunnel bandwidth was
   * specified for the connection, `standard` is used as the default value.
   *
   * @public
   */
  TunnelBandwidth?: VpnTunnelBandwidth | undefined;
}

/**
 * Describes a static route for a VPN connection.
 *
 * @public
 */
export interface VpnStaticRoute {
  /**
   * The CIDR block associated with the local subnet of the customer data center.
   *
   * @public
   */
  DestinationCidrBlock?: string | undefined;

  /**
   * Indicates how the routes were provided.
   *
   * @public
   */
  Source?: VpnStaticRouteSource | undefined;

  /**
   * The current state of the static route.
   *
   * @public
   */
  State?: VpnState | undefined;
}

/**
 * Describes telemetry for a VPN tunnel.
 *
 * @public
 */
export interface VgwTelemetry {
  /**
   * The number of accepted routes.
   *
   * @public
   */
  AcceptedRouteCount?: number | undefined;

  /**
   * The date and time of the last change in status. This field is updated when changes in IKE (Phase 1), IPSec (Phase 2), or BGP status are
   * detected.
   *
   * @public
   */
  LastStatusChange?: Date | undefined;

  /**
   * The Internet-routable IP address of the virtual private gateway's outside interface.
   *
   * @public
   */
  OutsideIpAddress?: string | undefined;

  /**
   * The status of the VPN tunnel.
   *
   * @public
   */
  Status?: TelemetryStatus | undefined;

  /**
   * If an error occurs, a description of the error.
   *
   * @public
   */
  StatusMessage?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the VPN tunnel endpoint certificate.
   *
   * @public
   */
  CertificateArn?: string | undefined;
}

/**
 * Describes a VPN connection.
 *
 * @public
 */
export interface VpnConnection {
  /**
   * The category of the VPN connection. A value of `VPN` indicates an Amazon Web Services VPN connection. A value of `VPN-Classic`
   * indicates an Amazon Web Services Classic VPN connection.
   *
   * @public
   */
  Category?: string | undefined;

  /**
   * The ID of the transit gateway associated with the VPN connection.
   *
   * @public
   */
  TransitGatewayId?: string | undefined;

  /**
   * The ID of the VPN concentrator associated with the VPN connection.
   *
   * @public
   */
  VpnConcentratorId?: string | undefined;

  /**
   * The ARN of the core network.
   *
   * @public
   */
  CoreNetworkArn?: string | undefined;

  /**
   * The ARN of the core network attachment.
   *
   * @public
   */
  CoreNetworkAttachmentArn?: string | undefined;

  /**
   * The current state of the gateway association.
   *
   * @public
   */
  GatewayAssociationState?: GatewayAssociationState | undefined;

  /**
   * The VPN connection options.
   *
   * @public
   */
  Options?: VpnConnectionOptions | undefined;

  /**
   * The static routes associated with the VPN connection.
   *
   * @public
   */
  Routes?: VpnStaticRoute[] | undefined;

  /**
   * Any tags assigned to the VPN connection.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * Information about the VPN tunnel.
   *
   * @public
   */
  VgwTelemetry?: VgwTelemetry[] | undefined;

  /**
   * The Amazon Resource Name (ARN) of the Secrets Manager secret storing the pre-shared key(s) for the VPN connection.
   *
   * @public
   */
  PreSharedKeyArn?: string | undefined;

  /**
   * The ID of the VPN connection.
   *
   * @public
   */
  VpnConnectionId?: string | undefined;

  /**
   * The current state of the VPN connection.
   *
   * @public
   */
  State?: VpnState | undefined;

  /**
   * The configuration information for the VPN connection's customer gateway (in the native XML format). This element is always present in
   * the CreateVpnConnection response; however, it's present in the DescribeVpnConnections response only if the VPN connection is in the
   * `pending` or `available` state.
   *
   * @public
   */
  CustomerGatewayConfiguration?: string | undefined;

  /**
   * The type of VPN connection.
   *
   * @public
   */
  Type?: GatewayType | undefined;

  /**
   * The ID of the customer gateway at your end of the VPN connection.
   *
   * @public
   */
  CustomerGatewayId?: string | undefined;

  /**
   * The ID of the virtual private gateway at the Amazon Web Services side of the VPN connection.
   *
   * @public
   */
  VpnGatewayId?: string | undefined;
}

/**
 * Contains the output of CreateVpnConnection.
 *
 * @public
 */
export interface CreateVpnConnectionResult {
  /**
   * Information about the VPN connection.
   *
   * @public
   */
  VpnConnection?: VpnConnection | undefined;
}

/**
 * Contains the parameters for CreateVpnConnectionRoute.
 *
 * @public
 */
export interface CreateVpnConnectionRouteRequest {
  /**
   * The CIDR block associated with the local subnet of the customer network.
   *
   * @public
   */
  DestinationCidrBlock: string | undefined;

  /**
   * The ID of the VPN connection.
   *
   * @public
   */
  VpnConnectionId: string | undefined;
}

/**
 * Contains the parameters for CreateVpnGateway.
 *
 * @public
 */
export interface CreateVpnGatewayRequest {
  /**
   * The Availability Zone for the virtual private gateway.
   *
   * @public
   */
  AvailabilityZone?: string | undefined;

  /**
   * The type of VPN connection this virtual private gateway supports.
   *
   * @public
   */
  Type: GatewayType | undefined;

  /**
   * The tags to apply to the virtual private gateway.
   *
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * A private Autonomous System Number (ASN) for the Amazon side of a BGP session. If you're using a 16-bit ASN, it must be in the 64512 to
   * 65534 range. If you're using a 32-bit ASN, it must be in the 4200000000 to 4294967294 range.
   *
   * Default: 64512
   *
   * @public
   */
  AmazonSideAsn?: number | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * Describes a virtual private gateway.
 *
 * @public
 */
export interface VpnGateway {
  /**
   * The private Autonomous System Number (ASN) for the Amazon side of a BGP session.
   *
   * @public
   */
  AmazonSideAsn?: number | undefined;

  /**
   * Any tags assigned to the virtual private gateway.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * The ID of the virtual private gateway.
   *
   * @public
   */
  VpnGatewayId?: string | undefined;

  /**
   * The current state of the virtual private gateway.
   *
   * @public
   */
  State?: VpnState | undefined;

  /**
   * The type of VPN connection the virtual private gateway supports.
   *
   * @public
   */
  Type?: GatewayType | undefined;

  /**
   * The Availability Zone where the virtual private gateway was created, if applicable. This field may be empty or not returned.
   *
   * @public
   */
  AvailabilityZone?: string | undefined;

  /**
   * Any VPCs attached to the virtual private gateway.
   *
   * @public
   */
  VpcAttachments?: VpcAttachment[] | undefined;
}

/**
 * Contains the output of CreateVpnGateway.
 *
 * @public
 */
export interface CreateVpnGatewayResult {
  /**
   * Information about the virtual private gateway.
   *
   * @public
   */
  VpnGateway?: VpnGateway | undefined;
}

/**
 * @public
 */
export interface DeleteApplicationStatusCheckRequest {
  /**
   * The ID of the application status check to delete.
   *
   * @public
   */
  ApplicationStatusCheckId: string | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure that the operation completes no more than one time. If you retry a
   * request with the same token, the service ignores the request but does not return an error. For more information, see [Ensuring
   * idempotency](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html).
   *
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * Checks whether you have the required permissions for the operation, without actually making the request, and provides an error
   * response. If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteApplicationStatusCheckResult {
  /**
   * Information about the deleted application status check.
   *
   * @public
   */
  ApplicationStatusCheck?: ApplicationStatusCheckResponseObject | undefined;
}

/**
 * @public
 */
export interface DeleteCapacityManagerDataExportRequest {
  /**
   * The unique identifier of the data export configuration to delete.
   *
   * @public
   */
  CapacityManagerDataExportId: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteCapacityManagerDataExportResult {
  /**
   * The unique identifier of the deleted data export configuration.
   *
   * @public
   */
  CapacityManagerDataExportId?: string | undefined;
}

/**
 * @public
 */
export interface DeleteCarrierGatewayRequest {
  /**
   * The ID of the carrier gateway.
   *
   * @public
   */
  CarrierGatewayId: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteCarrierGatewayResult {
  /**
   * Information about the carrier gateway.
   *
   * @public
   */
  CarrierGateway?: CarrierGateway | undefined;
}

/**
 * @public
 */
export interface DeleteClientVpnEndpointRequest {
  /**
   * The ID of the Client VPN to be deleted.
   *
   * @public
   */
  ClientVpnEndpointId: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteClientVpnEndpointResult {
  /**
   * The current state of the Client VPN endpoint.
   *
   * @public
   */
  Status?: ClientVpnEndpointStatus | undefined;
}

/**
 * @public
 */
export interface DeleteClientVpnEndpointAuthorizationPolicyRequest {
  /**
   * The ID of the Client VPN endpoint.
   *
   * @public
   */
  ClientVpnEndpointId: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteClientVpnEndpointAuthorizationPolicyResult {
  /**
   * The current state of the authorization policy.
   *
   * @public
   */
  Status?: ClientVpnAuthorizationPolicyStatus | undefined;
}

/**
 * @public
 */
export interface DeleteClientVpnRouteRequest {
  /**
   * The ID of the Client VPN endpoint from which the route is to be deleted.
   *
   * @public
   */
  ClientVpnEndpointId: string | undefined;

  /**
   * The ID of the target subnet used by the route.
   *
   * @public
   */
  TargetVpcSubnetId?: string | undefined;

  /**
   * The IPv4 address range, in CIDR notation, of the route to be deleted.
   *
   * @public
   */
  DestinationCidrBlock: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteClientVpnRouteResult {
  /**
   * The current state of the route.
   *
   * @public
   */
  Status?: ClientVpnRouteStatus | undefined;
}

/**
 * @public
 */
export interface DeleteCoipCidrRequest {
  /**
   * A customer-owned IP address range that you want to delete.
   *
   * @public
   */
  Cidr: string | undefined;

  /**
   * The ID of the customer-owned address pool.
   *
   * @public
   */
  CoipPoolId: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteCoipCidrResult {
  /**
   * Information about a range of customer-owned IP addresses.
   *
   * @public
   */
  CoipCidr?: CoipCidr | undefined;
}

/**
 * @public
 */
export interface DeleteCoipPoolRequest {
  /**
   * The ID of the CoIP pool that you want to delete.
   *
   * @public
   */
  CoipPoolId: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteCoipPoolResult {
  /**
   * Information about the CoIP address pool.
   *
   * @public
   */
  CoipPool?: CoipPool | undefined;
}

/**
 * Contains the parameters for DeleteCustomerGateway.
 *
 * @public
 */
export interface DeleteCustomerGatewayRequest {
  /**
   * The ID of the customer gateway.
   *
   * @public
   */
  CustomerGatewayId: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteDhcpOptionsRequest {
  /**
   * The ID of the DHCP options set.
   *
   * @public
   */
  DhcpOptionsId: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteEgressOnlyInternetGatewayRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the egress-only internet gateway.
   *
   * @public
   */
  EgressOnlyInternetGatewayId: string | undefined;
}

/**
 * @public
 */
export interface DeleteEgressOnlyInternetGatewayResult {
  /**
   * Returns `true` if the request succeeds; otherwise, it returns an error.
   *
   * @public
   */
  ReturnCode?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteFleetsRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The IDs of the EC2 Fleets.
   *
   * Constraints: In a single request, you can specify up to 25 `instant` fleet IDs and up to 100 `maintain` or `request` fleet IDs.
   *
   * @public
   */
  FleetIds: string[] | undefined;

  /**
   * Indicates whether to terminate the associated instances when the EC2 Fleet is deleted. The default is to terminate the instances.
   *
   * To let the instances continue to run after the EC2 Fleet is deleted, specify `no-terminate-instances`. Supported only for fleets of
   * type `maintain` and `request`.
   *
   * For `instant` fleets, you cannot specify `NoTerminateInstances`. A deleted `instant` fleet with running instances is not supported.
   *
   * @public
   */
  TerminateInstances: boolean | undefined;
}

/**
 * Describes an EC2 Fleet that was successfully deleted.
 *
 * @public
 */
export interface DeleteFleetSuccessItem {
  /**
   * The current state of the EC2 Fleet.
   *
   * @public
   */
  CurrentFleetState?: FleetStateCode | undefined;

  /**
   * The previous state of the EC2 Fleet.
   *
   * @public
   */
  PreviousFleetState?: FleetStateCode | undefined;

  /**
   * The ID of the EC2 Fleet.
   *
   * @public
   */
  FleetId?: string | undefined;
}

/**
 * Describes an EC2 Fleet error.
 *
 * @public
 */
export interface DeleteFleetError {
  /**
   * The error code.
   *
   * @public
   */
  Code?: DeleteFleetErrorCode | undefined;

  /**
   * The description for the error code.
   *
   * @public
   */
  Message?: string | undefined;
}

/**
 * Describes an EC2 Fleet that was not successfully deleted.
 *
 * @public
 */
export interface DeleteFleetErrorItem {
  /**
   * The error.
   *
   * @public
   */
  Error?: DeleteFleetError | undefined;

  /**
   * The ID of the EC2 Fleet.
   *
   * @public
   */
  FleetId?: string | undefined;
}

/**
 * @public
 */
export interface DeleteFleetsResult {
  /**
   * Information about the EC2 Fleets that are successfully deleted.
   *
   * @public
   */
  SuccessfulFleetDeletions?: DeleteFleetSuccessItem[] | undefined;

  /**
   * Information about the EC2 Fleets that are not successfully deleted.
   *
   * @public
   */
  UnsuccessfulFleetDeletions?: DeleteFleetErrorItem[] | undefined;
}

/**
 * @public
 */
export interface DeleteFlowLogsRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * One or more flow log IDs.
   *
   * Constraint: Maximum of 1000 flow log IDs.
   *
   * @public
   */
  FlowLogIds: string[] | undefined;
}

/**
 * @public
 */
export interface DeleteFlowLogsResult {
  /**
   * Information about the flow logs that could not be deleted successfully.
   *
   * @public
   */
  Unsuccessful?: UnsuccessfulItem[] | undefined;
}

/**
 * @public
 */
export interface DeleteFpgaImageRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the AFI.
   *
   * @public
   */
  FpgaImageId: string | undefined;
}

/**
 * @public
 */
export interface DeleteFpgaImageResult {
  /**
   * Is `true` if the request succeeds, and an error otherwise.
   *
   * @public
   */
  Return?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteImageUsageReportRequest {
  /**
   * The ID of the report to delete.
   *
   * @public
   */
  ReportId: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteImageUsageReportResult {
  /**
   * Returns `true` if the request succeeds; otherwise, it returns an error.
   *
   * @public
   */
  Return?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteInstanceConnectEndpointRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the EC2 Instance Connect Endpoint to delete.
   *
   * @public
   */
  InstanceConnectEndpointId: string | undefined;
}

/**
 * @public
 */
export interface DeleteInstanceConnectEndpointResult {
  /**
   * Information about the EC2 Instance Connect Endpoint.
   *
   * @public
   */
  InstanceConnectEndpoint?: Ec2InstanceConnectEndpoint | undefined;
}

/**
 * @public
 */
export interface DeleteInstanceEventWindowRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * Specify `true` to force delete the event window. Use the force delete parameter if the event window is currently associated with
   * targets.
   *
   * @public
   */
  ForceDelete?: boolean | undefined;

  /**
   * The ID of the event window.
   *
   * @public
   */
  InstanceEventWindowId: string | undefined;
}

/**
 * The state of the event window.
 *
 * @public
 */
export interface InstanceEventWindowStateChange {
  /**
   * The ID of the event window.
   *
   * @public
   */
  InstanceEventWindowId?: string | undefined;

  /**
   * The current state of the event window.
   *
   * @public
   */
  State?: InstanceEventWindowState | undefined;
}

/**
 * @public
 */
export interface DeleteInstanceEventWindowResult {
  /**
   * The state of the event window.
   *
   * @public
   */
  InstanceEventWindowState?: InstanceEventWindowStateChange | undefined;
}

/**
 * @public
 */
export interface DeleteInternetGatewayRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the internet gateway.
   *
   * @public
   */
  InternetGatewayId: string | undefined;
}

/**
 * @public
 */
export interface DeleteIpamRequest {
  /**
   * A check for whether you have the required permissions for the action without actually making the request and provides an error
   * response. If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the IPAM to delete.
   *
   * @public
   */
  IpamId: string | undefined;

  /**
   * Enables you to quickly delete an IPAM, private scopes, pools in private scopes, and any allocations in the pools in private scopes. You
   * cannot delete the IPAM with this option if there is a pool in your public scope. If you use this option, IPAM does the following:
   *
   * - Deallocates any CIDRs allocated to VPC resources (such as VPCs) in pools in private scopes.
   *
   *   > **Note:** No VPC resources are deleted as a result of enabling this option. The CIDR associated with the resource will no longer be
   *   allocated from an IPAM pool, but the CIDR itself will remain unchanged.
   * - Deprovisions all IPv4 CIDRs provisioned to IPAM pools in private scopes.
   * - Deletes all IPAM pools in private scopes.
   * - Deletes all non-default private scopes in the IPAM.
   * - Deletes the default public and private scopes and the IPAM.
   *
   * @public
   */
  Cascade?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteIpamResult {
  /**
   * Information about the results of the deletion.
   *
   * @public
   */
  Ipam?: Ipam | undefined;
}

/**
 * @public
 */
export interface DeleteIpamExternalResourceVerificationTokenRequest {
  /**
   * A check for whether you have the required permissions for the action without actually making the request and provides an error
   * response. If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The token ID.
   *
   * @public
   */
  IpamExternalResourceVerificationTokenId: string | undefined;
}

/**
 * @public
 */
export interface DeleteIpamExternalResourceVerificationTokenResult {
  /**
   * The verification token.
   *
   * @public
   */
  IpamExternalResourceVerificationToken?: IpamExternalResourceVerificationToken | undefined;
}

/**
 * @public
 */
export interface DeleteIpamInternetRegistryAssociationRequest {
  /**
   * Checks whether you have the required permissions for the operation, without actually making the request, and provides an error
   * response. If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the IPAM internet registry association to delete.
   *
   * @public
   */
  IpamInternetRegistryAssociationId: string | undefined;
}

/**
 * @public
 */
export interface DeleteIpamInternetRegistryAssociationResult {
  /**
   * Information about the deleted internet registry association.
   *
   * @public
   */
  IpamInternetRegistryAssociation?: IpamInternetRegistryAssociation | undefined;
}

/**
 * @public
 */
export interface DeleteIpamPolicyRequest {
  /**
   * A check for whether you have the required permissions for the action without actually making the request and provides an error
   * response. If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the IPAM policy to delete.
   *
   * @public
   */
  IpamPolicyId: string | undefined;
}

/**
 * @public
 */
export interface DeleteIpamPolicyResult {
  /**
   * Information about the deleted IPAM policy.
   *
   * An IPAM policy is a set of rules that define how public IPv4 addresses from IPAM pools are allocated to Amazon Web Services resources.
   * Each rule maps an Amazon Web Services service to IPAM pools that the service will use to get IP addresses. A single policy can have
   * multiple rules and be applied to multiple Amazon Web Services Regions. If the IPAM pool run out of addresses then the services fallback
   * to Amazon-provided IP addresses. A policy can be applied to an individual Amazon Web Services account or an entity within Amazon Web
   * Services Organizations.
   *
   * @public
   */
  IpamPolicy?: IpamPolicy | undefined;
}

/**
 * @public
 */
export interface DeleteIpamPoolRequest {
  /**
   * A check for whether you have the required permissions for the action without actually making the request and provides an error
   * response. If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the pool to delete.
   *
   * @public
   */
  IpamPoolId: string | undefined;

  /**
   * Enables you to quickly delete an IPAM pool and all resources within that pool, including provisioned CIDRs, allocations, and other
   * pools.
   *
   * > **Important:** You can only use this option to delete pools in the private scope or pools in the public scope with a source resource.
   * > A source resource is a resource used to provision CIDRs to a resource planning pool.
   *
   * @public
   */
  Cascade?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteIpamPoolResult {
  /**
   * Information about the results of the deletion.
   *
   * @public
   */
  IpamPool?: IpamPool | undefined;
}

/**
 * @public
 */
export interface DeleteIpamPrefixListResolverRequest {
  /**
   * A check for whether you have the required permissions for the action without actually making the request and provides an error
   * response. If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the IPAM prefix list resolver to delete.
   *
   * @public
   */
  IpamPrefixListResolverId: string | undefined;
}

/**
 * @public
 */
export interface DeleteIpamPrefixListResolverResult {
  /**
   * Information about the IPAM prefix list resolver that was deleted.
   *
   * @public
   */
  IpamPrefixListResolver?: IpamPrefixListResolver | undefined;
}

/**
 * @public
 */
export interface DeleteIpamPrefixListResolverTargetRequest {
  /**
   * A check for whether you have the required permissions for the action without actually making the request and provides an error
   * response. If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the IPAM prefix list resolver target to delete.
   *
   * @public
   */
  IpamPrefixListResolverTargetId: string | undefined;
}

/**
 * @public
 */
export interface DeleteIpamPrefixListResolverTargetResult {
  /**
   * Information about the IPAM prefix list resolver target that was deleted.
   *
   * @public
   */
  IpamPrefixListResolverTarget?: IpamPrefixListResolverTarget | undefined;
}

/**
 * @public
 */
export interface DeleteIpamResourceDiscoveryRequest {
  /**
   * A check for whether you have the required permissions for the action without actually making the request and provides an error
   * response. If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The IPAM resource discovery ID.
   *
   * @public
   */
  IpamResourceDiscoveryId: string | undefined;
}

/**
 * @public
 */
export interface DeleteIpamResourceDiscoveryResult {
  /**
   * The IPAM resource discovery.
   *
   * @public
   */
  IpamResourceDiscovery?: IpamResourceDiscovery | undefined;
}

/**
 * @public
 */
export interface DeleteIpamRoutingPolicyRegistrationRequest {
  /**
   * Checks whether you have the required permissions for the operation, without actually making the request, and provides an error
   * response. If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the IPAM internet registry association.
   *
   * @public
   */
  IpamInternetRegistryAssociationId: string | undefined;

  /**
   * The IP address prefix in CIDR notation identifying the routing policy registration to delete.
   *
   * @public
   */
  Cidr: string | undefined;

  /**
   * Forces the deletion even if it conflicts with an announced route. Default: `false`.
   *
   * @public
   */
  Force?: boolean | undefined;

  /**
   * A unique, case-sensitive identifier to ensure that the operation completes no more than one time. If this token matches a previous
   * request, the operation ignores the request, but does not return an error.
   *
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface DeleteIpamRoutingPolicyRegistrationResult {
  /**
   * Information about the routing policy registration delta created by this deletion.
   *
   * @public
   */
  IpamRoutingPolicyRegistrationDelta?: IpamRoutingPolicyRegistrationDelta | undefined;
}

/**
 * @public
 */
export interface DeleteIpamScopeRequest {
  /**
   * A check for whether you have the required permissions for the action without actually making the request and provides an error
   * response. If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the scope to delete.
   *
   * @public
   */
  IpamScopeId: string | undefined;
}

/**
 * @public
 */
export interface DeleteIpamScopeResult {
  /**
   * Information about the results of the deletion.
   *
   * @public
   */
  IpamScope?: IpamScope | undefined;
}

/**
 * @public
 */
export interface DeleteKeyPairRequest {
  /**
   * The name of the key pair.
   *
   * @public
   */
  KeyName?: string | undefined;

  /**
   * The ID of the key pair.
   *
   * @public
   */
  KeyPairId?: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteKeyPairResult {
  /**
   * Is `true` if the request succeeds, and an error otherwise.
   *
   * @public
   */
  Return?: boolean | undefined;

  /**
   * The ID of the key pair.
   *
   * @public
   */
  KeyPairId?: string | undefined;
}

/**
 * @public
 */
export interface DeleteLaunchTemplateRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the launch template.
   *
   * You must specify either the launch template ID or the launch template name, but not both.
   *
   * @public
   */
  LaunchTemplateId?: string | undefined;

  /**
   * The name of the launch template.
   *
   * You must specify either the launch template ID or the launch template name, but not both.
   *
   * @public
   */
  LaunchTemplateName?: string | undefined;
}

/**
 * @public
 */
export interface DeleteLaunchTemplateResult {
  /**
   * Information about the launch template.
   *
   * @public
   */
  LaunchTemplate?: LaunchTemplate | undefined;
}

/**
 * @public
 */
export interface DeleteLaunchTemplateVersionsRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the launch template.
   *
   * You must specify either the launch template ID or the launch template name, but not both.
   *
   * @public
   */
  LaunchTemplateId?: string | undefined;

  /**
   * The name of the launch template.
   *
   * You must specify either the launch template ID or the launch template name, but not both.
   *
   * @public
   */
  LaunchTemplateName?: string | undefined;

  /**
   * The version numbers of one or more launch template versions to delete. You can specify up to 200 launch template version numbers.
   *
   * @public
   */
  Versions: string[] | undefined;
}

/**
 * Describes a launch template version that was successfully deleted.
 *
 * @public
 */
export interface DeleteLaunchTemplateVersionsResponseSuccessItem {
  /**
   * The ID of the launch template.
   *
   * @public
   */
  LaunchTemplateId?: string | undefined;

  /**
   * The name of the launch template.
   *
   * @public
   */
  LaunchTemplateName?: string | undefined;

  /**
   * The version number of the launch template.
   *
   * @public
   */
  VersionNumber?: number | undefined;
}

/**
 * Describes the error that's returned when you cannot delete a launch template version.
 *
 * @public
 */
export interface ResponseError {
  /**
   * The error code.
   *
   * @public
   */
  Code?: LaunchTemplateErrorCode | undefined;

  /**
   * The error message, if applicable.
   *
   * @public
   */
  Message?: string | undefined;
}

/**
 * Describes a launch template version that could not be deleted.
 *
 * @public
 */
export interface DeleteLaunchTemplateVersionsResponseErrorItem {
  /**
   * The ID of the launch template.
   *
   * @public
   */
  LaunchTemplateId?: string | undefined;

  /**
   * The name of the launch template.
   *
   * @public
   */
  LaunchTemplateName?: string | undefined;

  /**
   * The version number of the launch template.
   *
   * @public
   */
  VersionNumber?: number | undefined;

  /**
   * Information about the error.
   *
   * @public
   */
  ResponseError?: ResponseError | undefined;
}

/**
 * @public
 */
export interface DeleteLaunchTemplateVersionsResult {
  /**
   * Information about the launch template versions that were successfully deleted.
   *
   * @public
   */
  SuccessfullyDeletedLaunchTemplateVersions?: DeleteLaunchTemplateVersionsResponseSuccessItem[] | undefined;

  /**
   * Information about the launch template versions that could not be deleted.
   *
   * @public
   */
  UnsuccessfullyDeletedLaunchTemplateVersions?: DeleteLaunchTemplateVersionsResponseErrorItem[] | undefined;
}

/**
 * @public
 */
export interface DeleteLocalGatewayRouteRequest {
  /**
   * The CIDR range for the route. This must match the CIDR for the route exactly.
   *
   * @public
   */
  DestinationCidrBlock?: string | undefined;

  /**
   * The ID of the local gateway route table.
   *
   * @public
   */
  LocalGatewayRouteTableId: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * Use a prefix list in place of `DestinationCidrBlock`. You cannot use `DestinationPrefixListId` and `DestinationCidrBlock` in the same
   * request.
   *
   * @public
   */
  DestinationPrefixListId?: string | undefined;
}

/**
 * @public
 */
export interface DeleteLocalGatewayRouteResult {
  /**
   * Information about the route.
   *
   * @public
   */
  Route?: LocalGatewayRoute | undefined;
}

/**
 * @public
 */
export interface DeleteLocalGatewayRouteTableRequest {
  /**
   * The ID of the local gateway route table.
   *
   * @public
   */
  LocalGatewayRouteTableId: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteLocalGatewayRouteTableResult {
  /**
   * Information about the local gateway route table.
   *
   * @public
   */
  LocalGatewayRouteTable?: LocalGatewayRouteTable | undefined;
}

/**
 * @public
 */
export interface DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationRequest {
  /**
   * The ID of the local gateway route table virtual interface group association.
   *
   * @public
   */
  LocalGatewayRouteTableVirtualInterfaceGroupAssociationId: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationResult {
  /**
   * Information about the association.
   *
   * @public
   */
  LocalGatewayRouteTableVirtualInterfaceGroupAssociation?: LocalGatewayRouteTableVirtualInterfaceGroupAssociation | undefined;
}

/**
 * @public
 */
export interface DeleteLocalGatewayRouteTableVpcAssociationRequest {
  /**
   * The ID of the association.
   *
   * @public
   */
  LocalGatewayRouteTableVpcAssociationId: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteLocalGatewayRouteTableVpcAssociationResult {
  /**
   * Information about the association.
   *
   * @public
   */
  LocalGatewayRouteTableVpcAssociation?: LocalGatewayRouteTableVpcAssociation | undefined;
}

/**
 * @public
 */
export interface DeleteLocalGatewayVirtualInterfaceRequest {
  /**
   * The ID of the local virtual interface to delete.
   *
   * @public
   */
  LocalGatewayVirtualInterfaceId: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteLocalGatewayVirtualInterfaceResult {
  /**
   * Information about the deleted local gateway virtual interface.
   *
   * @public
   */
  LocalGatewayVirtualInterface?: LocalGatewayVirtualInterface | undefined;
}

/**
 * @public
 */
export interface DeleteLocalGatewayVirtualInterfaceGroupRequest {
  /**
   * The ID of the local gateway virtual interface group to delete.
   *
   * @public
   */
  LocalGatewayVirtualInterfaceGroupId: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteLocalGatewayVirtualInterfaceGroupResult {
  /**
   * Information about the deleted local gateway virtual interface group.
   *
   * @public
   */
  LocalGatewayVirtualInterfaceGroup?: LocalGatewayVirtualInterfaceGroup | undefined;
}

/**
 * @public
 */
export interface DeleteManagedPrefixListRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the prefix list.
   *
   * @public
   */
  PrefixListId: string | undefined;
}

/**
 * @public
 */
export interface DeleteManagedPrefixListResult {
  /**
   * Information about the prefix list.
   *
   * @public
   */
  PrefixList?: ManagedPrefixList | undefined;
}

/**
 * @public
 */
export interface DeleteMetricCategoryRequest {
  /**
   * The ID of the metric category.
   *
   * @public
   */
  MetricCategoryId: string | undefined;

  /**
   * Checks whether you have the required permissions for the operation, without actually making the request, and provides an error
   * response. If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteMetricCategoryResult {
  /**
   * The ID of the metric category that was deleted.
   *
   * @public
   */
  MetricCategoryId?: string | undefined;
}

/**
 * @public
 */
export interface DeleteNatGatewayRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the NAT gateway.
   *
   * @public
   */
  NatGatewayId: string | undefined;
}

/**
 * @public
 */
export interface DeleteNatGatewayResult {
  /**
   * The ID of the NAT gateway.
   *
   * @public
   */
  NatGatewayId?: string | undefined;
}

/**
 * @public
 */
export interface DeleteNetworkAclRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the network ACL.
   *
   * @public
   */
  NetworkAclId: string | undefined;
}

/**
 * @public
 */
export interface DeleteNetworkAclEntryRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the network ACL.
   *
   * @public
   */
  NetworkAclId: string | undefined;

  /**
   * The rule number of the entry to delete.
   *
   * @public
   */
  RuleNumber: number | undefined;

  /**
   * Indicates whether the rule is an egress rule.
   *
   * @public
   */
  Egress: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteNetworkingFlexCostAllocationPoliciesRequest {
  /**
   * The IDs of the flex cost allocation policies to delete. You can specify up to 50 policy IDs. This parameter is required.
   *
   * @public
   */
  FcaPolicyIds: string[] | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteNetworkingFlexCostAllocationPoliciesResult {
  /**
   * The IDs of the policies that were successfully deleted.
   *
   * @public
   */
  Successful?: string[] | undefined;

  /**
   * Information about the policies that could not be deleted.
   *
   * @public
   */
  Failed?: FlexCostAllocationOperationFailure[] | undefined;
}

/**
 * @public
 */
export interface DeleteNetworkInsightsAccessScopeRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the Network Access Scope.
   *
   * @public
   */
  NetworkInsightsAccessScopeId: string | undefined;
}

/**
 * @public
 */
export interface DeleteNetworkInsightsAccessScopeResult {
  /**
   * The ID of the Network Access Scope.
   *
   * @public
   */
  NetworkInsightsAccessScopeId?: string | undefined;
}

/**
 * @public
 */
export interface DeleteNetworkInsightsAccessScopeAnalysisRequest {
  /**
   * The ID of the Network Access Scope analysis.
   *
   * @public
   */
  NetworkInsightsAccessScopeAnalysisId: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteNetworkInsightsAccessScopeAnalysisResult {
  /**
   * The ID of the Network Access Scope analysis.
   *
   * @public
   */
  NetworkInsightsAccessScopeAnalysisId?: string | undefined;
}

/**
 * @public
 */
export interface DeleteNetworkInsightsAnalysisRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the network insights analysis.
   *
   * @public
   */
  NetworkInsightsAnalysisId: string | undefined;
}

/**
 * @public
 */
export interface DeleteNetworkInsightsAnalysisResult {
  /**
   * The ID of the network insights analysis.
   *
   * @public
   */
  NetworkInsightsAnalysisId?: string | undefined;
}

/**
 * @public
 */
export interface DeleteNetworkInsightsPathRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the path.
   *
   * @public
   */
  NetworkInsightsPathId: string | undefined;
}

/**
 * @public
 */
export interface DeleteNetworkInsightsPathResult {
  /**
   * The ID of the path.
   *
   * @public
   */
  NetworkInsightsPathId?: string | undefined;
}

/**
 * Contains the parameters for DeleteNetworkInterface.
 *
 * @public
 */
export interface DeleteNetworkInterfaceRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the network interface.
   *
   * @public
   */
  NetworkInterfaceId: string | undefined;
}

/**
 * Contains the parameters for DeleteNetworkInterfacePermission.
 *
 * @public
 */
export interface DeleteNetworkInterfacePermissionRequest {
  /**
   * The ID of the network interface permission.
   *
   * @public
   */
  NetworkInterfacePermissionId: string | undefined;

  /**
   * Specify `true` to remove the permission even if the network interface is attached to an instance.
   *
   * @public
   */
  Force?: boolean | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * Contains the output for DeleteNetworkInterfacePermission.
 *
 * @public
 */
export interface DeleteNetworkInterfacePermissionResult {
  /**
   * Is `true` if the request succeeds and an error otherwise.
   *
   * @public
   */
  Return?: boolean | undefined;
}

/**
 * @public
 */
export interface DeletePlacementGroupRequest {
  /**
   * Checks whether you have the required permissions for the operation, without actually making the request, and provides an error
   * response. If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The name of the placement group.
   *
   * @public
   */
  GroupName: string | undefined;
}

/**
 * @public
 */
export interface DeletePublicIpv4PoolRequest {
  /**
   * A check for whether you have the required permissions for the action without actually making the request and provides an error
   * response. If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the public IPv4 pool you want to delete.
   *
   * @public
   */
  PoolId: string | undefined;

  /**
   * The Availability Zone (AZ) or Local Zone (LZ) network border group that the resource that the IP address is assigned to is in. Defaults
   * to an AZ network border group. For more information on available Local Zones, see [Local Zone
   * availability](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-byoip.html#byoip-zone-avail) in the *Amazon EC2 User Guide*.
   *
   * @public
   */
  NetworkBorderGroup?: string | undefined;
}

/**
 * @public
 */
export interface DeletePublicIpv4PoolResult {
  /**
   * Information about the result of deleting the public IPv4 pool.
   *
   * @public
   */
  ReturnValue?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteQueuedReservedInstancesRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The IDs of the Reserved Instances.
   *
   * @public
   */
  ReservedInstancesIds: string[] | undefined;
}

/**
 * Describes the error for a Reserved Instance whose queued purchase could not be deleted.
 *
 * @public
 */
export interface DeleteQueuedReservedInstancesError {
  /**
   * The error code.
   *
   * @public
   */
  Code?: DeleteQueuedReservedInstancesErrorCode | undefined;

  /**
   * The error message.
   *
   * @public
   */
  Message?: string | undefined;
}

/**
 * Describes a Reserved Instance whose queued purchase was not deleted.
 *
 * @public
 */
export interface FailedQueuedPurchaseDeletion {
  /**
   * The error.
   *
   * @public
   */
  Error?: DeleteQueuedReservedInstancesError | undefined;

  /**
   * The ID of the Reserved Instance.
   *
   * @public
   */
  ReservedInstancesId?: string | undefined;
}

/**
 * Describes a Reserved Instance whose queued purchase was successfully deleted.
 *
 * @public
 */
export interface SuccessfulQueuedPurchaseDeletion {
  /**
   * The ID of the Reserved Instance.
   *
   * @public
   */
  ReservedInstancesId?: string | undefined;
}

/**
 * @public
 */
export interface DeleteQueuedReservedInstancesResult {
  /**
   * Information about the queued purchases that were successfully deleted.
   *
   * @public
   */
  SuccessfulQueuedPurchaseDeletions?: SuccessfulQueuedPurchaseDeletion[] | undefined;

  /**
   * Information about the queued purchases that could not be deleted.
   *
   * @public
   */
  FailedQueuedPurchaseDeletions?: FailedQueuedPurchaseDeletion[] | undefined;
}

/**
 * @public
 */
export interface DeleteRouteRequest {
  /**
   * The ID of the prefix list for the route.
   *
   * @public
   */
  DestinationPrefixListId?: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the route table.
   *
   * @public
   */
  RouteTableId: string | undefined;

  /**
   * The IPv4 CIDR range for the route. The value you specify must match the CIDR for the route exactly.
   *
   * @public
   */
  DestinationCidrBlock?: string | undefined;

  /**
   * The IPv6 CIDR range for the route. The value you specify must match the CIDR for the route exactly.
   *
   * @public
   */
  DestinationIpv6CidrBlock?: string | undefined;
}

/**
 * @public
 */
export interface DeleteRouteServerRequest {
  /**
   * The ID of the route server to delete.
   *
   * @public
   */
  RouteServerId: string | undefined;

  /**
   * A check for whether you have the required permissions for the action without actually making the request and provides an error
   * response. If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteRouteServerResult {
  /**
   * Information about the deleted route server.
   *
   * @public
   */
  RouteServer?: RouteServer | undefined;
}

/**
 * @public
 */
export interface DeleteRouteServerEndpointRequest {
  /**
   * The ID of the route server endpoint to delete.
   *
   * @public
   */
  RouteServerEndpointId: string | undefined;

  /**
   * A check for whether you have the required permissions for the action without actually making the request and provides an error
   * response. If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteRouteServerEndpointResult {
  /**
   * Information about the deleted route server endpoint.
   *
   * @public
   */
  RouteServerEndpoint?: RouteServerEndpoint | undefined;
}

/**
 * @public
 */
export interface DeleteRouteServerPeerRequest {
  /**
   * The ID of the route server peer to delete.
   *
   * @public
   */
  RouteServerPeerId: string | undefined;

  /**
   * A check for whether you have the required permissions for the action without actually making the request and provides an error
   * response. If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteRouteServerPeerResult {
  /**
   * Information about the deleted route server peer.
   *
   * @public
   */
  RouteServerPeer?: RouteServerPeer | undefined;
}

/**
 * @public
 */
export interface DeleteRouteTableRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the route table.
   *
   * @public
   */
  RouteTableId: string | undefined;
}

/**
 * @public
 */
export interface DeleteSecondaryNetworkRequest {
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. For more information, see [Ensure
   * Idempotency](https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html).
   *
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the secondary network.
   *
   * @public
   */
  SecondaryNetworkId: string | undefined;
}

/**
 * @public
 */
export interface DeleteSecondaryNetworkResult {
  /**
   * Information about the secondary network.
   *
   * @public
   */
  SecondaryNetwork?: SecondaryNetwork | undefined;

  /**
   * Unique, case-sensitive identifier to ensure the idempotency of the request. Only returned if a client token was provided in the
   * request.
   *
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface DeleteSecondaryNetworkAclRequest {
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. For more information, see [Ensure
   * Idempotency](https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html).
   *
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the secondary network ACL.
   *
   * @public
   */
  SecondaryNetworkAclId: string | undefined;
}

/**
 * @public
 */
export interface DeleteSecondaryNetworkAclResult {
  /**
   * Information about the secondary network ACL.
   *
   * @public
   */
  SecondaryNetworkAcl?: SecondaryNetworkAcl | undefined;

  /**
   * Unique, case-sensitive identifier to ensure the idempotency of the request. Only returned if a client token was provided in the
   * request.
   *
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface DeleteSecondaryNetworkAclAssociationRequest {
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. For more information, see [Ensure
   * Idempotency](https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html).
   *
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the secondary network ACL association.
   *
   * @public
   */
  SecondaryNetworkAclAssociationId: string | undefined;
}

/**
 * @public
 */
export interface DeleteSecondaryNetworkAclAssociationResult {
  /**
   * Information about the secondary network ACL association.
   *
   * @public
   */
  SecondaryNetworkAclAssociation?: SecondaryNetworkAclAssociation | undefined;

  /**
   * Unique, case-sensitive identifier to ensure the idempotency of the request. Only returned if a client token was provided in the
   * request.
   *
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * Describes the direction and rule number that identify an entry in a secondary network ACL.
 *
 * @public
 */
export interface SecondaryNetworkAclEntryKeyRequest {
  /**
   * The direction of traffic that the entry applies to.
   *
   * @public
   */
  Direction?: SecondaryNetworkAclEntryDirection | undefined;

  /**
   * The rule number of the entry.
   *
   * Constraints: Positive integer from 1 to 32766.
   *
   * @public
   */
  RuleNumber?: number | undefined;
}

/**
 * @public
 */
export interface DeleteSecondaryNetworkAclEntriesRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The entries to delete. Each entry must exist in the secondary network ACL.
   *
   * @public
   */
  Entries?: SecondaryNetworkAclEntryKeyRequest[] | undefined;

  /**
   * The ID of the secondary network ACL.
   *
   * @public
   */
  SecondaryNetworkAclId: string | undefined;
}

/**
 * @public
 */
export interface DeleteSecondaryNetworkAclEntriesResult {
  /**
   * Information about the entries that were deleted.
   *
   * @public
   */
  SecondaryNetworkAclEntries?: SecondaryNetworkAclEntry[] | undefined;
}

/**
 * @public
 */
export interface DeleteSecondarySubnetRequest {
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. For more information, see [Ensure
   * Idempotency](https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html).
   *
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the secondary subnet to delete.
   *
   * @public
   */
  SecondarySubnetId: string | undefined;
}

/**
 * @public
 */
export interface DeleteSecondarySubnetResult {
  /**
   * Information about the secondary subnet being deleted.
   *
   * @public
   */
  SecondarySubnet?: SecondarySubnet | undefined;

  /**
   * Unique, case-sensitive identifier to ensure the idempotency of the request. Only returned if a client token was provided in the
   * request.
   *
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface DeleteSecurityGroupRequest {
  /**
   * The ID of the security group.
   *
   * @public
   */
  GroupId?: string | undefined;

  /**
   * [Default VPC] The name of the security group. You can specify either the security group name or the security group ID. For security
   * groups in a nondefault VPC, you must specify the security group ID.
   *
   * @public
   */
  GroupName?: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteSecurityGroupResult {
  /**
   * Returns `true` if the request succeeds; otherwise, returns an error.
   *
   * @public
   */
  Return?: boolean | undefined;

  /**
   * The ID of the deleted security group.
   *
   * @public
   */
  GroupId?: string | undefined;
}

/**
 * @public
 */
export interface DeleteSnapshotRequest {
  /**
   * The ID of the EBS snapshot.
   *
   * @public
   */
  SnapshotId: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * Contains the parameters for DeleteSpotDatafeedSubscription.
 *
 * @public
 */
export interface DeleteSpotDatafeedSubscriptionRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteSubnetRequest {
  /**
   * The ID of the subnet.
   *
   * @public
   */
  SubnetId: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteSubnetCidrReservationRequest {
  /**
   * The ID of the subnet CIDR reservation.
   *
   * @public
   */
  SubnetCidrReservationId: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteSubnetCidrReservationResult {
  /**
   * Information about the deleted subnet CIDR reservation.
   *
   * @public
   */
  DeletedSubnetCidrReservation?: SubnetCidrReservation | undefined;
}

/**
 * @public
 */
export interface DeleteTagsRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The IDs of the resources, separated by spaces.
   *
   * Constraints: Up to 1000 resource IDs. We recommend breaking up this request into smaller batches.
   *
   * @public
   */
  Resources: string[] | undefined;

  /**
   * The tags to delete. Specify a tag key and an optional tag value to delete specific tags. If you specify a tag key without a tag value,
   * we delete any tag with this key regardless of its value. If you specify a tag key with an empty string as the tag value, we delete the
   * tag only if its value is an empty string.
   *
   * If you omit this parameter, we delete all user-defined tags for the specified resources. We do not delete Amazon Web Services-generated
   * tags (tags that have the `aws:` prefix).
   *
   * Constraints: Up to 1000 tags.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface DeleteTrafficMirrorFilterRequest {
  /**
   * The ID of the Traffic Mirror filter.
   *
   * @public
   */
  TrafficMirrorFilterId: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteTrafficMirrorFilterResult {
  /**
   * The ID of the Traffic Mirror filter.
   *
   * @public
   */
  TrafficMirrorFilterId?: string | undefined;
}

/**
 * @public
 */
export interface DeleteTrafficMirrorFilterRuleRequest {
  /**
   * The ID of the Traffic Mirror rule.
   *
   * @public
   */
  TrafficMirrorFilterRuleId: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteTrafficMirrorFilterRuleResult {
  /**
   * The ID of the deleted Traffic Mirror rule.
   *
   * @public
   */
  TrafficMirrorFilterRuleId?: string | undefined;
}

/**
 * @public
 */
export interface DeleteTrafficMirrorSessionRequest {
  /**
   * The ID of the Traffic Mirror session.
   *
   * @public
   */
  TrafficMirrorSessionId: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteTrafficMirrorSessionResult {
  /**
   * The ID of the deleted Traffic Mirror session.
   *
   * @public
   */
  TrafficMirrorSessionId?: string | undefined;
}

/**
 * @public
 */
export interface DeleteTrafficMirrorTargetRequest {
  /**
   * The ID of the Traffic Mirror target.
   *
   * @public
   */
  TrafficMirrorTargetId: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteTrafficMirrorTargetResult {
  /**
   * The ID of the deleted Traffic Mirror target.
   *
   * @public
   */
  TrafficMirrorTargetId?: string | undefined;
}

/**
 * @public
 */
export interface DeleteTransitGatewayRequest {
  /**
   * The ID of the transit gateway.
   *
   * @public
   */
  TransitGatewayId: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteTransitGatewayResult {
  /**
   * Information about the deleted transit gateway.
   *
   * @public
   */
  TransitGateway?: TransitGateway | undefined;
}

/**
 * @public
 */
export interface DeleteTransitGatewayClientVpnAttachmentRequest {
  /**
   * The ID of the Transit Gateway attachment.
   *
   * @public
   */
  TransitGatewayAttachmentId: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteTransitGatewayClientVpnAttachmentResult {
  /**
   * Information about the Transit Gateway Client VPN attachment.
   *
   * @public
   */
  TransitGatewayClientVpnAttachment?: TransitGatewayClientVpnAttachment | undefined;
}

/**
 * @public
 */
export interface DeleteTransitGatewayConnectRequest {
  /**
   * The ID of the Connect attachment.
   *
   * @public
   */
  TransitGatewayAttachmentId: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteTransitGatewayConnectResult {
  /**
   * Information about the deleted Connect attachment.
   *
   * @public
   */
  TransitGatewayConnect?: TransitGatewayConnect | undefined;
}

/**
 * @public
 */
export interface DeleteTransitGatewayConnectPeerRequest {
  /**
   * The ID of the Connect peer.
   *
   * @public
   */
  TransitGatewayConnectPeerId: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteTransitGatewayConnectPeerResult {
  /**
   * Information about the deleted Connect peer.
   *
   * @public
   */
  TransitGatewayConnectPeer?: TransitGatewayConnectPeer | undefined;
}

/**
 * @public
 */
export interface DeleteTransitGatewayMeteringPolicyRequest {
  /**
   * The ID of the transit gateway metering policy to delete.
   *
   * @public
   */
  TransitGatewayMeteringPolicyId: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteTransitGatewayMeteringPolicyResult {
  /**
   * Information about the deleted transit gateway metering policy.
   *
   * @public
   */
  TransitGatewayMeteringPolicy?: TransitGatewayMeteringPolicy | undefined;
}

/**
 * @public
 */
export interface DeleteTransitGatewayMeteringPolicyEntryRequest {
  /**
   * The ID of the transit gateway metering policy containing the entry to delete.
   *
   * @public
   */
  TransitGatewayMeteringPolicyId: string | undefined;

  /**
   * The rule number of the metering policy entry to delete.
   *
   * @public
   */
  PolicyRuleNumber: number | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteTransitGatewayMeteringPolicyEntryResult {
  /**
   * Information about the deleted transit gateway metering policy entry.
   *
   * @public
   */
  TransitGatewayMeteringPolicyEntry?: TransitGatewayMeteringPolicyEntry | undefined;
}

/**
 * @public
 */
export interface DeleteTransitGatewayMulticastDomainRequest {
  /**
   * The ID of the transit gateway multicast domain.
   *
   * @public
   */
  TransitGatewayMulticastDomainId: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteTransitGatewayMulticastDomainResult {
  /**
   * Information about the deleted transit gateway multicast domain.
   *
   * @public
   */
  TransitGatewayMulticastDomain?: TransitGatewayMulticastDomain | undefined;
}

/**
 * @public
 */
export interface DeleteTransitGatewayNetworkFunctionAttachmentRequest {
  /**
   * The ID of the network function attachment.
   *
   * @public
   */
  TransitGatewayAttachmentId: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteTransitGatewayNetworkFunctionAttachmentResult {
  /**
   * Information about the deleted network function attachment.
   *
   * @public
   */
  TransitGatewayNetworkFunctionAttachment?: TransitGatewayNetworkFunctionAttachment | undefined;
}

/**
 * @public
 */
export interface DeleteTransitGatewayPeeringAttachmentRequest {
  /**
   * The ID of the transit gateway peering attachment.
   *
   * @public
   */
  TransitGatewayAttachmentId: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteTransitGatewayPeeringAttachmentResult {
  /**
   * The transit gateway peering attachment.
   *
   * @public
   */
  TransitGatewayPeeringAttachment?: TransitGatewayPeeringAttachment | undefined;
}

/**
 * @public
 */
export interface DeleteTransitGatewayPolicyTableRequest {
  /**
   * The transit gateway policy table to delete.
   *
   * @public
   */
  TransitGatewayPolicyTableId: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteTransitGatewayPolicyTableResult {
  /**
   * Provides details about the deleted transit gateway policy table.
   *
   * @public
   */
  TransitGatewayPolicyTable?: TransitGatewayPolicyTable | undefined;
}

/**
 * @public
 */
export interface DeleteTransitGatewayPolicyTableEntryRequest {
  /**
   * The ID of the transit gateway policy table.
   *
   * @public
   */
  TransitGatewayPolicyTableId: string | undefined;

  /**
   * The rule number of the policy table entry to delete.
   *
   * @public
   */
  PolicyRuleNumber: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteTransitGatewayPolicyTableEntryResult {
  /**
   * Describes a transit gateway policy table entry
   *
   * @public
   */
  TransitGatewayPolicyTableEntry?: TransitGatewayPolicyTableEntry | undefined;
}

/**
 * @public
 */
export interface DeleteTransitGatewayPrefixListReferenceRequest {
  /**
   * The ID of the route table.
   *
   * @public
   */
  TransitGatewayRouteTableId: string | undefined;

  /**
   * The ID of the prefix list.
   *
   * @public
   */
  PrefixListId: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteTransitGatewayPrefixListReferenceResult {
  /**
   * Information about the deleted prefix list reference.
   *
   * @public
   */
  TransitGatewayPrefixListReference?: TransitGatewayPrefixListReference | undefined;
}

/**
 * @public
 */
export interface DeleteTransitGatewayRouteRequest {
  /**
   * The ID of the transit gateway route table.
   *
   * @public
   */
  TransitGatewayRouteTableId: string | undefined;

  /**
   * The CIDR range for the route. This must match the CIDR for the route exactly.
   *
   * @public
   */
  DestinationCidrBlock: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteTransitGatewayRouteResult {
  /**
   * Information about the route.
   *
   * @public
   */
  Route?: TransitGatewayRoute | undefined;
}

/**
 * @public
 */
export interface DeleteTransitGatewayRouteTableRequest {
  /**
   * The ID of the transit gateway route table.
   *
   * @public
   */
  TransitGatewayRouteTableId: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteTransitGatewayRouteTableResult {
  /**
   * Information about the deleted transit gateway route table.
   *
   * @public
   */
  TransitGatewayRouteTable?: TransitGatewayRouteTable | undefined;
}

/**
 * @public
 */
export interface DeleteTransitGatewayRouteTableAnnouncementRequest {
  /**
   * The transit gateway route table ID that's being deleted.
   *
   * @public
   */
  TransitGatewayRouteTableAnnouncementId: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteTransitGatewayRouteTableAnnouncementResult {
  /**
   * Provides details about a deleted transit gateway route table.
   *
   * @public
   */
  TransitGatewayRouteTableAnnouncement?: TransitGatewayRouteTableAnnouncement | undefined;
}

/**
 * @public
 */
export interface DeleteTransitGatewayVpcAttachmentRequest {
  /**
   * The ID of the attachment.
   *
   * @public
   */
  TransitGatewayAttachmentId: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteTransitGatewayVpcAttachmentResult {
  /**
   * Information about the deleted VPC attachment.
   *
   * @public
   */
  TransitGatewayVpcAttachment?: TransitGatewayVpcAttachment | undefined;
}

/**
 * @public
 */
export interface DeleteVerifiedAccessEndpointRequest {
  /**
   * The ID of the Verified Access endpoint.
   *
   * @public
   */
  VerifiedAccessEndpointId: string | undefined;

  /**
   * A unique, case-sensitive token that you provide to ensure idempotency of your modification request. For more information, see [Ensuring
   * idempotency](https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html).
   *
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteVerifiedAccessEndpointResult {
  /**
   * Details about the Verified Access endpoint.
   *
   * @public
   */
  VerifiedAccessEndpoint?: VerifiedAccessEndpoint | undefined;
}

/**
 * @public
 */
export interface DeleteVerifiedAccessGroupRequest {
  /**
   * The ID of the Verified Access group.
   *
   * @public
   */
  VerifiedAccessGroupId: string | undefined;

  /**
   * A unique, case-sensitive token that you provide to ensure idempotency of your modification request. For more information, see [Ensuring
   * idempotency](https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html).
   *
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteVerifiedAccessGroupResult {
  /**
   * Details about the Verified Access group.
   *
   * @public
   */
  VerifiedAccessGroup?: VerifiedAccessGroup | undefined;
}

/**
 * @public
 */
export interface DeleteVerifiedAccessInstanceRequest {
  /**
   * The ID of the Verified Access instance.
   *
   * @public
   */
  VerifiedAccessInstanceId: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * A unique, case-sensitive token that you provide to ensure idempotency of your modification request. For more information, see [Ensuring
   * idempotency](https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html).
   *
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface DeleteVerifiedAccessInstanceResult {
  /**
   * Details about the Verified Access instance.
   *
   * @public
   */
  VerifiedAccessInstance?: VerifiedAccessInstance | undefined;
}

/**
 * @public
 */
export interface DeleteVerifiedAccessTrustProviderRequest {
  /**
   * The ID of the Verified Access trust provider.
   *
   * @public
   */
  VerifiedAccessTrustProviderId: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * A unique, case-sensitive token that you provide to ensure idempotency of your modification request. For more information, see [Ensuring
   * idempotency](https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html).
   *
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface DeleteVerifiedAccessTrustProviderResult {
  /**
   * Details about the Verified Access trust provider.
   *
   * @public
   */
  VerifiedAccessTrustProvider?: VerifiedAccessTrustProvider | undefined;
}

/**
 * @public
 */
export interface DeleteVirtualEdgeNetworkGatewayRequest {
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. For more information, see [Ensure
   * Idempotency](https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html).
   *
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * The ID of the virtual edge network gateway.
   *
   * @public
   */
  VirtualEdgeNetworkGatewayId: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteVirtualEdgeNetworkGatewayResult {
  /**
   * Information about the virtual edge network gateway.
   *
   * @public
   */
  VirtualEdgeNetworkGateway?: VirtualEdgeNetworkGateway | undefined;

  /**
   * Unique, case-sensitive identifier to ensure the idempotency of the request. Only returned if a client token was provided in the
   * request.
   *
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface DeleteVirtualEdgeNetworkGatewayAllowedAdvertisementRequest {
  /**
   * The ID of the virtual edge network gateway.
   *
   * @public
   */
  VirtualEdgeNetworkGatewayId: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The IPv4 CIDR block of the allowed advertisement. You must specify either `Ipv4CidrBlock` or `Ipv6CidrBlock`, but not both.
   *
   * @public
   */
  Ipv4CidrBlock?: string | undefined;

  /**
   * The IPv6 CIDR block of the allowed advertisement. You must specify either `Ipv4CidrBlock` or `Ipv6CidrBlock`, but not both.
   *
   * @public
   */
  Ipv6CidrBlock?: string | undefined;
}

/**
 * @public
 */
export interface DeleteVirtualEdgeNetworkGatewayAllowedAdvertisementResult {
  /**
   * Information about the allowed advertisement.
   *
   * @public
   */
  VirtualEdgeNetworkGatewayAllowedAdvertisement?: VirtualEdgeNetworkGatewayAllowedAdvertisement | undefined;
}

/**
 * @public
 */
export interface DeleteVirtualEdgeNetworkGatewayRoutesRequest {
  /**
   * The ID of the virtual edge network gateway route table.
   *
   * @public
   */
  VirtualEdgeNetworkGatewayRouteTableId: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The IPv4 destination CIDR blocks of the routes to delete. You must specify either `Ipv4DestinationCidrBlocks` or
   * `Ipv6DestinationCidrBlocks`, but not both.
   *
   * @public
   */
  Ipv4DestinationCidrBlocks?: string[] | undefined;

  /**
   * The IPv6 destination CIDR blocks of the routes to delete. You must specify either `Ipv4DestinationCidrBlocks` or
   * `Ipv6DestinationCidrBlocks`, but not both.
   *
   * @public
   */
  Ipv6DestinationCidrBlocks?: string[] | undefined;
}

/**
 * @public
 */
export interface DeleteVirtualEdgeNetworkGatewayRoutesResult {
  /**
   * Information about the routes that were deleted.
   *
   * @public
   */
  VirtualEdgeNetworkGatewayRoutes?: VirtualEdgeNetworkGatewayRoute[] | undefined;
}

/**
 * @public
 */
export interface DeleteVirtualEdgeNetworkGatewayRouteTableRequest {
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. For more information, see [Ensure
   * Idempotency](https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html).
   *
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * The ID of the virtual edge network gateway route table.
   *
   * @public
   */
  VirtualEdgeNetworkGatewayRouteTableId: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteVirtualEdgeNetworkGatewayRouteTableResult {
  /**
   * Information about the virtual edge network gateway route table.
   *
   * @public
   */
  VirtualEdgeNetworkGatewayRouteTable?: VirtualEdgeNetworkGatewayRouteTable | undefined;

  /**
   * Unique, case-sensitive identifier to ensure the idempotency of the request. Only returned if a client token was provided in the
   * request.
   *
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface DeleteVirtualEdgeNetworkGatewayRouteTableAssociationRequest {
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. For more information, see [Ensure
   * Idempotency](https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html).
   *
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * The ID of the virtual edge network gateway route table association.
   *
   * @public
   */
  VirtualEdgeNetworkGatewayRouteTableAssociationId: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteVirtualEdgeNetworkGatewayRouteTableAssociationResult {
  /**
   * Information about the virtual edge network gateway route table association.
   *
   * @public
   */
  VirtualEdgeNetworkGatewayRouteTableAssociation?: VirtualEdgeNetworkGatewayRouteTableAssociation | undefined;

  /**
   * Unique, case-sensitive identifier to ensure the idempotency of the request. Only returned if a client token was provided in the
   * request.
   *
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface DeleteVirtualEdgeNetworkRouteServerPeerRequest {
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. For more information, see [Ensure
   * Idempotency](https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html).
   *
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * The ID of the route server peer.
   *
   * @public
   */
  VirtualEdgeNetworkRouteServerPeerId: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteVirtualEdgeNetworkRouteServerPeerResult {
  /**
   * Information about the route server peer.
   *
   * @public
   */
  VirtualEdgeNetworkRouteServerPeer?: VirtualEdgeNetworkRouteServerPeer | undefined;

  /**
   * Unique, case-sensitive identifier to ensure the idempotency of the request. Only returned if a client token was provided in the
   * request.
   *
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface DeleteVolumeRequest {
  /**
   * The ID of the volume.
   *
   * @public
   */
  VolumeId: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteVpcRequest {
  /**
   * The ID of the VPC.
   *
   * @public
   */
  VpcId: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteVpcBlockPublicAccessExclusionRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the exclusion.
   *
   * @public
   */
  ExclusionId: string | undefined;
}

/**
 * @public
 */
export interface DeleteVpcBlockPublicAccessExclusionResult {
  /**
   * Details about an exclusion.
   *
   * @public
   */
  VpcBlockPublicAccessExclusion?: VpcBlockPublicAccessExclusion | undefined;
}

/**
 * @public
 */
export interface DeleteVpcEncryptionControlRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the VPC Encryption Control resource to delete.
   *
   * @public
   */
  VpcEncryptionControlId: string | undefined;
}

/**
 * @public
 */
export interface DeleteVpcEncryptionControlResult {
  /**
   * Information about the deleted VPC Encryption Control configuration.
   *
   * @public
   */
  VpcEncryptionControl?: VpcEncryptionControl | undefined;
}

/**
 * @public
 */
export interface DeleteVpcEndpointConnectionNotificationsRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The IDs of the notifications.
   *
   * @public
   */
  ConnectionNotificationIds: string[] | undefined;
}

/**
 * @public
 */
export interface DeleteVpcEndpointConnectionNotificationsResult {
  /**
   * Information about the notifications that could not be deleted successfully.
   *
   * @public
   */
  Unsuccessful?: UnsuccessfulItem[] | undefined;
}

/**
 * @public
 */
export interface DeleteVpcEndpointsRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The IDs of the VPC endpoints.
   *
   * @public
   */
  VpcEndpointIds: string[] | undefined;
}

/**
 * @public
 */
export interface DeleteVpcEndpointsResult {
  /**
   * Information about the VPC endpoints that were not successfully deleted.
   *
   * @public
   */
  Unsuccessful?: UnsuccessfulItem[] | undefined;
}

/**
 * @public
 */
export interface DeleteVpcEndpointServiceConfigurationsRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The IDs of the services.
   *
   * @public
   */
  ServiceIds: string[] | undefined;
}

/**
 * @public
 */
export interface DeleteVpcEndpointServiceConfigurationsResult {
  /**
   * Information about the service configurations that were not deleted, if applicable.
   *
   * @public
   */
  Unsuccessful?: UnsuccessfulItem[] | undefined;
}

/**
 * @public
 */
export interface DeleteVpcPeeringConnectionRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the VPC peering connection.
   *
   * @public
   */
  VpcPeeringConnectionId: string | undefined;
}

/**
 * @public
 */
export interface DeleteVpcPeeringConnectionResult {
  /**
   * Returns `true` if the request succeeds; otherwise, it returns an error.
   *
   * @public
   */
  Return?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteVpnConcentratorRequest {
  /**
   * The ID of the VPN concentrator to delete.
   *
   * @public
   */
  VpnConcentratorId: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteVpnConcentratorResult {
  /**
   * Returns `true` if the request succeeds; otherwise, it returns an error.
   *
   * @public
   */
  Return?: boolean | undefined;
}

/**
 * Contains the parameters for DeleteVpnConnection.
 *
 * @public
 */
export interface DeleteVpnConnectionRequest {
  /**
   * The ID of the VPN connection.
   *
   * @public
   */
  VpnConnectionId: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * Contains the parameters for DeleteVpnConnectionRoute.
 *
 * @public
 */
export interface DeleteVpnConnectionRouteRequest {
  /**
   * The CIDR block associated with the local subnet of the customer network.
   *
   * @public
   */
  DestinationCidrBlock: string | undefined;

  /**
   * The ID of the VPN connection.
   *
   * @public
   */
  VpnConnectionId: string | undefined;
}

/**
 * Contains the parameters for DeleteVpnGateway.
 *
 * @public
 */
export interface DeleteVpnGatewayRequest {
  /**
   * The ID of the virtual private gateway.
   *
   * @public
   */
  VpnGatewayId: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface DeprovisionByoipCidrRequest {
  /**
   * The address range, in CIDR notation. The prefix must be the same prefix that you specified when you provisioned the address range.
   *
   * @public
   */
  Cidr: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface DeprovisionByoipCidrResult {
  /**
   * Information about the address range.
   *
   * @public
   */
  ByoipCidr?: ByoipCidr | undefined;
}

/**
 * @public
 */
export interface DeprovisionIpamByoasnRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The IPAM ID.
   *
   * @public
   */
  IpamId: string | undefined;

  /**
   * An ASN.
   *
   * @public
   */
  Asn: string | undefined;
}

/**
 * The Autonomous System Number (ASN) and BYOIP CIDR association.
 *
 * @public
 */
export interface Byoasn {
  /**
   * A public 2-byte or 4-byte ASN.
   *
   * @public
   */
  Asn?: string | undefined;

  /**
   * An IPAM ID.
   *
   * @public
   */
  IpamId?: string | undefined;

  /**
   * The status message.
   *
   * @public
   */
  StatusMessage?: string | undefined;

  /**
   * The provisioning state of the BYOASN.
   *
   * @public
   */
  State?: AsnState | undefined;
}

/**
 * @public
 */
export interface DeprovisionIpamByoasnResult {
  /**
   * An ASN and BYOIP CIDR association.
   *
   * @public
   */
  Byoasn?: Byoasn | undefined;
}

/**
 * @public
 */
export interface DeprovisionIpamPoolCidrRequest {
  /**
   * A check for whether you have the required permissions for the action without actually making the request and provides an error
   * response. If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the pool that has the CIDR you want to deprovision.
   *
   * @public
   */
  IpamPoolId: string | undefined;

  /**
   * The CIDR which you want to deprovision from the pool.
   *
   * @public
   */
  Cidr?: string | undefined;
}

/**
 * Details related to why an IPAM pool CIDR failed to be provisioned.
 *
 * @public
 */
export interface IpamPoolCidrFailureReason {
  /**
   * An error code related to why an IPAM pool CIDR failed to be provisioned.
   *
   * @public
   */
  Code?: IpamPoolCidrFailureCode | undefined;

  /**
   * A message related to why an IPAM pool CIDR failed to be provisioned.
   *
   * @public
   */
  Message?: string | undefined;
}

/**
 * A CIDR provisioned to an IPAM pool.
 *
 * @public
 */
export interface IpamPoolCidr {
  /**
   * The CIDR provisioned to the IPAM pool. A CIDR is a representation of an IP address and its associated network mask (or netmask) and
   * refers to a range of IP addresses. An IPv4 CIDR example is `10.24.34.0/23`. An IPv6 CIDR example is `2001:DB8::/32`.
   *
   * @public
   */
  Cidr?: string | undefined;

  /**
   * The state of the CIDR.
   *
   * @public
   */
  State?: IpamPoolCidrState | undefined;

  /**
   * Details related to why an IPAM pool CIDR failed to be provisioned.
   *
   * @public
   */
  FailureReason?: IpamPoolCidrFailureReason | undefined;

  /**
   * The IPAM pool CIDR ID.
   *
   * @public
   */
  IpamPoolCidrId?: string | undefined;

  /**
   * The netmask length of the CIDR you'd like to provision to a pool. Can be used for provisioning Amazon-provided IPv6 CIDRs to top-level
   * pools and for provisioning CIDRs to pools with source pools. Cannot be used to provision BYOIP CIDRs to top-level pools.
   * "NetmaskLength" or "Cidr" is required.
   *
   * @public
   */
  NetmaskLength?: number | undefined;
}

/**
 * @public
 */
export interface DeprovisionIpamPoolCidrResult {
  /**
   * The deprovisioned pool CIDR.
   *
   * @public
   */
  IpamPoolCidr?: IpamPoolCidr | undefined;
}

/**
 * @public
 */
export interface DeprovisionPublicIpv4PoolCidrRequest {
  /**
   * A check for whether you have the required permissions for the action without actually making the request and provides an error
   * response. If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the pool that you want to deprovision the CIDR from.
   *
   * @public
   */
  PoolId: string | undefined;

  /**
   * The CIDR you want to deprovision from the pool.
   *
   * @public
   */
  Cidr: string | undefined;
}

/**
 * @public
 */
export interface DeprovisionPublicIpv4PoolCidrResult {
  /**
   * The ID of the pool that you deprovisioned the CIDR from.
   *
   * @public
   */
  PoolId?: string | undefined;

  /**
   * The deprovisioned CIDRs.
   *
   * @public
   */
  DeprovisionedAddresses?: string[] | undefined;
}

/**
 * Contains the parameters for DeregisterImage.
 *
 * @public
 */
export interface DeregisterImageRequest {
  /**
   * The ID of the AMI.
   *
   * @public
   */
  ImageId: string | undefined;

  /**
   * Specifies whether to delete the snapshots associated with the AMI during deregistration.
   *
   * > **Note:** If a snapshot is associated with multiple AMIs, it is not deleted, regardless of this setting.
   *
   * Default: The snapshots are not deleted.
   *
   * @public
   */
  DeleteAssociatedSnapshots?: boolean | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * The snapshot ID and its deletion result code.
 *
 * @public
 */
export interface DeleteSnapshotReturnCode {
  /**
   * The ID of the snapshot.
   *
   * @public
   */
  SnapshotId?: string | undefined;

  /**
   * The result code from the snapshot deletion attempt. Possible values:
   *
   * - `success` - The snapshot was successfully deleted.
   * - `skipped` - The snapshot was not deleted because it's associated with other AMIs.
   * - `missing-permissions` - The snapshot was not deleted because the role lacks `DeleteSnapshot` permissions. For more information, see
   *   [How Amazon EBS works with IAM](https://docs.aws.amazon.com/ebs/latest/userguide/security_iam_service-with-iam.html).
   * - `internal-error` - The snapshot was not deleted due to a server error.
   * - `client-error` - The snapshot was not deleted due to a client configuration error.
   *
   * For details about an error, check the `DeleteSnapshot` event in the CloudTrail event history. For more information, see [View event
   * history](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/tutorial-event-history.html) in the *Amazon Web Services CloudTrail
   * User Guide*.
   *
   * @public
   */
  ReturnCode?: SnapshotReturnCodes | undefined;
}

/**
 * @public
 */
export interface DeregisterImageResult {
  /**
   * Returns `true` if the request succeeds; otherwise, it returns an error.
   *
   * @public
   */
  Return?: boolean | undefined;

  /**
   * The deletion result for each snapshot associated with the AMI, including the snapshot ID and its success or error code.
   *
   * @public
   */
  DeleteSnapshotResults?: DeleteSnapshotReturnCode[] | undefined;
}

/**
 * Information about the tag keys to deregister for the current Region. You can either specify individual tag keys or deregister all tag
 * keys in the current Region. You must specify either `IncludeAllTagsOfInstance` or `InstanceTagKeys` in the request
 *
 * @public
 */
export interface DeregisterInstanceTagAttributeRequest {
  /**
   * Indicates whether to deregister all tag keys in the current Region. Specify `false` to deregister all tag keys.
   *
   * @public
   */
  IncludeAllTagsOfInstance?: boolean | undefined;

  /**
   * Information about the tag keys to deregister.
   *
   * @public
   */
  InstanceTagKeys?: string[] | undefined;
}

/**
 * @public
 */
export interface DeregisterInstanceEventNotificationAttributesRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * Information about the tag keys to deregister.
   *
   * @public
   */
  InstanceTagAttribute: DeregisterInstanceTagAttributeRequest | undefined;
}

/**
 * Describes the registered tag keys for the current Region.
 *
 * @public
 */
export interface InstanceTagNotificationAttribute {
  /**
   * The registered tag keys.
   *
   * @public
   */
  InstanceTagKeys?: string[] | undefined;

  /**
   * Indicates wheter all tag keys in the current Region are registered to appear in scheduled event notifications. `true` indicates that
   * all tag keys in the current Region are registered.
   *
   * @public
   */
  IncludeAllTagsOfInstance?: boolean | undefined;
}

/**
 * @public
 */
export interface DeregisterInstanceEventNotificationAttributesResult {
  /**
   * The resulting set of tag keys.
   *
   * @public
   */
  InstanceTagAttribute?: InstanceTagNotificationAttribute | undefined;
}

/**
 * @public
 */
export interface DeregisterTransitGatewayMulticastGroupMembersRequest {
  /**
   * The ID of the transit gateway multicast domain.
   *
   * @public
   */
  TransitGatewayMulticastDomainId?: string | undefined;

  /**
   * The IP address assigned to the transit gateway multicast group.
   *
   * @public
   */
  GroupIpAddress?: string | undefined;

  /**
   * The IDs of the group members' network interfaces.
   *
   * @public
   */
  NetworkInterfaceIds?: string[] | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * Describes the deregistered transit gateway multicast group members.
 *
 * @public
 */
export interface TransitGatewayMulticastDeregisteredGroupMembers {
  /**
   * The ID of the transit gateway multicast domain.
   *
   * @public
   */
  TransitGatewayMulticastDomainId?: string | undefined;

  /**
   * The network interface IDs of the deregistered members.
   *
   * @public
   */
  DeregisteredNetworkInterfaceIds?: string[] | undefined;

  /**
   * The IP address assigned to the transit gateway multicast group.
   *
   * @public
   */
  GroupIpAddress?: string | undefined;
}

/**
 * @public
 */
export interface DeregisterTransitGatewayMulticastGroupMembersResult {
  /**
   * Information about the deregistered members.
   *
   * @public
   */
  DeregisteredMulticastGroupMembers?: TransitGatewayMulticastDeregisteredGroupMembers | undefined;
}

/**
 * @public
 */
export interface DeregisterTransitGatewayMulticastGroupSourcesRequest {
  /**
   * The ID of the transit gateway multicast domain.
   *
   * @public
   */
  TransitGatewayMulticastDomainId?: string | undefined;

  /**
   * The IP address assigned to the transit gateway multicast group.
   *
   * @public
   */
  GroupIpAddress?: string | undefined;

  /**
   * The IDs of the group sources' network interfaces.
   *
   * @public
   */
  NetworkInterfaceIds?: string[] | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * Describes the deregistered transit gateway multicast group sources.
 *
 * @public
 */
export interface TransitGatewayMulticastDeregisteredGroupSources {
  /**
   * The ID of the transit gateway multicast domain.
   *
   * @public
   */
  TransitGatewayMulticastDomainId?: string | undefined;

  /**
   * The network interface IDs of the non-registered members.
   *
   * @public
   */
  DeregisteredNetworkInterfaceIds?: string[] | undefined;

  /**
   * The IP address assigned to the transit gateway multicast group.
   *
   * @public
   */
  GroupIpAddress?: string | undefined;
}

/**
 * @public
 */
export interface DeregisterTransitGatewayMulticastGroupSourcesResult {
  /**
   * Information about the deregistered group sources.
   *
   * @public
   */
  DeregisteredMulticastGroupSources?: TransitGatewayMulticastDeregisteredGroupSources | undefined;
}

/**
 * @public
 */
export interface DescribeAccountAttributesRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The account attribute names.
   *
   * @public
   */
  AttributeNames?: AccountAttributeName[] | undefined;
}

/**
 * @public
 */
export interface DescribeAccountAttributesResult {
  /**
   * Information about the account attributes.
   *
   * @public
   */
  AccountAttributes?: AccountAttribute[] | undefined;
}

/**
 * @public
 */
export interface DescribeAccountVpcEncryptionControlRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface DescribeAccountVpcEncryptionControlResult {
  /**
   * Information about the account-level VPC Encryption Control configuration.
   *
   * @public
   */
  AccountVpcEncryptionControl?: AccountVpcEncryptionControl | undefined;
}

/**
 * A filter name and value pair that is used to return a more specific list of results from a describe operation. Filters can be used to
 * match a set of resources by specific criteria, such as tags, attributes, or IDs.
 *
 * If you specify multiple filters, the filters are joined with an `AND`, and the request returns only results that match all of the
 * specified filters.
 *
 * For more information, see [List and filter using the CLI and
 * API](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_Filtering.html#Filtering_Resources_CLI) in the *Amazon EC2 User Guide*.
 *
 * @public
 */
export interface Filter {
  /**
   * The name of the filter. Filter names are case-sensitive.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * The filter values. Filter values are case-sensitive. If you specify multiple values for a filter, the values are joined with an `OR`,
   * and the request returns all results that match any of the specified values.
   *
   * @public
   */
  Values?: string[] | undefined;
}

/**
 * @public
 */
export interface DescribeAddressesRequest {
  /**
   * One or more Elastic IP addresses.
   *
   * Default: Describes all your Elastic IP addresses.
   *
   * @public
   */
  PublicIps?: string[] | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * One or more filters. Filter names and values are case-sensitive.
   *
   * - `allocation-id` - The allocation ID for the address.
   * - `association-id` - The association ID for the address.
   * - `instance-id` - The ID of the instance the address is associated with, if any.
   * - `network-border-group` - A unique set of Availability Zones, Local Zones, or Wavelength Zones from where Amazon Web Services
   *   advertises IP addresses.
   * - `network-interface-id` - The ID of the network interface that the address is associated with, if any.
   * - `network-interface-owner-id` - The Amazon Web Services account ID of the owner.
   * - `private-ip-address` - The private IP address associated with the Elastic IP address.
   * - `public-ip` - The Elastic IP address, or the carrier IP address.
   * - `tag`:&lt;key&gt; - The key/value combination of a tag assigned to the resource. Use the tag key in the filter name and the tag value
   *   as the filter value. For example, to find all resources that have a tag with the key `Owner` and the value `TeamA`, specify
   *   `tag:Owner` for the filter name and `TeamA` for the filter value.
   * - `tag-key` - The key of a tag assigned to the resource. Use this filter to find all resources assigned a tag with a specific key,
   *   regardless of the tag value.
   *
   * @public
   */
  Filters?: Filter[] | undefined;

  /**
   * Information about the allocation IDs.
   *
   * @public
   */
  AllocationIds?: string[] | undefined;
}

/**
 * @public
 */
export interface DescribeAddressesResult {
  /**
   * Information about the Elastic IP addresses.
   *
   * @public
   */
  Addresses?: Address[] | undefined;
}

/**
 * @public
 */
export interface DescribeAddressesAttributeRequest {
  /**
   * [EC2-VPC] The allocation IDs.
   *
   * @public
   */
  AllocationIds?: string[] | undefined;

  /**
   * The attribute of the IP address.
   *
   * @public
   */
  Attribute?: AddressAttributeName | undefined;

  /**
   * The token for the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned
   * `nextToken` value.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface DescribeAddressesAttributeResult {
  /**
   * Information about the IP addresses.
   *
   * @public
   */
  Addresses?: AddressAttribute[] | undefined;

  /**
   * The token to use to retrieve the next page of results. This value is `null` when there are no more results to return.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface DescribeAddressTransfersRequest {
  /**
   * The allocation IDs of Elastic IP addresses.
   *
   * @public
   */
  AllocationIds?: string[] | undefined;

  /**
   * Specify the pagination token from a previous request to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of address transfers to return in one page of results.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface DescribeAddressTransfersResult {
  /**
   * The Elastic IP address transfer.
   *
   * @public
   */
  AddressTransfers?: AddressTransfer[] | undefined;

  /**
   * Specify the pagination token from a previous request to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface DescribeAggregateIdFormatRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * Describes the ID format for a resource.
 *
 * @public
 */
export interface IdFormat {
  /**
   * The date in UTC at which you are permanently switched over to using longer IDs. If a deadline is not yet available for this resource
   * type, this field is not returned.
   *
   * @public
   */
  Deadline?: Date | undefined;

  /**
   * The type of resource.
   *
   * @public
   */
  Resource?: string | undefined;

  /**
   * Indicates whether longer IDs (17-character IDs) are enabled for the resource.
   *
   * @public
   */
  UseLongIds?: boolean | undefined;
}

/**
 * @public
 */
export interface DescribeAggregateIdFormatResult {
  /**
   * Indicates whether all resource types in the Region are configured to use longer IDs. This value is only `true` if all users are
   * configured to use longer IDs for all resources types in the Region.
   *
   * @public
   */
  UseLongIdsAggregated?: boolean | undefined;

  /**
   * Information about each resource's ID format.
   *
   * @public
   */
  Statuses?: IdFormat[] | undefined;
}

/**
 * @public
 */
export interface DescribeApplicationStatusRequest {
  /**
   * The IDs of the instances for which to describe application status.
   *
   * @public
   */
  InstanceIds?: string[] | undefined;

  /**
   * The filters.
   *
   * - `availability-zone-id` – The ID of the Availability Zone.
   * - `status` – The instance-level application status. For valid values and their meanings, see `ApplicationStatus`.
   *
   * @public
   */
  Filters?: Filter[] | undefined;

  /**
   * The maximum number of items to return for this request. To get the next page of items, make another request with the token returned in
   * the output. For more information, see
   * [Pagination](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Query-Requests.html#api-pagination).
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The token returned from a previous paginated request. Pagination continues from the end of the items returned by the previous request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * Checks whether you have the required permissions for the operation, without actually making the request, and provides an error
   * response. If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * Describes the reason for an application status check result.
 *
 * @public
 */
export interface ApplicationStatusReason {
  /**
   * The reason code for the application status check result. Possible values:
   *
   * - `ResponseCodeMatched` – The HTTP status code returned by the health check matched the configured `StatusCodeMatcher`.
   * - `ResponseCodeMismatch` – The HTTP status code returned by the health check did not match the configured `StatusCodeMatcher`.
   * - `ConnectionTimeout` – The connection to the target timed out.
   * - `ResponseTimeout` – The health check timed out while waiting for a response from the target.
   * - `ConnectionRefused` – The target refused the health check connection.
   * - `ConnectionReset` – The target reset the health check connection before returning a response.
   *
   * Current health check results use the values in the preceding list. Legacy results that do not contain structured reason metadata can
   * instead contain a producer error type, such as `Http Status Code` or `HttpConnectTimeoutException`.
   *
   * For `ResponseCodeMatched` and `ResponseCodeMismatch`, the `statusCode` field contains the returned HTTP status code. The `protocol`
   * field contains the protocol used for the health check.
   *
   * @public
   */
  Code?: string | undefined;

  /**
   * The HTTP status code returned by the health check.
   *
   * @public
   */
  StatusCode?: number | undefined;

  /**
   * The protocol used for the health check. Possible values: `HTTP` and `HTTPS`.
   *
   * @public
   */
  Protocol?: string | undefined;
}

/**
 * Describes the details of an application status check for an instance.
 *
 * @public
 */
export interface ApplicationStatusDetail {
  /**
   * The ID of the application status check.
   *
   * @public
   */
  ApplicationStatusCheckId?: string | undefined;

  /**
   * The date and time when the check was last updated.
   *
   * @public
   */
  CheckUpdateTime?: Date | undefined;

  /**
   * The aggregation setting for the application status check. When set to `included`, the result of this check contributes to the
   * instance-level application status. When set to `excluded`, the check runs independently and does not affect the instance-level status.
   *
   * @public
   */
  Aggregation?: AggregationStatusEnum | undefined;

  /**
   * The status of the individual application status check. Possible values:
   *
   * - `passed` – The check reached its success threshold.
   * - `failed` – The check reached its failure threshold.
   * - `initializing` – The check is initializing or has not reached a success or failure threshold.
   * - `insufficient-data` – The check does not have enough data to determine a result.
   * - `not-applicable` – The check does not apply to the instance.
   *
   * This value reflects the check result and is not affected by aggregation or suppression.
   *
   * @public
   */
  Status?: ApplicationStatusCheckEnum | undefined;

  /**
   * The date and time of the last status update for this check.
   *
   * @public
   */
  StatusTimeStamp?: Date | undefined;

  /**
   * The date and time when the current status started for this check.
   *
   * @public
   */
  StatusSince?: Date | undefined;

  /**
   * The reason for the current status.
   *
   * @public
   */
  Reason?: ApplicationStatusReason | undefined;
}

/**
 * Describes the application-level health status for an instance.
 *
 * @public
 */
export interface ApplicationStatus {
  /**
   * The current instance-level application status. This status is derived from application status checks with `Aggregation` set to
   * `included`. Possible values:
   *
   * - `ok` – All included checks passed.
   * - `impaired` – At least one included check failed.
   * - `initializing` – At least one included check is initializing, and no included check is impaired.
   * - `insufficient-data` – At least one included check has insufficient data, and no included check is impaired or initializing.
   * - `not-applicable` – No checks with `Aggregation` set to `included` apply to the instance.
   * - `suppressed` – Application status reporting is suppressed for the instance.
   *
   * Checks with `Aggregation` set to `excluded` do not affect this value.
   *
   * @public
   */
  Status?: ApplicationStatusEnum | undefined;

  /**
   * The date and time of the last status update.
   *
   * @public
   */
  StatusTimeStamp?: Date | undefined;

  /**
   * The date and time when the current status started.
   *
   * @public
   */
  StatusSince?: Date | undefined;

  /**
   * The date and time when application status reporting resumes after suppression.
   *
   * @public
   */
  ResumeAt?: Date | undefined;

  /**
   * Details about the application status checks for the instance.
   *
   * @public
   */
  Details?: ApplicationStatusDetail[] | undefined;
}

/**
 * Describes the application status for an instance.
 *
 * @public
 */
export interface InstanceApplicationStatus {
  /**
   * The ID of the instance.
   *
   * @public
   */
  InstanceId?: string | undefined;

  /**
   * The Availability Zone of the instance.
   *
   * @public
   */
  AvailabilityZone?: string | undefined;

  /**
   * The ID of the Availability Zone of the instance.
   *
   * @public
   */
  AvailabilityZoneId?: string | undefined;

  /**
   * The application status for the instance.
   *
   * @public
   */
  ApplicationStatus?: ApplicationStatus | undefined;

  /**
   * The tags assigned to the instance.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * Describes the application statuses for instances.
 *
 * @public
 */
export interface ApplicationStatusesResponseType {
  /**
   * The application status information for the instances.
   *
   * @public
   */
  Instances?: InstanceApplicationStatus[] | undefined;
}

/**
 * @public
 */
export interface DescribeApplicationStatusResult {
  /**
   * The application statuses for the specified instances.
   *
   * @public
   */
  ApplicationStatuses?: ApplicationStatusesResponseType | undefined;

  /**
   * The token to include in another request to get the next page of items. This value is `null` when there are no more items to return.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface DescribeApplicationStatusCheckAssociationsRequest {
  /**
   * The IDs of the application status checks for which to describe associations.
   *
   * @public
   */
  ApplicationStatusCheckIds?: string[] | undefined;

  /**
   * The filters to use to limit the results.
   *
   * - `association-type` – The type of association. Valid values: `tag` and `instance-id`.
   *
   * @public
   */
  Filters?: Filter[] | undefined;

  /**
   * The maximum number of items to return for this request. To get the next page of items, make another request with the token returned in
   * the output. For more information, see
   * [Pagination](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Query-Requests.html#api-pagination).
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The token returned from a previous paginated request. Pagination continues from the end of the items returned by the previous request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * Checks whether you have the required permissions for the operation, without actually making the request, and provides an error
   * response. If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * Information about an application status check association. Each item in the `associationSet` of a
 * `DescribeApplicationStatusCheckAssociations` response is of this type.
 *
 * @public
 */
export interface ApplicationStatusCheckAssociationObject {
  /**
   * The ID of the application status check.
   *
   * @public
   */
  ApplicationStatusCheckId?: string | undefined;

  /**
   * The type of target that the application status check is associated with. Possible values:
   *
   * - `tag` – The check applies to current and future instances with a matching tag key-value pair.
   * - `instance-id` – The check applies to a specific instance.
   *
   * @public
   */
  AssociationType?: AssociationTypeEnum | undefined;

  /**
   * The key for the association. This value is present only for tag-based associations, where it contains the tag key. For instance-based
   * associations, this value is absent.
   *
   * @public
   */
  Key?: string | undefined;

  /**
   * The value for the association target. For tag-based associations, this is the tag value. For instance-based associations, this is the
   * instance ID (for example, `i-0123456789abcdef0`).
   *
   * @public
   */
  Value?: string | undefined;
}

/**
 * @public
 */
export interface DescribeApplicationStatusCheckAssociationsResult {
  /**
   * The associations for the specified application status checks.
   *
   * @public
   */
  Associations?: ApplicationStatusCheckAssociationObject[] | undefined;

  /**
   * The token to include in another request to get the next page of items. This value is `null` when there are no more items to return.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The tags associated with the application status checks.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface DescribeApplicationStatusChecksRequest {
  /**
   * The IDs of the application status checks to describe.
   *
   * @public
   */
  ApplicationStatusCheckIds?: string[] | undefined;

  /**
   * The filters.
   *
   * - `aggregation` – The aggregation setting. Valid values: `included` and `excluded`.
   *
   * @public
   */
  Filters?: Filter[] | undefined;

  /**
   * The maximum number of items to return for this request. To get the next page of items, make another request with the token returned in
   * the output. For more information, see
   * [Pagination](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Query-Requests.html#api-pagination).
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The token returned from a previous paginated request. Pagination continues from the end of the items returned by the previous request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * Specifies whether to include recently deleted application status checks that remain available during the deletion grace period. If you
   * omit this parameter or set it to `false`, the response includes only active checks.
   *
   * @public
   */
  IncludeAll?: boolean | undefined;

  /**
   * Checks whether you have the required permissions for the operation, without actually making the request, and provides an error
   * response. If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface DescribeApplicationStatusChecksResult {
  /**
   * Information about the application status checks.
   *
   * @public
   */
  ApplicationStatusChecks?: ApplicationStatusCheckResponseObject[] | undefined;

  /**
   * The token to include in another request to get the next page of items. This value is `null` when there are no more items to return.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface DescribeAvailabilityZonesRequest {
  /**
   * The names of the Availability Zones, Local Zones, and Wavelength Zones.
   *
   * @public
   */
  ZoneNames?: string[] | undefined;

  /**
   * The IDs of the Availability Zones, Local Zones, and Wavelength Zones.
   *
   * @public
   */
  ZoneIds?: string[] | undefined;

  /**
   * Include all Availability Zones, Local Zones, and Wavelength Zones regardless of your opt-in status.
   *
   * If you do not use this parameter, the results include only the zones for the Regions where you have chosen the option to opt in.
   *
   * @public
   */
  AllAvailabilityZones?: boolean | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The filters.
   *
   * - `group-long-name` - The long name of the zone group for the Availability Zone (for example, `US West (Oregon) 1`), the Local Zone
   *   (for example, for Zone group `us-west-2-lax-1`, it is `US West (Los Angeles)`, or the Wavelength Zone (for example, for Zone group
   *   `us-east-1-wl1`, it is `US East (Verizon)`.
   * - `group-name` - The name of the zone group for the Availability Zone (for example, `us-east-1-zg-1`), the Local Zone (for example,
   *   `us-west-2-lax-1`), or the Wavelength Zone (for example, `us-east-1-wl1`).
   * - `message` - The Zone message.
   * - `opt-in-status` - The opt-in status (`opted-in` | `not-opted-in` | `opt-in-not-required`).
   * - `parent-zone-id` - The ID of the zone that handles some of the Local Zone and Wavelength Zone control plane operations, such as API
   *   calls.
   * - `parent-zone-name` - The ID of the zone that handles some of the Local Zone and Wavelength Zone control plane operations, such as API
   *   calls.
   * - `region-name` - The name of the Region for the Zone (for example, `us-east-1`).
   * - `state` - The state of the Availability Zone, the Local Zone, or the Wavelength Zone (`available` | `unavailable` | `constrained`).
   * - `zone-id` - The ID of the Availability Zone (for example, `use1-az1`), the Local Zone (for example, `usw2-lax1-az1`), or the
   *   Wavelength Zone (for example, `us-east-1-wl1-bos-wlz-1`).
   * - `zone-name` - The name of the Availability Zone (for example, `us-east-1a`), the Local Zone (for example, `us-west-2-lax-1a`), or the
   *   Wavelength Zone (for example, `us-east-1-wl1-bos-wlz-1`).
   * - `zone-type` - The type of zone (`availability-zone` | `local-zone` | `wavelength-zone`).
   *
   * @public
   */
  Filters?: Filter[] | undefined;
}

/**
 * Describes the geography information for an Availability Zone or Local Zone.
 *
 * @public
 */
export interface AvailabilityZoneGeography {
  /**
   * The name of the geography, for example, `United States of America`.
   *
   * @public
   */
  Name?: string | undefined;
}

/**
 * Describes a message about an Availability Zone, Local Zone, or Wavelength Zone.
 *
 * @public
 */
export interface AvailabilityZoneMessage {
  /**
   * The message about the Availability Zone, Local Zone, or Wavelength Zone.
   *
   * @public
   */
  Message?: string | undefined;
}

/**
 * Describes the sub-geography information for an Availability Zone or Local Zone.
 *
 * @public
 */
export interface AvailabilityZoneSubGeography {
  /**
   * The name of the sub-geography, for example, `Oregon.`
   *
   * @public
   */
  Name?: string | undefined;
}

/**
 * Describes Availability Zones, Local Zones, and Wavelength Zones.
 *
 * @public
 */
export interface AvailabilityZone {
  /**
   * For Availability Zones, this parameter always has the value of `opt-in-not-required`.
   *
   * For Local Zones and Wavelength Zones, this parameter is the opt-in status. The possible values are `opted-in` and `not-opted-in`.
   *
   * @public
   */
  OptInStatus?: AvailabilityZoneOptInStatus | undefined;

  /**
   * Any messages about the Availability Zone, Local Zone, or Wavelength Zone.
   *
   * @public
   */
  Messages?: AvailabilityZoneMessage[] | undefined;

  /**
   * The name of the Region.
   *
   * @public
   */
  RegionName?: string | undefined;

  /**
   * The name of the Availability Zone, Local Zone, or Wavelength Zone.
   *
   * @public
   */
  ZoneName?: string | undefined;

  /**
   * The ID of the Availability Zone, Local Zone, or Wavelength Zone.
   *
   * @public
   */
  ZoneId?: string | undefined;

  /**
   * The name of the zone group. For example:
   *
   * - Availability Zones - `us-east-1-zg-1`
   * - Local Zones - `us-west-2-lax-1`
   * - Wavelength Zones - `us-east-1-wl1-bos-wlz-1`
   *
   * @public
   */
  GroupName?: string | undefined;

  /**
   * The name of the network border group.
   *
   * @public
   */
  NetworkBorderGroup?: string | undefined;

  /**
   * The type of zone.
   *
   * Valid values: `availability-zone` | `local-zone` | `wavelength-zone`
   *
   * @public
   */
  ZoneType?: string | undefined;

  /**
   * The name of the zone that handles some of the Local Zone or Wavelength Zone control plane operations, such as API calls.
   *
   * @public
   */
  ParentZoneName?: string | undefined;

  /**
   * The ID of the zone that handles some of the Local Zone or Wavelength Zone control plane operations, such as API calls.
   *
   * @public
   */
  ParentZoneId?: string | undefined;

  /**
   * The long name of the Availability Zone group, Local Zone group, or Wavelength Zone group.
   *
   * @public
   */
  GroupLongName?: string | undefined;

  /**
   * The geography information for the Availability Zone or Local Zone. The geography is returned as a list.
   *
   * @public
   */
  Geography?: AvailabilityZoneGeography[] | undefined;

  /**
   * The sub-geography information for the Availability Zone or Local Zone. The sub-geography is returned as a list.
   *
   * @public
   */
  SubGeography?: AvailabilityZoneSubGeography[] | undefined;

  /**
   * The state of the Availability Zone, Local Zone, or Wavelength Zone. The possible values are `available`, `unavailable`, and
   * `constrained`.
   *
   * @public
   */
  State?: AvailabilityZoneState | undefined;
}

/**
 * @public
 */
export interface DescribeAvailabilityZonesResult {
  /**
   * Information about the Availability Zones, Local Zones, and Wavelength Zones.
   *
   * @public
   */
  AvailabilityZones?: AvailabilityZone[] | undefined;
}

/**
 * @public
 */
export interface DescribeAwsNetworkPerformanceMetricSubscriptionsRequest {
  /**
   * The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned
   * `nextToken` value.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The token for the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * One or more filters.
   *
   * @public
   */
  Filters?: Filter[] | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * Describes an Infrastructure Performance subscription.
 *
 * @public
 */
export interface Subscription {
  /**
   * The Region or Availability Zone that's the source for the subscription. For example, `us-east-1`.
   *
   * @public
   */
  Source?: string | undefined;

  /**
   * The Region or Availability Zone that's the target for the subscription. For example, `eu-west-1`.
   *
   * @public
   */
  Destination?: string | undefined;

  /**
   * The metric used for the subscription.
   *
   * @public
   */
  Metric?: MetricType | undefined;

  /**
   * The statistic used for the subscription.
   *
   * @public
   */
  Statistic?: StatisticType | undefined;

  /**
   * The data aggregation time for the subscription.
   *
   * @public
   */
  Period?: PeriodType | undefined;
}

/**
 * @public
 */
export interface DescribeAwsNetworkPerformanceMetricSubscriptionsResult {
  /**
   * The token to use to retrieve the next page of results. This value is `null` when there are no more results to return.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * Describes the current Infrastructure Performance subscriptions.
   *
   * @public
   */
  Subscriptions?: Subscription[] | undefined;
}

/**
 * @public
 */
export interface DescribeBundleTasksRequest {
  /**
   * The bundle task IDs.
   *
   * Default: Describes all your bundle tasks.
   *
   * @public
   */
  BundleIds?: string[] | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The filters.
   *
   * - `bundle-id` - The ID of the bundle task.
   * - `error-code` - If the task failed, the error code returned.
   * - `error-message` - If the task failed, the error message returned.
   * - `instance-id` - The ID of the instance.
   * - `progress` - The level of task completion, as a percentage (for example, 20%).
   * - `s3-bucket` - The Amazon S3 bucket to store the AMI.
   * - `s3-prefix` - The beginning of the AMI name.
   * - `start-time` - The time the task started (for example, 2013-09-15T17:15:20.000Z).
   * - `state` - The state of the task (`pending` | `waiting-for-shutdown` | `bundling` | `storing` | `cancelling` | `complete` | `failed`).
   * - `update-time` - The time of the most recent update for the task.
   *
   * @public
   */
  Filters?: Filter[] | undefined;
}

/**
 * @public
 */
export interface DescribeBundleTasksResult {
  /**
   * Information about the bundle tasks.
   *
   * @public
   */
  BundleTasks?: BundleTask[] | undefined;
}

/**
 * @public
 */
export interface DescribeByoipCidrsRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned
   * `nextToken` value.
   *
   * @public
   */
  MaxResults: number | undefined;

  /**
   * The token for the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}
