// smithy-typescript generated code
import type {
  _InstanceType,
  AddressAttributeName,
  AmdSevSnpSpecification,
  ApplianceModeSupportValue,
  ArchitectureValues,
  AutoAcceptSharedAttachmentsValue,
  BootModeValues,
  CapacityReservationInstancePlatform,
  CurrencyCodeValues,
  DefaultRouteTableAssociationValue,
  DefaultRouteTablePropagationValue,
  DnsSupportValue,
  EncryptionSupportOptionValue,
  ExcessCapacityTerminationPolicy,
  HostnameType,
  HttpTokensState,
  ImdsSupportValues,
  InstanceAttributeName,
  InstanceAutoRecoveryState,
  InstanceBandwidthWeighting,
  InstanceInterruptionBehavior,
  InstanceMetadataEndpointState,
  InstanceMetadataProtocolState,
  InstanceMetadataTagsState,
  InternetGatewayBlockMode,
  InternetGatewayExclusionMode,
  IpAddressType,
  Ipv6SupportValue,
  ManagedResourceDefaultVisibility,
  MarketType,
  MembershipType,
  MultiAzConfigurationType,
  MultipathResilienceMode,
  NestedVirtualizationSpecification,
  OperationType,
  PayerResponsibility,
  PayerResponsibilityScope,
  PayerResponsibilityType,
  PermissionType,
  PublicIpDnsOption,
  ReportInstanceReasonCodes,
  ReportStatusType,
  ResetFpgaImageAttributeName,
  ResetImageAttributeName,
  RouteServerPersistRoutesAction,
  RuleAction,
  SecondaryInterfaceType,
  SecondaryInterfaceVlanMode,
  SecurityGroupReferencingSupportValue,
  SeverityLabel,
  ShutdownBehavior,
  SnapshotAttributeName,
  SnapshotState,
  SpotInstanceType,
  SSEType,
  Status,
  TargetStorageTier,
  TpmSupportValues,
  TrafficDirection,
  TrafficMirrorFilterRuleField,
  TrafficMirrorNetworkService,
  TrafficMirrorRuleAction,
  TrafficMirrorSessionField,
  TransitGatewayAttachmentNatGatewaySupportState,
  TransitGatewayAttachmentNatGatewaySupportValue,
  TransitGatewayAttachmentNatSystemRouteSupportValue,
  TransitGatewayAttachmentResourceType,
  TransitGatewayPeeringAttachmentMultipathResilienceMode,
  TrimOnAttach,
  VerificationMethod,
  VerifiedAccessEndpointProtocol,
  VolumeType,
  VpcEncryptionControlExclusionStateInput,
  VpcEncryptionControlMode,
  VpcTenancy,
  VpnEcmpSupportValue,
  VpnTunnelBandwidth,
} from "./enums";
import type {
  AddedPrincipal,
  AddPrefixListEntry,
  AddressAttribute,
  ByoipCidr,
  CapacityReservation,
  ClientVpnAuthorizationRuleStatus,
  EnaSrdSpecification,
  IamInstanceProfileAssociation,
  IamInstanceProfileSpecification,
  IpamRoutingPolicyRegistrationDelta,
  IpPermission,
  PortRange,
  RouteTableAssociationState,
  TagSpecification,
  TransitGatewayAttachment,
  TransitGatewayClientVpnAttachment,
  TransitGatewayMulticastDomainAssociations,
  TransitGatewayPeeringAttachment,
  TransitGatewayVpcAttachment,
  UnsuccessfulItem,
  VerifiedAccessInstance,
  VerifiedAccessSseSpecificationResponse,
  VerifiedAccessTrustProvider,
  VpnAdditionalKeyExchangeRequest,
} from "./models_0";
import type {
  AttributeValue,
  BlockDeviceMapping,
  ConnectionTrackingSpecificationRequest,
  CreditSpecificationRequest,
  ElasticGpuSpecification,
  ExternalAuthorityConfiguration,
  InstanceIpv6Address,
  IpamScope,
  LaunchTemplate,
  LocalGatewayRoute,
  ManagedPrefixList,
  MetricCategory,
  OperatorRequest,
  Placement,
  StandbyVolumeAvailabilityZoneRequest,
  VpcEncryptionControl,
} from "./models_1";
import type {
  DnsOptionsSpecification,
  IcmpTypeCode,
  IKEVersionsRequestListValue,
  InstanceFlexCostAllocationPolicyDocument,
  NatFlexCostAllocationPolicyDocument,
  PayerResponsibilityEntry,
  PcxFlexCostAllocationPolicyDocument,
  Phase1DHGroupNumbersRequestListValue,
  Phase1EncryptionAlgorithmsRequestListValue,
  Phase1IntegrityAlgorithmsRequestListValue,
  RouteServer,
  SubnetConfiguration,
  TrafficMirrorFilter,
  TrafficMirrorFilterRule,
  TrafficMirrorPortRangeRequest,
  TrafficMirrorSession,
  TransitGateway,
  TransitGatewayMeteringPolicy,
  TransitGatewayNetworkFunctionAttachment,
  TransitGatewayPolicyTableEntry,
  TransitGatewayPrefixListReference,
  TransitGatewayRequestPolicyRule,
  TransitGatewayRoute,
  VerifiedAccessEndpoint,
  VerifiedAccessGroup,
  VerifiedAccessSseSpecificationRequest,
  VpcBlockPublicAccessExclusion,
  VpnTunnelLogOptionsSpecification,
} from "./models_2";
import type {
  Byoasn,
  Filter,
  InstanceTagNotificationAttribute,
  IpamPoolCidr,
  Phase2DHGroupNumbersRequestListValue,
  Phase2EncryptionAlgorithmsRequestListValue,
  Phase2IntegrityAlgorithmsRequestListValue,
  VpnConnection,
} from "./models_3";
import type {
  AttributeBooleanValue,
  CapacityBlock,
  CapacityBlockExtension,
  ClientVpnConnectionStatus,
  InstanceState,
  Monitoring,
} from "./models_4";
import type {
  CreateVolumePermission,
  InstanceNetworkInterfaceSpecification,
  LaunchTemplateConfig,
  NetworkInsightsAccessScopeAnalysis,
  NetworkInsightsAnalysis,
  PublicIpv4PoolRange,
  ReservedInstancesConfiguration,
  RunInstancesMonitoringEnabled,
  ScheduledInstance,
  SpotFleetRequestConfigData,
  SpotInstanceRequest,
  SpotPlacement,
  VerifiedAccessInstanceLoggingConfiguration,
} from "./models_5";
import type { VolumeModification, VpcBlockPublicAccessOptions } from "./models_6";
import type {
  CapacityReservationSpecification,
  EnclaveOptionsRequest,
  ManagedResourceVisibilitySettings,
  Purchase,
  TransitGatewayNatRule,
} from "./models_7";

/**
 * @public
 */
export interface ModifyIpamRoutingPolicyRegistrationRequest {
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
   * The IP address prefix in CIDR notation identifying the routing policy registration to modify.
   *
   * @public
   */
  Cidr: string | undefined;

  /**
   * The updated list of Autonomous System Numbers (ASNs) authorized to originate the prefix.
   *
   * @public
   */
  Asns: string[] | undefined;

  /**
   * Specifies whether to permit more specific route announcements than the CIDR prefix. Default: `false`.
   *
   * @public
   */
  PermitMoreSpecificAnnouncements?: boolean | undefined;

  /**
   * The new maximum prefix length that the ASNs are authorized to announce. Must be greater than or equal to the prefix length of the CIDR.
   *
   * @public
   */
  MaxLength?: number | undefined;

  /**
   * A new description for the routing policy registration.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * Forces the modification even if it conflicts with an announced route. Default: `false`.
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
export interface ModifyIpamRoutingPolicyRegistrationResult {
  /**
   * Information about the routing policy registration delta created by this modification.
   *
   * @public
   */
  IpamRoutingPolicyRegistrationDelta?: IpamRoutingPolicyRegistrationDelta | undefined;
}

/**
 * @public
 */
export interface ModifyIpamScopeRequest {
  /**
   * A check for whether you have the required permissions for the action without actually making the request and provides an error
   * response. If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the scope you want to modify.
   *
   * @public
   */
  IpamScopeId: string | undefined;

  /**
   * The description of the scope you want to modify.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The configuration that links an Amazon VPC IPAM scope to an external authority system. It specifies the type of external system and the
   * external resource identifier that identifies your account or instance in that system.
   *
   * In IPAM, an external authority is a third-party IP address management system that provides CIDR blocks when you provision address space
   * for top-level IPAM pools. This allows you to use your existing IP management system to control which address ranges are allocated to
   * Amazon Web Services while using Amazon VPC IPAM to manage subnets within those ranges.
   *
   * @public
   */
  ExternalAuthorityConfiguration?: ExternalAuthorityConfiguration | undefined;

  /**
   * Remove the external authority configuration. `true` to remove.
   *
   * @public
   */
  RemoveExternalAuthorityConfiguration?: boolean | undefined;
}

/**
 * @public
 */
export interface ModifyIpamScopeResult {
  /**
   * The results of the modification.
   *
   * @public
   */
  IpamScope?: IpamScope | undefined;
}

/**
 * @public
 */
export interface ModifyLaunchTemplateRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * Unique, case-sensitive identifier you provide to ensure the idempotency of the request. If a client token isn't specified, a randomly
   * generated token is used in the request to ensure idempotency.
   *
   * For more information, see [Ensuring idempotency](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html).
   *
   * Constraint: Maximum 128 ASCII characters.
   *
   * @public
   */
  ClientToken?: string | undefined;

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
   * The version number of the launch template to set as the default version.
   *
   * @public
   */
  DefaultVersion?: string | undefined;
}

/**
 * @public
 */
export interface ModifyLaunchTemplateResult {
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
export interface ModifyLocalGatewayRouteRequest {
  /**
   * The CIDR block used for destination matches. The value that you provide must match the CIDR of an existing route in the table.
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
   * The ID of the virtual interface group.
   *
   * @public
   */
  LocalGatewayVirtualInterfaceGroupId?: string | undefined;

  /**
   * The ID of the network interface.
   *
   * @public
   */
  NetworkInterfaceId?: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the prefix list. Use a prefix list in place of `DestinationCidrBlock`. You cannot use `DestinationPrefixListId` and
   * `DestinationCidrBlock` in the same request.
   *
   * @public
   */
  DestinationPrefixListId?: string | undefined;
}

/**
 * @public
 */
export interface ModifyLocalGatewayRouteResult {
  /**
   * Information about the local gateway route table.
   *
   * @public
   */
  Route?: LocalGatewayRoute | undefined;
}

/**
 * An entry for a prefix list.
 *
 * @public
 */
export interface RemovePrefixListEntry {
  /**
   * The CIDR block.
   *
   * @public
   */
  Cidr: string | undefined;
}

/**
 * @public
 */
export interface ModifyManagedPrefixListRequest {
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

  /**
   * The current version of the prefix list.
   *
   * @public
   */
  CurrentVersion?: number | undefined;

  /**
   * A name for the prefix list.
   *
   * @public
   */
  PrefixListName?: string | undefined;

  /**
   * One or more entries to add to the prefix list.
   *
   * @public
   */
  AddEntries?: AddPrefixListEntry[] | undefined;

  /**
   * One or more entries to remove from the prefix list.
   *
   * @public
   */
  RemoveEntries?: RemovePrefixListEntry[] | undefined;

  /**
   * The maximum number of entries for the prefix list. You cannot modify the entries of a prefix list and modify the size of a prefix list
   * at the same time.
   *
   * If any of the resources that reference the prefix list cannot support the new maximum size, the modify operation fails. Check the state
   * message for the IDs of the first ten resources that do not support the new maximum size.
   *
   * @public
   */
  MaxEntries?: number | undefined;

  /**
   * Indicates whether synchronization with an IPAM prefix list resolver should be enabled for this managed prefix list. When enabled, the
   * prefix list CIDRs are automatically updated based on the associated resolver's CIDR selection rules.
   *
   * @public
   */
  IpamPrefixListResolverSyncEnabled?: boolean | undefined;
}

/**
 * @public
 */
export interface ModifyManagedPrefixListResult {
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
export interface ModifyManagedResourceVisibilityRequest {
  /**
   * Checks whether you have the required permissions for the operation, without actually making the request, and provides an error
   * response. If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The default visibility setting for managed resources. Valid values: `hidden` | `visible`.
   *
   * @public
   */
  DefaultVisibility: ManagedResourceDefaultVisibility | undefined;
}

/**
 * @public
 */
export interface ModifyManagedResourceVisibilityResult {
  /**
   * The updated managed resource visibility settings for the account.
   *
   * @public
   */
  Visibility?: ManagedResourceVisibilitySettings | undefined;
}

/**
 * @public
 */
export interface ModifyMetricCategoryRequest {
  /**
   * The ID of the metric category.
   *
   * @public
   */
  MetricCategoryId: string | undefined;

  /**
   * The names of the metrics for the metric category. These metrics replace the existing metrics, and must differ from the current set.
   *
   * Specify each metric by its Amazon CloudWatch metric name or its OpenTelemetry metric name. The two names for a measurement are separate
   * entries, and you can include both.
   *
   * In Regions where Amazon CloudWatch OpenTelemetry metrics aren't available, you can't specify OpenTelemetry metric names.
   *
   * @public
   */
  Metrics: string[] | undefined;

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
export interface ModifyMetricCategoryResult {
  /**
   * Information about the metric category.
   *
   * @public
   */
  MetricCategory?: MetricCategory | undefined;
}

/**
 * @public
 */
export interface ModifyNetworkingFlexCostAllocationPolicyRequest {
  /**
   * The ID of the flex cost allocation policy to modify. This parameter is required.
   *
   * @public
   */
  FcaPolicyId: string | undefined;

  /**
   * The updated policy document that defines cost allocation for NAT gateways.
   *
   * @public
   */
  NatFcaPolicyDocument?: NatFlexCostAllocationPolicyDocument | undefined;

  /**
   * The updated policy document that defines cost allocation for EC2 instances.
   *
   * @public
   */
  InstanceFcaPolicyDocument?: InstanceFlexCostAllocationPolicyDocument | undefined;

  /**
   * The updated policy document that defines cost allocation for Amazon VPC peering connections.
   *
   * @public
   */
  PcxFcaPolicyDocument?: PcxFlexCostAllocationPolicyDocument | undefined;

  /**
   * Specifies whether showback reporting is enabled for the policy. If you omit this parameter, the current setting is unchanged.
   *
   * @public
   */
  ShowBackEnabled?: boolean | undefined;

  /**
   * A description for the policy. The description can be up to 1024 characters long.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. For more information, see [Ensuring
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
export interface ModifyNetworkingFlexCostAllocationPolicyResult {
  /**
   * The ID of the flex cost allocation policy.
   *
   * @public
   */
  FcaPolicyId?: string | undefined;

  /**
   * The date and time when the policy was updated.
   *
   * @public
   */
  UpdatedAt?: Date | undefined;

  /**
   * The version number of the policy that this modification created.
   *
   * @public
   */
  Version?: number | undefined;

  /**
   * The date and time when the new version of the policy is expected to apply to network traffic.
   *
   * @public
   */
  VersionExpectedEffectiveAt?: Date | undefined;
}

/**
 * Describes an attachment change.
 *
 * @public
 */
export interface NetworkInterfaceAttachmentChanges {
  /**
   * The default number of the ENA queues.
   *
   * @public
   */
  DefaultEnaQueueCount?: boolean | undefined;

  /**
   * The number of ENA queues to be created with the instance.
   *
   * @public
   */
  EnaQueueCount?: number | undefined;

  /**
   * The ID of the network interface attachment.
   *
   * @public
   */
  AttachmentId?: string | undefined;

  /**
   * Indicates whether the network interface is deleted when the instance is terminated.
   *
   * @public
   */
  DeleteOnTermination?: boolean | undefined;
}

/**
 * Contains the parameters for ModifyNetworkInterfaceAttribute.
 *
 * @public
 */
export interface ModifyNetworkInterfaceAttributeRequest {
  /**
   * Updates the ENA Express configuration for the network interface that’s attached to the instance.
   *
   * @public
   */
  EnaSrdSpecification?: EnaSrdSpecification | undefined;

  /**
   * If you’re modifying a network interface in a dual-stack or IPv6-only subnet, you have the option to assign a primary IPv6 IP address. A
   * primary IPv6 address is an IPv6 GUA address associated with an ENI that you have enabled to use a primary IPv6 address. Use this option
   * if the instance that this ENI will be attached to relies on its IPv6 address not changing. Amazon Web Services will automatically
   * assign an IPv6 address associated with the ENI attached to your instance to be the primary IPv6 address. Once you enable an IPv6 GUA
   * address to be a primary IPv6, you cannot disable it. When you enable an IPv6 GUA address to be a primary IPv6, the first IPv6 GUA will
   * be made the primary IPv6 address until the instance is terminated or the network interface is detached. If you have multiple IPv6
   * addresses associated with an ENI attached to your instance and you enable a primary IPv6 address, the first IPv6 GUA address associated
   * with the ENI becomes the primary IPv6 address.
   *
   * @public
   */
  EnablePrimaryIpv6?: boolean | undefined;

  /**
   * A connection tracking specification.
   *
   * @public
   */
  ConnectionTrackingSpecification?: ConnectionTrackingSpecificationRequest | undefined;

  /**
   * Indicates whether to assign a public IPv4 address to a network interface. This option can be enabled for any network interface but will
   * only apply to the primary network interface (eth0).
   *
   * @public
   */
  AssociatePublicIpAddress?: boolean | undefined;

  /**
   * A list of subnet IDs to associate with the network interface.
   *
   * @public
   */
  AssociatedSubnetIds?: string[] | undefined;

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

  /**
   * A description for the network interface.
   *
   * @public
   */
  Description?: AttributeValue | undefined;

  /**
   * Enable or disable source/destination checks, which ensure that the instance is either the source or the destination of any traffic that
   * it receives. If the value is `true`, source/destination checks are enabled; otherwise, they are disabled. The default value is `true`.
   * You must disable source/destination checks if the instance runs services such as network address translation, routing, or firewalls.
   *
   * @public
   */
  SourceDestCheck?: AttributeBooleanValue | undefined;

  /**
   * Changes the security groups for the network interface. The new set of groups you specify replaces the current set. You must specify at
   * least one group, even if it's just the default security group in the VPC. You must specify the ID of the security group, not the name.
   *
   * @public
   */
  Groups?: string[] | undefined;

  /**
   * Information about the interface attachment. If modifying the `delete on termination` attribute, you must specify the ID of the
   * interface attachment.
   *
   * @public
   */
  Attachment?: NetworkInterfaceAttachmentChanges | undefined;
}

/**
 * @public
 */
export interface ModifyPrivateDnsNameOptionsRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the instance.
   *
   * @public
   */
  InstanceId: string | undefined;

  /**
   * The type of hostname for EC2 instances. For IPv4 only subnets, an instance DNS name must be based on the instance IPv4 address. For
   * IPv6 only subnets, an instance DNS name must be based on the instance ID. For dual-stack subnets, you can specify whether DNS names use
   * the instance IPv4 address or the instance ID.
   *
   * @public
   */
  PrivateDnsHostnameType?: HostnameType | undefined;

  /**
   * Indicates whether to respond to DNS queries for instance hostnames with DNS A records.
   *
   * @public
   */
  EnableResourceNameDnsARecord?: boolean | undefined;

  /**
   * Indicates whether to respond to DNS queries for instance hostnames with DNS AAAA records.
   *
   * @public
   */
  EnableResourceNameDnsAAAARecord?: boolean | undefined;
}

/**
 * @public
 */
export interface ModifyPrivateDnsNameOptionsResult {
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
export interface ModifyPublicIpDnsNameOptionsRequest {
  /**
   * A network interface ID.
   *
   * @public
   */
  NetworkInterfaceId: string | undefined;

  /**
   * The public hostname type. For more information, see [EC2 instance hostnames, DNS names, and
   * domains](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-naming.html) in the *Amazon EC2 User Guide*.
   *
   * - `public-dual-stack-dns-name`: A dual-stack public hostname for a network interface. Requests from within the VPC resolve to both the
   *   private IPv4 address and the IPv6 Global Unicast Address of the network interface. Requests from the internet resolve to both the
   *   public IPv4 and the IPv6 GUA address of the network interface.
   * - `public-ipv4-dns-name`: An IPv4-enabled public hostname for a network interface. Requests from within the VPC resolve to the private
   *   primary IPv4 address of the network interface. Requests from the internet resolve to the public IPv4 address of the network
   *   interface.
   * - `public-ipv6-dns-name`: An IPv6-enabled public hostname for a network interface. Requests from within the VPC or from the internet
   *   resolve to the IPv6 GUA of the network interface.
   *
   * @public
   */
  HostnameType: PublicIpDnsOption | undefined;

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
export interface ModifyPublicIpDnsNameOptionsResult {
  /**
   * Whether or not the request was successful.
   *
   * @public
   */
  Successful?: boolean | undefined;
}

/**
 * Contains the parameters for ModifyReservedInstances.
 *
 * @public
 */
export interface ModifyReservedInstancesRequest {
  /**
   * The IDs of the Reserved Instances to modify.
   *
   * @public
   */
  ReservedInstancesIds: string[] | undefined;

  /**
   * A unique, case-sensitive token you provide to ensure idempotency of your modification request. For more information, see [Ensuring
   * Idempotency](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html).
   *
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * The configuration settings for the Reserved Instances to modify.
   *
   * @public
   */
  TargetConfigurations: ReservedInstancesConfiguration[] | undefined;
}

/**
 * Contains the output of ModifyReservedInstances.
 *
 * @public
 */
export interface ModifyReservedInstancesResult {
  /**
   * The ID for the modification.
   *
   * @public
   */
  ReservedInstancesModificationId?: string | undefined;
}

/**
 * @public
 */
export interface ModifyRouteServerRequest {
  /**
   * The ID of the route server to modify.
   *
   * @public
   */
  RouteServerId: string | undefined;

  /**
   * Specifies whether to persist routes after all BGP sessions are terminated.
   *
   * - enable: Routes will be persisted in FIB and RIB after all BGP sessions are terminated.
   * - disable: Routes will not be persisted in FIB and RIB after all BGP sessions are terminated.
   * - reset: If a route server has persisted routes due to all BGP sessions having ended, reset will withdraw all routes and reset route
   *   server to an empty FIB and RIB.
   *
   * @public
   */
  PersistRoutes?: RouteServerPersistRoutesAction | undefined;

  /**
   * The number of minutes a route server will wait after BGP is re-established to unpersist the routes in the FIB and RIB. Value must be in
   * the range of 1-5. Required if PersistRoutes is `enabled`.
   *
   * If you set the duration to 1 minute, then when your network appliance re-establishes BGP with route server, it has 1 minute to relearn
   * it's adjacent network and advertise those routes to route server before route server resumes normal functionality. In most cases, 1
   * minute is probably sufficient. If, however, you have concerns that your BGP network may not be capable of fully re-establishing and
   * re-learning everything in 1 minute, you can increase the duration up to 5 minutes.
   *
   * @public
   */
  PersistRoutesDuration?: number | undefined;

  /**
   * Specifies whether to enable SNS notifications for route server events. Enabling SNS notifications persists BGP status changes to an SNS
   * topic provisioned by Amazon Web Services.
   *
   * @public
   */
  SnsNotificationsEnabled?: boolean | undefined;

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
export interface ModifyRouteServerResult {
  /**
   * Information about the modified route server.
   *
   * @public
   */
  RouteServer?: RouteServer | undefined;
}

/**
 * Describes a security group rule.
 *
 * You must specify exactly one of the following parameters, based on the rule type:
 *
 * - CidrIpv4
 * - CidrIpv6
 * - PrefixListId
 * - ReferencedGroupId
 *
 * > **Note:** Amazon Web Services [canonicalizes](https://en.wikipedia.org/wiki/Canonicalization) IPv4 and IPv6 CIDRs. For example, if
 * > you specify 100.68.0.18/18 for the CIDR block, Amazon Web Services canonicalizes the CIDR block to 100.68.0.0/18. Any subsequent
 * > DescribeSecurityGroups and DescribeSecurityGroupRules calls will return the canonicalized form of the CIDR block. Additionally, if
 * > you attempt to add another rule with the non-canonical form of the CIDR (such as 100.68.0.18/18) and there is already a rule for the
 * > canonicalized form of the CIDR block (such as 100.68.0.0/18), the API throws an duplicate rule error.
 *
 * When you modify a rule, you cannot change the rule type. For example, if the rule uses an IPv4 address range, you must use `CidrIpv4`
 * to specify a new IPv4 address range.
 *
 * @public
 */
export interface SecurityGroupRuleRequest {
  /**
   * The IP protocol name (`tcp`, `udp`, `icmp`, `icmpv6`) or number (see [Protocol
   * Numbers](http://www.iana.org/assignments/protocol-numbers/protocol-numbers.xhtml)).
   *
   * Use `-1` to specify all protocols.
   *
   * @public
   */
  IpProtocol?: string | undefined;

  /**
   * If the protocol is TCP or UDP, this is the start of the port range. If the protocol is ICMP or ICMPv6, this is the ICMP type or -1 (all
   * ICMP types).
   *
   * @public
   */
  FromPort?: number | undefined;

  /**
   * If the protocol is TCP or UDP, this is the end of the port range. If the protocol is ICMP or ICMPv6, this is the ICMP code or -1 (all
   * ICMP codes). If the start port is -1 (all ICMP types), then the end port must be -1 (all ICMP codes).
   *
   * @public
   */
  ToPort?: number | undefined;

  /**
   * The IPv4 CIDR range. To specify a single IPv4 address, use the /32 prefix length.
   *
   * @public
   */
  CidrIpv4?: string | undefined;

  /**
   * The IPv6 CIDR range. To specify a single IPv6 address, use the /128 prefix length.
   *
   * @public
   */
  CidrIpv6?: string | undefined;

  /**
   * The ID of the prefix list.
   *
   * @public
   */
  PrefixListId?: string | undefined;

  /**
   * The ID of the security group that is referenced in the security group rule.
   *
   * @public
   */
  ReferencedGroupId?: string | undefined;

  /**
   * The description of the security group rule.
   *
   * @public
   */
  Description?: string | undefined;
}

/**
 * Describes an update to a security group rule.
 *
 * @public
 */
export interface SecurityGroupRuleUpdate {
  /**
   * The ID of the security group rule.
   *
   * @public
   */
  SecurityGroupRuleId: string | undefined;

  /**
   * Information about the security group rule.
   *
   * @public
   */
  SecurityGroupRule?: SecurityGroupRuleRequest | undefined;
}

/**
 * @public
 */
export interface ModifySecurityGroupRulesRequest {
  /**
   * The ID of the security group.
   *
   * @public
   */
  GroupId: string | undefined;

  /**
   * Information about the security group properties to update.
   *
   * @public
   */
  SecurityGroupRules: SecurityGroupRuleUpdate[] | undefined;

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
export interface ModifySecurityGroupRulesResult {
  /**
   * Returns `true` if the request succeeds; otherwise, returns an error.
   *
   * @public
   */
  Return?: boolean | undefined;
}

/**
 * Describes modifications to the list of create volume permissions for a volume.
 *
 * @public
 */
export interface CreateVolumePermissionModifications {
  /**
   * Adds the specified Amazon Web Services account ID or group to the list.
   *
   * @public
   */
  Add?: CreateVolumePermission[] | undefined;

  /**
   * Removes the specified Amazon Web Services account ID or group from the list.
   *
   * @public
   */
  Remove?: CreateVolumePermission[] | undefined;
}

/**
 * @public
 */
export interface ModifySnapshotAttributeRequest {
  /**
   * The snapshot attribute to modify. Only volume creation permissions can be modified.
   *
   * @public
   */
  Attribute?: SnapshotAttributeName | undefined;

  /**
   * A JSON representation of the snapshot attribute modification.
   *
   * @public
   */
  CreateVolumePermission?: CreateVolumePermissionModifications | undefined;

  /**
   * The group to modify for the snapshot.
   *
   * @public
   */
  GroupNames?: string[] | undefined;

  /**
   * The type of operation to perform to the attribute.
   *
   * @public
   */
  OperationType?: OperationType | undefined;

  /**
   * The ID of the snapshot.
   *
   * @public
   */
  SnapshotId: string | undefined;

  /**
   * The account ID to modify for the snapshot.
   *
   * @public
   */
  UserIds?: string[] | undefined;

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
export interface ModifySnapshotTierRequest {
  /**
   * The ID of the snapshot.
   *
   * @public
   */
  SnapshotId: string | undefined;

  /**
   * The name of the storage tier. You must specify `archive`.
   *
   * @public
   */
  StorageTier?: TargetStorageTier | undefined;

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
export interface ModifySnapshotTierResult {
  /**
   * The ID of the snapshot.
   *
   * @public
   */
  SnapshotId?: string | undefined;

  /**
   * The date and time when the archive process was started.
   *
   * @public
   */
  TieringStartTime?: Date | undefined;
}

/**
 * Contains the parameters for ModifySpotFleetRequest.
 *
 * @public
 */
export interface ModifySpotFleetRequestRequest {
  /**
   * The launch template and overrides. You can only use this parameter if you specified a launch template (`LaunchTemplateConfigs`) in your
   * Spot Fleet request. If you specified `LaunchSpecifications` in your Spot Fleet request, then omit this parameter.
   *
   * @public
   */
  LaunchTemplateConfigs?: LaunchTemplateConfig[] | undefined;

  /**
   * The number of On-Demand Instances in the fleet.
   *
   * @public
   */
  OnDemandTargetCapacity?: number | undefined;

  /**
   * Reserved.
   *
   * @public
   */
  Context?: string | undefined;

  /**
   * The ID of the Spot Fleet request.
   *
   * @public
   */
  SpotFleetRequestId: string | undefined;

  /**
   * The size of the fleet.
   *
   * @public
   */
  TargetCapacity?: number | undefined;

  /**
   * Indicates whether running instances should be terminated if the target capacity of the Spot Fleet request is decreased below the
   * current size of the Spot Fleet.
   *
   * Supported only for fleets of type `maintain`.
   *
   * @public
   */
  ExcessCapacityTerminationPolicy?: ExcessCapacityTerminationPolicy | undefined;
}

/**
 * Contains the output of ModifySpotFleetRequest.
 *
 * @public
 */
export interface ModifySpotFleetRequestResponse {
  /**
   * If the request succeeds, the response returns `true`. If the request fails, no response is returned, and instead an error message is
   * returned.
   *
   * @public
   */
  Return?: boolean | undefined;
}

/**
 * @public
 */
export interface ModifySubnetAttributeRequest {
  /**
   * Specify `true` to indicate that network interfaces created in the specified subnet should be assigned an IPv6 address. This includes a
   * network interface that's created when launching an instance into the subnet (the instance therefore receives an IPv6 address).
   *
   * If you enable the IPv6 addressing feature for your subnet, your network interface or instance only receives an IPv6 address if it's
   * created using version `2016-11-15` or later of the Amazon EC2 API.
   *
   * @public
   */
  AssignIpv6AddressOnCreation?: AttributeBooleanValue | undefined;

  /**
   * Specify `true` to indicate that network interfaces attached to instances created in the specified subnet should be assigned a public
   * IPv4 address.
   *
   * Amazon Web Services charges for all public IPv4 addresses, including public IPv4 addresses associated with running instances and
   * Elastic IP addresses. For more information, see the *Public IPv4 Address* tab on the [Amazon VPC pricing
   * page](http://aws.amazon.com/vpc/pricing/).
   *
   * @public
   */
  MapPublicIpOnLaunch?: AttributeBooleanValue | undefined;

  /**
   * The ID of the subnet.
   *
   * @public
   */
  SubnetId: string | undefined;

  /**
   * Specify `true` to indicate that network interfaces attached to instances created in the specified subnet should be assigned a
   * customer-owned IPv4 address.
   *
   * When this value is `true`, you must specify the customer-owned IP pool using `CustomerOwnedIpv4Pool`.
   *
   * @public
   */
  MapCustomerOwnedIpOnLaunch?: AttributeBooleanValue | undefined;

  /**
   * The customer-owned IPv4 address pool associated with the subnet.
   *
   * You must set this value when you specify `true` for `MapCustomerOwnedIpOnLaunch`.
   *
   * @public
   */
  CustomerOwnedIpv4Pool?: string | undefined;

  /**
   * Indicates whether DNS queries made to the Amazon-provided DNS Resolver in this subnet should return synthetic IPv6 addresses for
   * IPv4-only destinations.
   *
   * You must first configure a NAT gateway in a public subnet (separate from the subnet containing the IPv6-only workloads). For example,
   * the subnet containing the NAT gateway should have a `0.0.0.0/0` route pointing to the internet gateway. For more information, see
   * [Configure DNS64 and
   * NAT64](https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-nat64-dns64.html#nat-gateway-nat64-dns64-walkthrough) in
   * the *Amazon VPC User Guide*.
   *
   * @public
   */
  EnableDns64?: AttributeBooleanValue | undefined;

  /**
   * The type of hostname to assign to instances in the subnet at launch. For IPv4-only and dual-stack (IPv4 and IPv6) subnets, an instance
   * DNS name can be based on the instance IPv4 address (ip-name) or the instance ID (resource-name). For IPv6 only subnets, an instance DNS
   * name must be based on the instance ID (resource-name).
   *
   * @public
   */
  PrivateDnsHostnameTypeOnLaunch?: HostnameType | undefined;

  /**
   * Indicates whether to respond to DNS queries for instance hostnames with DNS A records.
   *
   * @public
   */
  EnableResourceNameDnsARecordOnLaunch?: AttributeBooleanValue | undefined;

  /**
   * Indicates whether to respond to DNS queries for instance hostnames with DNS AAAA records.
   *
   * @public
   */
  EnableResourceNameDnsAAAARecordOnLaunch?: AttributeBooleanValue | undefined;

  /**
   * Indicates the device position for local network interfaces in this subnet. For example, `1` indicates local network interfaces in this
   * subnet are the secondary network interface (eth1). A local network interface cannot be the primary network interface (eth0).
   *
   * @public
   */
  EnableLniAtDeviceIndex?: number | undefined;

  /**
   * Specify `true` to indicate that local network interfaces at the current position should be disabled.
   *
   * @public
   */
  DisableLniAtDeviceIndex?: AttributeBooleanValue | undefined;
}

/**
 * @public
 */
export interface ModifyTrafficMirrorFilterNetworkServicesRequest {
  /**
   * The ID of the Traffic Mirror filter.
   *
   * @public
   */
  TrafficMirrorFilterId: string | undefined;

  /**
   * The network service, for example Amazon DNS, that you want to mirror.
   *
   * @public
   */
  AddNetworkServices?: TrafficMirrorNetworkService[] | undefined;

  /**
   * The network service, for example Amazon DNS, that you no longer want to mirror.
   *
   * @public
   */
  RemoveNetworkServices?: TrafficMirrorNetworkService[] | undefined;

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
export interface ModifyTrafficMirrorFilterNetworkServicesResult {
  /**
   * The Traffic Mirror filter that the network service is associated with.
   *
   * @public
   */
  TrafficMirrorFilter?: TrafficMirrorFilter | undefined;
}

/**
 * @public
 */
export interface ModifyTrafficMirrorFilterRuleRequest {
  /**
   * The ID of the Traffic Mirror rule.
   *
   * @public
   */
  TrafficMirrorFilterRuleId: string | undefined;

  /**
   * The type of traffic to assign to the rule.
   *
   * @public
   */
  TrafficDirection?: TrafficDirection | undefined;

  /**
   * The number of the Traffic Mirror rule. This number must be unique for each Traffic Mirror rule in a given direction. The rules are
   * processed in ascending order by rule number.
   *
   * @public
   */
  RuleNumber?: number | undefined;

  /**
   * The action to assign to the rule.
   *
   * @public
   */
  RuleAction?: TrafficMirrorRuleAction | undefined;

  /**
   * The destination ports that are associated with the Traffic Mirror rule.
   *
   * @public
   */
  DestinationPortRange?: TrafficMirrorPortRangeRequest | undefined;

  /**
   * The port range to assign to the Traffic Mirror rule.
   *
   * @public
   */
  SourcePortRange?: TrafficMirrorPortRangeRequest | undefined;

  /**
   * The protocol, for example TCP, to assign to the Traffic Mirror rule.
   *
   * @public
   */
  Protocol?: number | undefined;

  /**
   * The destination CIDR block to assign to the Traffic Mirror rule.
   *
   * @public
   */
  DestinationCidrBlock?: string | undefined;

  /**
   * The source CIDR block to assign to the Traffic Mirror rule.
   *
   * @public
   */
  SourceCidrBlock?: string | undefined;

  /**
   * The description to assign to the Traffic Mirror rule.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The properties that you want to remove from the Traffic Mirror filter rule.
   *
   * When you remove a property from a Traffic Mirror filter rule, the property is set to the default.
   *
   * @public
   */
  RemoveFields?: TrafficMirrorFilterRuleField[] | undefined;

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
export interface ModifyTrafficMirrorFilterRuleResult {
  /**
   * > **Note:** Tags are not returned for ModifyTrafficMirrorFilterRule.
   *
   * A Traffic Mirror rule.
   *
   * @public
   */
  TrafficMirrorFilterRule?: TrafficMirrorFilterRule | undefined;
}

/**
 * @public
 */
export interface ModifyTrafficMirrorSessionRequest {
  /**
   * The ID of the Traffic Mirror session.
   *
   * @public
   */
  TrafficMirrorSessionId: string | undefined;

  /**
   * The Traffic Mirror target. The target must be in the same VPC as the source, or have a VPC peering connection with the source.
   *
   * @public
   */
  TrafficMirrorTargetId?: string | undefined;

  /**
   * The ID of the Traffic Mirror filter.
   *
   * @public
   */
  TrafficMirrorFilterId?: string | undefined;

  /**
   * The number of bytes in each packet to mirror. These are bytes after the VXLAN header. To mirror a subset, set this to the length (in
   * bytes) to mirror. For example, if you set this value to 100, then the first 100 bytes that meet the filter criteria are copied to the
   * target. Do not specify this parameter when you want to mirror the entire packet.
   *
   * For sessions with Network Load Balancer (NLB) traffic mirror targets, the default `PacketLength` will be set to 8500. Valid values are
   * 1-8500. Setting a `PacketLength` greater than 8500 will result in an error response.
   *
   * @public
   */
  PacketLength?: number | undefined;

  /**
   * The session number determines the order in which sessions are evaluated when an interface is used by multiple sessions. The first
   * session with a matching filter is the one that mirrors the packets.
   *
   * Valid values are 1-32766.
   *
   * @public
   */
  SessionNumber?: number | undefined;

  /**
   * The virtual network ID of the Traffic Mirror session.
   *
   * @public
   */
  VirtualNetworkId?: number | undefined;

  /**
   * The description to assign to the Traffic Mirror session.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The properties that you want to remove from the Traffic Mirror session.
   *
   * When you remove a property from a Traffic Mirror session, the property is set to the default.
   *
   * @public
   */
  RemoveFields?: TrafficMirrorSessionField[] | undefined;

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
export interface ModifyTrafficMirrorSessionResult {
  /**
   * Information about the Traffic Mirror session.
   *
   * @public
   */
  TrafficMirrorSession?: TrafficMirrorSession | undefined;
}

/**
 * The transit gateway options.
 *
 * @public
 */
export interface ModifyTransitGatewayOptions {
  /**
   * Adds IPv4 or IPv6 CIDR blocks for the transit gateway. Must be a size /24 CIDR block or larger for IPv4, or a size /64 CIDR block or
   * larger for IPv6.
   *
   * @public
   */
  AddTransitGatewayCidrBlocks?: string[] | undefined;

  /**
   * Removes CIDR blocks for the transit gateway.
   *
   * @public
   */
  RemoveTransitGatewayCidrBlocks?: string[] | undefined;

  /**
   * Enable or disable Equal Cost Multipath Protocol support.
   *
   * @public
   */
  VpnEcmpSupport?: VpnEcmpSupportValue | undefined;

  /**
   * Enable or disable DNS support.
   *
   * @public
   */
  DnsSupport?: DnsSupportValue | undefined;

  /**
   * Enables you to reference a security group across VPCs attached to a transit gateway to simplify security group management.
   *
   * This option is disabled by default.
   *
   * For more information about security group referencing, see [Security group
   * referencing](https://docs.aws.amazon.com/vpc/latest/tgw/tgw-vpc-attachments.html#vpc-attachment-security) in the *Amazon Web Services
   * Transit Gateways Guide*.
   *
   * @public
   */
  SecurityGroupReferencingSupport?: SecurityGroupReferencingSupportValue | undefined;

  /**
   * Enable or disable automatic acceptance of attachment requests.
   *
   * @public
   */
  AutoAcceptSharedAttachments?: AutoAcceptSharedAttachmentsValue | undefined;

  /**
   * Enable or disable automatic association with the default association route table.
   *
   * @public
   */
  DefaultRouteTableAssociation?: DefaultRouteTableAssociationValue | undefined;

  /**
   * The ID of the default association route table.
   *
   * @public
   */
  AssociationDefaultRouteTableId?: string | undefined;

  /**
   * Indicates whether resource attachments automatically propagate routes to the default propagation route table. Enabled by default. If
   * `defaultRouteTablePropagation` is set to `enable`, Amazon Web Services Transit Gateway will create the default transit gateway route
   * table.
   *
   * @public
   */
  DefaultRouteTablePropagation?: DefaultRouteTablePropagationValue | undefined;

  /**
   * The ID of the default propagation route table.
   *
   * @public
   */
  PropagationDefaultRouteTableId?: string | undefined;

  /**
   * A private Autonomous System Number (ASN) for the Amazon side of a BGP session. The range is 64512 to 65534 for 16-bit ASNs and
   * 4200000000 to 4294967294 for 32-bit ASNs.
   *
   * The modify ASN operation is not allowed on a transit gateway if it has the following attachments:
   *
   * - Dynamic VPN
   * - Static VPN
   * - Direct Connect Gateway
   * - Connect
   * - VPN Concentrator
   * - Client VPN
   *
   * You must first delete all transit gateway attachments configured prior to modifying the ASN on the transit gateway.
   *
   * @public
   */
  AmazonSideAsn?: number | undefined;

  /**
   * Enable or disable encryption support for VPC Encryption Control.
   *
   * @public
   */
  EncryptionSupport?: EncryptionSupportOptionValue | undefined;
}

/**
 * @public
 */
export interface ModifyTransitGatewayRequest {
  /**
   * The ID of the transit gateway.
   *
   * @public
   */
  TransitGatewayId: string | undefined;

  /**
   * The description for the transit gateway.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The options to modify.
   *
   * @public
   */
  Options?: ModifyTransitGatewayOptions | undefined;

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
export interface ModifyTransitGatewayResult {
  /**
   * Information about the transit gateway.
   *
   * @public
   */
  TransitGateway?: TransitGateway | undefined;
}

/**
 * Describes a NAT gateway rule to apply to a transit gateway attachment. A NAT gateway rule translates source addresses in the
 * `MatchSourceCidr` range to the corresponding addresses in the `NatCidr` range.
 *
 * @public
 */
export interface TransitGatewayNatRuleRequest {
  /**
   * The rule number. Valid values are 1 to 32766. Each rule number must be unique within the request.
   *
   * @public
   */
  RuleNumber?: number | undefined;

  /**
   * The IPv4 CIDR block of the source addresses to translate. The CIDR block can't overlap the multicast range (`224.0.0.0/4`) or the
   * link-local range (`169.254.0.0/16`).
   *
   * @public
   */
  MatchSourceCidr?: string | undefined;

  /**
   * The IPv4 CIDR block to translate the source addresses to. The CIDR block must be in a private (RFC 1918) or shared address space
   * (RFC 6598) range, and must have the same prefix length as `MatchSourceCidr`. The CIDR blocks in the rules for an attachment can't
   * overlap each other.
   *
   * @public
   */
  NatCidr?: string | undefined;
}

/**
 * @public
 */
export interface ModifyTransitGatewayAttachmentNatConfigurationRequest {
  /**
   * The ID of the transit gateway attachment.
   *
   * @public
   */
  TransitGatewayAttachmentId: string | undefined;

  /**
   * Specifies whether to enable or disable NAT gateway support for the attachment. To enable NAT gateway support, the attachment must have
   * at least one NAT gateway rule. You can't modify the NAT configuration while NAT gateway support is `enabling` or `disabling`. If you
   * omit this parameter, the current value doesn't change.
   *
   * @public
   */
  NatGatewaySupport?: TransitGatewayAttachmentNatGatewaySupportValue | undefined;

  /**
   * Specifies whether the transit gateway installs routes for the NAT CIDRs in the route tables to which the attachment propagates. For VPC
   * attachments, the transit gateway always installs these routes. You can enable or disable this option only for Amazon Web Services
   * Direct Connect gateway attachments and Site-to-Site VPN attachments that use dynamic routing. For these attachments, the default is
   * `enable`. If you omit this parameter, the current value doesn't change.
   *
   * @public
   */
  NatSystemRouteSupport?: TransitGatewayAttachmentNatSystemRouteSupportValue | undefined;

  /**
   * The NAT gateway rules for the attachment. The rules that you specify replace all existing NAT gateway rules for the attachment. You can
   * specify up to 50 rules for an attachment. If you omit this parameter, the existing rules don't change. To remove all rules, use
   * `ResetNatGatewayRules`.
   *
   * @public
   */
  NatGatewayRules?: TransitGatewayNatRuleRequest[] | undefined;

  /**
   * Specifies whether to remove all NAT gateway rules from the attachment. If you omit this parameter, the transit gateway doesn't remove
   * any rules. You can't specify this parameter together with `NatGatewayRules`. Because you can't enable NAT gateway support without
   * rules, also set `NatGatewaySupport` to `disable` in the same request if NAT gateway support is currently enabled.
   *
   * @public
   */
  ResetNatGatewayRules?: boolean | undefined;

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
export interface ModifyTransitGatewayAttachmentNatConfigurationResult {
  /**
   * The ID of the transit gateway attachment.
   *
   * @public
   */
  TransitGatewayAttachmentId?: string | undefined;

  /**
   * The state of NAT gateway support for the attachment.
   *
   * @public
   */
  NatGatewaySupport?: TransitGatewayAttachmentNatGatewaySupportState | undefined;

  /**
   * Specifies whether the transit gateway installs routes for the NAT CIDRs in the route tables to which the attachment propagates.
   *
   * @public
   */
  NatSystemRouteSupport?: TransitGatewayAttachmentNatSystemRouteSupportValue | undefined;

  /**
   * The NAT gateway rules for the attachment.
   *
   * @public
   */
  NatGatewayRules?: TransitGatewayNatRule[] | undefined;
}

/**
 * @public
 */
export interface ModifyTransitGatewayMeteringPolicyRequest {
  /**
   * The ID of the transit gateway metering policy to modify.
   *
   * @public
   */
  TransitGatewayMeteringPolicyId: string | undefined;

  /**
   * The IDs of middlebox attachments to add to the metering policy.
   *
   * @public
   */
  AddMiddleboxAttachmentIds?: string[] | undefined;

  /**
   * The IDs of middlebox attachments to remove from the metering policy.
   *
   * @public
   */
  RemoveMiddleboxAttachmentIds?: string[] | undefined;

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
export interface ModifyTransitGatewayMeteringPolicyResult {
  /**
   * Information about the modified transit gateway metering policy.
   *
   * @public
   */
  TransitGatewayMeteringPolicy?: TransitGatewayMeteringPolicy | undefined;
}

/**
 * @public
 */
export interface ModifyTransitGatewayNetworkFunctionAttachmentRequest {
  /**
   * The ID of the network function attachment.
   *
   * @public
   */
  TransitGatewayAttachmentId: string | undefined;

  /**
   * The names of the Availability Zones to add to the attachment. You can't add and remove the same Availability Zone in a single request.
   *
   * @public
   */
  AddAvailabilityZones?: string[] | undefined;

  /**
   * The IDs of the Availability Zones to add to the attachment. You can't add and remove the same Availability Zone in a single request.
   *
   * @public
   */
  AddAvailabilityZoneIds?: string[] | undefined;

  /**
   * The names of the Availability Zones to remove from the attachment. Each Availability Zone must be currently in the attachment.
   *
   * @public
   */
  RemoveAvailabilityZones?: string[] | undefined;

  /**
   * The IDs of the Availability Zones to remove from the attachment. Each Availability Zone must be currently in the attachment.
   *
   * @public
   */
  RemoveAvailabilityZoneIds?: string[] | undefined;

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
export interface ModifyTransitGatewayNetworkFunctionAttachmentResult {
  /**
   * Information about the network function attachment.
   *
   * @public
   */
  TransitGatewayNetworkFunctionAttachment?: TransitGatewayNetworkFunctionAttachment | undefined;
}

/**
 * Contains the options to modify for a transit gateway peering attachment, including multipath resilience settings.
 *
 * @public
 */
export interface ModifyTransitGatewayPeeringAttachmentRequestOptions {
  /**
   * Specifies whether you allow multipath resilience for your side of the transit gateway peering attachment. Multipath resilience is
   * supported only for inter-Region transit gateway peering attachments between supported Regions. It takes effect only when both the
   * requester and the accepter allow it. If you don't specify this parameter, the current setting doesn't change.
   *
   * @public
   */
  AllowMultipathResilience?: boolean | undefined;

  /**
   * The multipath resilience mode. You can specify this parameter only if `AllowMultipathResilience` is `true`.
   *
   * The following value is valid:
   *
   * - `always-on` – Replicates traffic across multiple network paths while multipath resilience is in effect.
   *
   * If `AllowMultipathResilience` is `true` and you don't specify a mode, the default is `always-on`.
   *
   * @public
   */
  MultipathResilienceMode?: TransitGatewayPeeringAttachmentMultipathResilienceMode | undefined;
}

/**
 * @public
 */
export interface ModifyTransitGatewayPeeringAttachmentRequest {
  /**
   * The ID of the transit gateway peering attachment.
   *
   * @public
   */
  TransitGatewayAttachmentId: string | undefined;

  /**
   * The options to modify for the transit gateway peering attachment.
   *
   * @public
   */
  Options?: ModifyTransitGatewayPeeringAttachmentRequestOptions | undefined;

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
export interface ModifyTransitGatewayPeeringAttachmentResult {
  /**
   * Information about the transit gateway peering attachment.
   *
   * @public
   */
  TransitGatewayPeeringAttachment?: TransitGatewayPeeringAttachment | undefined;
}

/**
 * @public
 */
export interface ModifyTransitGatewayPolicyTableEntryRequest {
  /**
   * The ID of the transit gateway policy table.
   *
   * @public
   */
  TransitGatewayPolicyTableId: string | undefined;

  /**
   * The rule number of the policy table entry to modify.
   *
   * @public
   */
  PolicyRuleNumber: string | undefined;

  /**
   * The updated matching criteria for the policy table entry. Unspecified fields retain their current values.
   *
   * @public
   */
  PolicyRule?: TransitGatewayRequestPolicyRule | undefined;

  /**
   * The ID of the transit gateway route table to use for traffic matching this rule.
   *
   * @public
   */
  TargetRouteTableId?: string | undefined;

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
export interface ModifyTransitGatewayPolicyTableEntryResult {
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
export interface ModifyTransitGatewayPrefixListReferenceRequest {
  /**
   * The ID of the transit gateway route table.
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
   * The ID of the attachment to which traffic is routed.
   *
   * @public
   */
  TransitGatewayAttachmentId?: string | undefined;

  /**
   * Indicates whether to drop traffic that matches this route.
   *
   * @public
   */
  Blackhole?: boolean | undefined;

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
export interface ModifyTransitGatewayPrefixListReferenceResult {
  /**
   * Information about the prefix list reference.
   *
   * @public
   */
  TransitGatewayPrefixListReference?: TransitGatewayPrefixListReference | undefined;
}

/**
 * Describes the options for a VPC attachment.
 *
 * @public
 */
export interface ModifyTransitGatewayVpcAttachmentRequestOptions {
  /**
   * Enable or disable DNS support. The default is `enable`.
   *
   * @public
   */
  DnsSupport?: DnsSupportValue | undefined;

  /**
   * Enables you to reference a security group across VPCs attached to a transit gateway to simplify security group management.
   *
   * This option is disabled by default.
   *
   * For more information about security group referencing, see [Security group
   * referencing](https://docs.aws.amazon.com/vpc/latest/tgw/tgw-vpc-attachments.html#vpc-attachment-security) in the *Amazon Web Services
   * Transit Gateways Guide*.
   *
   * @public
   */
  SecurityGroupReferencingSupport?: SecurityGroupReferencingSupportValue | undefined;

  /**
   * Specifies whether IPv6 support is enabled for the attachment. When enabled, the transit gateway network interface receives an IPv6
   * address. When you enable route propagation, IPv6 VPC CIDRs propagate to the transit gateway route tables. When disabled, the network
   * interface does not receive an IPv6 address, and IPv6 routes do not propagate. The setting does not filter IPv6 traffic.
   *
   * @public
   */
  Ipv6Support?: Ipv6SupportValue | undefined;

  /**
   * Enable or disable support for appliance mode. If enabled, a traffic flow between a source and destination uses the same Availability
   * Zone for the VPC attachment for the lifetime of that flow. The default is `disable`.
   *
   * @public
   */
  ApplianceModeSupport?: ApplianceModeSupportValue | undefined;
}

/**
 * @public
 */
export interface ModifyTransitGatewayVpcAttachmentRequest {
  /**
   * The ID of the attachment.
   *
   * @public
   */
  TransitGatewayAttachmentId: string | undefined;

  /**
   * The IDs of one or more subnets to add. You can specify at most one subnet per Availability Zone.
   *
   * @public
   */
  AddSubnetIds?: string[] | undefined;

  /**
   * The IDs of one or more subnets to remove.
   *
   * @public
   */
  RemoveSubnetIds?: string[] | undefined;

  /**
   * The new VPC attachment options.
   *
   * @public
   */
  Options?: ModifyTransitGatewayVpcAttachmentRequestOptions | undefined;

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
export interface ModifyTransitGatewayVpcAttachmentResult {
  /**
   * Information about the modified attachment.
   *
   * @public
   */
  TransitGatewayVpcAttachment?: TransitGatewayVpcAttachment | undefined;
}

/**
 * Describes the port range for a Verified Access endpoint.
 *
 * @public
 */
export interface ModifyVerifiedAccessEndpointPortRange {
  /**
   * The start of the port range.
   *
   * @public
   */
  FromPort?: number | undefined;

  /**
   * The end of the port range.
   *
   * @public
   */
  ToPort?: number | undefined;
}

/**
 * The CIDR options for a Verified Access endpoint.
 *
 * @public
 */
export interface ModifyVerifiedAccessEndpointCidrOptions {
  /**
   * The port ranges.
   *
   * @public
   */
  PortRanges?: ModifyVerifiedAccessEndpointPortRange[] | undefined;
}

/**
 * Describes a load balancer when creating an Amazon Web Services Verified Access endpoint using the `load-balancer` type.
 *
 * @public
 */
export interface ModifyVerifiedAccessEndpointLoadBalancerOptions {
  /**
   * The IDs of the subnets.
   *
   * @public
   */
  SubnetIds?: string[] | undefined;

  /**
   * The IP protocol.
   *
   * @public
   */
  Protocol?: VerifiedAccessEndpointProtocol | undefined;

  /**
   * The IP port number.
   *
   * @public
   */
  Port?: number | undefined;

  /**
   * The port ranges.
   *
   * @public
   */
  PortRanges?: ModifyVerifiedAccessEndpointPortRange[] | undefined;
}

/**
 * Describes the options when modifying a Verified Access endpoint with the `network-interface` type.
 *
 * @public
 */
export interface ModifyVerifiedAccessEndpointEniOptions {
  /**
   * The IP protocol.
   *
   * @public
   */
  Protocol?: VerifiedAccessEndpointProtocol | undefined;

  /**
   * The IP port number.
   *
   * @public
   */
  Port?: number | undefined;

  /**
   * The port ranges.
   *
   * @public
   */
  PortRanges?: ModifyVerifiedAccessEndpointPortRange[] | undefined;
}

/**
 * The RDS options for a Verified Access endpoint.
 *
 * @public
 */
export interface ModifyVerifiedAccessEndpointRdsOptions {
  /**
   * The IDs of the subnets.
   *
   * @public
   */
  SubnetIds?: string[] | undefined;

  /**
   * The port.
   *
   * @public
   */
  Port?: number | undefined;

  /**
   * The RDS endpoint.
   *
   * @public
   */
  RdsEndpoint?: string | undefined;
}

/**
 * @public
 */
export interface ModifyVerifiedAccessEndpointRequest {
  /**
   * The ID of the Verified Access endpoint.
   *
   * @public
   */
  VerifiedAccessEndpointId: string | undefined;

  /**
   * The ID of the Verified Access group.
   *
   * @public
   */
  VerifiedAccessGroupId?: string | undefined;

  /**
   * The load balancer details if creating the Verified Access endpoint as `load-balancer`type.
   *
   * @public
   */
  LoadBalancerOptions?: ModifyVerifiedAccessEndpointLoadBalancerOptions | undefined;

  /**
   * The network interface options.
   *
   * @public
   */
  NetworkInterfaceOptions?: ModifyVerifiedAccessEndpointEniOptions | undefined;

  /**
   * A description for the Verified Access endpoint.
   *
   * @public
   */
  Description?: string | undefined;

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

  /**
   * The RDS options.
   *
   * @public
   */
  RdsOptions?: ModifyVerifiedAccessEndpointRdsOptions | undefined;

  /**
   * The CIDR options.
   *
   * @public
   */
  CidrOptions?: ModifyVerifiedAccessEndpointCidrOptions | undefined;
}

/**
 * @public
 */
export interface ModifyVerifiedAccessEndpointResult {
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
export interface ModifyVerifiedAccessEndpointPolicyRequest {
  /**
   * The ID of the Verified Access endpoint.
   *
   * @public
   */
  VerifiedAccessEndpointId: string | undefined;

  /**
   * The status of the Verified Access policy.
   *
   * @public
   */
  PolicyEnabled?: boolean | undefined;

  /**
   * The Verified Access policy document.
   *
   * @public
   */
  PolicyDocument?: string | undefined;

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

  /**
   * The options for server side encryption.
   *
   * @public
   */
  SseSpecification?: VerifiedAccessSseSpecificationRequest | undefined;
}

/**
 * @public
 */
export interface ModifyVerifiedAccessEndpointPolicyResult {
  /**
   * The status of the Verified Access policy.
   *
   * @public
   */
  PolicyEnabled?: boolean | undefined;

  /**
   * The Verified Access policy document.
   *
   * @public
   */
  PolicyDocument?: string | undefined;

  /**
   * The options in use for server side encryption.
   *
   * @public
   */
  SseSpecification?: VerifiedAccessSseSpecificationResponse | undefined;
}

/**
 * @public
 */
export interface ModifyVerifiedAccessGroupRequest {
  /**
   * The ID of the Verified Access group.
   *
   * @public
   */
  VerifiedAccessGroupId: string | undefined;

  /**
   * The ID of the Verified Access instance.
   *
   * @public
   */
  VerifiedAccessInstanceId?: string | undefined;

  /**
   * A description for the Verified Access group.
   *
   * @public
   */
  Description?: string | undefined;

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
export interface ModifyVerifiedAccessGroupResult {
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
export interface ModifyVerifiedAccessGroupPolicyRequest {
  /**
   * The ID of the Verified Access group.
   *
   * @public
   */
  VerifiedAccessGroupId: string | undefined;

  /**
   * The status of the Verified Access policy.
   *
   * @public
   */
  PolicyEnabled?: boolean | undefined;

  /**
   * The Verified Access policy document.
   *
   * @public
   */
  PolicyDocument?: string | undefined;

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

  /**
   * The options for server side encryption.
   *
   * @public
   */
  SseSpecification?: VerifiedAccessSseSpecificationRequest | undefined;
}

/**
 * @public
 */
export interface ModifyVerifiedAccessGroupPolicyResult {
  /**
   * The status of the Verified Access policy.
   *
   * @public
   */
  PolicyEnabled?: boolean | undefined;

  /**
   * The Verified Access policy document.
   *
   * @public
   */
  PolicyDocument?: string | undefined;

  /**
   * The options in use for server side encryption.
   *
   * @public
   */
  SseSpecification?: VerifiedAccessSseSpecificationResponse | undefined;
}

/**
 * @public
 */
export interface ModifyVerifiedAccessInstanceRequest {
  /**
   * The ID of the Verified Access instance.
   *
   * @public
   */
  VerifiedAccessInstanceId: string | undefined;

  /**
   * A description for the Verified Access instance.
   *
   * @public
   */
  Description?: string | undefined;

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

  /**
   * The custom subdomain.
   *
   * @public
   */
  CidrEndpointsCustomSubDomain?: string | undefined;
}

/**
 * @public
 */
export interface ModifyVerifiedAccessInstanceResult {
  /**
   * Details about the Verified Access instance.
   *
   * @public
   */
  VerifiedAccessInstance?: VerifiedAccessInstance | undefined;
}

/**
 * Options for CloudWatch Logs as a logging destination.
 *
 * @public
 */
export interface VerifiedAccessLogCloudWatchLogsDestinationOptions {
  /**
   * Indicates whether logging is enabled.
   *
   * @public
   */
  Enabled: boolean | undefined;

  /**
   * The ID of the CloudWatch Logs log group.
   *
   * @public
   */
  LogGroup?: string | undefined;
}

/**
 * Describes Amazon Kinesis Data Firehose logging options.
 *
 * @public
 */
export interface VerifiedAccessLogKinesisDataFirehoseDestinationOptions {
  /**
   * Indicates whether logging is enabled.
   *
   * @public
   */
  Enabled: boolean | undefined;

  /**
   * The ID of the delivery stream.
   *
   * @public
   */
  DeliveryStream?: string | undefined;
}

/**
 * Options for Amazon S3 as a logging destination.
 *
 * @public
 */
export interface VerifiedAccessLogS3DestinationOptions {
  /**
   * Indicates whether logging is enabled.
   *
   * @public
   */
  Enabled: boolean | undefined;

  /**
   * The bucket name.
   *
   * @public
   */
  BucketName?: string | undefined;

  /**
   * The bucket prefix.
   *
   * @public
   */
  Prefix?: string | undefined;

  /**
   * The ID of the Amazon Web Services account that owns the Amazon S3 bucket.
   *
   * @public
   */
  BucketOwner?: string | undefined;
}

/**
 * Options for Verified Access logs.
 *
 * @public
 */
export interface VerifiedAccessLogOptions {
  /**
   * Sends Verified Access logs to Amazon S3.
   *
   * @public
   */
  S3?: VerifiedAccessLogS3DestinationOptions | undefined;

  /**
   * Sends Verified Access logs to CloudWatch Logs.
   *
   * @public
   */
  CloudWatchLogs?: VerifiedAccessLogCloudWatchLogsDestinationOptions | undefined;

  /**
   * Sends Verified Access logs to Kinesis.
   *
   * @public
   */
  KinesisDataFirehose?: VerifiedAccessLogKinesisDataFirehoseDestinationOptions | undefined;

  /**
   * The logging version.
   *
   * Valid values: `ocsf-0.1` | `ocsf-1.0.0-rc.2`
   *
   * @public
   */
  LogVersion?: string | undefined;

  /**
   * Indicates whether to include trust data sent by trust providers in the logs.
   *
   * @public
   */
  IncludeTrustContext?: boolean | undefined;
}

/**
 * @public
 */
export interface ModifyVerifiedAccessInstanceLoggingConfigurationRequest {
  /**
   * The ID of the Verified Access instance.
   *
   * @public
   */
  VerifiedAccessInstanceId: string | undefined;

  /**
   * The configuration options for Verified Access instances.
   *
   * @public
   */
  AccessLogs: VerifiedAccessLogOptions | undefined;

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
export interface ModifyVerifiedAccessInstanceLoggingConfigurationResult {
  /**
   * The logging configuration for the Verified Access instance.
   *
   * @public
   */
  LoggingConfiguration?: VerifiedAccessInstanceLoggingConfiguration | undefined;
}

/**
 * Modifies the configuration of the specified device-based Amazon Web Services Verified Access trust provider.
 *
 * @public
 */
export interface ModifyVerifiedAccessTrustProviderDeviceOptions {
  /**
   * The URL Amazon Web Services Verified Access will use to verify the authenticity of the device tokens.
   *
   * @public
   */
  PublicSigningKeyUrl?: string | undefined;
}

/**
 * Describes the OpenID Connect (OIDC) options.
 *
 * @public
 */
export interface ModifyVerifiedAccessNativeApplicationOidcOptions {
  /**
   * The public signing key endpoint.
   *
   * @public
   */
  PublicSigningKeyEndpoint?: string | undefined;

  /**
   * The OIDC issuer identifier of the IdP.
   *
   * @public
   */
  Issuer?: string | undefined;

  /**
   * The authorization endpoint of the IdP.
   *
   * @public
   */
  AuthorizationEndpoint?: string | undefined;

  /**
   * The token endpoint of the IdP.
   *
   * @public
   */
  TokenEndpoint?: string | undefined;

  /**
   * The user info endpoint of the IdP.
   *
   * @public
   */
  UserInfoEndpoint?: string | undefined;

  /**
   * The OAuth 2.0 client identifier.
   *
   * @public
   */
  ClientId?: string | undefined;

  /**
   * The OAuth 2.0 client secret.
   *
   * @public
   */
  ClientSecret?: string | undefined;

  /**
   * The set of user claims to be requested from the IdP.
   *
   * @public
   */
  Scope?: string | undefined;
}

/**
 * Options for an OpenID Connect-compatible user-identity trust provider.
 *
 * @public
 */
export interface ModifyVerifiedAccessTrustProviderOidcOptions {
  /**
   * The OIDC issuer.
   *
   * @public
   */
  Issuer?: string | undefined;

  /**
   * The OIDC authorization endpoint.
   *
   * @public
   */
  AuthorizationEndpoint?: string | undefined;

  /**
   * The OIDC token endpoint.
   *
   * @public
   */
  TokenEndpoint?: string | undefined;

  /**
   * The OIDC user info endpoint.
   *
   * @public
   */
  UserInfoEndpoint?: string | undefined;

  /**
   * The client identifier.
   *
   * @public
   */
  ClientId?: string | undefined;

  /**
   * The client secret.
   *
   * @public
   */
  ClientSecret?: string | undefined;

  /**
   * OpenID Connect (OIDC) scopes are used by an application during authentication to authorize access to a user's details. Each scope
   * returns a specific set of user attributes.
   *
   * @public
   */
  Scope?: string | undefined;
}

/**
 * @public
 */
export interface ModifyVerifiedAccessTrustProviderRequest {
  /**
   * The ID of the Verified Access trust provider.
   *
   * @public
   */
  VerifiedAccessTrustProviderId: string | undefined;

  /**
   * The options for an OpenID Connect-compatible user-identity trust provider.
   *
   * @public
   */
  OidcOptions?: ModifyVerifiedAccessTrustProviderOidcOptions | undefined;

  /**
   * The options for a device-based trust provider. This parameter is required when the provider type is `device`.
   *
   * @public
   */
  DeviceOptions?: ModifyVerifiedAccessTrustProviderDeviceOptions | undefined;

  /**
   * A description for the Verified Access trust provider.
   *
   * @public
   */
  Description?: string | undefined;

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

  /**
   * The options for server side encryption.
   *
   * @public
   */
  SseSpecification?: VerifiedAccessSseSpecificationRequest | undefined;

  /**
   * The OpenID Connect (OIDC) options.
   *
   * @public
   */
  NativeApplicationOidcOptions?: ModifyVerifiedAccessNativeApplicationOidcOptions | undefined;
}

/**
 * @public
 */
export interface ModifyVerifiedAccessTrustProviderResult {
  /**
   * Details about the Verified Access trust provider.
   *
   * @public
   */
  VerifiedAccessTrustProvider?: VerifiedAccessTrustProvider | undefined;
}

/**
 * The Multi-Availability Zone configuration to apply when modifying a volume.
 *
 * @public
 */
export interface MultiAvailabilityZoneVolumeConfigurationModifyRequest {
  /**
   * The type of Multi-Availability Zone configuration for the volume. To change the standby Availability Zone, you do not need to specify
   * this parameter, only `StandbyAvailabilityZones`.
   *
   * Valid values: `multi-az-1`
   *
   * @public
   */
  ConfigurationType?: MultiAzConfigurationType | undefined;

  /**
   * Specifies whether to force-detach the volume from any instance in the current standby Availability Zone as part of relocating the
   * standby replica. Before EBS can relocate the standby replica, the volume must be detached from the current standby Availability Zone.
   * Set this parameter to `true` to have EBS detach it for you instead of detaching it yourself first. If the volume is attached and you do
   * not set this parameter, the request fails. Setting it to `true` is highly recommended when the standby Availability Zone is
   * unavailable, because a normal detach might not complete.
   *
   * @public
   */
  ForceDetachStandby?: boolean | undefined;

  /**
   * The Availability Zone to move the standby replica to. You must specify exactly one.
   *
   * @public
   */
  StandbyAvailabilityZones?: StandbyVolumeAvailabilityZoneRequest[] | undefined;
}

/**
 * @public
 */
export interface ModifyVolumeRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the volume.
   *
   * @public
   */
  VolumeId: string | undefined;

  /**
   * The target size of the volume, in GiB. The target volume size must be greater than or equal to the existing size of the volume.
   *
   * The following are the supported volumes sizes for each volume type:
   *
   * - `gp2`: 1 - 16,384 GiB
   * - `gp3`: 1 - 65,536 GiB
   * - `gp3a`: 1 - 65,536 GiB
   * - `io1`: 4 - 16,384 GiB
   * - `io2`: 4 - 65,536 GiB
   * - `io2a`: 4 - 65,536 GiB
   * - `st1` and `sc1`: 125 - 16,384 GiB
   * - `standard`: 1 - 1024 GiB
   *
   * Default: The existing size is retained.
   *
   * @public
   */
  Size?: number | undefined;

  /**
   * The target EBS volume type of the volume. For more information, see [Amazon EBS volume
   * types](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volume-types.html) in the *Amazon EBS User Guide*.
   *
   * Default: The existing type is retained.
   *
   * @public
   */
  VolumeType?: VolumeType | undefined;

  /**
   * The target IOPS rate of the volume. This parameter is valid only for `gp3`, `gp3a`, `io1`, `io2`, and `io2a` volumes.
   *
   * The following are the supported values for each volume type:
   *
   * - `gp3`: 3,000 - 80,000 IOPS
   * - `gp3a`: 1,000 - 80,000 IOPS
   * - `io1`: 100 - 64,000 IOPS
   * - `io2`: 100 - 256,000 IOPS
   * - `io2a`: 100 - 256,000 IOPS
   *
   * > **Note:** [Instances built on the Nitro System](https://docs.aws.amazon.com/ec2/latest/instancetypes/ec2-nitro-instances.html) can
   * > support up to 256,000 IOPS. Other instances can support up to 32,000 IOPS.
   *
   * Default: The existing value is retained if you keep the same volume type. If you change the volume type to `io1`, `io2`, `io2a`, `gp3`,
   * or `gp3a`, the default is 3,000.
   *
   * @public
   */
  Iops?: number | undefined;

  /**
   * The target throughput of the volume, in MiB/s. This parameter is valid only for `gp3` and `gp3a` volumes. The maximum value is 2,000.
   *
   * Default: The existing value is retained if the source and target volume type is `gp3` or `gp3a`. Otherwise, the default value is 125.
   *
   * Valid Range: Minimum value of 125. Maximum value of 2,000.
   *
   * @public
   */
  Throughput?: number | undefined;

  /**
   * Specifies whether to enable Amazon EBS Multi-Attach. If you enable Multi-Attach, you can attach the volume to up to 16 [Nitro-based
   * instances](https://docs.aws.amazon.com/ec2/latest/instancetypes/ec2-nitro-instances.html) in the same Availability Zone. This parameter
   * is supported with `io1`, `io2`, and `io2a` volumes only. For more information, see [Amazon EBS
   * Multi-Attach](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volumes-multi.html) in the *Amazon EBS User Guide*.
   *
   * @public
   */
  MultiAttachEnabled?: boolean | undefined;

  /**
   * The Multi-Availability Zone configuration for the volume. To move the standby replica to a different Availability Zone, specify the new
   * standby Availability Zone in `StandbyAvailabilityZones`.
   *
   * @public
   */
  MultiAvailabilityZoneConfiguration?: MultiAvailabilityZoneVolumeConfigurationModifyRequest | undefined;

  /**
   * Specifies whether the volume reports TRIM support to the operating system when the volume is attached to an EC2 instance. Amazon EBS
   * applies this intent only when the volume attaches to an EC2 instance, and TRIM support on the volume stays the same for the life of the
   * attachment. To check whether an attached volume is reporting TRIM support, use `TrimState` in the attachments of the volume using
   * `DescribeVolumes`. Volumes created from a snapshot don't inherit the source volume's setting. For more information, see [Amazon EBS
   * TRIM](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-trim.html) in the *Amazon EBS User Guide*.
   *
   * If you use `ModifyVolume` to change this setting, you must detach and reattach the volume to the EC2 instance.
   *
   * Valid values:
   *
   * - `enabled`: The volume reports TRIM support to the operating system.
   * - `disabled`: The volume does not report TRIM support to the operating system.
   *
   * @public
   */
  TrimOnAttach?: TrimOnAttach | undefined;
}

/**
 * @public
 */
export interface ModifyVolumeResult {
  /**
   * Information about the volume modification.
   *
   * @public
   */
  VolumeModification?: VolumeModification | undefined;
}

/**
 * @public
 */
export interface ModifyVolumeAttributeRequest {
  /**
   * Indicates whether the volume should be auto-enabled for I/O operations.
   *
   * @public
   */
  AutoEnableIO?: AttributeBooleanValue | undefined;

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
export interface ModifyVpcAttributeRequest {
  /**
   * Indicates whether the instances launched in the VPC get DNS hostnames. If enabled, instances in the VPC get DNS hostnames; otherwise,
   * they do not.
   *
   * You cannot modify the DNS resolution and DNS hostnames attributes in the same request. Use separate requests for each attribute. You
   * can only enable DNS hostnames if you've enabled DNS support.
   *
   * @public
   */
  EnableDnsHostnames?: AttributeBooleanValue | undefined;

  /**
   * Indicates whether the DNS resolution is supported for the VPC. If enabled, queries to the Amazon provided DNS server at
   * the 169.254.169.253 IP address, or the reserved IP address at the base of the VPC network range "plus two" succeed. If disabled, the
   * Amazon provided DNS service in the VPC that resolves public DNS hostnames to IP addresses is not enabled.
   *
   * You cannot modify the DNS resolution and DNS hostnames attributes in the same request. Use separate requests for each attribute.
   *
   * @public
   */
  EnableDnsSupport?: AttributeBooleanValue | undefined;

  /**
   * The ID of the VPC.
   *
   * @public
   */
  VpcId: string | undefined;

  /**
   * Indicates whether Network Address Usage metrics are enabled for your VPC.
   *
   * @public
   */
  EnableNetworkAddressUsageMetrics?: AttributeBooleanValue | undefined;
}

/**
 * @public
 */
export interface ModifyVpcBlockPublicAccessExclusionRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of an exclusion.
   *
   * @public
   */
  ExclusionId: string | undefined;

  /**
   * The exclusion mode for internet gateway traffic.
   *
   * - `allow-bidirectional`: Allow all internet traffic to and from the excluded VPCs and subnets.
   * - `allow-egress`: Allow outbound internet traffic from the excluded VPCs and subnets. Block inbound internet traffic to the excluded
   *   VPCs and subnets. Only applies when VPC Block Public Access is set to Bidirectional.
   *
   * @public
   */
  InternetGatewayExclusionMode: InternetGatewayExclusionMode | undefined;
}

/**
 * @public
 */
export interface ModifyVpcBlockPublicAccessExclusionResult {
  /**
   * Details related to the exclusion.
   *
   * @public
   */
  VpcBlockPublicAccessExclusion?: VpcBlockPublicAccessExclusion | undefined;
}

/**
 * @public
 */
export interface ModifyVpcBlockPublicAccessOptionsRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The mode of VPC BPA.
   *
   * - `off`: VPC BPA is not enabled and traffic is allowed to and from internet gateways and egress-only internet gateways in this Region.
   * - `block-bidirectional`: Block all traffic to and from internet gateways and egress-only internet gateways in this Region (except for
   *   excluded VPCs and subnets).
   * - `block-ingress`: Block all internet traffic to the VPCs in this Region (except for VPCs or subnets which are excluded). Only traffic
   *   to and from NAT gateways and egress-only internet gateways is allowed because these gateways only allow outbound connections to be
   *   established.
   *
   * @public
   */
  InternetGatewayBlockMode: InternetGatewayBlockMode | undefined;
}

/**
 * @public
 */
export interface ModifyVpcBlockPublicAccessOptionsResult {
  /**
   * Details related to the VPC Block Public Access (BPA) options.
   *
   * @public
   */
  VpcBlockPublicAccessOptions?: VpcBlockPublicAccessOptions | undefined;
}

/**
 * @public
 */
export interface ModifyVpcEncryptionControlRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the VPC Encryption Control resource to modify.
   *
   * @public
   */
  VpcEncryptionControlId: string | undefined;

  /**
   * The encryption mode for the VPC Encryption Control configuration.
   *
   * @public
   */
  Mode?: VpcEncryptionControlMode | undefined;

  /**
   * Specifies whether to exclude internet gateway traffic from encryption enforcement.
   *
   * @public
   */
  InternetGatewayExclusion?: VpcEncryptionControlExclusionStateInput | undefined;

  /**
   * Specifies whether to exclude egress-only internet gateway traffic from encryption enforcement.
   *
   * @public
   */
  EgressOnlyInternetGatewayExclusion?: VpcEncryptionControlExclusionStateInput | undefined;

  /**
   * Specifies whether to exclude NAT gateway traffic from encryption enforcement.
   *
   * @public
   */
  NatGatewayExclusion?: VpcEncryptionControlExclusionStateInput | undefined;

  /**
   * Specifies whether to exclude virtual private gateway traffic from encryption enforcement.
   *
   * @public
   */
  VirtualPrivateGatewayExclusion?: VpcEncryptionControlExclusionStateInput | undefined;

  /**
   * Specifies whether to exclude VPC peering connection traffic from encryption enforcement.
   *
   * @public
   */
  VpcPeeringExclusion?: VpcEncryptionControlExclusionStateInput | undefined;

  /**
   * Specifies whether to exclude Lambda function traffic from encryption enforcement.
   *
   * @public
   */
  LambdaExclusion?: VpcEncryptionControlExclusionStateInput | undefined;

  /**
   * Specifies whether to exclude VPC Lattice traffic from encryption enforcement.
   *
   * @public
   */
  VpcLatticeExclusion?: VpcEncryptionControlExclusionStateInput | undefined;

  /**
   * Specifies whether to exclude Elastic File System traffic from encryption enforcement.
   *
   * @public
   */
  ElasticFileSystemExclusion?: VpcEncryptionControlExclusionStateInput | undefined;

  /**
   * Specifies whether to exclude Amazon Web Services Global Accelerator traffic from encryption enforcement.
   *
   * @public
   */
  GlobalAcceleratorExclusion?: VpcEncryptionControlExclusionStateInput | undefined;

  /**
   * Specifies whether to exclude Amazon API Gateway V2 traffic from encryption enforcement.
   *
   * @public
   */
  ApiGatewayV2Exclusion?: VpcEncryptionControlExclusionStateInput | undefined;
}

/**
 * @public
 */
export interface ModifyVpcEncryptionControlResult {
  /**
   * Information about the VPC Encryption Control configuration.
   *
   * @public
   */
  VpcEncryptionControl?: VpcEncryptionControl | undefined;
}

/**
 * @public
 */
export interface ModifyVpcEndpointRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the endpoint.
   *
   * @public
   */
  VpcEndpointId: string | undefined;

  /**
   * (Gateway endpoint) Specify `true` to reset the policy document to the default policy. The default policy allows full access to the
   * service.
   *
   * @public
   */
  ResetPolicy?: boolean | undefined;

  /**
   * (Interface and gateway endpoints) A policy to attach to the endpoint that controls access to the service. The policy must be in valid
   * JSON format.
   *
   * @public
   */
  PolicyDocument?: string | undefined;

  /**
   * (Gateway endpoint) The IDs of the route tables to associate with the endpoint.
   *
   * @public
   */
  AddRouteTableIds?: string[] | undefined;

  /**
   * (Gateway endpoint) The IDs of the route tables to disassociate from the endpoint.
   *
   * @public
   */
  RemoveRouteTableIds?: string[] | undefined;

  /**
   * (Interface and Gateway Load Balancer endpoints) The IDs of the subnets in which to serve the endpoint. For a Gateway Load Balancer
   * endpoint, you can specify only one subnet.
   *
   * @public
   */
  AddSubnetIds?: string[] | undefined;

  /**
   * (Interface endpoint) The IDs of the subnets from which to remove the endpoint.
   *
   * @public
   */
  RemoveSubnetIds?: string[] | undefined;

  /**
   * (Interface endpoint) The IDs of the security groups to associate with the endpoint network interfaces.
   *
   * @public
   */
  AddSecurityGroupIds?: string[] | undefined;

  /**
   * (Interface endpoint) The IDs of the security groups to disassociate from the endpoint network interfaces.
   *
   * @public
   */
  RemoveSecurityGroupIds?: string[] | undefined;

  /**
   * The IP address type for the endpoint.
   *
   * @public
   */
  IpAddressType?: IpAddressType | undefined;

  /**
   * The DNS options for the endpoint.
   *
   * @public
   */
  DnsOptions?: DnsOptionsSpecification | undefined;

  /**
   * (Interface endpoint) Indicates whether a private hosted zone is associated with the VPC.
   *
   * @public
   */
  PrivateDnsEnabled?: boolean | undefined;

  /**
   * The subnet configurations for the endpoint.
   *
   * @public
   */
  SubnetConfigurations?: SubnetConfiguration[] | undefined;
}

/**
 * @public
 */
export interface ModifyVpcEndpointResult {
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
export interface ModifyVpcEndpointConnectionNotificationRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the notification.
   *
   * @public
   */
  ConnectionNotificationId: string | undefined;

  /**
   * The ARN for the SNS topic for the notification.
   *
   * @public
   */
  ConnectionNotificationArn?: string | undefined;

  /**
   * The events for the endpoint. Valid values are `Accept`, `Connect`, `Delete`, and `Reject`.
   *
   * @public
   */
  ConnectionEvents?: string[] | undefined;
}

/**
 * @public
 */
export interface ModifyVpcEndpointConnectionNotificationResult {
  /**
   * Returns `true` if the request succeeds; otherwise, it returns an error.
   *
   * @public
   */
  ReturnValue?: boolean | undefined;
}

/**
 * @public
 */
export interface ModifyVpcEndpointPayerResponsibilityRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the VPC endpoint service.
   *
   * @public
   */
  ServiceId?: string | undefined;

  /**
   * The ID of the VPC endpoint.
   *
   * @public
   */
  VpcEndpointId: string | undefined;

  /**
   * The Amazon Web Services account to which the usage of VPC endpoint is charged.
   *
   * @public
   */
  PayerResponsibility: PayerResponsibilityType | undefined;

  /**
   * The scope of usage/charges for which the billing account is being modified.
   *
   * @public
   */
  Scope: PayerResponsibilityScope | undefined;
}

/**
 * @public
 */
export interface ModifyVpcEndpointPayerResponsibilityResult {
  /**
   * The ID of the VPC endpoint.
   *
   * @public
   */
  VpcEndpointId?: string | undefined;

  /**
   * The payer responsibility settings for the VPC endpoint.
   *
   * @public
   */
  PayerResponsibilities?: PayerResponsibilityEntry[] | undefined;
}

/**
 * @public
 */
export interface ModifyVpcEndpointServiceConfigurationRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the service.
   *
   * @public
   */
  ServiceId: string | undefined;

  /**
   * (Interface endpoint configuration) The private DNS name to assign to the endpoint service.
   *
   * @public
   */
  PrivateDnsName?: string | undefined;

  /**
   * (Interface endpoint configuration) Removes the private DNS name of the endpoint service.
   *
   * @public
   */
  RemovePrivateDnsName?: boolean | undefined;

  /**
   * Indicates whether requests to create an endpoint to the service must be accepted.
   *
   * @public
   */
  AcceptanceRequired?: boolean | undefined;

  /**
   * The Amazon Resource Names (ARNs) of Network Load Balancers to add to the service configuration.
   *
   * @public
   */
  AddNetworkLoadBalancerArns?: string[] | undefined;

  /**
   * The Amazon Resource Names (ARNs) of Network Load Balancers to remove from the service configuration.
   *
   * @public
   */
  RemoveNetworkLoadBalancerArns?: string[] | undefined;

  /**
   * The Amazon Resource Names (ARNs) of Gateway Load Balancers to add to the service configuration.
   *
   * @public
   */
  AddGatewayLoadBalancerArns?: string[] | undefined;

  /**
   * The Amazon Resource Names (ARNs) of Gateway Load Balancers to remove from the service configuration.
   *
   * @public
   */
  RemoveGatewayLoadBalancerArns?: string[] | undefined;

  /**
   * The IP address types to add to the service configuration.
   *
   * @public
   */
  AddSupportedIpAddressTypes?: string[] | undefined;

  /**
   * The IP address types to remove from the service configuration.
   *
   * @public
   */
  RemoveSupportedIpAddressTypes?: string[] | undefined;

  /**
   * The supported Regions to add to the service configuration.
   *
   * @public
   */
  AddSupportedRegions?: string[] | undefined;

  /**
   * The supported Regions to remove from the service configuration.
   *
   * @public
   */
  RemoveSupportedRegions?: string[] | undefined;
}

/**
 * @public
 */
export interface ModifyVpcEndpointServiceConfigurationResult {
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
export interface ModifyVpcEndpointServicePayerResponsibilityRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the service.
   *
   * @public
   */
  ServiceId: string | undefined;

  /**
   * The entity that is responsible for the endpoint costs. The default is the endpoint owner. If you set the payer responsibility to the
   * service owner, you cannot set it back to the endpoint owner.
   *
   * @public
   */
  PayerResponsibility: PayerResponsibility | undefined;
}

/**
 * @public
 */
export interface ModifyVpcEndpointServicePayerResponsibilityResult {
  /**
   * Returns `true` if the request succeeds; otherwise, it returns an error.
   *
   * @public
   */
  ReturnValue?: boolean | undefined;
}

/**
 * @public
 */
export interface ModifyVpcEndpointServicePermissionsRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the service.
   *
   * @public
   */
  ServiceId: string | undefined;

  /**
   * The Amazon Resource Names (ARN) of the principals. Permissions are granted to the principals in this list. To grant permissions to all
   * principals, specify an asterisk (*).
   *
   * @public
   */
  AddAllowedPrincipals?: string[] | undefined;

  /**
   * The Amazon Resource Names (ARN) of the principals. Permissions are revoked for principals in this list.
   *
   * @public
   */
  RemoveAllowedPrincipals?: string[] | undefined;

  /**
   * The type of permission to add or remove. The permission type applies to all principals in `AddAllowedPrincipals` and
   * `RemoveAllowedPrincipals`.
   *
   * - `vpc-endpoint` - Principals can create VPC endpoints that connect to the endpoint service.
   * - `transit-gateway-attachment` - Principals can create transit gateway attachments that connect to the endpoint service. This
   *   permission type is supported only for Gateway Load Balancer endpoint services. You can grant it only to Amazon Web Services accounts
   *   (`arn:aws:iam::account-id:root`). You can't grant it to users, IAM roles, organizations, organizational units, or all principals (*).
   *
   * Default: `vpc-endpoint`
   *
   * @public
   */
  PermissionType?: PermissionType | undefined;
}

/**
 * @public
 */
export interface ModifyVpcEndpointServicePermissionsResult {
  /**
   * Information about the added principals.
   *
   * @public
   */
  AddedPrincipals?: AddedPrincipal[] | undefined;

  /**
   * Returns `true` if the request succeeds; otherwise, it returns an error.
   *
   * @public
   */
  ReturnValue?: boolean | undefined;
}

/**
 * The VPC peering connection options.
 *
 * @public
 */
export interface PeeringConnectionOptionsRequest {
  /**
   * If true, enables a local VPC to resolve public DNS hostnames to private IP addresses when queried from instances in the peer VPC.
   *
   * @public
   */
  AllowDnsResolutionFromRemoteVpc?: boolean | undefined;

  /**
   * Deprecated.
   *
   * @public
   */
  AllowEgressFromLocalClassicLinkToRemoteVpc?: boolean | undefined;

  /**
   * Deprecated.
   *
   * @public
   */
  AllowEgressFromLocalVpcToRemoteClassicLink?: boolean | undefined;

  /**
   * Specifies whether you allow multipath resilience for this side of the VPC peering connection. Multipath resilience is supported only
   * for inter-Region VPC peering connections between supported Regions. It takes effect only when both the requester and the accepter allow
   * it. If you don't specify this parameter, the current setting doesn't change.
   *
   * @public
   */
  AllowMultipathResilience?: boolean | undefined;

  /**
   * The multipath resilience mode. You can specify this parameter only if `AllowMultipathResilience` is `true`.
   *
   * The following value is valid:
   *
   * - `always-on` – Replicates traffic across multiple network paths while multipath resilience is in effect.
   *
   * If `AllowMultipathResilience` is `true` and you don't specify a mode, the default is `always-on`.
   *
   * @public
   */
  MultipathResilienceMode?: MultipathResilienceMode | undefined;
}

/**
 * @public
 */
export interface ModifyVpcPeeringConnectionOptionsRequest {
  /**
   * The VPC peering connection options for the accepter VPC.
   *
   * @public
   */
  AccepterPeeringConnectionOptions?: PeeringConnectionOptionsRequest | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The VPC peering connection options for the requester VPC.
   *
   * @public
   */
  RequesterPeeringConnectionOptions?: PeeringConnectionOptionsRequest | undefined;

  /**
   * The ID of the VPC peering connection.
   *
   * @public
   */
  VpcPeeringConnectionId: string | undefined;
}

/**
 * Describes the VPC peering connection options.
 *
 * @public
 */
export interface PeeringConnectionOptions {
  /**
   * If true, the public DNS hostnames of instances in the specified VPC resolve to private IP addresses when queried from instances in the
   * peer VPC.
   *
   * @public
   */
  AllowDnsResolutionFromRemoteVpc?: boolean | undefined;

  /**
   * Deprecated.
   *
   * @public
   */
  AllowEgressFromLocalClassicLinkToRemoteVpc?: boolean | undefined;

  /**
   * Deprecated.
   *
   * @public
   */
  AllowEgressFromLocalVpcToRemoteClassicLink?: boolean | undefined;

  /**
   * Indicates whether this side of the VPC peering connection allows multipath resilience.
   *
   * @public
   */
  AllowMultipathResilience?: boolean | undefined;

  /**
   * The multipath resilience mode for this side of the VPC peering connection. This value is present only when this side allows multipath
   * resilience.
   *
   * @public
   */
  MultipathResilienceMode?: MultipathResilienceMode | undefined;
}

/**
 * @public
 */
export interface ModifyVpcPeeringConnectionOptionsResult {
  /**
   * Information about the VPC peering connection options for the accepter VPC.
   *
   * @public
   */
  AccepterPeeringConnectionOptions?: PeeringConnectionOptions | undefined;

  /**
   * Information about the VPC peering connection options for the requester VPC.
   *
   * @public
   */
  RequesterPeeringConnectionOptions?: PeeringConnectionOptions | undefined;
}

/**
 * @public
 */
export interface ModifyVpcTenancyRequest {
  /**
   * The ID of the VPC.
   *
   * @public
   */
  VpcId: string | undefined;

  /**
   * The instance tenancy attribute for the VPC.
   *
   * @public
   */
  InstanceTenancy: VpcTenancy | undefined;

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
export interface ModifyVpcTenancyResult {
  /**
   * Returns `true` if the request succeeds; otherwise, returns an error.
   *
   * @public
   */
  ReturnValue?: boolean | undefined;
}

/**
 * @public
 */
export interface ModifyVpnConnectionRequest {
  /**
   * The ID of the VPN connection.
   *
   * @public
   */
  VpnConnectionId: string | undefined;

  /**
   * The ID of the transit gateway.
   *
   * @public
   */
  TransitGatewayId?: string | undefined;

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
export interface ModifyVpnConnectionResult {
  /**
   * Information about the VPN connection.
   *
   * @public
   */
  VpnConnection?: VpnConnection | undefined;
}

/**
 * @public
 */
export interface ModifyVpnConnectionOptionsRequest {
  /**
   * The ID of the Site-to-Site VPN connection.
   *
   * @public
   */
  VpnConnectionId: string | undefined;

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
   * The desired bandwidth specification for the VPN connection. `standard` supports up to 1.25 Gbps per tunnel, while `large` supports up
   * to 5 Gbps per tunnel. Large bandwidth is only available for VPN connections attached to a transit gateway or to Cloud WAN. The default
   * value is `standard`.
   *
   * @public
   */
  TunnelBandwidth?: VpnTunnelBandwidth | undefined;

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
export interface ModifyVpnConnectionOptionsResult {
  /**
   * Information about the VPN connection.
   *
   * @public
   */
  VpnConnection?: VpnConnection | undefined;
}

/**
 * @public
 */
export interface ModifyVpnTunnelCertificateRequest {
  /**
   * The ID of the Amazon Web Services Site-to-Site VPN connection.
   *
   * @public
   */
  VpnConnectionId: string | undefined;

  /**
   * The external IP address of the VPN tunnel.
   *
   * @public
   */
  VpnTunnelOutsideIpAddress: string | undefined;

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
export interface ModifyVpnTunnelCertificateResult {
  /**
   * Information about the VPN connection.
   *
   * @public
   */
  VpnConnection?: VpnConnection | undefined;
}

/**
 * The Amazon Web Services Site-to-Site VPN tunnel options to modify.
 *
 * @public
 */
export interface ModifyVpnTunnelOptionsSpecification {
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
   * The pre-shared key (PSK) to establish initial authentication between the virtual private gateway and the customer gateway.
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
   * The number of seconds after which a DPD timeout occurs. A DPD timeout of 40 seconds means that the VPN endpoint will consider the peer
   * dead 30 seconds after the first failed keep-alive.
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
 * @public
 */
export interface ModifyVpnTunnelOptionsRequest {
  /**
   * The ID of the Amazon Web Services Site-to-Site VPN connection.
   *
   * @public
   */
  VpnConnectionId: string | undefined;

  /**
   * The external IP address of the VPN tunnel.
   *
   * @public
   */
  VpnTunnelOutsideIpAddress: string | undefined;

  /**
   * The tunnel options to modify.
   *
   * @public
   */
  TunnelOptions: ModifyVpnTunnelOptionsSpecification | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * Choose whether or not to trigger immediate tunnel replacement. This is only applicable when turning on or off
   * `EnableTunnelLifecycleControl`.
   *
   * Valid values: `True` | `False`
   *
   * @public
   */
  SkipTunnelReplacement?: boolean | undefined;

  /**
   * Specifies the storage mode for the pre-shared key (PSK). Valid values are `Standard` (stored in Site-to-Site VPN service) or
   * `SecretsManager` (stored in Amazon Web Services Secrets Manager).
   *
   * @public
   */
  PreSharedKeyStorage?: string | undefined;
}

/**
 * @public
 */
export interface ModifyVpnTunnelOptionsResult {
  /**
   * Information about the VPN connection.
   *
   * @public
   */
  VpnConnection?: VpnConnection | undefined;
}

/**
 * @public
 */
export interface MonitorInstancesRequest {
  /**
   * The IDs of the instances.
   *
   * @public
   */
  InstanceIds: string[] | undefined;

  /**
   * The IDs of the metric categories to associate with the instances. The specified metric categories are added to any metric categories
   * that are already associated with the instances.
   *
   * @public
   */
  MetricCategoryIds?: string[] | undefined;

  /**
   * Checks whether you have the required permissions for the operation, without actually making the request, and provides an error
   * response. If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * Describes the monitoring of an instance.
 *
 * @public
 */
export interface InstanceMonitoring {
  /**
   * The ID of the instance.
   *
   * @public
   */
  InstanceId?: string | undefined;

  /**
   * The monitoring for the instance.
   *
   * @public
   */
  Monitoring?: Monitoring | undefined;
}

/**
 * @public
 */
export interface MonitorInstancesResult {
  /**
   * The monitoring information.
   *
   * @public
   */
  InstanceMonitorings?: InstanceMonitoring[] | undefined;
}

/**
 * @public
 */
export interface MoveAddressToVpcRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The Elastic IP address.
   *
   * @public
   */
  PublicIp: string | undefined;
}

/**
 * @public
 */
export interface MoveAddressToVpcResult {
  /**
   * The allocation ID for the Elastic IP address.
   *
   * @public
   */
  AllocationId?: string | undefined;

  /**
   * The status of the move of the IP address.
   *
   * @public
   */
  Status?: Status | undefined;
}

/**
 * @public
 */
export interface MoveByoipCidrToIpamRequest {
  /**
   * A check for whether you have the required permissions for the action without actually making the request and provides an error
   * response. If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The BYOIP CIDR.
   *
   * @public
   */
  Cidr: string | undefined;

  /**
   * The IPAM pool ID.
   *
   * @public
   */
  IpamPoolId: string | undefined;

  /**
   * The Amazon Web Services account ID of the owner of the IPAM pool.
   *
   * @public
   */
  IpamPoolOwner: string | undefined;
}

/**
 * @public
 */
export interface MoveByoipCidrToIpamResult {
  /**
   * The BYOIP CIDR.
   *
   * @public
   */
  ByoipCidr?: ByoipCidr | undefined;
}

/**
 * @public
 */
export interface MoveCapacityReservationInstancesRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. For more information, see [Ensure
   * Idempotency](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html).
   *
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * The ID of the Capacity Reservation from which you want to move capacity.
   *
   * @public
   */
  SourceCapacityReservationId: string | undefined;

  /**
   * The ID of the Capacity Reservation that you want to move capacity into.
   *
   * @public
   */
  DestinationCapacityReservationId: string | undefined;

  /**
   * The number of instances that you want to move from the source Capacity Reservation.
   *
   * @public
   */
  InstanceCount: number | undefined;
}

/**
 * @public
 */
export interface MoveCapacityReservationInstancesResult {
  /**
   * Information about the source Capacity Reservation.
   *
   * @public
   */
  SourceCapacityReservation?: CapacityReservation | undefined;

  /**
   * Information about the destination Capacity Reservation.
   *
   * @public
   */
  DestinationCapacityReservation?: CapacityReservation | undefined;

  /**
   * The number of instances that were moved from the source Capacity Reservation to the destination Capacity Reservation.
   *
   * @public
   */
  InstanceCount?: number | undefined;
}

/**
 * Provides authorization for Amazon to bring a specific IP address range to a specific Amazon Web Services account using bring your own
 * IP addresses (BYOIP). For more information, see [Configuring your BYOIP address
 * range](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-byoip.html#prepare-for-byoip) in the *Amazon EC2 User Guide*.
 *
 * @public
 */
export interface CidrAuthorizationContext {
  /**
   * The plain-text authorization message for the prefix and account.
   *
   * @public
   */
  Message: string | undefined;

  /**
   * The signed authorization message for the prefix and account.
   *
   * @public
   */
  Signature: string | undefined;
}

/**
 * @public
 */
export interface ProvisionByoipCidrRequest {
  /**
   * The public IPv4 or IPv6 address range, in CIDR notation. The most specific IPv4 prefix that you can specify is /24. The most specific
   * IPv6 address range that you can bring is /48 for CIDRs that are publicly advertisable and /56 for CIDRs that are not publicly
   * advertisable. The address range cannot overlap with another address range that you've brought to this or another Region.
   *
   * @public
   */
  Cidr: string | undefined;

  /**
   * A signed document that proves that you are authorized to bring the specified IP address range to Amazon using BYOIP.
   *
   * @public
   */
  CidrAuthorizationContext?: CidrAuthorizationContext | undefined;

  /**
   * (IPv6 only) Indicate whether the address range will be publicly advertised to the internet.
   *
   * Default: true
   *
   * @public
   */
  PubliclyAdvertisable?: boolean | undefined;

  /**
   * A description for the address range and the address pool.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The tags to apply to the address pool.
   *
   * @public
   */
  PoolTagSpecifications?: TagSpecification[] | undefined;

  /**
   * Reserved.
   *
   * @public
   */
  MultiRegion?: boolean | undefined;

  /**
   * If you have [Local Zones](https://docs.aws.amazon.com/local-zones/latest/ug/how-local-zones-work.html) enabled, you can choose a
   * network border group for Local Zones when you provision and advertise a BYOIPv4 CIDR. Choose the network border group carefully as the
   * EIP and the Amazon Web Services resource it is associated with must reside in the same network border group.
   *
   * You can provision BYOIP address ranges to and advertise them in the following Local Zone network border groups:
   *
   * - us-east-1-dfw-2
   * - us-west-2-lax-1
   * - us-west-2-phx-2
   *
   * > **Note:** You cannot provision or advertise BYOIPv6 address ranges in Local Zones at this time.
   *
   * @public
   */
  NetworkBorderGroup?: string | undefined;
}

/**
 * @public
 */
export interface ProvisionByoipCidrResult {
  /**
   * Information about the address range.
   *
   * @public
   */
  ByoipCidr?: ByoipCidr | undefined;
}

/**
 * Provides authorization for Amazon to bring an Autonomous System Number (ASN) to a specific Amazon Web Services account using bring your
 * own ASN (BYOASN). For details on the format of the message and signature, see [Tutorial: Bring your ASN to
 * IPAM](https://docs.aws.amazon.com/vpc/latest/ipam/tutorials-byoasn.html) in the *Amazon VPC IPAM guide*.
 *
 * @public
 */
export interface AsnAuthorizationContext {
  /**
   * The authorization context's message.
   *
   * @public
   */
  Message: string | undefined;

  /**
   * The authorization context's signature.
   *
   * @public
   */
  Signature: string | undefined;
}

/**
 * @public
 */
export interface ProvisionIpamByoasnRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * An IPAM ID.
   *
   * @public
   */
  IpamId: string | undefined;

  /**
   * A public 2-byte or 4-byte ASN.
   *
   * @public
   */
  Asn: string | undefined;

  /**
   * An ASN authorization context.
   *
   * @public
   */
  AsnAuthorizationContext: AsnAuthorizationContext | undefined;
}

/**
 * @public
 */
export interface ProvisionIpamByoasnResult {
  /**
   * An ASN and BYOIP CIDR association.
   *
   * @public
   */
  Byoasn?: Byoasn | undefined;
}

/**
 * A signed document that proves that you are authorized to bring the specified IP address range to Amazon using BYOIP.
 *
 * @public
 */
export interface IpamCidrAuthorizationContext {
  /**
   * The plain-text authorization message for the prefix and account.
   *
   * @public
   */
  Message?: string | undefined;

  /**
   * The signed authorization message for the prefix and account.
   *
   * @public
   */
  Signature?: string | undefined;
}

/**
 * @public
 */
export interface ProvisionIpamPoolCidrRequest {
  /**
   * A check for whether you have the required permissions for the action without actually making the request and provides an error
   * response. If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the IPAM pool to which you want to assign a CIDR.
   *
   * @public
   */
  IpamPoolId: string | undefined;

  /**
   * The CIDR you want to assign to the IPAM pool. Either "NetmaskLength" or "Cidr" is required. This value will be null if you specify
   * "NetmaskLength" and will be filled in during the provisioning process.
   *
   * @public
   */
  Cidr?: string | undefined;

  /**
   * A signed document that proves that you are authorized to bring a specified IP address range to Amazon using BYOIP. This option only
   * applies to IPv4 and IPv6 pools in the public scope.
   *
   * @public
   */
  CidrAuthorizationContext?: IpamCidrAuthorizationContext | undefined;

  /**
   * The netmask length of the CIDR you'd like to provision to a pool. Can be used for provisioning Amazon-provided IPv6 CIDRs to top-level
   * pools and for provisioning CIDRs to pools with source pools. Cannot be used to provision BYOIP CIDRs to top-level pools. Either
   * "NetmaskLength" or "Cidr" is required.
   *
   * @public
   */
  NetmaskLength?: number | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. For more information, see [Ensuring
   * idempotency](https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html).
   *
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * The method for verifying control of a public IP address range. Defaults to `remarks-x509` if not specified. This option only applies to
   * IPv4 and IPv6 pools in the public scope.
   *
   * @public
   */
  VerificationMethod?: VerificationMethod | undefined;

  /**
   * Verification token ID. This option only applies to IPv4 and IPv6 pools in the public scope.
   *
   * @public
   */
  IpamExternalResourceVerificationTokenId?: string | undefined;
}

/**
 * @public
 */
export interface ProvisionIpamPoolCidrResult {
  /**
   * Information about the provisioned CIDR.
   *
   * @public
   */
  IpamPoolCidr?: IpamPoolCidr | undefined;
}

/**
 * @public
 */
export interface ProvisionPublicIpv4PoolCidrRequest {
  /**
   * A check for whether you have the required permissions for the action without actually making the request and provides an error
   * response. If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the IPAM pool you would like to use to allocate this CIDR.
   *
   * @public
   */
  IpamPoolId: string | undefined;

  /**
   * The ID of the public IPv4 pool you would like to use for this CIDR.
   *
   * @public
   */
  PoolId: string | undefined;

  /**
   * The netmask length of the CIDR you would like to allocate to the public IPv4 pool. The least specific netmask length you can define
   * is 24.
   *
   * @public
   */
  NetmaskLength: number | undefined;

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
export interface ProvisionPublicIpv4PoolCidrResult {
  /**
   * The ID of the pool that you want to provision the CIDR to.
   *
   * @public
   */
  PoolId?: string | undefined;

  /**
   * Information about the address range of the public IPv4 pool.
   *
   * @public
   */
  PoolAddressRange?: PublicIpv4PoolRange | undefined;
}

/**
 * @public
 */
export interface PurchaseCapacityBlockRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The tags to apply to the Capacity Block during launch.
   *
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * The ID of the Capacity Block offering.
   *
   * @public
   */
  CapacityBlockOfferingId: string | undefined;

  /**
   * The type of operating system for which to reserve capacity.
   *
   * @public
   */
  InstancePlatform: CapacityReservationInstancePlatform | undefined;
}

/**
 * @public
 */
export interface PurchaseCapacityBlockResult {
  /**
   * The Capacity Reservation.
   *
   * @public
   */
  CapacityReservation?: CapacityReservation | undefined;

  /**
   * The Capacity Block.
   *
   * @public
   */
  CapacityBlocks?: CapacityBlock[] | undefined;

  /**
   * The Capacity Reservations created as a result of the Capacity Block purchase. When a Capacity Block offering contains multiple
   * segments, a separate Capacity Reservation is created for each segment.
   *
   * @public
   */
  CapacityReservations?: CapacityReservation[] | undefined;
}

/**
 * @public
 */
export interface PurchaseCapacityBlockExtensionRequest {
  /**
   * The ID of the Capacity Block extension offering to purchase.
   *
   * @public
   */
  CapacityBlockExtensionOfferingId: string | undefined;

  /**
   * The ID of the Capacity reservation to be extended.
   *
   * @public
   */
  CapacityReservationId: string | undefined;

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
export interface PurchaseCapacityBlockExtensionResult {
  /**
   * The purchased Capacity Block extensions.
   *
   * @public
   */
  CapacityBlockExtensions?: CapacityBlockExtension[] | undefined;
}

/**
 * @public
 */
export interface PurchaseHostReservationRequest {
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. For more information, see [Ensuring
   * Idempotency](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html).
   *
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * The currency in which the `totalUpfrontPrice`, `LimitPrice`, and `totalHourlyPrice` amounts are specified. At this time, the only
   * supported currency is `USD`.
   *
   * @public
   */
  CurrencyCode?: CurrencyCodeValues | undefined;

  /**
   * The IDs of the Dedicated Hosts with which the reservation will be associated.
   *
   * @public
   */
  HostIdSet: string[] | undefined;

  /**
   * The specified limit is checked against the total upfront cost of the reservation (calculated as the offering's upfront cost multiplied
   * by the host count). If the total upfront cost is greater than the specified price limit, the request fails. This is used to ensure that
   * the purchase does not exceed the expected upfront cost of the purchase. At this time, the only supported currency is `USD`. For
   * example, to indicate a limit price of USD 100, specify 100.00.
   *
   * @public
   */
  LimitPrice?: string | undefined;

  /**
   * The ID of the offering.
   *
   * @public
   */
  OfferingId: string | undefined;

  /**
   * The tags to apply to the Dedicated Host Reservation during purchase.
   *
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;
}

/**
 * @public
 */
export interface PurchaseHostReservationResult {
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. For more information, see [Ensuring
   * Idempotency](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html).
   *
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * The currency in which the `totalUpfrontPrice` and `totalHourlyPrice` amounts are specified. At this time, the only supported currency
   * is `USD`.
   *
   * @public
   */
  CurrencyCode?: CurrencyCodeValues | undefined;

  /**
   * Describes the details of the purchase.
   *
   * @public
   */
  Purchase?: Purchase[] | undefined;

  /**
   * The total hourly price of the reservation calculated per hour.
   *
   * @public
   */
  TotalHourlyPrice?: string | undefined;

  /**
   * The total amount charged to your account when you purchase the reservation.
   *
   * @public
   */
  TotalUpfrontPrice?: string | undefined;
}

/**
 * Describes the limit price of a Reserved Instance offering.
 *
 * @public
 */
export interface ReservedInstanceLimitPrice {
  /**
   * Used for Reserved Instance Marketplace offerings. Specifies the limit price on the total order (instanceCount * price).
   *
   * @public
   */
  Amount?: number | undefined;

  /**
   * The currency in which the `limitPrice` amount is specified. At this time, the only supported currency is `USD`.
   *
   * @public
   */
  CurrencyCode?: CurrencyCodeValues | undefined;
}

/**
 * Contains the parameters for PurchaseReservedInstancesOffering.
 *
 * @public
 */
export interface PurchaseReservedInstancesOfferingRequest {
  /**
   * The number of Reserved Instances to purchase.
   *
   * @public
   */
  InstanceCount: number | undefined;

  /**
   * The ID of the Reserved Instance offering to purchase.
   *
   * @public
   */
  ReservedInstancesOfferingId: string | undefined;

  /**
   * The time at which to purchase the Reserved Instance, in UTC format (for example, *YYYY*-*MM*-*DD*T*HH*:*MM*:*SS*Z).
   *
   * @public
   */
  PurchaseTime?: Date | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * Specified for Reserved Instance Marketplace offerings to limit the total order and ensure that the Reserved Instances are not purchased
   * at unexpected prices.
   *
   * @public
   */
  LimitPrice?: ReservedInstanceLimitPrice | undefined;
}

/**
 * Contains the output of PurchaseReservedInstancesOffering.
 *
 * @public
 */
export interface PurchaseReservedInstancesOfferingResult {
  /**
   * The IDs of the purchased Reserved Instances. If your purchase crosses into a discounted pricing tier, the final Reserved Instances IDs
   * might change. For more information, see [Crossing pricing
   * tiers](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts-reserved-instances-application.html#crossing-pricing-tiers) in
   * the *Amazon EC2 User Guide*.
   *
   * @public
   */
  ReservedInstancesId?: string | undefined;
}

/**
 * Describes a request to purchase Scheduled Instances.
 *
 * @public
 */
export interface PurchaseRequest {
  /**
   * The number of instances.
   *
   * @public
   */
  InstanceCount: number | undefined;

  /**
   * The purchase token.
   *
   * @public
   */
  PurchaseToken: string | undefined;
}

/**
 * Contains the parameters for PurchaseScheduledInstances.
 *
 * @public
 */
export interface PurchaseScheduledInstancesRequest {
  /**
   * Unique, case-sensitive identifier that ensures the idempotency of the request. For more information, see [Ensuring
   * Idempotency](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html).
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
   * The purchase requests.
   *
   * @public
   */
  PurchaseRequests: PurchaseRequest[] | undefined;
}

/**
 * Contains the output of PurchaseScheduledInstances.
 *
 * @public
 */
export interface PurchaseScheduledInstancesResult {
  /**
   * Information about the Scheduled Instances.
   *
   * @public
   */
  ScheduledInstanceSet?: ScheduledInstance[] | undefined;
}

/**
 * @public
 */
export interface RebootInstancesRequest {
  /**
   * The instance IDs.
   *
   * @public
   */
  InstanceIds: string[] | undefined;

  /**
   * Checks whether you have the required permissions for the operation, without actually making the request, and provides an error
   * response. If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * Contains the parameters for RegisterImage.
 *
 * @public
 */
export interface RegisterImageRequest {
  /**
   * The full path to your AMI manifest in Amazon S3 storage. The specified bucket must have the `aws-exec-read` canned access control list
   * (ACL) to ensure that it can be accessed by Amazon EC2. For more information, see [Canned
   * ACL](https://docs.aws.amazon.com/AmazonS3/latest/dev/acl-overview.html#canned-acl) in the *Amazon S3 Service Developer Guide*.
   *
   * @public
   */
  ImageLocation?: string | undefined;

  /**
   * The billing product codes. Your account must be authorized to specify billing product codes.
   *
   * If your account is not authorized to specify billing product codes, you can publish AMIs that include billable software and list them
   * on the Amazon Web Services Marketplace. You must first register as a seller on the Amazon Web Services Marketplace. For more
   * information, see [Getting started as an Amazon Web Services Marketplace
   * seller](https://docs.aws.amazon.com/marketplace/latest/userguide/user-guide-for-sellers.html) and [AMI-based products in Amazon Web
   * Services Marketplace](https://docs.aws.amazon.com/marketplace/latest/userguide/ami-products.html) in the *Amazon Web Services
   * Marketplace Seller Guide*.
   *
   * @public
   */
  BillingProducts?: string[] | undefined;

  /**
   * The boot mode of the AMI. A value of `uefi-preferred` indicates that the AMI supports both UEFI and Legacy BIOS.
   *
   * > **Note:** The operating system contained in the AMI must be configured to support the specified boot mode.
   *
   * For more information, see [Instance launch behavior with Amazon EC2 boot
   * modes](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ami-boot.html) in the *Amazon EC2 User Guide*.
   *
   * @public
   */
  BootMode?: BootModeValues | undefined;

  /**
   * Set to `v2.0` to enable Trusted Platform Module (TPM) support. For more information, see
   * [NitroTPM](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/nitrotpm.html) in the *Amazon EC2 User Guide*.
   *
   * @public
   */
  TpmSupport?: TpmSupportValues | undefined;

  /**
   * Base64 representation of the non-volatile UEFI variable store. To retrieve the UEFI data, use the
   * [GetInstanceUefiData](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_GetInstanceUefiData) command. You can inspect and
   * modify the UEFI data by using the [python-uefivars tool](https://github.com/awslabs/python-uefivars) on GitHub. For more information,
   * see [UEFI Secure Boot for Amazon EC2 instances](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/uefi-secure-boot.html) in
   * the *Amazon EC2 User Guide*.
   *
   * @public
   */
  UefiData?: string | undefined;

  /**
   * Set to `v2.0` to indicate that IMDSv2 is specified in the AMI. Instances launched from this AMI will have `HttpTokens` automatically
   * set to `required` so that, by default, the instance requires that IMDSv2 is used when requesting instance metadata. In addition,
   * `HttpPutResponseHopLimit` is set to `2`. For more information, see [Configure the
   * AMI](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-IMDS-new-instances.html#configure-IMDS-new-instances-ami-configuration)
   * in the *Amazon EC2 User Guide*.
   *
   * > **Note:** If you set the value to `v2.0`, make sure that your AMI software can support IMDSv2.
   *
   * @public
   */
  ImdsSupport?: ImdsSupportValues | undefined;

  /**
   * The tags to apply to the AMI.
   *
   * To tag the AMI, the value for `ResourceType` must be `image`. If you specify another value for `ResourceType`, the request fails.
   *
   * To tag an AMI after it has been registered, see
   * [CreateTags](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateTags.html).
   *
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * A name for your AMI.
   *
   * Constraints: 3-128 alphanumeric characters, parentheses (()), square brackets ([]), spaces ( ), periods (.), slashes (/), dashes (-),
   * single quotes ('), at-signs (@), or underscores(_)
   *
   * @public
   */
  Name: string | undefined;

  /**
   * A description for your AMI.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The architecture of the AMI.
   *
   * Default: For Amazon EBS-backed AMIs, `i386`. For instance store-backed AMIs, the architecture specified in the manifest file.
   *
   * @public
   */
  Architecture?: ArchitectureValues | undefined;

  /**
   * The ID of the kernel.
   *
   * @public
   */
  KernelId?: string | undefined;

  /**
   * The ID of the RAM disk.
   *
   * @public
   */
  RamdiskId?: string | undefined;

  /**
   * The device name of the root device volume (for example, `/dev/sda1`).
   *
   * @public
   */
  RootDeviceName?: string | undefined;

  /**
   * The block device mapping entries.
   *
   * If you specify an Amazon EBS volume using the ID of an Amazon EBS snapshot, you can't specify the encryption state of the volume.
   *
   * If you create an AMI on an Outpost, then all backing snapshots must be on the same Outpost or in the Region of that Outpost. AMIs on an
   * Outpost that include local snapshots can be used to launch instances on the same Outpost only. For more information, [Create AMIs from
   * local snapshots](https://docs.aws.amazon.com/ebs/latest/userguide/snapshots-outposts.html#ami) in the *Amazon EBS User Guide*.
   *
   * @public
   */
  BlockDeviceMappings?: BlockDeviceMapping[] | undefined;

  /**
   * The type of virtualization (`hvm` | `paravirtual`).
   *
   * Default: `paravirtual`
   *
   * @public
   */
  VirtualizationType?: string | undefined;

  /**
   * Set to `simple` to enable enhanced networking with the Intel 82599 Virtual Function interface for the AMI and any instances that you
   * launch from the AMI.
   *
   * There is no way to disable `sriovNetSupport` at this time.
   *
   * This option is supported only for HVM AMIs. Specifying this option with a PV AMI can make instances launched from the AMI unreachable.
   *
   * @public
   */
  SriovNetSupport?: string | undefined;

  /**
   * Set to `true` to enable enhanced networking with ENA for the AMI and any instances that you launch from the AMI.
   *
   * This option is supported only for HVM AMIs. Specifying this option with a PV AMI can make instances launched from the AMI unreachable.
   *
   * @public
   */
  EnaSupport?: boolean | undefined;
}

/**
 * Contains the output of RegisterImage.
 *
 * @public
 */
export interface RegisterImageResult {
  /**
   * The ID of the newly registered AMI.
   *
   * @public
   */
  ImageId?: string | undefined;
}

/**
 * Information about the tag keys to register for the current Region. You can either specify individual tag keys or register all tag keys
 * in the current Region. You must specify either `IncludeAllTagsOfInstance` or `InstanceTagKeys` in the request
 *
 * @public
 */
export interface RegisterInstanceTagAttributeRequest {
  /**
   * Indicates whether to register all tag keys in the current Region. Specify `true` to register all tag keys.
   *
   * @public
   */
  IncludeAllTagsOfInstance?: boolean | undefined;

  /**
   * The tag keys to register.
   *
   * @public
   */
  InstanceTagKeys?: string[] | undefined;
}

/**
 * @public
 */
export interface RegisterInstanceEventNotificationAttributesRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * Information about the tag keys to register.
   *
   * @public
   */
  InstanceTagAttribute: RegisterInstanceTagAttributeRequest | undefined;
}

/**
 * @public
 */
export interface RegisterInstanceEventNotificationAttributesResult {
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
export interface RegisterTransitGatewayMulticastGroupMembersRequest {
  /**
   * The ID of the transit gateway multicast domain.
   *
   * @public
   */
  TransitGatewayMulticastDomainId: string | undefined;

  /**
   * The IP address assigned to the transit gateway multicast group.
   *
   * @public
   */
  GroupIpAddress?: string | undefined;

  /**
   * The group members' network interface IDs to register with the transit gateway multicast group.
   *
   * @public
   */
  NetworkInterfaceIds: string[] | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * Describes the registered transit gateway multicast group members.
 *
 * @public
 */
export interface TransitGatewayMulticastRegisteredGroupMembers {
  /**
   * The ID of the transit gateway multicast domain.
   *
   * @public
   */
  TransitGatewayMulticastDomainId?: string | undefined;

  /**
   * The ID of the registered network interfaces.
   *
   * @public
   */
  RegisteredNetworkInterfaceIds?: string[] | undefined;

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
export interface RegisterTransitGatewayMulticastGroupMembersResult {
  /**
   * Information about the registered transit gateway multicast group members.
   *
   * @public
   */
  RegisteredMulticastGroupMembers?: TransitGatewayMulticastRegisteredGroupMembers | undefined;
}

/**
 * @public
 */
export interface RegisterTransitGatewayMulticastGroupSourcesRequest {
  /**
   * The ID of the transit gateway multicast domain.
   *
   * @public
   */
  TransitGatewayMulticastDomainId: string | undefined;

  /**
   * The IP address assigned to the transit gateway multicast group.
   *
   * @public
   */
  GroupIpAddress?: string | undefined;

  /**
   * The group sources' network interface IDs to register with the transit gateway multicast group.
   *
   * @public
   */
  NetworkInterfaceIds: string[] | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * Describes the members registered with the transit gateway multicast group.
 *
 * @public
 */
export interface TransitGatewayMulticastRegisteredGroupSources {
  /**
   * The ID of the transit gateway multicast domain.
   *
   * @public
   */
  TransitGatewayMulticastDomainId?: string | undefined;

  /**
   * The IDs of the network interfaces members registered with the transit gateway multicast group.
   *
   * @public
   */
  RegisteredNetworkInterfaceIds?: string[] | undefined;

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
export interface RegisterTransitGatewayMulticastGroupSourcesResult {
  /**
   * Information about the transit gateway multicast group sources.
   *
   * @public
   */
  RegisteredMulticastGroupSources?: TransitGatewayMulticastRegisteredGroupSources | undefined;
}

/**
 * @public
 */
export interface RejectCapacityReservationBillingOwnershipRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the Capacity Reservation for which to reject the request.
   *
   * @public
   */
  CapacityReservationId: string | undefined;
}

/**
 * @public
 */
export interface RejectCapacityReservationBillingOwnershipResult {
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
export interface RejectTransitGatewayClientVpnAttachmentRequest {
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
export interface RejectTransitGatewayClientVpnAttachmentResult {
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
export interface RejectTransitGatewayMulticastDomainAssociationsRequest {
  /**
   * The ID of the transit gateway multicast domain.
   *
   * @public
   */
  TransitGatewayMulticastDomainId?: string | undefined;

  /**
   * The ID of the transit gateway attachment.
   *
   * @public
   */
  TransitGatewayAttachmentId?: string | undefined;

  /**
   * The IDs of the subnets to associate with the transit gateway multicast domain.
   *
   * @public
   */
  SubnetIds?: string[] | undefined;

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
export interface RejectTransitGatewayMulticastDomainAssociationsResult {
  /**
   * Information about the multicast domain associations.
   *
   * @public
   */
  Associations?: TransitGatewayMulticastDomainAssociations | undefined;
}

/**
 * @public
 */
export interface RejectTransitGatewayPeeringAttachmentRequest {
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
export interface RejectTransitGatewayPeeringAttachmentResult {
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
export interface RejectTransitGatewaySseConnectAttachmentRequest {
  /**
   * The ID of the SSE Connect attachment to reject.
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
export interface RejectTransitGatewaySseConnectAttachmentResult {
  /**
   * The SSE Connect attachment that you rejected, including its state.
   *
   * @public
   */
  TransitGatewayAttachment?: TransitGatewayAttachment | undefined;
}

/**
 * @public
 */
export interface RejectTransitGatewayVpcAttachmentRequest {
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
export interface RejectTransitGatewayVpcAttachmentResult {
  /**
   * Information about the attachment.
   *
   * @public
   */
  TransitGatewayVpcAttachment?: TransitGatewayVpcAttachment | undefined;
}

/**
 * @public
 */
export interface RejectVpcEndpointConnectionsRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the service.
   *
   * @public
   */
  ServiceId: string | undefined;

  /**
   * The IDs of the VPC endpoints.
   *
   * You must specify either `VpcEndpointIds` or `TransitGatewayAttachmentIds`, but not both.
   *
   * @public
   */
  VpcEndpointIds: string[] | undefined;

  /**
   * The IDs of the transit gateway attachments to reject. This parameter is supported only for Gateway Load Balancer endpoint services.
   *
   * You must specify either `VpcEndpointIds` or `TransitGatewayAttachmentIds`, but not both.
   *
   * @public
   */
  TransitGatewayAttachmentIds?: string[] | undefined;
}

/**
 * @public
 */
export interface RejectVpcEndpointConnectionsResult {
  /**
   * Information about the endpoints that were not rejected, if applicable.
   *
   * @public
   */
  Unsuccessful?: UnsuccessfulItem[] | undefined;
}

/**
 * @public
 */
export interface RejectVpcPeeringConnectionRequest {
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
export interface RejectVpcPeeringConnectionResult {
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
export interface ReleaseAddressRequest {
  /**
   * The allocation ID. This parameter is required.
   *
   * @public
   */
  AllocationId?: string | undefined;

  /**
   * Deprecated.
   *
   * @public
   */
  PublicIp?: string | undefined;

  /**
   * The set of Availability Zones, Local Zones, or Wavelength Zones from which Amazon Web Services advertises IP addresses.
   *
   * If you provide an incorrect network border group, you receive an `InvalidAddress.NotFound` error.
   *
   * @public
   */
  NetworkBorderGroup?: string | undefined;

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
export interface ReleaseHostsRequest {
  /**
   * The IDs of the Dedicated Hosts to release.
   *
   * @public
   */
  HostIds: string[] | undefined;
}

/**
 * @public
 */
export interface ReleaseHostsResult {
  /**
   * The IDs of the Dedicated Hosts that were successfully released.
   *
   * @public
   */
  Successful?: string[] | undefined;

  /**
   * The IDs of the Dedicated Hosts that could not be released, including an error message.
   *
   * @public
   */
  Unsuccessful?: UnsuccessfulItem[] | undefined;
}

/**
 * @public
 */
export interface ReleaseIpamPoolAllocationRequest {
  /**
   * A check for whether you have the required permissions for the action without actually making the request and provides an error
   * response. If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the IPAM pool which contains the allocation you want to release.
   *
   * @public
   */
  IpamPoolId: string | undefined;

  /**
   * The CIDR of the allocation you want to release.
   *
   * @public
   */
  Cidr: string | undefined;

  /**
   * The ID of the allocation.
   *
   * @public
   */
  IpamPoolAllocationId: string | undefined;
}

/**
 * @public
 */
export interface ReleaseIpamPoolAllocationResult {
  /**
   * Indicates if the release was successful.
   *
   * @public
   */
  Success?: boolean | undefined;
}

/**
 * @public
 */
export interface ReplaceIamInstanceProfileAssociationRequest {
  /**
   * The IAM instance profile.
   *
   * @public
   */
  IamInstanceProfile: IamInstanceProfileSpecification | undefined;

  /**
   * The ID of the existing IAM instance profile association.
   *
   * @public
   */
  AssociationId: string | undefined;
}

/**
 * @public
 */
export interface ReplaceIamInstanceProfileAssociationResult {
  /**
   * Information about the IAM instance profile association.
   *
   * @public
   */
  IamInstanceProfileAssociation?: IamInstanceProfileAssociation | undefined;
}

/**
 * The maximum age for allowed images.
 *
 * @public
 */
export interface CreationDateConditionRequest {
  /**
   * The maximum number of days that have elapsed since the image was created. For example, a value of `300` allows images that were created
   * within the last 300 days.
   *
   * @public
   */
  MaximumDaysSinceCreated?: number | undefined;
}

/**
 * The maximum period since deprecation for allowed images.
 *
 * @public
 */
export interface DeprecationTimeConditionRequest {
  /**
   * The maximum number of days that have elapsed since the image was deprecated. Set to `0` to exclude all deprecated images.
   *
   * @public
   */
  MaximumDaysSinceDeprecated?: number | undefined;
}

/**
 * The watermark filter criteria for an allowed image. Each entry can specify one or more fields. All specified fields must match the same
 * watermark on the image.
 *
 * @public
 */
export interface ImageWatermarkFilterRequest {
  /**
   * The `accountId:name` of the watermark. Supports wildcards (`*`, `?`).
   *
   * @public
   */
  WatermarkKey?: string | undefined;

  /**
   * The Region where the watermark was originally created. Supports wildcards (`*`, `?`).
   *
   * @public
   */
  SourceImageRegion?: string | undefined;

  /**
   * The maximum number of days that have elapsed since the source image was created.
   *
   * Constraints: Minimum value of 0. Maximum value of 2147483647.
   *
   * @public
   */
  MaximumDaysSinceSourceImageCreated?: number | undefined;

  /**
   * The maximum number of days that have elapsed since the watermark was attached to the image.
   *
   * Constraints: Minimum value of 0. Maximum value of 2147483647.
   *
   * @public
   */
  MaximumDaysSinceWatermarkCreated?: number | undefined;
}

/**
 * The Amazon Inspector scan-result criteria that an AMI must meet to be allowed. The criteria can limit the highest finding severity.
 * They can also limit, for each severity, the days since Amazon Inspector reported a fix as available.
 *
 * The severity limit applies to all findings, whether or not a fix is available. The day limits for each severity apply only to findings
 * that have a fix available. A scanned AMI that has no fix-available finding of a given severity meets that severity's day limit. AMIs
 * that Amazon Inspector has not scanned are not allowed when you specify this condition.
 *
 * @public
 */
export interface ScanResultConditionRequest {
  /**
   * The maximum number of days that have elapsed since Amazon Inspector last scanned the AMI. For example, a value of `7` allows AMIs that
   * were scanned within the last 7 days. AMIs that Amazon Inspector has not scanned are not allowed.
   *
   * Constraints: Minimum value of 0. Maximum value of 2147483647.
   *
   * @public
   */
  MaxDaysSinceLastFindingScan?: number | undefined;

  /**
   * The maximum severity that an AMI's Amazon Inspector findings can have for the AMI to be allowed. Findings count whether or not a fix is
   * available. For example, a value of `medium` allows AMIs whose highest severity is `informational`, `low`, or `medium`.
   *
   * The valid values are the following Amazon Inspector severity levels, which correspond to CVSS score ranges:
   *
   * - `informational` - CVSS score of 0.
   * - `low` - CVSS score of 0.1 to 3.9.
   * - `medium` - CVSS score of 4.0 to 6.9.
   * - `high` - CVSS score of 7.0 to 8.9.
   * - `critical` - CVSS score of 9.0 to 10.0.
   *
   * For more information, see [Software package vulnerability
   * severity](https://docs.aws.amazon.com/inspector/latest/user/findings-understanding-severity.html#findings-understanding-package-score)
   * in the *Amazon Inspector User Guide*.
   *
   * A scanned AMI that has no findings meets this limit.
   *
   * AMIs that Amazon Inspector has not scanned are not allowed when you specify this condition.
   *
   * @public
   */
  MaximumSeverityLabel?: SeverityLabel | undefined;

  /**
   * The maximum number of days since Amazon Inspector reported a fix as available for an `informational` severity finding on the AMI. For
   * example, a value of `7` does not allow an AMI if Amazon Inspector reported such a fix more than 7 days ago.
   *
   * A scanned AMI that has no `informational` severity finding with a fix available meets this limit. AMIs that Amazon Inspector has not
   * scanned are not allowed.
   *
   * Constraints: Minimum value of 0. Maximum value of 2147483647.
   *
   * @public
   */
  MaxDaysSinceInformationalFixAvailable?: number | undefined;

  /**
   * The maximum number of days since Amazon Inspector reported a fix as available for a `low` severity finding on the AMI. For example, a
   * value of `7` does not allow an AMI if Amazon Inspector reported such a fix more than 7 days ago.
   *
   * A scanned AMI that has no `low` severity finding with a fix available meets this limit. AMIs that Amazon Inspector has not scanned are
   * not allowed.
   *
   * Constraints: Minimum value of 0. Maximum value of 2147483647.
   *
   * @public
   */
  MaxDaysSinceLowFixAvailable?: number | undefined;

  /**
   * The maximum number of days since Amazon Inspector reported a fix as available for a `medium` severity finding on the AMI. For example,
   * a value of `7` does not allow an AMI if Amazon Inspector reported such a fix more than 7 days ago.
   *
   * A scanned AMI that has no `medium` severity finding with a fix available meets this limit. AMIs that Amazon Inspector has not scanned
   * are not allowed.
   *
   * Constraints: Minimum value of 0. Maximum value of 2147483647.
   *
   * @public
   */
  MaxDaysSinceMediumFixAvailable?: number | undefined;

  /**
   * The maximum number of days since Amazon Inspector reported a fix as available for a `high` severity finding on the AMI. For example, a
   * value of `7` does not allow an AMI if Amazon Inspector reported such a fix more than 7 days ago.
   *
   * A scanned AMI that has no `high` severity finding with a fix available meets this limit. AMIs that Amazon Inspector has not scanned are
   * not allowed.
   *
   * Constraints: Minimum value of 0. Maximum value of 2147483647.
   *
   * @public
   */
  MaxDaysSinceHighFixAvailable?: number | undefined;

  /**
   * The maximum number of days since Amazon Inspector reported a fix as available for a `critical` severity finding on the AMI. For
   * example, a value of `7` does not allow an AMI if Amazon Inspector reported such a fix more than 7 days ago.
   *
   * A scanned AMI that has no `critical` severity finding with a fix available meets this limit. AMIs that Amazon Inspector has not scanned
   * are not allowed.
   *
   * Constraints: Minimum value of 0. Maximum value of 2147483647.
   *
   * @public
   */
  MaxDaysSinceCriticalFixAvailable?: number | undefined;
}

/**
 * The criteria that are evaluated to determine which AMIs are discoverable and usable in your account for the specified Amazon Web
 * Services Region.
 *
 * The `ImageCriteria` can include up to:
 *
 * - 10 `ImageCriterion`
 *
 * Each `ImageCriterion` can include up to:
 *
 * - 200 values for `ImageProviders`
 * - 50 values for `ImageNames`
 * - 50 values for `MarketplaceProductCodes`
 * - 50 values for `ImageWatermarks`
 *
 * For more information, see [How Allowed AMIs
 * works](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-allowed-amis.html#how-allowed-amis-works) in the *Amazon EC2 User
 * Guide*.
 *
 * @public
 */
export interface ImageCriterionRequest {
  /**
   * The image providers whose images are allowed.
   *
   * Possible values:
   *
   * - `amazon`: Allow AMIs created by Amazon or verified providers.
   * - `aws-marketplace`: Allow AMIs created by verified providers in the Amazon Web Services Marketplace.
   * - `aws-backup-vault`: Allow AMIs created by Amazon Web Services Backup.
   * - 12-digit account ID: Allow AMIs created by the specified accounts. One or more account IDs can be specified.
   * - Organization path: Allow AMIs whose owning account is in the specified organization or organizational unit (OU). Use the format of
   *   the `aws:PrincipalOrgPaths` condition key, for example `o-123/*` for an organization or `o-123/r-xxx/ou-def/` for an OU. An AMI
   *   matches only if it has an organization path. For more information, see [Allow AMIs by organization
   *   path](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ami-organization-path.html#ami-organization-path-allowed-amis) in
   *   the *Amazon EC2 User Guide*.
   * - `none`: Allow AMIs created by your own account only. When `none` is specified, no other values can be specified.
   *
   * Maximum: 200 values
   *
   * @public
   */
  ImageProviders?: string[] | undefined;

  /**
   * The Amazon Web Services Marketplace product codes for allowed images.
   *
   * Length: 1-25 characters
   *
   * Valid characters: Letters (`A–Z, a–z`) and numbers (`0–9`)
   *
   * Maximum: 50 values
   *
   * @public
   */
  MarketplaceProductCodes?: string[] | undefined;

  /**
   * The names of allowed images. Names can include wildcards (`?` and `*`).
   *
   * Length: 1–128 characters. With `?`, the minimum is 3 characters.
   *
   * Valid characters:
   *
   * - Letters: `A–Z, a–z`
   * - Numbers: `0–9`
   * - Special characters: `( ) [ ] . / - ' @ _ * ?`
   * - Spaces
   *
   * Maximum: 50 values
   *
   * @public
   */
  ImageNames?: string[] | undefined;

  /**
   * The maximum period since deprecation for allowed images.
   *
   * @public
   */
  DeprecationTimeCondition?: DeprecationTimeConditionRequest | undefined;

  /**
   * The maximum age for allowed images.
   *
   * @public
   */
  CreationDateCondition?: CreationDateConditionRequest | undefined;

  /**
   * The watermark criteria that an AMI must match to be allowed. An AMI is allowed if it carries at least one watermark that satisfies an
   * ImageWatermarkFilter. A watermark satisfies a filter when all specified fields in the ImageWatermarkFilter match the corresponding
   * values on the watermark of the AMI.
   *
   * Maximum: 50 values
   *
   * @public
   */
  ImageWatermarks?: ImageWatermarkFilterRequest[] | undefined;

  /**
   * The Amazon Inspector scan-result criteria that an AMI must meet to be allowed. The criteria can limit the highest finding severity, the
   * number of days since Amazon Inspector last scanned the AMI, and the number of days since Amazon Inspector reported a fix as available.
   *
   * @public
   */
  ScanResultCondition?: ScanResultConditionRequest | undefined;
}

/**
 * @public
 */
export interface ReplaceImageCriteriaInAllowedImagesSettingsRequest {
  /**
   * The list of criteria that are evaluated to determine whether AMIs are discoverable and usable in the account in the specified Amazon
   * Web Services Region.
   *
   * @public
   */
  ImageCriteria?: ImageCriterionRequest[] | undefined;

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
export interface ReplaceImageCriteriaInAllowedImagesSettingsResult {
  /**
   * Returns `true` if the request succeeds; otherwise, it returns an error.
   *
   * @public
   */
  ReturnValue?: boolean | undefined;
}

/**
 * The instance type specification for an AMI, which contains lists of supported and unsupported instance types that define which instance
 * types are compatible with the AMI.
 *
 * @public
 */
export interface InstanceTypeSpecificationRequest {
  /**
   * The instance types that the AMI supports. You can specify instance type names or use wildcard patterns (for example, `t3.*`).
   *
   * Constraints: Maximum 100 entries. Each entry must be 1-24 characters and match the pattern `^[A-Za-z0-9_.*-]+$`. Consecutive wildcard
   * characters (`**`) are not allowed. Entries must be unique within each list and across both lists; duplicate entries cause the request
   * to fail.
   *
   * @public
   */
  SupportedInstanceTypes?: string[] | undefined;

  /**
   * The instance types that the AMI does not support. You can specify instance type names or use wildcard patterns (for example, `t3.*`).
   *
   * Constraints: Maximum 100 entries. Each entry must be 1-24 characters and match the pattern `^[A-Za-z0-9_.*-]+$`. Consecutive wildcard
   * characters (`**`) are not allowed. Entries must be unique within each list and across both lists; duplicate entries cause the request
   * to fail.
   *
   * @public
   */
  UnsupportedInstanceTypes?: string[] | undefined;
}

/**
 * @public
 */
export interface ReplaceImageInstanceTypeSpecificationRequest {
  /**
   * The ID of the AMI.
   *
   * @public
   */
  ImageId: string | undefined;

  /**
   * The instance type specification to set on the AMI. Omit this parameter to remove the existing instance type specification.
   *
   * @public
   */
  InstanceTypeSpecification?: InstanceTypeSpecificationRequest | undefined;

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
export interface ReplaceImageInstanceTypeSpecificationResult {
  /**
   * Returns `true` if the request succeeds; otherwise, it returns an error.
   *
   * @public
   */
  ReturnValue?: boolean | undefined;
}

/**
 * @public
 */
export interface ReplaceNetworkAclAssociationRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the current association between the original network ACL and the subnet.
   *
   * @public
   */
  AssociationId: string | undefined;

  /**
   * The ID of the new network ACL to associate with the subnet.
   *
   * @public
   */
  NetworkAclId: string | undefined;
}

/**
 * @public
 */
export interface ReplaceNetworkAclAssociationResult {
  /**
   * The ID of the new association.
   *
   * @public
   */
  NewAssociationId?: string | undefined;
}

/**
 * @public
 */
export interface ReplaceNetworkAclEntryRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the ACL.
   *
   * @public
   */
  NetworkAclId: string | undefined;

  /**
   * The rule number of the entry to replace.
   *
   * @public
   */
  RuleNumber: number | undefined;

  /**
   * The protocol number. A value of "-1" means all protocols. If you specify "-1" or a protocol number other than "6" (TCP), "17" (UDP), or
   * "1" (ICMP), traffic on all ports is allowed, regardless of any ports or ICMP types or codes that you specify. If you specify protocol
   * "58" (ICMPv6) and specify an IPv4 CIDR block, traffic for all ICMP types and codes allowed, regardless of any that you specify. If you
   * specify protocol "58" (ICMPv6) and specify an IPv6 CIDR block, you must specify an ICMP type and code.
   *
   * @public
   */
  Protocol: string | undefined;

  /**
   * Indicates whether to allow or deny the traffic that matches the rule.
   *
   * @public
   */
  RuleAction: RuleAction | undefined;

  /**
   * Indicates whether to replace the egress rule.
   *
   * Default: If no value is specified, we replace the ingress rule.
   *
   * @public
   */
  Egress: boolean | undefined;

  /**
   * The IPv4 network range to allow or deny, in CIDR notation (for example `172.16.0.0/24`).
   *
   * @public
   */
  CidrBlock?: string | undefined;

  /**
   * The IPv6 network range to allow or deny, in CIDR notation (for example `2001:bd8:1234:1a00::/64`).
   *
   * @public
   */
  Ipv6CidrBlock?: string | undefined;

  /**
   * ICMP protocol: The ICMP or ICMPv6 type and code. Required if specifying protocol 1 (ICMP) or protocol 58 (ICMPv6) with an IPv6 CIDR
   * block.
   *
   * @public
   */
  IcmpTypeCode?: IcmpTypeCode | undefined;

  /**
   * TCP or UDP protocols: The range of ports the rule applies to. Required if specifying protocol 6 (TCP) or 17 (UDP).
   *
   * @public
   */
  PortRange?: PortRange | undefined;
}

/**
 * @public
 */
export interface ReplaceRouteRequest {
  /**
   * The ID of the prefix list for the route.
   *
   * @public
   */
  DestinationPrefixListId?: string | undefined;

  /**
   * The ID of a VPC endpoint. Supported for Gateway Load Balancer endpoints only.
   *
   * @public
   */
  VpcEndpointId?: string | undefined;

  /**
   * Specifies whether to reset the local route to its default target (`local`).
   *
   * @public
   */
  LocalTarget?: boolean | undefined;

  /**
   * The ID of a transit gateway.
   *
   * @public
   */
  TransitGatewayId?: string | undefined;

  /**
   * The ID of the local gateway.
   *
   * @public
   */
  LocalGatewayId?: string | undefined;

  /**
   * [IPv4 traffic only] The ID of a carrier gateway.
   *
   * @public
   */
  CarrierGatewayId?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the core network.
   *
   * @public
   */
  CoreNetworkArn?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the ODB network.
   *
   * @public
   */
  OdbNetworkArn?: string | undefined;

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
   * The IPv4 CIDR address block used for the destination match. The value that you provide must match the CIDR of an existing route in the
   * table.
   *
   * @public
   */
  DestinationCidrBlock?: string | undefined;

  /**
   * The ID of an internet gateway or virtual private gateway.
   *
   * @public
   */
  GatewayId?: string | undefined;

  /**
   * The IPv6 CIDR address block used for the destination match. The value that you provide must match the CIDR of an existing route in the
   * table.
   *
   * @public
   */
  DestinationIpv6CidrBlock?: string | undefined;

  /**
   * [IPv6 traffic only] The ID of an egress-only internet gateway.
   *
   * @public
   */
  EgressOnlyInternetGatewayId?: string | undefined;

  /**
   * The ID of a NAT instance in your VPC.
   *
   * @public
   */
  InstanceId?: string | undefined;

  /**
   * The ID of a network interface.
   *
   * @public
   */
  NetworkInterfaceId?: string | undefined;

  /**
   * The ID of a VPC peering connection.
   *
   * @public
   */
  VpcPeeringConnectionId?: string | undefined;

  /**
   * [IPv4 traffic only] The ID of a NAT gateway.
   *
   * @public
   */
  NatGatewayId?: string | undefined;
}

/**
 * @public
 */
export interface ReplaceRouteTableAssociationRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The association ID.
   *
   * @public
   */
  AssociationId: string | undefined;

  /**
   * The ID of the new route table to associate with the subnet.
   *
   * @public
   */
  RouteTableId: string | undefined;
}

/**
 * @public
 */
export interface ReplaceRouteTableAssociationResult {
  /**
   * The ID of the new association.
   *
   * @public
   */
  NewAssociationId?: string | undefined;

  /**
   * The state of the association.
   *
   * @public
   */
  AssociationState?: RouteTableAssociationState | undefined;
}

/**
 * @public
 */
export interface ReplaceTransitGatewayRouteRequest {
  /**
   * The CIDR range used for the destination match. Routing decisions are based on the most specific match.
   *
   * @public
   */
  DestinationCidrBlock: string | undefined;

  /**
   * The ID of the route table.
   *
   * @public
   */
  TransitGatewayRouteTableId: string | undefined;

  /**
   * The ID of the attachment.
   *
   * @public
   */
  TransitGatewayAttachmentId?: string | undefined;

  /**
   * Indicates whether traffic matching this route is to be dropped.
   *
   * @public
   */
  Blackhole?: boolean | undefined;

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
export interface ReplaceTransitGatewayRouteResult {
  /**
   * Information about the modified route.
   *
   * @public
   */
  Route?: TransitGatewayRoute | undefined;
}

/**
 * @public
 */
export interface ReplaceVpnTunnelRequest {
  /**
   * The ID of the Site-to-Site VPN connection.
   *
   * @public
   */
  VpnConnectionId: string | undefined;

  /**
   * The external IP address of the VPN tunnel.
   *
   * @public
   */
  VpnTunnelOutsideIpAddress: string | undefined;

  /**
   * Trigger pending tunnel endpoint maintenance.
   *
   * @public
   */
  ApplyPendingMaintenance?: boolean | undefined;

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
export interface ReplaceVpnTunnelResult {
  /**
   * Confirmation of replace tunnel operation.
   *
   * @public
   */
  Return?: boolean | undefined;
}

/**
 * @public
 */
export interface ReportInstanceStatusRequest {
  /**
   * Checks whether you have the required permissions for the operation, without actually making the request, and provides an error
   * response. If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The instances.
   *
   * @public
   */
  Instances: string[] | undefined;

  /**
   * The status of all instances listed.
   *
   * @public
   */
  Status: ReportStatusType | undefined;

  /**
   * The time at which the reported instance health state began.
   *
   * @public
   */
  StartTime?: Date | undefined;

  /**
   * The time at which the reported instance health state ended.
   *
   * @public
   */
  EndTime?: Date | undefined;

  /**
   * The reason codes that describe the health state of your instance.
   *
   * - `instance-stuck-in-state`: My instance is stuck in a state.
   * - `unresponsive`: My instance is unresponsive.
   * - `not-accepting-credentials`: My instance is not accepting my credentials.
   * - `password-not-available`: A password is not available for my instance.
   * - `performance-network`: My instance is experiencing performance problems that I believe are network related.
   * - `performance-instance-store`: My instance is experiencing performance problems that I believe are related to the instance stores.
   * - `performance-ebs-volume`: My instance is experiencing performance problems that I believe are related to an EBS volume.
   * - `performance-other`: My instance is experiencing performance problems.
   * - `other`: [explain using the description parameter]
   *
   * @public
   */
  ReasonCodes: ReportInstanceReasonCodes[] | undefined;

  /**
   * Descriptive text about the health state of your instance.
   *
   * @deprecated This member has been deprecated.
   * @public
   */
  Description?: string | undefined;
}

/**
 * Contains the parameters for RequestSpotFleet.
 *
 * @public
 */
export interface RequestSpotFleetRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The configuration for the Spot Fleet request.
   *
   * @public
   */
  SpotFleetRequestConfig: SpotFleetRequestConfigData | undefined;
}

/**
 * Contains the output of RequestSpotFleet.
 *
 * @public
 */
export interface RequestSpotFleetResponse {
  /**
   * The ID of the Spot Fleet request.
   *
   * @public
   */
  SpotFleetRequestId?: string | undefined;
}

/**
 * Describes the launch specification for an instance.
 *
 * @public
 */
export interface RequestSpotLaunchSpecification {
  /**
   * The IDs of the security groups.
   *
   * @public
   */
  SecurityGroupIds?: string[] | undefined;

  /**
   * Not supported.
   *
   * @public
   */
  SecurityGroups?: string[] | undefined;

  /**
   * Deprecated.
   *
   * @public
   */
  AddressingType?: string | undefined;

  /**
   * The block device mapping entries. You can't specify both a snapshot ID and an encryption value. This is because only blank volumes can
   * be encrypted on creation. If a snapshot is the basis for a volume, it is not blank and its encryption status is used for the volume
   * encryption status.
   *
   * @public
   */
  BlockDeviceMappings?: BlockDeviceMapping[] | undefined;

  /**
   * Indicates whether the instance is optimized for EBS I/O. This optimization provides dedicated throughput to Amazon EBS and an optimized
   * configuration stack to provide optimal EBS I/O performance. This optimization isn't available with all instance types. Additional usage
   * charges apply when using an EBS Optimized instance.
   *
   * Default: `false`
   *
   * @public
   */
  EbsOptimized?: boolean | undefined;

  /**
   * The IAM instance profile.
   *
   * @public
   */
  IamInstanceProfile?: IamInstanceProfileSpecification | undefined;

  /**
   * The ID of the AMI.
   *
   * @public
   */
  ImageId?: string | undefined;

  /**
   * The instance type. Only one instance type can be specified.
   *
   * @public
   */
  InstanceType?: _InstanceType | undefined;

  /**
   * The ID of the kernel.
   *
   * @public
   */
  KernelId?: string | undefined;

  /**
   * The name of the key pair.
   *
   * @public
   */
  KeyName?: string | undefined;

  /**
   * Indicates whether basic or detailed monitoring is enabled for the instance.
   *
   * Default: Disabled
   *
   * @public
   */
  Monitoring?: RunInstancesMonitoringEnabled | undefined;

  /**
   * The network interfaces. If you specify a network interface, you must specify subnet IDs and security group IDs using the network
   * interface.
   *
   * @public
   */
  NetworkInterfaces?: InstanceNetworkInterfaceSpecification[] | undefined;

  /**
   * The placement information for the instance.
   *
   * @public
   */
  Placement?: SpotPlacement | undefined;

  /**
   * The ID of the RAM disk.
   *
   * @public
   */
  RamdiskId?: string | undefined;

  /**
   * The ID of the subnet in which to launch the instance.
   *
   * @public
   */
  SubnetId?: string | undefined;

  /**
   * The base64-encoded user data that instances use when starting up. User data is limited to 16 KB.
   *
   * @public
   */
  UserData?: string | undefined;
}

/**
 * Contains the parameters for RequestSpotInstances.
 *
 * @public
 */
export interface RequestSpotInstancesRequest {
  /**
   * The launch specification.
   *
   * @public
   */
  LaunchSpecification?: RequestSpotLaunchSpecification | undefined;

  /**
   * The key-value pair for tagging the Spot Instance request on creation. The value for `ResourceType` must be `spot-instances-request`,
   * otherwise the Spot Instance request fails. To tag the Spot Instance request after it has been created, see
   * [CreateTags](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateTags.html).
   *
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * The behavior when a Spot Instance is interrupted. The default is `terminate`.
   *
   * @public
   */
  InstanceInterruptionBehavior?: InstanceInterruptionBehavior | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The maximum price per unit hour that you are willing to pay for a Spot Instance. We do not recommend using this parameter because it
   * can lead to increased interruptions. If you do not specify this parameter, you will pay the current Spot price.
   *
   * > **Important:** If you specify a maximum price, your instances will be interrupted more frequently than if you do not specify this
   * > parameter.
   *
   * @public
   */
  SpotPrice?: string | undefined;

  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. For more information, see [Ensuring
   * idempotency in Amazon EC2 API requests](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Run_Instance_Idempotency.html) in
   * the *Amazon EC2 User Guide*.
   *
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * The maximum number of Spot Instances to launch.
   *
   * Default: 1
   *
   * @public
   */
  InstanceCount?: number | undefined;

  /**
   * The Spot Instance request type.
   *
   * Default: `one-time`
   *
   * @public
   */
  Type?: SpotInstanceType | undefined;

  /**
   * The start date of the request. If this is a one-time request, the request becomes active at this date and time and remains active until
   * all instances launch, the request expires, or the request is canceled. If the request is persistent, the request becomes active at this
   * date and time and remains active until it expires or is canceled.
   *
   * The specified start date and time cannot be equal to the current date and time. You must specify a start date and time that occurs
   * after the current date and time.
   *
   * @public
   */
  ValidFrom?: Date | undefined;

  /**
   * The end date of the request, in UTC format (*YYYY*-*MM*-*DD*T*HH*:*MM*:*SS*Z).
   *
   * - For a persistent request, the request remains active until the `ValidUntil` date and time is reached. Otherwise, the request remains
   *   active until you cancel it.
   * - For a one-time request, the request remains active until all instances launch, the request is canceled, or the `ValidUntil` date and
   *   time is reached. By default, the request is valid for 7 days from the date the request was created.
   *
   * @public
   */
  ValidUntil?: Date | undefined;

  /**
   * The instance launch group. Launch groups are Spot Instances that launch together and terminate together.
   *
   * Default: Instances are launched and terminated individually
   *
   * @public
   */
  LaunchGroup?: string | undefined;

  /**
   * The user-specified name for a logical grouping of requests.
   *
   * When you specify an Availability Zone group in a Spot Instance request, all Spot Instances in the request are launched in the same
   * Availability Zone. Instance proximity is maintained with this parameter, but the choice of Availability Zone is not. The group applies
   * only to requests for Spot Instances of the same instance type. Any additional Spot Instance requests that are specified with the same
   * Availability Zone group name are launched in that same Availability Zone, as long as at least one instance from the group is still
   * active.
   *
   * If there is no active instance running in the Availability Zone group that you specify for a new Spot Instance request (all instances
   * are terminated, the request is expired, or the maximum price you specified falls below current Spot price), then Amazon EC2 launches
   * the instance in any Availability Zone where the constraint can be met. Consequently, the subsequent set of Spot Instances could be
   * placed in a different zone from the original request, even if you specified the same Availability Zone group.
   *
   * Default: Instances are launched in any available Availability Zone.
   *
   * @public
   */
  AvailabilityZoneGroup?: string | undefined;

  /**
   * Deprecated.
   *
   * @public
   */
  BlockDurationMinutes?: number | undefined;
}

/**
 * Contains the output of RequestSpotInstances.
 *
 * @public
 */
export interface RequestSpotInstancesResult {
  /**
   * The Spot Instance requests.
   *
   * @public
   */
  SpotInstanceRequests?: SpotInstanceRequest[] | undefined;
}

/**
 * @public
 */
export interface ResetAddressAttributeRequest {
  /**
   * [EC2-VPC] The allocation ID.
   *
   * @public
   */
  AllocationId: string | undefined;

  /**
   * The attribute of the IP address.
   *
   * @public
   */
  Attribute: AddressAttributeName | undefined;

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
export interface ResetAddressAttributeResult {
  /**
   * Information about the IP address.
   *
   * @public
   */
  Address?: AddressAttribute | undefined;
}

/**
 * @public
 */
export interface ResetEbsDefaultKmsKeyIdRequest {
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
export interface ResetEbsDefaultKmsKeyIdResult {
  /**
   * The Amazon Resource Name (ARN) of the default KMS key for EBS encryption by default.
   *
   * @public
   */
  KmsKeyId?: string | undefined;
}

/**
 * @public
 */
export interface ResetFpgaImageAttributeRequest {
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

  /**
   * The attribute.
   *
   * @public
   */
  Attribute?: ResetFpgaImageAttributeName | undefined;
}

/**
 * @public
 */
export interface ResetFpgaImageAttributeResult {
  /**
   * Is `true` if the request succeeds, and an error otherwise.
   *
   * @public
   */
  Return?: boolean | undefined;
}

/**
 * Contains the parameters for ResetImageAttribute.
 *
 * @public
 */
export interface ResetImageAttributeRequest {
  /**
   * The attribute to reset (currently you can only reset the launch permission attribute).
   *
   * @public
   */
  Attribute: ResetImageAttributeName | undefined;

  /**
   * The ID of the AMI.
   *
   * @public
   */
  ImageId: string | undefined;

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
export interface ResetInstanceAttributeRequest {
  /**
   * Checks whether you have the required permissions for the operation, without actually making the request, and provides an error
   * response. If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the instance.
   *
   * @public
   */
  InstanceId: string | undefined;

  /**
   * The attribute to reset.
   *
   * > **Important:** You can only reset the following attributes: `kernel` | `ramdisk` | `sourceDestCheck`.
   *
   * @public
   */
  Attribute: InstanceAttributeName | undefined;
}

/**
 * Contains the parameters for ResetNetworkInterfaceAttribute.
 *
 * @public
 */
export interface ResetNetworkInterfaceAttributeRequest {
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

  /**
   * The source/destination checking attribute. Resets the value to `true`.
   *
   * @public
   */
  SourceDestCheck?: string | undefined;
}

/**
 * @public
 */
export interface ResetSnapshotAttributeRequest {
  /**
   * The attribute to reset. Currently, only the attribute for permission to create volumes can be reset.
   *
   * @public
   */
  Attribute: SnapshotAttributeName | undefined;

  /**
   * The ID of the snapshot.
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
 * @public
 */
export interface RestoreAddressToClassicRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The Elastic IP address.
   *
   * @public
   */
  PublicIp: string | undefined;
}

/**
 * @public
 */
export interface RestoreAddressToClassicResult {
  /**
   * The Elastic IP address.
   *
   * @public
   */
  PublicIp?: string | undefined;

  /**
   * The move status for the IP address.
   *
   * @public
   */
  Status?: Status | undefined;
}

/**
 * @public
 */
export interface RestoreImageFromRecycleBinRequest {
  /**
   * The ID of the AMI to restore.
   *
   * @public
   */
  ImageId: string | undefined;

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
export interface RestoreImageFromRecycleBinResult {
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
export interface RestoreManagedPrefixListVersionRequest {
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

  /**
   * The version to restore.
   *
   * @public
   */
  PreviousVersion: number | undefined;

  /**
   * The current version number for the prefix list.
   *
   * @public
   */
  CurrentVersion: number | undefined;
}

/**
 * @public
 */
export interface RestoreManagedPrefixListVersionResult {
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
export interface RestoreSnapshotFromRecycleBinRequest {
  /**
   * The ID of the snapshot to restore.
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
 * @public
 */
export interface RestoreSnapshotFromRecycleBinResult {
  /**
   * The ID of the snapshot.
   *
   * @public
   */
  SnapshotId?: string | undefined;

  /**
   * The ARN of the Outpost on which the snapshot is stored. For more information, see [Amazon EBS local snapshots on
   * Outposts](https://docs.aws.amazon.com/ebs/latest/userguide/snapshots-outposts.html) in the *Amazon EBS User Guide*.
   *
   * @public
   */
  OutpostArn?: string | undefined;

  /**
   * The description for the snapshot.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * Indicates whether the snapshot is encrypted.
   *
   * @public
   */
  Encrypted?: boolean | undefined;

  /**
   * The ID of the Amazon Web Services account that owns the EBS snapshot.
   *
   * @public
   */
  OwnerId?: string | undefined;

  /**
   * The progress of the snapshot, as a percentage.
   *
   * @public
   */
  Progress?: string | undefined;

  /**
   * The time stamp when the snapshot was initiated.
   *
   * @public
   */
  StartTime?: Date | undefined;

  /**
   * The state of the snapshot.
   *
   * @public
   */
  State?: SnapshotState | undefined;

  /**
   * The ID of the volume that was used to create the snapshot.
   *
   * @public
   */
  VolumeId?: string | undefined;

  /**
   * The size of the volume, in GiB.
   *
   * @public
   */
  VolumeSize?: number | undefined;

  /**
   * Reserved for future use.
   *
   * @public
   */
  SseType?: SSEType | undefined;
}

/**
 * @public
 */
export interface RestoreSnapshotTierRequest {
  /**
   * The ID of the snapshot to restore.
   *
   * @public
   */
  SnapshotId: string | undefined;

  /**
   * Specifies the number of days for which to temporarily restore an archived snapshot. Required for temporary restores only. The snapshot
   * will be automatically re-archived after this period.
   *
   * To temporarily restore an archived snapshot, specify the number of days and omit the **PermanentRestore** parameter or set it to
   * `false`.
   *
   * @public
   */
  TemporaryRestoreDays?: number | undefined;

  /**
   * Indicates whether to permanently restore an archived snapshot. To permanently restore an archived snapshot, specify `true` and omit
   * the **RestoreSnapshotTierRequest$TemporaryRestoreDays** parameter.
   *
   * @public
   */
  PermanentRestore?: boolean | undefined;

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
export interface RestoreSnapshotTierResult {
  /**
   * The ID of the snapshot.
   *
   * @public
   */
  SnapshotId?: string | undefined;

  /**
   * The date and time when the snapshot restore process started.
   *
   * @public
   */
  RestoreStartTime?: Date | undefined;

  /**
   * For temporary restores only. The number of days for which the archived snapshot is temporarily restored.
   *
   * @public
   */
  RestoreDuration?: number | undefined;

  /**
   * Indicates whether the snapshot is permanently restored. `true` indicates a permanent restore. `false` indicates a temporary restore.
   *
   * @public
   */
  IsPermanentRestore?: boolean | undefined;
}

/**
 * @public
 */
export interface RestoreVolumeFromRecycleBinRequest {
  /**
   * The ID of the volume to restore.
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
export interface RestoreVolumeFromRecycleBinResult {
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
export interface RevokeClientVpnIngressRequest {
  /**
   * The ID of the Client VPN endpoint with which the authorization rule is associated.
   *
   * @public
   */
  ClientVpnEndpointId: string | undefined;

  /**
   * The IPv4 address range, in CIDR notation, of the network for which access is being removed.
   *
   * @public
   */
  TargetNetworkCidr: string | undefined;

  /**
   * The ID of the Active Directory group for which to revoke access.
   *
   * @public
   */
  AccessGroupId?: string | undefined;

  /**
   * Indicates whether access should be revoked for all groups for a single `TargetNetworkCidr` that earlier authorized ingress for all
   * groups using `AuthorizeAllGroups`. This does not impact other authorization rules that allowed ingress to the same `TargetNetworkCidr`
   * with a specific `AccessGroupId`.
   *
   * @public
   */
  RevokeAllGroups?: boolean | undefined;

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
export interface RevokeClientVpnIngressResult {
  /**
   * The current state of the authorization rule.
   *
   * @public
   */
  Status?: ClientVpnAuthorizationRuleStatus | undefined;
}

/**
 * @public
 */
export interface RevokeSecurityGroupEgressRequest {
  /**
   * The IDs of the security group rules.
   *
   * @public
   */
  SecurityGroupRuleIds?: string[] | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the security group.
   *
   * @public
   */
  GroupId: string | undefined;

  /**
   * Not supported. Use a set of IP permissions to specify a destination security group.
   *
   * @public
   */
  SourceSecurityGroupName?: string | undefined;

  /**
   * Not supported. Use a set of IP permissions to specify a destination security group.
   *
   * @public
   */
  SourceSecurityGroupOwnerId?: string | undefined;

  /**
   * Not supported. Use a set of IP permissions to specify the protocol name or number.
   *
   * @public
   */
  IpProtocol?: string | undefined;

  /**
   * Not supported. Use a set of IP permissions to specify the port.
   *
   * @public
   */
  FromPort?: number | undefined;

  /**
   * Not supported. Use a set of IP permissions to specify the port.
   *
   * @public
   */
  ToPort?: number | undefined;

  /**
   * Not supported. Use a set of IP permissions to specify the CIDR.
   *
   * @public
   */
  CidrIp?: string | undefined;

  /**
   * The sets of IP permissions. You can't specify a destination security group and a CIDR IP address range in the same set of permissions.
   *
   * @public
   */
  IpPermissions?: IpPermission[] | undefined;
}

/**
 * A security group rule removed with
 * [RevokeSecurityGroupEgress](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RevokeSecurityGroupEgress.html) or
 * [RevokeSecurityGroupIngress](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RevokeSecurityGroupIngress.html).
 *
 * @public
 */
export interface RevokedSecurityGroupRule {
  /**
   * A security group rule ID.
   *
   * @public
   */
  SecurityGroupRuleId?: string | undefined;

  /**
   * A security group ID.
   *
   * @public
   */
  GroupId?: string | undefined;

  /**
   * Defines if a security group rule is an outbound rule.
   *
   * @public
   */
  IsEgress?: boolean | undefined;

  /**
   * The security group rule's protocol.
   *
   * @public
   */
  IpProtocol?: string | undefined;

  /**
   * The 'from' port number of the security group rule.
   *
   * @public
   */
  FromPort?: number | undefined;

  /**
   * The 'to' port number of the security group rule.
   *
   * @public
   */
  ToPort?: number | undefined;

  /**
   * The IPv4 CIDR of the traffic source.
   *
   * @public
   */
  CidrIpv4?: string | undefined;

  /**
   * The IPv6 CIDR of the traffic source.
   *
   * @public
   */
  CidrIpv6?: string | undefined;

  /**
   * The ID of a prefix list that's the traffic source.
   *
   * @public
   */
  PrefixListId?: string | undefined;

  /**
   * The ID of a referenced security group.
   *
   * @public
   */
  ReferencedGroupId?: string | undefined;

  /**
   * A description of the revoked security group rule.
   *
   * @public
   */
  Description?: string | undefined;
}

/**
 * @public
 */
export interface RevokeSecurityGroupEgressResult {
  /**
   * Returns `true` if the request succeeds; otherwise, returns an error.
   *
   * @public
   */
  Return?: boolean | undefined;

  /**
   * The outbound rules that were unknown to the service. In some cases, `unknownIpPermissionSet` might be in a different format from the
   * request parameter.
   *
   * @public
   */
  UnknownIpPermissions?: IpPermission[] | undefined;

  /**
   * Details about the revoked security group rules.
   *
   * @public
   */
  RevokedSecurityGroupRules?: RevokedSecurityGroupRule[] | undefined;
}

/**
 * @public
 */
export interface RevokeSecurityGroupIngressRequest {
  /**
   * The CIDR IP address range. You can't specify this parameter when specifying a source security group.
   *
   * @public
   */
  CidrIp?: string | undefined;

  /**
   * If the protocol is TCP or UDP, this is the start of the port range. If the protocol is ICMP, this is the ICMP type or -1 (all ICMP
   * types).
   *
   * @public
   */
  FromPort?: number | undefined;

  /**
   * The ID of the security group.
   *
   * @public
   */
  GroupId?: string | undefined;

  /**
   * [Default VPC] The name of the security group. You must specify either the security group ID or the security group name in the request.
   * For security groups in a nondefault VPC, you must specify the security group ID.
   *
   * @public
   */
  GroupName?: string | undefined;

  /**
   * The sets of IP permissions. You can't specify a source security group and a CIDR IP address range in the same set of permissions.
   *
   * @public
   */
  IpPermissions?: IpPermission[] | undefined;

  /**
   * The IP protocol name (`tcp`, `udp`, `icmp`) or number (see [Protocol
   * Numbers](http://www.iana.org/assignments/protocol-numbers/protocol-numbers.xhtml)). Use `-1` to specify all.
   *
   * @public
   */
  IpProtocol?: string | undefined;

  /**
   * [Default VPC] The name of the source security group. You can't specify this parameter in combination with the following parameters: the
   * CIDR IP address range, the start of the port range, the IP protocol, and the end of the port range. The source security group must be
   * in the same VPC. To revoke a specific rule for an IP protocol and port range, use a set of IP permissions instead.
   *
   * @public
   */
  SourceSecurityGroupName?: string | undefined;

  /**
   * Not supported.
   *
   * @public
   */
  SourceSecurityGroupOwnerId?: string | undefined;

  /**
   * If the protocol is TCP or UDP, this is the end of the port range. If the protocol is ICMP, this is the ICMP code or -1 (all ICMP
   * codes).
   *
   * @public
   */
  ToPort?: number | undefined;

  /**
   * The IDs of the security group rules.
   *
   * @public
   */
  SecurityGroupRuleIds?: string[] | undefined;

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
export interface RevokeSecurityGroupIngressResult {
  /**
   * Returns `true` if the request succeeds; otherwise, returns an error.
   *
   * @public
   */
  Return?: boolean | undefined;

  /**
   * The inbound rules that were unknown to the service. In some cases, `unknownIpPermissionSet` might be in a different format from the
   * request parameter.
   *
   * @public
   */
  UnknownIpPermissions?: IpPermission[] | undefined;

  /**
   * Details about the revoked security group rules.
   *
   * @public
   */
  RevokedSecurityGroupRules?: RevokedSecurityGroupRule[] | undefined;
}

/**
 * The CPU options for the instance. Both the core count and threads per core must be specified in the request.
 *
 * @public
 */
export interface CpuOptionsRequest {
  /**
   * The number of CPU cores for the instance.
   *
   * @public
   */
  CoreCount?: number | undefined;

  /**
   * The number of threads per CPU core. To disable multithreading for the instance, specify a value of `1`. Otherwise, specify the default
   * value of `2`.
   *
   * @public
   */
  ThreadsPerCore?: number | undefined;

  /**
   * Indicates whether to enable the instance for AMD SEV-SNP. AMD SEV-SNP is supported with M6a, R6a, and C6a instance types only. For more
   * information, see [AMD SEV-SNP](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/sev-snp.html).
   *
   * @public
   */
  AmdSevSnp?: AmdSevSnpSpecification | undefined;

  /**
   * Indicates whether to enable the instance for nested virtualization. Nested virtualization is supported only on 8th generation
   * Intel-based instance types (c8i, m8i, r8i, and their flex variants). When nested virtualization is enabled, Virtual Secure Mode (VSM)
   * is automatically disabled for the instance.
   *
   * @public
   */
  NestedVirtualization?: NestedVirtualizationSpecification | undefined;
}

/**
 * > **Note:** Amazon Elastic Inference is no longer available.
 *
 * Describes an elastic inference accelerator.
 *
 * @public
 */
export interface ElasticInferenceAccelerator {
  /**
   * The type of elastic inference accelerator. The possible values are `eia1.medium`, `eia1.large`, `eia1.xlarge`, `eia2.medium`,
   * `eia2.large`, and `eia2.xlarge`.
   *
   * @public
   */
  Type: string | undefined;

  /**
   * The number of elastic inference accelerators to attach to the instance.
   *
   * Default: 1
   *
   * @public
   */
  Count?: number | undefined;
}

/**
 * Indicates whether your instance is configured for hibernation. This parameter is valid only if the instance meets the [hibernation
 * prerequisites](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/hibernating-prerequisites.html). For more information, see
 * [Hibernate your Amazon EC2 instance](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Hibernate.html) in the *Amazon EC2 User
 * Guide*.
 *
 * @public
 */
export interface HibernationOptionsRequest {
  /**
   * Set to `true` to enable your instance for hibernation.
   *
   * For Spot Instances, if you set `Configured` to `true`, either omit the `InstanceInterruptionBehavior` parameter (for
   * [`SpotMarketOptions`](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_SpotMarketOptions.html)), or set it to `hibernate`.
   * When `Configured` is true:
   *
   * - If you omit `InstanceInterruptionBehavior`, it defaults to `hibernate`.
   * - If you set `InstanceInterruptionBehavior` to a value other than `hibernate`, you'll get an error.
   *
   * Default: `false`
   *
   * @public
   */
  Configured?: boolean | undefined;
}

/**
 * The options for Spot Instances.
 *
 * @public
 */
export interface SpotMarketOptions {
  /**
   * The maximum hourly price that you're willing to pay for a Spot Instance. We do not recommend using this parameter because it can lead
   * to increased interruptions. If you do not specify this parameter, you will pay the current Spot price.
   *
   * > **Important:**
   * >
   * > If you specify a maximum price, your Spot Instances will be interrupted more frequently than if you do not specify this parameter.
   * >
   * > If you specify a maximum price, it must be more than USD $0.001. Specifying a value below USD $0.001 will result in an
   * > `InvalidParameterValue` error message.
   *
   * @public
   */
  MaxPrice?: string | undefined;

  /**
   * The Spot Instance request type. For [RunInstances](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RunInstances), persistent
   * Spot Instance requests are only supported when the instance interruption behavior is either `hibernate` or `stop`.
   *
   * @public
   */
  SpotInstanceType?: SpotInstanceType | undefined;

  /**
   * Deprecated.
   *
   * @public
   */
  BlockDurationMinutes?: number | undefined;

  /**
   * The end date of the request, in UTC format (*YYYY*-*MM*-*DD*T*HH*:*MM*:*SS*Z). Supported only for persistent requests.
   *
   * - For a persistent request, the request remains active until the `ValidUntil` date and time is reached. Otherwise, the request remains
   *   active until you cancel it.
   * - For a one-time request, `ValidUntil` is not supported. The request remains active until all instances launch or you cancel the
   *   request.
   *
   * @public
   */
  ValidUntil?: Date | undefined;

  /**
   * The behavior when a Spot Instance is interrupted.
   *
   * If `Configured` (for [`HibernationOptions`](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_HibernationOptionsRequest.html))
   * is set to `true`, the `InstanceInterruptionBehavior` parameter is automatically set to `hibernate`. If you set it to `stop` or
   * `terminate`, you'll get an error.
   *
   * If `Configured` (for [`HibernationOptions`](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_HibernationOptionsRequest.html))
   * is set to `false` or `null`, the `InstanceInterruptionBehavior` parameter is automatically set to `terminate`. You can also set it to
   * `stop` or `hibernate`.
   *
   * For more information, see [Interruption behavior](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/interruption-behavior.html) in
   * the *Amazon EC2 User Guide*.
   *
   * @public
   */
  InstanceInterruptionBehavior?: InstanceInterruptionBehavior | undefined;
}

/**
 * Describes the market (purchasing) option for the instances.
 *
 * @public
 */
export interface InstanceMarketOptionsRequest {
  /**
   * The market type.
   *
   * @public
   */
  MarketType?: MarketType | undefined;

  /**
   * The options for Spot Instances.
   *
   * @public
   */
  SpotOptions?: SpotMarketOptions | undefined;
}

/**
 * Describes the launch template to use.
 *
 * @public
 */
export interface LaunchTemplateSpecification {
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
   * The launch template version number, `$Latest`, or `$Default`.
   *
   * A value of `$Latest` uses the latest version of the launch template.
   *
   * A value of `$Default` uses the default version of the launch template.
   *
   * Default: The default version of the launch template.
   *
   * @public
   */
  Version?: string | undefined;
}

/**
 * Describes a license configuration.
 *
 * @public
 */
export interface LicenseConfigurationRequest {
  /**
   * The Amazon Resource Name (ARN) of the license configuration.
   *
   * @public
   */
  LicenseConfigurationArn?: string | undefined;
}

/**
 * The maintenance options for the instance.
 *
 * @public
 */
export interface InstanceMaintenanceOptionsRequest {
  /**
   * Disables the automatic recovery behavior of your instance or sets it to default. For more information, see [Simplified automatic
   * recovery](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-recover.html#instance-configuration-recovery).
   *
   * @public
   */
  AutoRecovery?: InstanceAutoRecoveryState | undefined;
}

/**
 * The metadata options for the instance.
 *
 * @public
 */
export interface InstanceMetadataOptionsRequest {
  /**
   * Indicates whether IMDSv2 is required.
   *
   * - `optional` - IMDSv2 is optional, which means that you can use either IMDSv2 or IMDSv1.
   * - `required` - IMDSv2 is required, which means that IMDSv1 is disabled, and you must use IMDSv2.
   *
   * Default:
   *
   * - If the value of `ImdsSupport` for the Amazon Machine Image (AMI) for your instance is `v2.0` and the account level default is set to
   *   `no-preference`, the default is `required`.
   * - If the value of `ImdsSupport` for the Amazon Machine Image (AMI) for your instance is `v2.0`, but the account level default is set to
   *   `V1 or V2`, the default is `optional`.
   *
   * The default value can also be affected by other combinations of parameters. For more information, see [Order of precedence for instance
   * metadata
   * options](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-instance-metadata-options.html#instance-metadata-options-order-of-precedence)
   * in the *Amazon EC2 User Guide*.
   *
   * @public
   */
  HttpTokens?: HttpTokensState | undefined;

  /**
   * The maximum number of hops that the metadata token can travel.
   *
   * Possible values: Integers from 1 to 64
   *
   * @public
   */
  HttpPutResponseHopLimit?: number | undefined;

  /**
   * Enables or disables the HTTP metadata endpoint on your instances.
   *
   * If you specify a value of `disabled`, you cannot access your instance metadata.
   *
   * Default: `enabled`
   *
   * @public
   */
  HttpEndpoint?: InstanceMetadataEndpointState | undefined;

  /**
   * Enables or disables the IPv6 endpoint for the instance metadata service.
   *
   * Default: `disabled`
   *
   * @public
   */
  HttpProtocolIpv6?: InstanceMetadataProtocolState | undefined;

  /**
   * Set to `enabled` to allow access to instance tags from the instance metadata. Set to `disabled` to turn off access to instance tags
   * from the instance metadata. For more information, see [View tags for your EC2 instances using instance
   * metadata](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/work-with-tags-in-IMDS.html).
   *
   * Default: `disabled`
   *
   * @public
   */
  InstanceMetadataTags?: InstanceMetadataTagsState | undefined;
}

/**
 * Configure network performance options for your instance that are geared towards performance improvements based on the workload that it
 * runs.
 *
 * @public
 */
export interface InstanceNetworkPerformanceOptionsRequest {
  /**
   * Specify the bandwidth weighting option to boost the associated type of baseline bandwidth, as follows:
   *
   * - **default**
   *
   *   This option uses the standard bandwidth configuration for your instance type.
   *
   * - **vpc-1**
   *
   *   This option boosts your networking baseline bandwidth and reduces your EBS baseline bandwidth.
   *
   * - **ebs-1**
   *
   *   This option boosts your EBS baseline bandwidth and reduces your networking baseline bandwidth.
   *
   * @public
   */
  BandwidthWeighting?: InstanceBandwidthWeighting | undefined;
}

/**
 * Describes the options for instance hostnames.
 *
 * @public
 */
export interface PrivateDnsNameOptionsRequest {
  /**
   * The type of hostname for EC2 instances. For IPv4 only subnets, an instance DNS name must be based on the instance IPv4 address. For
   * IPv6 only subnets, an instance DNS name must be based on the instance ID. For dual-stack subnets, you can specify whether DNS names use
   * the instance IPv4 address or the instance ID.
   *
   * @public
   */
  HostnameType?: HostnameType | undefined;

  /**
   * Indicates whether to respond to DNS queries for instance hostnames with DNS A records.
   *
   * @public
   */
  EnableResourceNameDnsARecord?: boolean | undefined;

  /**
   * Indicates whether to respond to DNS queries for instance hostnames with DNS AAAA records.
   *
   * @public
   */
  EnableResourceNameDnsAAAARecord?: boolean | undefined;
}

/**
 * Describes an IPv6 address to assign to a secondary interface.
 *
 * @public
 */
export interface InstanceSecondaryInterfaceIpv6AddressRequest {
  /**
   * The IPv6 address.
   *
   * @public
   */
  Ipv6Address?: string | undefined;
}

/**
 * Describes a private IPv4 address for a secondary interface request.
 *
 * @public
 */
export interface InstanceSecondaryInterfacePrivateIpAddressRequest {
  /**
   * The private IPv4 address.
   *
   * @public
   */
  PrivateIpAddress: string | undefined;
}

/**
 * Describes a secondary interface specification for launching an instance.
 *
 * @public
 */
export interface InstanceSecondaryInterfaceSpecificationRequest {
  /**
   * Indicates whether the secondary interface is deleted when the instance is terminated.
   *
   * The only supported value for this field is `true`.
   *
   * @public
   */
  DeleteOnTermination?: boolean | undefined;

  /**
   * The device index for the secondary interface attachment.
   *
   * @public
   */
  DeviceIndex?: number | undefined;

  /**
   * The private IPv4 addresses to assign to the secondary interface.
   *
   * @public
   */
  PrivateIpAddresses?: InstanceSecondaryInterfacePrivateIpAddressRequest[] | undefined;

  /**
   * The number of private IPv4 addresses to assign to the secondary interface.
   *
   * @public
   */
  PrivateIpAddressCount?: number | undefined;

  /**
   * The IPv6 addresses to assign to the secondary interface. You can specify this parameter only for a secondary interface in an IPv6
   * secondary subnet. You can't specify both `Ipv6Addresses` and `Ipv6AddressCount`. Supported only for `virtual-edge` secondary networks.
   *
   * @public
   */
  Ipv6Addresses?: InstanceSecondaryInterfaceIpv6AddressRequest[] | undefined;

  /**
   * The number of IPv6 addresses to assign to the secondary interface. The value must be greater than 0. You can specify this parameter
   * only for a secondary interface in an IPv6 secondary subnet. You can't specify both `Ipv6Addresses` and `Ipv6AddressCount`. Supported
   * only for `virtual-edge` secondary networks.
   *
   * @public
   */
  Ipv6AddressCount?: number | undefined;

  /**
   * The ID of the secondary subnet.
   *
   * @public
   */
  SecondarySubnetId?: string | undefined;

  /**
   * The type of secondary interface.
   *
   * @public
   */
  InterfaceType?: SecondaryInterfaceType | undefined;

  /**
   * The index of the network card. The network card must support secondary interfaces.
   *
   * @public
   */
  NetworkCardIndex?: number | undefined;

  /**
   * The number of ENA queues to create for the secondary interface. The value must be a power of 2 and can't exceed the maximum for each
   * interface. The total for the interfaces on a network card can't exceed the network card's maximum. If you don't specify a value, Amazon
   * EC2 uses the network card's default. Supported only for `virtual-edge` secondary networks.
   *
   * @public
   */
  EnaQueueCount?: number | undefined;

  /**
   * The VLAN mode of the secondary interface. Required for secondary interfaces in `virtual-edge` secondary networks, and not supported for
   * secondary interfaces in `rdma` secondary networks.
   *
   * @public
   */
  VlanMode?: SecondaryInterfaceVlanMode | undefined;
}

/**
 * @public
 */
export interface RunInstancesRequest {
  /**
   * The block device mapping, which defines the EBS volumes and instance store volumes to attach to the instance at launch. For more
   * information, see [Block device mappings](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/block-device-mapping-concepts.html) in
   * the *Amazon EC2 User Guide*.
   *
   * @public
   */
  BlockDeviceMappings?: BlockDeviceMapping[] | undefined;

  /**
   * The ID of the AMI. An AMI ID is required to launch an instance and must be specified here or in a launch template.
   *
   * @public
   */
  ImageId?: string | undefined;

  /**
   * The instance type. For more information, see [Amazon EC2 Instance Types
   * Guide](https://docs.aws.amazon.com/ec2/latest/instancetypes/instance-types.html).
   *
   * @public
   */
  InstanceType?: _InstanceType | undefined;

  /**
   * The number of IPv6 addresses to associate with the primary network interface. Amazon EC2 chooses the IPv6 addresses from the range of
   * your subnet. You cannot specify this option and the option to assign specific IPv6 addresses in the same request. You can specify this
   * option if you've specified a minimum number of instances to launch.
   *
   * You cannot specify this option and the network interfaces option in the same request.
   *
   * @public
   */
  Ipv6AddressCount?: number | undefined;

  /**
   * The IPv6 addresses from the range of the subnet to associate with the primary network interface. You cannot specify this option and the
   * option to assign a number of IPv6 addresses in the same request. You cannot specify this option if you've specified a minimum number of
   * instances to launch.
   *
   * You cannot specify this option and the network interfaces option in the same request.
   *
   * @public
   */
  Ipv6Addresses?: InstanceIpv6Address[] | undefined;

  /**
   * The ID of the kernel.
   *
   * > **Important:** We recommend that you use PV-GRUB instead of kernels and RAM disks. For more information, see
   * > [PV-GRUB](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/UserProvidedkernels.html) in the *Amazon EC2 User Guide*.
   *
   * @public
   */
  KernelId?: string | undefined;

  /**
   * The name of the key pair. For more information, see [Create a key pair for your EC2
   * instance](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/create-key-pairs.html).
   *
   * > **Important:** If you do not specify a key pair, you can't connect to the instance unless you choose an AMI that is configured to
   * > allow users another way to log in.
   *
   * @public
   */
  KeyName?: string | undefined;

  /**
   * The maximum number of instances to launch. If you specify a value that is more capacity than Amazon EC2 can launch in the target
   * Availability Zone, Amazon EC2 launches the largest possible number of instances above the specified minimum count.
   *
   * Constraints: Between 1 and the quota for the specified instance type for your account for this Region. For more information, see
   * [Amazon EC2 instance type quotas](https://docs.aws.amazon.com/ec2/latest/instancetypes/ec2-instance-quotas.html).
   *
   * @public
   */
  MaxCount: number | undefined;

  /**
   * The minimum number of instances to launch. If you specify a value that is more capacity than Amazon EC2 can provide in the target
   * Availability Zone, Amazon EC2 does not launch any instances.
   *
   * Constraints: Between 1 and the quota for the specified instance type for your account for this Region. For more information, see
   * [Amazon EC2 instance type quotas](https://docs.aws.amazon.com/ec2/latest/instancetypes/ec2-instance-quotas.html).
   *
   * @public
   */
  MinCount: number | undefined;

  /**
   * Specifies whether detailed monitoring is enabled for the instance.
   *
   * @public
   */
  Monitoring?: RunInstancesMonitoringEnabled | undefined;

  /**
   * The placement for the instance.
   *
   * @public
   */
  Placement?: Placement | undefined;

  /**
   * The ID of the RAM disk to select. Some kernels require additional drivers at launch. Check the kernel requirements for information
   * about whether you need to specify a RAM disk. To find kernel requirements, go to the Amazon Web Services Resource Center and search for
   * the kernel ID.
   *
   * > **Important:** We recommend that you use PV-GRUB instead of kernels and RAM disks. For more information, see
   * > [PV-GRUB](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/UserProvidedkernels.html) in the *Amazon EC2 User Guide*.
   *
   * @public
   */
  RamdiskId?: string | undefined;

  /**
   * The IDs of the security groups.
   *
   * If you specify a network interface, you must specify any security groups as part of the network interface instead of using this
   * parameter.
   *
   * @public
   */
  SecurityGroupIds?: string[] | undefined;

  /**
   * [Default VPC] The names of the security groups.
   *
   * If you specify a network interface, you must specify any security groups as part of the network interface instead of using this
   * parameter.
   *
   * Default: Amazon EC2 uses the default security group.
   *
   * @public
   */
  SecurityGroups?: string[] | undefined;

  /**
   * The ID of the subnet to launch the instance into.
   *
   * If you specify a network interface, you must specify any subnets as part of the network interface instead of using this parameter.
   *
   * @public
   */
  SubnetId?: string | undefined;

  /**
   * The user data to make available to the instance. User data must be base64-encoded. Depending on the tool or SDK that you're using, the
   * base64-encoding might be performed for you. For more information, see [Run commands at launch using instance user
   * data](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/user-data.html).
   *
   * @public
   */
  UserData?: string | undefined;

  /**
   * An elastic GPU to associate with the instance.
   *
   * > **Note:** Amazon Elastic Graphics reached end of life on January 8, 2024.
   *
   * @deprecated (since 2024-01-08) Specifying Elastic Graphics accelerators is no longer supported on the RunInstances API.
   * @public
   */
  ElasticGpuSpecification?: ElasticGpuSpecification[] | undefined;

  /**
   * An elastic inference accelerator to associate with the instance.
   *
   * > **Note:** Amazon Elastic Inference is no longer available.
   *
   * @deprecated (since 2024-01-08) Specifying Elastic Inference accelerators is no longer supported on the RunInstances API.
   * @public
   */
  ElasticInferenceAccelerators?: ElasticInferenceAccelerator[] | undefined;

  /**
   * The tags to apply to the resources that are created during instance launch.
   *
   * You can specify tags for the following resources only:
   *
   * - Instances
   * - Volumes
   * - Spot Instance requests
   * - Network interfaces
   *
   * To tag a resource after it has been created, see
   * [CreateTags](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateTags.html).
   *
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * The launch template. Any additional parameters that you specify for the new instance overwrite the corresponding parameters included in
   * the launch template.
   *
   * @public
   */
  LaunchTemplate?: LaunchTemplateSpecification | undefined;

  /**
   * The market (purchasing) option for the instances.
   *
   * For RunInstances, persistent Spot Instance requests are only supported when **InstanceInterruptionBehavior** is set to either
   * `hibernate` or `stop`.
   *
   * @public
   */
  InstanceMarketOptions?: InstanceMarketOptionsRequest | undefined;

  /**
   * The credit option for CPU usage of the burstable performance instance. Valid values are `standard` and `unlimited`. To change this
   * attribute after launch, use
   * [ModifyInstanceCreditSpecification](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ModifyInstanceCreditSpecification.html).
   * For more information, see [Burstable performance
   * instances](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/burstable-performance-instances.html) in the *Amazon EC2 User Guide*.
   *
   * Default: `standard` (T2 instances) or `unlimited` (T3/T3a/T4g instances)
   *
   * For T3 instances with `host` tenancy, only `standard` is supported.
   *
   * @public
   */
  CreditSpecification?: CreditSpecificationRequest | undefined;

  /**
   * The CPU options for the instance. For more information, see [Optimize CPU
   * options](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-optimize-cpu.html) in the *Amazon EC2 User Guide*.
   *
   * @public
   */
  CpuOptions?: CpuOptionsRequest | undefined;

  /**
   * Information about the Capacity Reservation targeting option. If you do not specify this parameter, the instance's Capacity Reservation
   * preference defaults to `open`, which enables it to run in any open Capacity Reservation that has matching attributes (instance type,
   * platform, Availability Zone, and tenancy).
   *
   * @public
   */
  CapacityReservationSpecification?: CapacityReservationSpecification | undefined;

  /**
   * Indicates whether an instance is enabled for hibernation. This parameter is valid only if the instance meets the [hibernation
   * prerequisites](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/hibernating-prerequisites.html). For more information, see
   * [Hibernate your Amazon EC2 instance](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Hibernate.html) in the *Amazon EC2 User
   * Guide*.
   *
   * You can't enable hibernation and Amazon Web Services Nitro Enclaves on the same instance.
   *
   * @public
   */
  HibernationOptions?: HibernationOptionsRequest | undefined;

  /**
   * The license configurations.
   *
   * @public
   */
  LicenseSpecifications?: LicenseConfigurationRequest[] | undefined;

  /**
   * The metadata options for the instance. For more information, see [Configure the Instance Metadata Service
   * options](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-instance-metadata-options.html).
   *
   * @public
   */
  MetadataOptions?: InstanceMetadataOptionsRequest | undefined;

  /**
   * Indicates whether the instance is enabled for Amazon Web Services Nitro Enclaves. For more information, see [Amazon Web Services Nitro
   * Enclaves User Guide](https://docs.aws.amazon.com/enclaves/latest/user/).
   *
   * You can't enable Amazon Web Services Nitro Enclaves and hibernation on the same instance.
   *
   * @public
   */
  EnclaveOptions?: EnclaveOptionsRequest | undefined;

  /**
   * The options for the instance hostname. The default values are inherited from the subnet. Applies only if creating a network interface,
   * not attaching an existing one.
   *
   * @public
   */
  PrivateDnsNameOptions?: PrivateDnsNameOptionsRequest | undefined;

  /**
   * The maintenance and recovery options for the instance.
   *
   * @public
   */
  MaintenanceOptions?: InstanceMaintenanceOptionsRequest | undefined;

  /**
   * Indicates whether an instance is enabled for stop protection. For more information, see [Enable stop protection for your EC2
   * instances](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-stop-protection.html).
   *
   * @public
   */
  DisableApiStop?: boolean | undefined;

  /**
   * If you’re launching an instance into a dual-stack or IPv6-only subnet, you can enable assigning a primary IPv6 address. A primary IPv6
   * address is an IPv6 GUA address associated with an ENI that you have enabled to use a primary IPv6 address. Use this option if an
   * instance relies on its IPv6 address not changing. When you launch the instance, Amazon Web Services will automatically assign an IPv6
   * address associated with the ENI attached to your instance to be the primary IPv6 address. Once you enable an IPv6 GUA address to be a
   * primary IPv6, you cannot disable it. When you enable an IPv6 GUA address to be a primary IPv6, the first IPv6 GUA will be made the
   * primary IPv6 address until the instance is terminated or the network interface is detached. If you have multiple IPv6 addresses
   * associated with an ENI attached to your instance and you enable a primary IPv6 address, the first IPv6 GUA address associated with the
   * ENI becomes the primary IPv6 address.
   *
   * @public
   */
  EnablePrimaryIpv6?: boolean | undefined;

  /**
   * Contains settings for the network performance options for the instance.
   *
   * @public
   */
  NetworkPerformanceOptions?: InstanceNetworkPerformanceOptionsRequest | undefined;

  /**
   * Reserved for internal use.
   *
   * @public
   */
  Operator?: OperatorRequest | undefined;

  /**
   * The secondary interfaces to associate with the instance.
   *
   * @public
   */
  SecondaryInterfaces?: InstanceSecondaryInterfaceSpecificationRequest[] | undefined;

  /**
   * Checks whether you have the required permissions for the operation, without actually making the request, and provides an error
   * response. If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * Indicates whether termination protection is enabled for the instance. The default is `false`, which means that you can terminate the
   * instance using the Amazon EC2 console, command line tools, or API. You can enable termination protection when you launch an instance,
   * while the instance is running, or while the instance is stopped.
   *
   * @public
   */
  DisableApiTermination?: boolean | undefined;

  /**
   * Indicates whether an instance stops or terminates when you initiate shutdown from the instance (using the operating system command for
   * system shutdown).
   *
   * Default: `stop`
   *
   * @public
   */
  InstanceInitiatedShutdownBehavior?: ShutdownBehavior | undefined;

  /**
   * The primary IPv4 address. You must specify a value from the IPv4 address range of the subnet.
   *
   * Only one private IP address can be designated as primary. You can't specify this option if you've specified the option to designate a
   * private IP address as the primary IP address in a network interface specification. You cannot specify this option if you're launching
   * more than one instance in the request.
   *
   * You cannot specify this option and the network interfaces option in the same request.
   *
   * @public
   */
  PrivateIpAddress?: string | undefined;

  /**
   * Unique, case-sensitive identifier you provide to ensure the idempotency of the request. If you do not specify a client token, a
   * randomly generated token is used for the request to ensure idempotency.
   *
   * For more information, see [Ensuring idempotency in Amazon EC2 API
   * requests](https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html).
   *
   * Constraints: Maximum 64 ASCII characters
   *
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * Reserved.
   *
   * @public
   */
  AdditionalInfo?: string | undefined;

  /**
   * The network interfaces to associate with the instance.
   *
   * @public
   */
  NetworkInterfaces?: InstanceNetworkInterfaceSpecification[] | undefined;

  /**
   * The name or Amazon Resource Name (ARN) of an IAM instance profile.
   *
   * @public
   */
  IamInstanceProfile?: IamInstanceProfileSpecification | undefined;

  /**
   * Indicates whether the instance is optimized for Amazon EBS I/O. This optimization provides dedicated throughput to Amazon EBS and an
   * optimized configuration stack to provide optimal Amazon EBS I/O performance. This optimization isn't available with all instance types.
   * Additional usage charges apply when using an EBS-optimized instance.
   *
   * Default: `false`
   *
   * @public
   */
  EbsOptimized?: boolean | undefined;
}

/**
 * Describes an EBS volume for a Scheduled Instance.
 *
 * @public
 */
export interface ScheduledInstancesEbs {
  /**
   * Indicates whether the volume is deleted on instance termination.
   *
   * @public
   */
  DeleteOnTermination?: boolean | undefined;

  /**
   * Indicates whether the volume is encrypted. You can attached encrypted volumes only to instances that support them.
   *
   * @public
   */
  Encrypted?: boolean | undefined;

  /**
   * The number of I/O operations per second (IOPS) to provision for a `gp3`, `io1`, or `io2` volume.
   *
   * @public
   */
  Iops?: number | undefined;

  /**
   * The ID of the snapshot.
   *
   * @public
   */
  SnapshotId?: string | undefined;

  /**
   * The size of the volume, in GiB.
   *
   * Default: If you're creating the volume from a snapshot and don't specify a volume size, the default is the snapshot size.
   *
   * @public
   */
  VolumeSize?: number | undefined;

  /**
   * The volume type.
   *
   * Default: `gp2`
   *
   * @public
   */
  VolumeType?: string | undefined;
}

/**
 * Describes a block device mapping for a Scheduled Instance.
 *
 * @public
 */
export interface ScheduledInstancesBlockDeviceMapping {
  /**
   * The device name (for example, `/dev/sdh` or `xvdh`).
   *
   * @public
   */
  DeviceName?: string | undefined;

  /**
   * Parameters used to set up EBS volumes automatically when the instance is launched.
   *
   * @public
   */
  Ebs?: ScheduledInstancesEbs | undefined;

  /**
   * To omit the device from the block device mapping, specify an empty string.
   *
   * @public
   */
  NoDevice?: string | undefined;

  /**
   * The virtual device name (`ephemeral`N). Instance store volumes are numbered starting from 0. An instance type with two available
   * instance store volumes can specify mappings for `ephemeral0` and `ephemeral1`. The number of available instance store volumes depends
   * on the instance type. After you connect to the instance, you must mount the volume.
   *
   * Constraints: For M3 instances, you must specify instance store volumes in the block device mapping for the instance. When you launch an
   * M3 instance, we ignore any instance store volumes specified in the block device mapping for the AMI.
   *
   * @public
   */
  VirtualName?: string | undefined;
}

/**
 * Describes an IAM instance profile for a Scheduled Instance.
 *
 * @public
 */
export interface ScheduledInstancesIamInstanceProfile {
  /**
   * The Amazon Resource Name (ARN).
   *
   * @public
   */
  Arn?: string | undefined;

  /**
   * The name.
   *
   * @public
   */
  Name?: string | undefined;
}

/**
 * Describes whether monitoring is enabled for a Scheduled Instance.
 *
 * @public
 */
export interface ScheduledInstancesMonitoring {
  /**
   * Indicates whether monitoring is enabled.
   *
   * @public
   */
  Enabled?: boolean | undefined;
}

/**
 * Describes an IPv6 address.
 *
 * @public
 */
export interface ScheduledInstancesIpv6Address {
  /**
   * The IPv6 address.
   *
   * @public
   */
  Ipv6Address?: string | undefined;
}

/**
 * Describes a private IPv4 address for a Scheduled Instance.
 *
 * @public
 */
export interface ScheduledInstancesPrivateIpAddressConfig {
  /**
   * Indicates whether this is a primary IPv4 address. Otherwise, this is a secondary IPv4 address.
   *
   * @public
   */
  Primary?: boolean | undefined;

  /**
   * The IPv4 address.
   *
   * @public
   */
  PrivateIpAddress?: string | undefined;
}

/**
 * Describes a network interface for a Scheduled Instance.
 *
 * @public
 */
export interface ScheduledInstancesNetworkInterface {
  /**
   * Indicates whether to assign a public IPv4 address to instances launched in a VPC. The public IPv4 address can only be assigned to a
   * network interface for eth0, and can only be assigned to a new network interface, not an existing one. You cannot specify more than one
   * network interface in the request. If launching into a default subnet, the default value is `true`.
   *
   * Amazon Web Services charges for all public IPv4 addresses, including public IPv4 addresses associated with running instances and
   * Elastic IP addresses. For more information, see the *Public IPv4 Address* tab on the [Amazon VPC pricing
   * page](http://aws.amazon.com/vpc/pricing/).
   *
   * @public
   */
  AssociatePublicIpAddress?: boolean | undefined;

  /**
   * Indicates whether to delete the interface when the instance is terminated.
   *
   * @public
   */
  DeleteOnTermination?: boolean | undefined;

  /**
   * The description.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The index of the device for the network interface attachment.
   *
   * @public
   */
  DeviceIndex?: number | undefined;

  /**
   * The IDs of the security groups.
   *
   * @public
   */
  Groups?: string[] | undefined;

  /**
   * The number of IPv6 addresses to assign to the network interface. The IPv6 addresses are automatically selected from the subnet range.
   *
   * @public
   */
  Ipv6AddressCount?: number | undefined;

  /**
   * The specific IPv6 addresses from the subnet range.
   *
   * @public
   */
  Ipv6Addresses?: ScheduledInstancesIpv6Address[] | undefined;

  /**
   * The ID of the network interface.
   *
   * @public
   */
  NetworkInterfaceId?: string | undefined;

  /**
   * The IPv4 address of the network interface within the subnet.
   *
   * @public
   */
  PrivateIpAddress?: string | undefined;

  /**
   * The private IPv4 addresses.
   *
   * @public
   */
  PrivateIpAddressConfigs?: ScheduledInstancesPrivateIpAddressConfig[] | undefined;

  /**
   * The number of secondary private IPv4 addresses.
   *
   * @public
   */
  SecondaryPrivateIpAddressCount?: number | undefined;

  /**
   * The ID of the subnet.
   *
   * @public
   */
  SubnetId?: string | undefined;
}

/**
 * Describes the placement for a Scheduled Instance.
 *
 * @public
 */
export interface ScheduledInstancesPlacement {
  /**
   * The Availability Zone.
   *
   * @public
   */
  AvailabilityZone?: string | undefined;

  /**
   * The name of the placement group.
   *
   * @public
   */
  GroupName?: string | undefined;
}

/**
 * Describes the launch specification for a Scheduled Instance.
 *
 * If you are launching the Scheduled Instance in EC2-VPC, you must specify the ID of the subnet. You can specify the subnet using either
 * `SubnetId` or `NetworkInterface`.
 *
 * @public
 */
export interface ScheduledInstancesLaunchSpecification {
  /**
   * The block device mapping entries.
   *
   * @public
   */
  BlockDeviceMappings?: ScheduledInstancesBlockDeviceMapping[] | undefined;

  /**
   * Indicates whether the instances are optimized for EBS I/O. This optimization provides dedicated throughput to Amazon EBS and an
   * optimized configuration stack to provide optimal EBS I/O performance. This optimization isn't available with all instance types.
   * Additional usage charges apply when using an EBS-optimized instance.
   *
   * Default: `false`
   *
   * @public
   */
  EbsOptimized?: boolean | undefined;

  /**
   * The IAM instance profile.
   *
   * @public
   */
  IamInstanceProfile?: ScheduledInstancesIamInstanceProfile | undefined;

  /**
   * The ID of the Amazon Machine Image (AMI).
   *
   * @public
   */
  ImageId: string | undefined;

  /**
   * The instance type.
   *
   * @public
   */
  InstanceType?: string | undefined;

  /**
   * The ID of the kernel.
   *
   * @public
   */
  KernelId?: string | undefined;

  /**
   * The name of the key pair.
   *
   * @public
   */
  KeyName?: string | undefined;

  /**
   * Enable or disable monitoring for the instances.
   *
   * @public
   */
  Monitoring?: ScheduledInstancesMonitoring | undefined;

  /**
   * The network interfaces.
   *
   * @public
   */
  NetworkInterfaces?: ScheduledInstancesNetworkInterface[] | undefined;

  /**
   * The placement information.
   *
   * @public
   */
  Placement?: ScheduledInstancesPlacement | undefined;

  /**
   * The ID of the RAM disk.
   *
   * @public
   */
  RamdiskId?: string | undefined;

  /**
   * The IDs of the security groups.
   *
   * @public
   */
  SecurityGroupIds?: string[] | undefined;

  /**
   * The ID of the subnet in which to launch the instances.
   *
   * @public
   */
  SubnetId?: string | undefined;

  /**
   * The base64-encoded MIME user data.
   *
   * @public
   */
  UserData?: string | undefined;
}

/**
 * Contains the parameters for RunScheduledInstances.
 *
 * @public
 */
export interface RunScheduledInstancesRequest {
  /**
   * Unique, case-sensitive identifier that ensures the idempotency of the request. For more information, see [Ensuring
   * Idempotency](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html).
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
   * The number of instances.
   *
   * Default: 1
   *
   * @public
   */
  InstanceCount?: number | undefined;

  /**
   * The launch specification. You must match the instance type, Availability Zone, network, and platform of the schedule that you
   * purchased.
   *
   * @public
   */
  LaunchSpecification: ScheduledInstancesLaunchSpecification | undefined;

  /**
   * The Scheduled Instance ID.
   *
   * @public
   */
  ScheduledInstanceId: string | undefined;
}

/**
 * Contains the output of RunScheduledInstances.
 *
 * @public
 */
export interface RunScheduledInstancesResult {
  /**
   * The IDs of the newly launched instances.
   *
   * @public
   */
  InstanceIdSet?: string[] | undefined;
}

/**
 * @public
 */
export interface SearchLocalGatewayRoutesRequest {
  /**
   * The ID of the local gateway route table.
   *
   * @public
   */
  LocalGatewayRouteTableId: string | undefined;

  /**
   * One or more filters.
   *
   * - `prefix-list-id` - The ID of the prefix list.
   * - `route-search.exact-match` - The exact match of the specified filter.
   * - `route-search.longest-prefix-match` - The longest prefix that matches the route.
   * - `route-search.subnet-of-match` - The routes with a subnet that match the specified CIDR filter.
   * - `route-search.supernet-of-match` - The routes with a CIDR that encompass the CIDR filter. For example, if you have 10.0.1.0/29
   *   and 10.0.1.0/31 routes in your route table and you specify `supernet-of-match` as 10.0.1.0/30, then the result returns 10.0.1.0/29.
   * - `state` - The state of the route.
   * - `type` - The route type.
   *
   * @public
   */
  Filters?: Filter[] | undefined;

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
export interface SearchLocalGatewayRoutesResult {
  /**
   * Information about the routes.
   *
   * @public
   */
  Routes?: LocalGatewayRoute[] | undefined;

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
export interface SearchTransitGatewayMulticastGroupsRequest {
  /**
   * The ID of the transit gateway multicast domain.
   *
   * @public
   */
  TransitGatewayMulticastDomainId: string | undefined;

  /**
   * One or more filters. The possible values are:
   *
   * - `group-ip-address` - The IP address of the transit gateway multicast group.
   * - `is-group-member` - The resource is a group member. Valid values are `true` | `false`.
   * - `is-group-source` - The resource is a group source. Valid values are `true` | `false`.
   * - `member-type` - The member type. Valid values are `igmp` | `static`.
   * - `resource-id` - The ID of the resource.
   * - `resource-type` - The type of resource. Valid values are `vpc` | `vpn` | `direct-connect-gateway` | `tgw-peering`.
   * - `source-type` - The source type. Valid values are `igmp` | `static`.
   * - `subnet-id` - The ID of the subnet.
   * - `transit-gateway-attachment-id` - The id of the transit gateway attachment.
   *
   * @public
   */
  Filters?: Filter[] | undefined;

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
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * Describes the transit gateway multicast group resources.
 *
 * @public
 */
export interface TransitGatewayMulticastGroup {
  /**
   * The IP address assigned to the transit gateway multicast group.
   *
   * @public
   */
  GroupIpAddress?: string | undefined;

  /**
   * The ID of the transit gateway attachment.
   *
   * @public
   */
  TransitGatewayAttachmentId?: string | undefined;

  /**
   * The ID of the subnet.
   *
   * @public
   */
  SubnetId?: string | undefined;

  /**
   * The ID of the resource.
   *
   * @public
   */
  ResourceId?: string | undefined;

  /**
   * The type of resource, for example a VPC attachment.
   *
   * @public
   */
  ResourceType?: TransitGatewayAttachmentResourceType | undefined;

  /**
   * The ID of the Amazon Web Services account that owns the transit gateway multicast domain group resource.
   *
   * @public
   */
  ResourceOwnerId?: string | undefined;

  /**
   * The ID of the transit gateway attachment.
   *
   * @public
   */
  NetworkInterfaceId?: string | undefined;

  /**
   * Indicates that the resource is a transit gateway multicast group member.
   *
   * @public
   */
  GroupMember?: boolean | undefined;

  /**
   * Indicates that the resource is a transit gateway multicast group member.
   *
   * @public
   */
  GroupSource?: boolean | undefined;

  /**
   * The member type (for example, `static`).
   *
   * @public
   */
  MemberType?: MembershipType | undefined;

  /**
   * The source type.
   *
   * @public
   */
  SourceType?: MembershipType | undefined;
}

/**
 * @public
 */
export interface SearchTransitGatewayMulticastGroupsResult {
  /**
   * Information about the transit gateway multicast group.
   *
   * @public
   */
  MulticastGroups?: TransitGatewayMulticastGroup[] | undefined;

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
export interface SearchTransitGatewayRoutesRequest {
  /**
   * The ID of the transit gateway route table.
   *
   * @public
   */
  TransitGatewayRouteTableId: string | undefined;

  /**
   * One or more filters. The possible values are:
   *
   * - `attachment.transit-gateway-attachment-id`- The id of the transit gateway attachment.
   * - `attachment.resource-id` - The resource id of the transit gateway attachment.
   * - `attachment.resource-type` - The attachment resource type. Valid values are `vpc` | `vpn` | `direct-connect-gateway` | `peering` |
   *   `connect`.
   * - `prefix-list-id` - The ID of the prefix list.
   * - `route-search.exact-match` - The exact match of the specified filter.
   * - `route-search.longest-prefix-match` - The longest prefix that matches the route.
   * - `route-search.subnet-of-match` - The routes with a subnet that match the specified CIDR filter.
   * - `route-search.supernet-of-match` - The routes with a CIDR that encompass the CIDR filter. For example, if you have 10.0.1.0/29
   *   and 10.0.1.0/31 routes in your route table and you specify supernet-of-match as 10.0.1.0/30, then the result returns 10.0.1.0/29.
   * - `state` - The state of the route (`active` | `blackhole`).
   * - `type` - The type of route (`propagated` | `static`).
   *
   * @public
   */
  Filters: Filter[] | undefined;

  /**
   * The maximum number of routes to return. If a value is not provided, the default is 1000.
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

  /**
   * The token for the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface SearchTransitGatewayRoutesResult {
  /**
   * Information about the routes.
   *
   * @public
   */
  Routes?: TransitGatewayRoute[] | undefined;

  /**
   * Indicates whether there are additional routes available.
   *
   * @public
   */
  AdditionalRoutesAvailable?: boolean | undefined;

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
export interface SendDiagnosticInterruptRequest {
  /**
   * The ID of the instance.
   *
   * @public
   */
  InstanceId: string | undefined;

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
export interface StartDeclarativePoliciesReportRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The name of the S3 bucket where the report will be saved. The bucket must be in the same Region where the report generation request is
   * made.
   *
   * @public
   */
  S3Bucket: string | undefined;

  /**
   * The prefix for your S3 object.
   *
   * @public
   */
  S3Prefix?: string | undefined;

  /**
   * The root ID, organizational unit ID, or account ID.
   *
   * Format:
   *
   * - For root: `r-ab12`
   * - For OU: `ou-ab12-cdef1234`
   * - For account: `123456789012`
   *
   * @public
   */
  TargetId: string | undefined;

  /**
   * The tags to apply.
   *
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;
}

/**
 * @public
 */
export interface StartDeclarativePoliciesReportResult {
  /**
   * The ID of the report.
   *
   * @public
   */
  ReportId?: string | undefined;
}

/**
 * @public
 */
export interface StartInstancesRequest {
  /**
   * The IDs of the instances.
   *
   * @public
   */
  InstanceIds: string[] | undefined;

  /**
   * Reserved.
   *
   * @public
   */
  AdditionalInfo?: string | undefined;

  /**
   * Checks whether you have the required permissions for the operation, without actually making the request, and provides an error
   * response. If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * Describes an instance state change.
 *
 * @public
 */
export interface InstanceStateChange {
  /**
   * The ID of the instance.
   *
   * @public
   */
  InstanceId?: string | undefined;

  /**
   * The current state of the instance.
   *
   * @public
   */
  CurrentState?: InstanceState | undefined;

  /**
   * The previous state of the instance.
   *
   * @public
   */
  PreviousState?: InstanceState | undefined;
}

/**
 * @public
 */
export interface StartInstancesResult {
  /**
   * Information about the started instances.
   *
   * @public
   */
  StartingInstances?: InstanceStateChange[] | undefined;
}

/**
 * @public
 */
export interface StartNetworkInsightsAccessScopeAnalysisRequest {
  /**
   * The ID of the Network Access Scope.
   *
   * @public
   */
  NetworkInsightsAccessScopeId: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The tags to apply.
   *
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. For more information, see [How to ensure
   * idempotency](https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html).
   *
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface StartNetworkInsightsAccessScopeAnalysisResult {
  /**
   * The Network Access Scope analysis.
   *
   * @public
   */
  NetworkInsightsAccessScopeAnalysis?: NetworkInsightsAccessScopeAnalysis | undefined;
}

/**
 * @public
 */
export interface StartNetworkInsightsAnalysisRequest {
  /**
   * The ID of the path.
   *
   * @public
   */
  NetworkInsightsPathId: string | undefined;

  /**
   * The member accounts that contain resources that the path can traverse.
   *
   * @public
   */
  AdditionalAccounts?: string[] | undefined;

  /**
   * The Amazon Resource Names (ARN) of the resources that the path must traverse.
   *
   * @public
   */
  FilterInArns?: string[] | undefined;

  /**
   * The Amazon Resource Names (ARN) of the resources that the path will ignore.
   *
   * @public
   */
  FilterOutArns?: string[] | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The tags to apply.
   *
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. For more information, see [How to ensure
   * idempotency](https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html).
   *
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface StartNetworkInsightsAnalysisResult {
  /**
   * Information about the network insights analysis.
   *
   * @public
   */
  NetworkInsightsAnalysis?: NetworkInsightsAnalysis | undefined;
}

/**
 * @public
 */
export interface StartVpcEndpointServicePrivateDnsVerificationRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the endpoint service.
   *
   * @public
   */
  ServiceId: string | undefined;
}

/**
 * @public
 */
export interface StartVpcEndpointServicePrivateDnsVerificationResult {
  /**
   * Returns `true` if the request succeeds; otherwise, it returns an error.
   *
   * @public
   */
  ReturnValue?: boolean | undefined;
}

/**
 * @public
 */
export interface StopInstancesRequest {
  /**
   * The IDs of the instances.
   *
   * @public
   */
  InstanceIds: string[] | undefined;

  /**
   * Hibernates the instance if the instance was enabled for hibernation at launch. If the instance cannot hibernate successfully, a normal
   * shutdown occurs. For more information, see [Hibernate your Amazon EC2
   * instance](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Hibernate.html) in the *Amazon EC2 User Guide*.
   *
   * Default: `false`
   *
   * @public
   */
  Hibernate?: boolean | undefined;

  /**
   * Specifies whether to bypass the graceful OS shutdown process when the instance is stopped.
   *
   * > **Important:** Bypassing the graceful OS shutdown might result in data loss or corruption (for example, memory contents not flushed
   * > to disk or loss of in-flight IOs) or skipped shutdown scripts.
   *
   * Default: `false`
   *
   * @public
   */
  SkipOsShutdown?: boolean | undefined;

  /**
   * Checks whether you have the required permissions for the operation, without actually making the request, and provides an error
   * response. If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * Forces the instance to stop. The instance will first attempt a graceful shutdown, which includes flushing file system caches and
   * metadata. If the graceful shutdown fails to complete within the timeout period, the instance shuts down forcibly without flushing the
   * file system caches and metadata.
   *
   * After using this option, you must perform file system check and repair procedures. This option is not recommended for Windows
   * instances. For more information, see [Troubleshoot Amazon EC2 instance stop
   * issues](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/TroubleshootingInstancesStopping.html) in the *Amazon EC2 User Guide*.
   *
   * Default: `false`
   *
   * @public
   */
  Force?: boolean | undefined;
}

/**
 * @public
 */
export interface StopInstancesResult {
  /**
   * Information about the stopped instances.
   *
   * @public
   */
  StoppingInstances?: InstanceStateChange[] | undefined;
}

/**
 * @public
 */
export interface TerminateClientVpnConnectionsRequest {
  /**
   * The ID of the Client VPN endpoint to which the client is connected.
   *
   * @public
   */
  ClientVpnEndpointId: string | undefined;

  /**
   * The ID of the client connection to be terminated.
   *
   * @public
   */
  ConnectionId?: string | undefined;

  /**
   * The name of the user who initiated the connection. Use this option to terminate all active connections for the specified user. This
   * option can only be used if the user has established up to five connections.
   *
   * @public
   */
  Username?: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * Information about a terminated Client VPN endpoint client connection.
 *
 * @public
 */
export interface TerminateConnectionStatus {
  /**
   * The ID of the client connection.
   *
   * @public
   */
  ConnectionId?: string | undefined;

  /**
   * The state of the client connection.
   *
   * @public
   */
  PreviousStatus?: ClientVpnConnectionStatus | undefined;

  /**
   * A message about the status of the client connection, if applicable.
   *
   * @public
   */
  CurrentStatus?: ClientVpnConnectionStatus | undefined;
}

/**
 * @public
 */
export interface TerminateClientVpnConnectionsResult {
  /**
   * The ID of the Client VPN endpoint.
   *
   * @public
   */
  ClientVpnEndpointId?: string | undefined;

  /**
   * The user who established the terminated client connections.
   *
   * @public
   */
  Username?: string | undefined;

  /**
   * The current state of the client connections.
   *
   * @public
   */
  ConnectionStatuses?: TerminateConnectionStatus[] | undefined;
}
