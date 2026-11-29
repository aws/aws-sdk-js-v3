// smithy-typescript generated code
import type {
  _InstanceType,
  AcceleratorManufacturer,
  AcceleratorName,
  AcceleratorType,
  AddressFamily,
  AmdSevSnpSpecification,
  ApplyCancellationCharges,
  AttachmentStatus,
  AutoProvisionZonesState,
  AutoScalingIpsState,
  AvailabilityMode,
  BareMetal,
  BlockPublicAccessMode,
  BootModeOverrideValues,
  BurstablePerformance,
  CapacityReservationCancellationQuoteState,
  CapacityReservationFleetState,
  CapacityReservationInstancePlatform,
  CapacityReservationModificationQuoteState,
  CapacityReservationPreference,
  CarrierGatewayState,
  ClientVpnAuthenticationType,
  ClientVpnDeviceTrustProviderType,
  ClientVpnEndpointStatusCode,
  ClientVpnRouteStatusCode,
  ConnectivityType,
  ContainerFormat,
  CpuManufacturer,
  DefaultTargetCapacityType,
  DestinationFileFormat,
  DiskImageFormat,
  Ec2InstanceConnectEndpointState,
  EndpointIpAddressType,
  ExportEnvironment,
  ExportTaskState,
  FirewallMode,
  FirewallOnboardingStatus,
  FleetCapacityReservationTenancy,
  FleetCapacityReservationUsageStrategy,
  FleetExcessCapacityTerminationPolicy,
  FleetHttpTokensState,
  FleetInstanceMatchCriteria,
  FleetInstanceMetadataEndpointState,
  FleetOnDemandAllocationStrategy,
  FleetReplacementStrategy,
  FleetReservationType,
  FleetType,
  FlowLogsResourceType,
  GatewayType,
  HostnameType,
  InstanceBandwidthWeighting,
  InstanceGeneration,
  InstanceInterruptionBehavior,
  InstanceLifecycle,
  InterruptibleCapacityReservationAllocationStatus,
  InterruptionType,
  IpAddressType,
  IpamExternalResourceVerificationTokenState,
  IpamInternetRegistryAssociationState,
  IpamMeteredAccount,
  IpamPolicyState,
  IpamPoolAwsService,
  IpamPoolPublicIpSource,
  IpamPoolSourceResourceType,
  IpamPoolState,
  IpamPrefixListResolverRuleConditionOperation,
  IpamPrefixListResolverRuleType,
  IpamPrefixListResolverState,
  IpamPrefixListResolverTargetState,
  IpamPrefixListResolverVersionCreationStatus,
  IpamResourceDiscoveryState,
  IpamResourceType,
  IpamScopeExternalAuthorityType,
  IpamScopeState,
  IpamScopeType,
  IpamState,
  IpamTier,
  KeyFormat,
  KeyType,
  LaunchTemplateAutoRecoveryState,
  LaunchTemplateHttpTokensState,
  LaunchTemplateInstanceMetadataEndpointState,
  LaunchTemplateInstanceMetadataOptionsState,
  LaunchTemplateInstanceMetadataProtocolIpv6,
  LaunchTemplateInstanceMetadataTagsState,
  LocalGatewayRouteState,
  LocalGatewayRouteTableMode,
  LocalGatewayRouteType,
  LocalGatewayVirtualInterfaceConfigurationState,
  LocalGatewayVirtualInterfaceGroupConfigurationState,
  LocalStorage,
  LocalStorageType,
  LogDestinationType,
  MacModificationTaskState,
  MacModificationTaskType,
  MacSystemIntegrityProtectionSettingStatus,
  MarketType,
  NatGatewayApplianceModifyState,
  NatGatewayApplianceState,
  NatGatewayApplianceType,
  NatGatewayState,
  NestedVirtualizationSpecification,
  NetworkFirewallConnectivityType,
  PlatformValues,
  PrefixListState,
  ReservedCapacityAllocationStrategy,
  ReservedCapacityFallbackMarketType,
  ResourceType,
  Rir,
  SecondaryInterfaceType,
  SecondaryInterfaceVlanMode,
  SelfServicePortal,
  ShutdownBehavior,
  SnapshotLocationEnum,
  SpotAllocationStrategy,
  SpotInstanceInterruptionBehavior,
  SpotInstanceType,
  SubnetState,
  TaggableResourceType,
  TargetCapacityUnitType,
  Tenancy,
  TokenState,
  TrafficIpAddressType,
  TrafficType,
  TransportProtocol,
  VolumeType,
  VpcEncryptionControlExclusionState,
  VpcEncryptionControlMode,
  VpcEncryptionControlState,
  VpcState,
  WeekDay,
  ZeroSizePreference,
} from "./enums";
import type {
  AcceleratorCount,
  AcceleratorCountRequest,
  AcceleratorTotalMemoryMiB,
  AcceleratorTotalMemoryMiBRequest,
  AddIpamOperatingRegion,
  AddPrefixListEntry,
  InstanceEventWindow,
  IpamRoutingPolicyRegistrationDelta,
  NatGatewayAddress,
  OperatorResponse,
  SubnetIpv6CidrBlockAssociation,
  Tag,
  TagSpecification,
  UnsuccessfulItem,
  VpcCidrBlockAssociation,
  VpcIpv6CidrBlockAssociation,
} from "./models_0";

/**
 * <p>Describes the cancellation terms for cancelling a future-dated Capacity Reservation
 * 			during its commitment duration.</p>
 * @public
 */
export interface CancellationTerms {
  /**
   * <p>The type of cancellation charge. Possible values include
   * 			<code>commitment-wind-down</code>.</p>
   * @public
   */
  CancellationType?: ApplyCancellationCharges | undefined;

  /**
   * <p>The state that the Capacity Reservation will transition to after
   * 			cancellation.</p>
   * @public
   */
  ReservationState?: string | undefined;

  /**
   * <p>The number of instances under commitment after cancellation.</p>
   * @public
   */
  CommittedInstanceCount?: number | undefined;

  /**
   * <p>The number of hours for which cancellation charges will apply.</p>
   * @public
   */
  ChargeCommitmentDurationHours?: number | undefined;

  /**
   * <p>The date and time at which cancellation charges will stop.</p>
   * @public
   */
  ChargeEndDate?: Date | undefined;
}

/**
 * <p>Describes the configuration of a Capacity Reservation.</p>
 * @public
 */
export interface CapacityReservationConfiguration {
  /**
   * <p>The number of instances in the Capacity Reservation.</p>
   * @public
   */
  InstanceCount?: number | undefined;

  /**
   * <p>The current state of the Capacity Reservation.</p>
   * @public
   */
  ReservationState?: string | undefined;
}

/**
 * <p>Describes a Capacity Reservation cancellation quote, which provides the cancellation
 * 			terms for cancelling a future-dated Capacity Reservation during its commitment
 * 			duration.</p>
 * @public
 */
export interface CapacityReservationCancellationQuote {
  /**
   * <p>The ID of the cancellation quote.</p>
   * @public
   */
  CapacityReservationCancellationQuoteId?: string | undefined;

  /**
   * <p>The ID of the Capacity Reservation associated with the cancellation quote.</p>
   * @public
   */
  CapacityReservationId?: string | undefined;

  /**
   * <p>The date and time at which the cancellation quote was created.</p>
   * @public
   */
  CreateTime?: Date | undefined;

  /**
   * <p>The date and time at which the cancellation quote expires.</p>
   * @public
   */
  ExpirationTime?: Date | undefined;

  /**
   * <p>The state of the cancellation quote. Possible values include
   * 			<code>pending</code>, <code>active</code>, and <code>expired</code>.</p>
   * @public
   */
  QuoteState?: CapacityReservationCancellationQuoteState | undefined;

  /**
   * <p>The current configuration of the Capacity Reservation.</p>
   * @public
   */
  CurrentConfiguration?: CapacityReservationConfiguration | undefined;

  /**
   * <p>The cancellation terms associated with the quote, including the fee type and
   * 			charge details.</p>
   * @public
   */
  CancellationTerms?: CancellationTerms[] | undefined;

  /**
   * <p>The tags assigned to the cancellation quote.</p>
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateCapacityReservationCancellationQuoteResult {
  /**
   * <p>Information about the Capacity Reservation cancellation quote.</p>
   * @public
   */
  CapacityReservationCancellationQuote?: CapacityReservationCancellationQuote | undefined;
}

/**
 * @public
 */
export interface CreateCapacityReservationDateChangeQuoteRequest {
  /**
   * <p>The ID of the Capacity Reservation.</p>
   * @public
   */
  CapacityReservationId: string | undefined;

  /**
   * <p>The requested new start date for the Capacity Reservation, in the ISO8601 format in the
   * 			UTC time zone (<code>YYYY-MM-DDThh:mm:ss.sssZ</code>). The new start date must be later
   * 			than the current start date and within the cumulative 30-day pushout limit.</p>
   * @public
   */
  NewStartDate: Date | undefined;

  /**
   * <p>Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html">Ensure Idempotency</a>.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>The tags to apply to the date change quote.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request, and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>. Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * <p>Describes the configuration that a Capacity Reservation has at the time a modification
 * 			quote is generated.</p>
 * @public
 */
export interface ModificationQuoteCurrentConfiguration {
  /**
   * <p>The number of instances in the Capacity Reservation.</p>
   * @public
   */
  InstanceCount?: number | undefined;

  /**
   * <p>The current state of the Capacity Reservation.</p>
   * @public
   */
  ReservationState?: string | undefined;

  /**
   * <p>The start date that the Capacity Reservation has before the quoted modification is
   * 			applied.</p>
   * @public
   */
  StartDate?: Date | undefined;

  /**
   * <p>The start date that the Capacity Reservation was originally requested with. This value
   * 			does not change when you push out the start date.</p>
   * @public
   */
  OriginalStartDate?: Date | undefined;
}

/**
 * <p>Describes the changes that a Capacity Reservation modification quote will apply to a
 * 			Capacity Reservation.</p>
 * @public
 */
export interface ModificationReservationUpdate {
  /**
   * <p>The date and time at which the commitment duration will expire after the modification,
   * 			in the ISO8601 format in the UTC time zone
   * 			(<code>YYYY-MM-DDThh:mm:ss.sssZ</code>).</p>
   * @public
   */
  NewCommitmentEndDate?: Date | undefined;

  /**
   * <p>The start date that the Capacity Reservation will have after the modification, in the
   * 			ISO8601 format in the UTC time zone (<code>YYYY-MM-DDThh:mm:ss.sssZ</code>).</p>
   * @public
   */
  NewStartDate?: Date | undefined;

  /**
   * <p>The commitment duration, in seconds, that the Capacity Reservation will have after the
   * 			modification.</p>
   * @public
   */
  NewCommitmentDuration?: number | undefined;
}

/**
 * <p>Describes the terms of a Capacity Reservation modification quote.</p>
 * @public
 */
export interface ModificationTerms {
  /**
   * <p>The changes that will be applied to the Capacity Reservation if you accept the
   * 			modification terms.</p>
   * @public
   */
  ReservationUpdate?: ModificationReservationUpdate | undefined;
}

/**
 * <p>Describes a Capacity Reservation modification quote, which provides the terms for
 * 			changing the start date or the commitment of a future-dated Capacity Reservation.</p>
 * @public
 */
export interface CapacityReservationModificationQuote {
  /**
   * <p>The ID of the modification quote.</p>
   * @public
   */
  CapacityReservationModificationQuoteId?: string | undefined;

  /**
   * <p>The ID of the Capacity Reservation associated with the modification quote.</p>
   * @public
   */
  CapacityReservationId?: string | undefined;

  /**
   * <p>The date and time at which the modification quote was created.</p>
   * @public
   */
  CreateTime?: Date | undefined;

  /**
   * <p>The date and time at which the modification quote expires.</p>
   * @public
   */
  ExpirationTime?: Date | undefined;

  /**
   * <p>The state of the modification quote itself. Possible values are:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>active</code> - The quote can still be used.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>expired</code> - The quote can no longer be used. A quote becomes
   * 					<code>expired</code> at its <code>expirationTime</code>.</p>
   *             </li>
   *          </ul>
   * @public
   */
  QuoteState?: CapacityReservationModificationQuoteState | undefined;

  /**
   * <p>The configuration that the Capacity Reservation has at the time the quote was
   * 			generated.</p>
   * @public
   */
  CurrentConfiguration?: ModificationQuoteCurrentConfiguration | undefined;

  /**
   * <p>The terms of the modification, including the configuration that the Capacity Reservation
   * 			will have if you accept them by using <code>ModifyCapacityReservation</code>.</p>
   * @public
   */
  ModificationTerms?: ModificationTerms | undefined;

  /**
   * <p>The tags assigned to the modification quote.</p>
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateCapacityReservationDateChangeQuoteResult {
  /**
   * <p>Information about the Capacity Reservation date change quote.</p>
   * @public
   */
  CapacityReservationModificationQuote?: CapacityReservationModificationQuote | undefined;
}

/**
 * <p>The minimum and maximum baseline bandwidth to Amazon EBS, in Mbps. For more information, see
 *             <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-optimized.html">Amazon
 *             EBS–optimized instances</a> in the <i>Amazon EC2 User Guide</i>.</p>
 * @public
 */
export interface BaselineEbsBandwidthMbpsRequest {
  /**
   * <p>The minimum baseline bandwidth, in Mbps. To specify no minimum limit, omit
   *          this parameter.</p>
   * @public
   */
  Min?: number | undefined;

  /**
   * <p>The maximum baseline bandwidth, in Mbps. To specify no maximum limit, omit
   *          this parameter.</p>
   * @public
   */
  Max?: number | undefined;
}

/**
 * <p>Specify an instance family to use as the baseline reference for CPU performance. All
 *          instance types that match your specified attributes will be compared against the CPU
 *          performance of the referenced instance family, regardless of CPU manufacturer or
 *          architecture.</p>
 *          <note>
 *             <p>Currently, only one instance family can be specified in the list.</p>
 *          </note>
 * @public
 */
export interface PerformanceFactorReferenceRequest {
  /**
   * <p>The instance family to use as a baseline reference.</p>
   *          <note>
   *             <p>Ensure that you specify the correct value for the instance family. The instance
   *             family is everything before the period (<code>.</code>) in the instance type name. For
   *             example, in the instance type <code>c6i.large</code>, the instance family is
   *             <code>c6i</code>, not <code>c6</code>. For more information, see <a href="https://docs.aws.amazon.com/ec2/latest/instancetypes/instance-type-names.html">Amazon EC2
   *                instance type naming conventions</a> in <i>Amazon EC2 Instance
   *                   Types</i>.</p>
   *          </note>
   *          <p>The following instance families are <i>not supported</i> for performance
   *          protection:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>c1</code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>g3</code> | <code>g3s</code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>hpc7g</code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>m1</code> | <code>m2</code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>mac1</code> | <code>mac2</code> | <code>mac2-m1ultra</code> |
   *                <code>mac2-m2</code> | <code>mac2-m2pro</code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>p3dn</code> | <code>p4d</code> | <code>p5</code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>t1</code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>u-12tb1</code> | <code>u-18tb1</code> | <code>u-24tb1</code> |
   *                <code>u-3tb1</code> | <code>u-6tb1</code> | <code>u-9tb1</code> |
   *                <code>u7i-12tb</code> | <code>u7in-16tb</code> | <code>u7in-24tb</code> |
   *                <code>u7in-32tb</code>
   *                </p>
   *             </li>
   *          </ul>
   *          <p>If you enable performance protection by specifying a supported instance family, the
   *          returned instance types will exclude the above unsupported instance families.</p>
   *          <p>If you specify an unsupported instance family as a value for baseline performance, the
   *          API returns an empty response for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_GetInstanceTypesFromInstanceRequirements">GetInstanceTypesFromInstanceRequirements</a> and an exception for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet">CreateFleet</a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RequestSpotFleet">RequestSpotFleet</a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ModifyFleet">ModifyFleet</a>, and <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ModifySpotFleetRequest">ModifySpotFleetRequest</a>.</p>
   * @public
   */
  InstanceFamily?: string | undefined;
}

/**
 * <p>The CPU performance to consider, using an instance family as the baseline reference.</p>
 * @public
 */
export interface CpuPerformanceFactorRequest {
  /**
   * <p>Specify an instance family to use as the baseline reference for CPU performance. All
   *          instance types that match your specified attributes will be compared against the CPU
   *          performance of the referenced instance family, regardless of CPU manufacturer or
   *          architecture differences.</p>
   *          <note>
   *             <p>Currently, only one instance family can be specified in the list.</p>
   *          </note>
   * @public
   */
  References?: PerformanceFactorReferenceRequest[] | undefined;
}

/**
 * <p>The baseline performance to consider, using an instance family as a baseline reference.
 *          The instance family establishes the lowest acceptable level of performance. Amazon EC2 uses this
 *          baseline to guide instance type selection, but there is no guarantee that the selected
 *          instance types will always exceed the baseline for every application.</p>
 *          <p>Currently, this parameter only supports CPU performance as a baseline performance
 *          factor. For example, specifying <code>c6i</code> would use the CPU performance of the
 *          <code>c6i</code> family as the baseline reference.</p>
 * @public
 */
export interface BaselinePerformanceFactorsRequest {
  /**
   * <p>The CPU performance to consider, using an instance family as the baseline reference.</p>
   * @public
   */
  Cpu?: CpuPerformanceFactorRequest | undefined;
}

/**
 * <p>The minimum and maximum amount of memory per vCPU, in GiB.</p>
 * @public
 */
export interface MemoryGiBPerVCpuRequest {
  /**
   * <p>The minimum amount of memory per vCPU, in GiB. To specify no minimum limit, omit this
   *          parameter.</p>
   * @public
   */
  Min?: number | undefined;

  /**
   * <p>The maximum amount of memory per vCPU, in GiB. To specify no maximum limit, omit this
   *          parameter.</p>
   * @public
   */
  Max?: number | undefined;
}

/**
 * <p>The minimum and maximum amount of memory, in MiB.</p>
 * @public
 */
export interface MemoryMiBRequest {
  /**
   * <p>The minimum amount of memory, in MiB. To specify no minimum limit, specify
   *          <code>0</code>.</p>
   * @public
   */
  Min: number | undefined;

  /**
   * <p>The maximum amount of memory, in MiB. To specify no maximum limit, omit this
   *          parameter.</p>
   * @public
   */
  Max?: number | undefined;
}

/**
 * <p>The minimum and maximum amount of network bandwidth, in gigabits per second (Gbps).</p>
 *          <note>
 *             <p>Setting the minimum bandwidth does not guarantee that your instance will achieve the
 *             minimum bandwidth. Amazon EC2 will identify instance types that support the specified minimum
 *             bandwidth, but the actual bandwidth of your instance might go below the specified minimum
 *             at times. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-network-bandwidth.html#available-instance-bandwidth">Available instance bandwidth</a> in the
 *             <i>Amazon EC2 User Guide</i>.</p>
 *          </note>
 * @public
 */
export interface NetworkBandwidthGbpsRequest {
  /**
   * <p>The minimum amount of network bandwidth, in Gbps. To specify no minimum limit, omit this
   *          parameter.</p>
   * @public
   */
  Min?: number | undefined;

  /**
   * <p>The maximum amount of network bandwidth, in Gbps. To specify no maximum limit, omit this
   *          parameter.</p>
   * @public
   */
  Max?: number | undefined;
}

/**
 * <p>The minimum and maximum number of network interfaces.</p>
 * @public
 */
export interface NetworkInterfaceCountRequest {
  /**
   * <p>The minimum number of network interfaces. To specify no minimum limit, omit this
   *          parameter.</p>
   * @public
   */
  Min?: number | undefined;

  /**
   * <p>The maximum number of network interfaces. To specify no maximum limit, omit this
   *          parameter.</p>
   * @public
   */
  Max?: number | undefined;
}

/**
 * <p>The minimum and maximum amount of total local storage, in GB.</p>
 * @public
 */
export interface TotalLocalStorageGBRequest {
  /**
   * <p>The minimum amount of total local storage, in GB. To specify no minimum limit, omit this
   *          parameter.</p>
   * @public
   */
  Min?: number | undefined;

  /**
   * <p>The maximum amount of total local storage, in GB. To specify no maximum limit, omit this
   *          parameter.</p>
   * @public
   */
  Max?: number | undefined;
}

/**
 * <p>The minimum and maximum number of vCPUs.</p>
 * @public
 */
export interface VCpuCountRangeRequest {
  /**
   * <p>The minimum number of vCPUs. To specify no minimum limit, specify <code>0</code>.</p>
   * @public
   */
  Min: number | undefined;

  /**
   * <p>The maximum number of vCPUs. To specify no maximum limit, omit this parameter.</p>
   * @public
   */
  Max?: number | undefined;
}

/**
 * <p>The attributes for the instance types. When you specify instance attributes, Amazon EC2 will
 *          identify instance types with these attributes.</p>
 *          <p>You must specify <code>VCpuCount</code> and <code>MemoryMiB</code>. All other attributes
 *          are optional. Any unspecified optional attribute is set to its default.</p>
 *          <p>When you specify multiple attributes, you get instance types that satisfy all of the
 *          specified attributes. If you specify multiple values for an attribute, you get instance
 *          types that satisfy any of the specified values.</p>
 *          <p>To limit the list of instance types from which Amazon EC2 can identify matching instance types,
 *          you can use one of the following parameters, but not both in the same request:</p>
 *          <ul>
 *             <li>
 *                <p>
 *                   <code>AllowedInstanceTypes</code> - The instance types to include in the list. All
 *                other instance types are ignored, even if they match your specified attributes.</p>
 *             </li>
 *             <li>
 *                <p>
 *                   <code>ExcludedInstanceTypes</code> - The instance types to exclude from the list,
 *                even if they match your specified attributes.</p>
 *             </li>
 *          </ul>
 *          <note>
 *             <p>If you specify <code>InstanceRequirements</code>, you can't specify
 *             <code>InstanceType</code>.</p>
 *             <p>Attribute-based instance type selection is only supported when using Auto Scaling
 *             groups, EC2 Fleet, and Spot Fleet to launch instances. If you plan to use the launch template in
 *             the <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-launch-instance-wizard.html">launch instance
 *                wizard</a>, or with the <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RunInstances.html">RunInstances</a> API or
 *                <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-ec2-instance.html">AWS::EC2::Instance</a> Amazon Web Services CloudFormation resource, you can't specify
 *                <code>InstanceRequirements</code>.</p>
 *          </note>
 *          <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-fleet-attribute-based-instance-type-selection.html">Specify attributes for instance type selection for EC2 Fleet or Spot Fleet</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-placement-score.html">Spot
 *             placement score</a> in the <i>Amazon EC2 User Guide</i>.</p>
 * @public
 */
export interface InstanceRequirementsRequest {
  /**
   * <p>The minimum and maximum number of vCPUs.</p>
   * @public
   */
  VCpuCount: VCpuCountRangeRequest | undefined;

  /**
   * <p>The minimum and maximum amount of memory, in MiB.</p>
   * @public
   */
  MemoryMiB: MemoryMiBRequest | undefined;

  /**
   * <p>The CPU manufacturers to include.</p>
   *          <ul>
   *             <li>
   *                <p>For instance types with Intel CPUs, specify <code>intel</code>.</p>
   *             </li>
   *             <li>
   *                <p>For instance types with AMD CPUs, specify <code>amd</code>.</p>
   *             </li>
   *             <li>
   *                <p>For instance types with Amazon Web Services CPUs, specify <code>amazon-web-services</code>.</p>
   *             </li>
   *             <li>
   *                <p>For instance types with Apple CPUs, specify <code>apple</code>.</p>
   *             </li>
   *          </ul>
   *          <note>
   *             <p>Don't confuse the CPU manufacturer with the CPU architecture. Instances will
   *          be launched with a compatible CPU architecture based on the Amazon Machine Image (AMI) that you
   *          specify in your launch template.</p>
   *          </note>
   *          <p>Default: Any manufacturer</p>
   * @public
   */
  CpuManufacturers?: CpuManufacturer[] | undefined;

  /**
   * <p>The minimum and maximum amount of memory per vCPU, in GiB.</p>
   *          <p>Default: No minimum or maximum limits</p>
   * @public
   */
  MemoryGiBPerVCpu?: MemoryGiBPerVCpuRequest | undefined;

  /**
   * <p>The instance types to exclude.</p>
   *          <p>You can use strings with one or more wild cards, represented by
   *          an asterisk (<code>*</code>), to exclude an instance family, type, size, or generation. The
   *          following are examples: <code>m5.8xlarge</code>, <code>c5*.*</code>, <code>m5a.*</code>,
   *             <code>r*</code>, <code>*3*</code>.</p>
   *          <p>For example, if you specify <code>c5*</code>,Amazon EC2 will exclude the entire C5 instance
   *       family, which includes all C5a and C5n instance types. If you specify
   *       <code>m5a.*</code>, Amazon EC2 will exclude all the M5a instance types, but not the M5n
   *       instance types.</p>
   *          <note>
   *             <p>If you specify <code>ExcludedInstanceTypes</code>, you can't specify <code>AllowedInstanceTypes</code>.</p>
   *          </note>
   *          <p>Default: No excluded instance types</p>
   * @public
   */
  ExcludedInstanceTypes?: string[] | undefined;

  /**
   * <p>Indicates whether current or previous generation instance types are included. The
   *       current generation instance types are recommended for use. Current generation instance types are
   *       typically the latest two to three generations in each instance family. For more
   *       information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">Instance types</a> in the
   *       <i>Amazon EC2 User Guide</i>.</p>
   *          <p>For current generation instance types, specify <code>current</code>.</p>
   *          <p>For previous generation instance types, specify <code>previous</code>.</p>
   *          <p>Default: Current and previous generation instance types</p>
   * @public
   */
  InstanceGenerations?: InstanceGeneration[] | undefined;

  /**
   * <p>[Price protection] The price protection threshold for Spot Instances, as a percentage higher than
   *          an identified Spot price. The identified Spot price is the Spot price of the lowest priced
   *          current generation C, M, or R instance type with your specified attributes. If no current
   *          generation C, M, or R instance type matches your attributes, then the identified Spot price
   *          is from the lowest priced current generation instance types, and failing that, from the
   *          lowest priced previous generation instance types that match your attributes. When Amazon EC2
   *          selects instance types with your attributes, it will exclude instance types whose Spot
   *          price exceeds your specified threshold.</p>
   *          <p>The parameter accepts an integer, which Amazon EC2 interprets as a percentage.</p>
   *          <p>If you set <code>TargetCapacityUnitType</code> to <code>vcpu</code> or
   *          <code>memory-mib</code>, the price protection threshold is applied based on the
   *          per-vCPU or per-memory price instead of the per-instance price.</p>
   *          <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_GetSpotPlacementScores.html">GetSpotPlacementScores</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_GetInstanceTypesFromInstanceRequirements.html">GetInstanceTypesFromInstanceRequirements</a>.</p>
   *          <note>
   *             <p>Only one of <code>SpotMaxPricePercentageOverLowestPrice</code> or
   *                <code>MaxSpotPriceAsPercentageOfOptimalOnDemandPrice</code> can be specified. If you
   *             don't specify either, Amazon EC2 will automatically apply optimal price protection to
   *             consistently select from a wide range of instance types. To indicate no price protection
   *             threshold for Spot Instances, meaning you want to consider all instance types that match your
   *             attributes, include one of these parameters and specify a high value, such as
   *                <code>999999</code>.</p>
   *          </note>
   *          <p>Default: <code>100</code>
   *          </p>
   * @public
   */
  SpotMaxPricePercentageOverLowestPrice?: number | undefined;

  /**
   * <p>[Price protection] The price protection threshold for On-Demand Instances, as a percentage higher than
   *          an identified On-Demand price. The identified On-Demand price is the price of the lowest
   *          priced current generation C, M, or R instance type with your specified attributes. When
   *          Amazon EC2 selects instance types with your attributes, it will exclude instance types whose
   *          price exceeds your specified threshold.</p>
   *          <p>The parameter accepts an integer, which Amazon EC2 interprets as a percentage.</p>
   *          <p>To indicate no price protection threshold, specify a high value, such as
   *             <code>999999</code>.</p>
   *          <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_GetSpotPlacementScores.html">GetSpotPlacementScores</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_GetInstanceTypesFromInstanceRequirements.html">GetInstanceTypesFromInstanceRequirements</a>.</p>
   *          <note>
   *             <p>If you set <code>TargetCapacityUnitType</code> to <code>vcpu</code> or
   *          <code>memory-mib</code>, the price protection threshold is applied based on the
   *          per-vCPU or per-memory price instead of the per-instance price.</p>
   *          </note>
   *          <p>Default: <code>20</code>
   *          </p>
   * @public
   */
  OnDemandMaxPricePercentageOverLowestPrice?: number | undefined;

  /**
   * <p>Indicates whether bare metal instance types must be included, excluded, or required.</p>
   *          <ul>
   *             <li>
   *                <p>To include bare metal instance types, specify <code>included</code>.</p>
   *             </li>
   *             <li>
   *                <p>To require only bare metal instance types, specify <code>required</code>.</p>
   *             </li>
   *             <li>
   *                <p>To exclude bare metal instance types, specify <code>excluded</code>.</p>
   *             </li>
   *          </ul>
   *          <p>Default: <code>excluded</code>
   *          </p>
   * @public
   */
  BareMetal?: BareMetal | undefined;

  /**
   * <p>Indicates whether burstable performance T instance types are included, excluded, or required. For more information, see
   *       <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/burstable-performance-instances.html">Burstable performance instances</a>.</p>
   *          <ul>
   *             <li>
   *                <p>To include burstable performance instance types, specify <code>included</code>.</p>
   *             </li>
   *             <li>
   *                <p>To require only burstable performance instance types, specify <code>required</code>.</p>
   *             </li>
   *             <li>
   *                <p>To exclude burstable performance instance types, specify <code>excluded</code>.</p>
   *             </li>
   *          </ul>
   *          <p>Default: <code>excluded</code>
   *          </p>
   * @public
   */
  BurstablePerformance?: BurstablePerformance | undefined;

  /**
   * <p>Indicates whether instance types must support hibernation for On-Demand Instances.</p>
   *          <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_GetSpotPlacementScores.html">GetSpotPlacementScores</a>.</p>
   *          <p>Default: <code>false</code>
   *          </p>
   * @public
   */
  RequireHibernateSupport?: boolean | undefined;

  /**
   * <p>The minimum and maximum number of network interfaces.</p>
   *          <p>Default: No minimum or maximum limits</p>
   * @public
   */
  NetworkInterfaceCount?: NetworkInterfaceCountRequest | undefined;

  /**
   * <p>Indicates whether instance types with instance store volumes are included, excluded, or required. For more information,
   *       <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/InstanceStorage.html">Amazon
   *          EC2 instance store</a> in the <i>Amazon EC2 User Guide</i>.</p>
   *          <ul>
   *             <li>
   *                <p>To include instance types with instance store volumes, specify
   *                   <code>included</code>.</p>
   *             </li>
   *             <li>
   *                <p>To require only instance types with instance store volumes, specify
   *                   <code>required</code>.</p>
   *             </li>
   *             <li>
   *                <p>To exclude instance types with instance store volumes, specify
   *                   <code>excluded</code>.</p>
   *             </li>
   *          </ul>
   *          <p>Default: <code>included</code>
   *          </p>
   * @public
   */
  LocalStorage?: LocalStorage | undefined;

  /**
   * <p>The type of local storage that is required.</p>
   *          <ul>
   *             <li>
   *                <p>For instance types with hard disk drive (HDD) storage, specify <code>hdd</code>.</p>
   *             </li>
   *             <li>
   *                <p>For instance types with solid state drive (SSD) storage, specify
   *                <code>ssd</code>.</p>
   *             </li>
   *          </ul>
   *          <p>Default: <code>hdd</code> and <code>ssd</code>
   *          </p>
   * @public
   */
  LocalStorageTypes?: LocalStorageType[] | undefined;

  /**
   * <p>The minimum and maximum amount of total local storage, in GB.</p>
   *          <p>Default: No minimum or maximum limits</p>
   * @public
   */
  TotalLocalStorageGB?: TotalLocalStorageGBRequest | undefined;

  /**
   * <p>The minimum and maximum baseline bandwidth to Amazon EBS, in Mbps. For more information, see
   *             <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-optimized.html">Amazon
   *             EBS–optimized instances</a> in the <i>Amazon EC2 User Guide</i>.</p>
   *          <p>Default: No minimum or maximum limits</p>
   * @public
   */
  BaselineEbsBandwidthMbps?: BaselineEbsBandwidthMbpsRequest | undefined;

  /**
   * <p>The accelerator types that must be on the instance type.</p>
   *          <ul>
   *             <li>
   *                <p>For instance types with FPGA accelerators, specify <code>fpga</code>.</p>
   *             </li>
   *             <li>
   *                <p>For instance types with GPU accelerators, specify <code>gpu</code>.</p>
   *             </li>
   *             <li>
   *                <p>For instance types with Inference accelerators, specify <code>inference</code>.</p>
   *             </li>
   *             <li>
   *                <p>For instance types with Media accelerators, specify <code>media</code>.</p>
   *             </li>
   *          </ul>
   *          <p>Default: Any accelerator type</p>
   * @public
   */
  AcceleratorTypes?: AcceleratorType[] | undefined;

  /**
   * <p>The minimum and maximum number of accelerators (GPUs, FPGAs, or Amazon Web Services Inferentia chips) on
   *          an instance.</p>
   *          <p>To exclude accelerator-enabled instance types, set <code>Max</code> to <code>0</code>.</p>
   *          <p>Default: No minimum or maximum limits</p>
   * @public
   */
  AcceleratorCount?: AcceleratorCountRequest | undefined;

  /**
   * <p>Indicates whether instance types must have accelerators by specific manufacturers.</p>
   *          <ul>
   *             <li>
   *                <p>For instance types with Amazon Web Services devices, specify <code>amazon-web-services</code>.</p>
   *             </li>
   *             <li>
   *                <p>For instance types with AMD devices, specify <code>amd</code>.</p>
   *             </li>
   *             <li>
   *                <p>For instance types with Habana devices, specify <code>habana</code>.</p>
   *             </li>
   *             <li>
   *                <p>For instance types with NVIDIA devices, specify <code>nvidia</code>.</p>
   *             </li>
   *             <li>
   *                <p>For instance types with Xilinx devices, specify <code>xilinx</code>.</p>
   *             </li>
   *          </ul>
   *          <p>Default: Any manufacturer</p>
   * @public
   */
  AcceleratorManufacturers?: AcceleratorManufacturer[] | undefined;

  /**
   * <p>The accelerators that must be on the instance type.</p>
   *          <ul>
   *             <li>
   *                <p>For instance types with NVIDIA A10G GPUs, specify <code>a10g</code>.</p>
   *             </li>
   *             <li>
   *                <p>For instance types with NVIDIA A100 GPUs, specify <code>a100</code>.</p>
   *             </li>
   *             <li>
   *                <p>For instance types with NVIDIA H100 GPUs, specify <code>h100</code>.</p>
   *             </li>
   *             <li>
   *                <p>For instance types with Amazon Web Services Inferentia chips, specify <code>inferentia</code>.</p>
   *             </li>
   *             <li>
   *                <p>For instance types with Amazon Web Services Inferentia2 chips, specify <code>inferentia2</code>.</p>
   *             </li>
   *             <li>
   *                <p>For instance types with Habana Gaudi HL-205 GPUs, specify <code>gaudi-hl-205</code>.</p>
   *             </li>
   *             <li>
   *                <p>For instance types with NVIDIA GRID K520 GPUs, specify <code>k520</code>.</p>
   *             </li>
   *             <li>
   *                <p>For instance types with NVIDIA K80 GPUs, specify <code>k80</code>.</p>
   *             </li>
   *             <li>
   *                <p>For instance types with NVIDIA L4 GPUs, specify <code>l4</code>.</p>
   *             </li>
   *             <li>
   *                <p>For instance types with NVIDIA L40S GPUs, specify <code>l40s</code>.</p>
   *             </li>
   *             <li>
   *                <p>For instance types with NVIDIA M60 GPUs, specify <code>m60</code>.</p>
   *             </li>
   *             <li>
   *                <p>For instance types with AMD Radeon Pro V520 GPUs, specify <code>radeon-pro-v520</code>.</p>
   *             </li>
   *             <li>
   *                <p>For instance types with Amazon Web Services Trainium chips, specify <code>trainium</code>.</p>
   *             </li>
   *             <li>
   *                <p>For instance types with Amazon Web Services Trainium2 chips, specify <code>trainium2</code>.</p>
   *             </li>
   *             <li>
   *                <p>For instance types with NVIDIA T4 GPUs, specify <code>t4</code>.</p>
   *             </li>
   *             <li>
   *                <p>For instance types with NVIDIA T4G GPUs, specify <code>t4g</code>.</p>
   *             </li>
   *             <li>
   *                <p>For instance types with Xilinx U30 cards, specify <code>u30</code>.</p>
   *             </li>
   *             <li>
   *                <p>For instance types with Xilinx VU9P FPGAs, specify <code>vu9p</code>.</p>
   *             </li>
   *             <li>
   *                <p>For instance types with NVIDIA V100 GPUs, specify <code>v100</code>.</p>
   *             </li>
   *          </ul>
   *          <p>Default: Any accelerator</p>
   * @public
   */
  AcceleratorNames?: AcceleratorName[] | undefined;

  /**
   * <p>The minimum and maximum amount of total accelerator memory, in MiB.</p>
   *          <p>Default: No minimum or maximum limits</p>
   * @public
   */
  AcceleratorTotalMemoryMiB?: AcceleratorTotalMemoryMiBRequest | undefined;

  /**
   * <p>The minimum and maximum amount of baseline network bandwidth, in gigabits per second
   *           (Gbps). For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-network-bandwidth.html">Amazon EC2 instance network bandwidth</a> in the <i>Amazon EC2 User Guide</i>.</p>
   *          <p>Default: No minimum or maximum limits</p>
   * @public
   */
  NetworkBandwidthGbps?: NetworkBandwidthGbpsRequest | undefined;

  /**
   * <p>The instance types to apply your specified attributes against. All other instance types
   *          are ignored, even if they match your specified attributes.</p>
   *          <p>You can use strings with one or more wild cards, represented by
   *          an asterisk (<code>*</code>), to allow an instance type, size, or generation. The
   *          following are examples: <code>m5.8xlarge</code>, <code>c5*.*</code>, <code>m5a.*</code>,
   *          <code>r*</code>, <code>*3*</code>.</p>
   *          <p>For example, if you specify <code>c5*</code>,Amazon EC2 will allow the entire C5 instance
   *          family, which includes all C5a and C5n instance types. If you specify
   *          <code>m5a.*</code>, Amazon EC2 will allow all the M5a instance types, but not the M5n
   *          instance types.</p>
   *          <note>
   *             <p>If you specify <code>AllowedInstanceTypes</code>, you can't specify <code>ExcludedInstanceTypes</code>.</p>
   *          </note>
   *          <p>Default: All instance types</p>
   * @public
   */
  AllowedInstanceTypes?: string[] | undefined;

  /**
   * <p>[Price protection] The price protection threshold for Spot Instances, as a percentage of an
   *          identified On-Demand price. The identified On-Demand price is the price of the lowest
   *          priced current generation C, M, or R instance type with your specified attributes. If no
   *          current generation C, M, or R instance type matches your attributes, then the identified
   *          price is from the lowest priced current generation instance types, and failing that, from
   *          the lowest priced previous generation instance types that match your attributes. When Amazon EC2
   *          selects instance types with your attributes, it will exclude instance types whose price
   *          exceeds your specified threshold.</p>
   *          <p>The parameter accepts an integer, which Amazon EC2 interprets as a percentage.</p>
   *          <p>If you set <code>TargetCapacityUnitType</code> to <code>vcpu</code> or
   *          <code>memory-mib</code>, the price protection threshold is based on the per vCPU or per
   *          memory price instead of the per instance price.</p>
   *          <note>
   *             <p>Only one of <code>SpotMaxPricePercentageOverLowestPrice</code> or
   *                <code>MaxSpotPriceAsPercentageOfOptimalOnDemandPrice</code> can be specified. If you
   *             don't specify either, Amazon EC2 will automatically apply optimal price protection to
   *             consistently select from a wide range of instance types. To indicate no price protection
   *             threshold for Spot Instances, meaning you want to consider all instance types that match your
   *             attributes, include one of these parameters and specify a high value, such as
   *                <code>999999</code>.</p>
   *          </note>
   * @public
   */
  MaxSpotPriceAsPercentageOfOptimalOnDemandPrice?: number | undefined;

  /**
   * <p>The baseline performance to consider, using an instance family as a baseline reference.
   *          The instance family establishes the lowest acceptable level of performance. Amazon EC2 uses this
   *          baseline to guide instance type selection, but there is no guarantee that the selected
   *          instance types will always exceed the baseline for every application. Currently, this
   *          parameter only supports CPU performance as a baseline performance factor. For more
   *          information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-fleet-attribute-based-instance-type-selection.html#ec2fleet-abis-performance-protection">Performance protection</a> in the <i>Amazon EC2 User Guide</i>.</p>
   * @public
   */
  BaselinePerformanceFactors?: BaselinePerformanceFactorsRequest | undefined;

  /**
   * <p>Specifies whether instance types must support encrypting in-transit traffic between
   *          instances. For more information, including the supported instance types, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/data-protection.html#encryption-transit">Encryption in
   *             transit</a> in the <i>Amazon EC2 User Guide</i>.</p>
   *          <p>Default: <code>false</code>
   *          </p>
   * @public
   */
  RequireEncryptionInTransit?: boolean | undefined;
}

/**
 * <p>Information about an instance type to use in a Capacity Reservation Fleet.</p>
 * @public
 */
export interface ReservationFleetInstanceSpecification {
  /**
   * <p>The instance type for which the Capacity Reservation Fleet reserves capacity.</p>
   * @public
   */
  InstanceType?: _InstanceType | undefined;

  /**
   * <p>The type of operating system for which the Capacity Reservation Fleet reserves
   * 			capacity.</p>
   * @public
   */
  InstancePlatform?: CapacityReservationInstancePlatform | undefined;

  /**
   * <p>The number of capacity units provided by the specified instance type. This value,
   * 			together with the total target capacity that you specify for the Fleet determine the
   * 			number of instances for which the Fleet reserves capacity. Both values are based on
   * 			units that make sense for your workload. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/crfleet-concepts.html#target-capacity">Total target
   * 				capacity</a> in the <i>Amazon EC2 User Guide</i>.</p>
   * @public
   */
  Weight?: number | undefined;

  /**
   * <p>The Availability Zone in which the Capacity Reservation Fleet reserves the capacity. A
   * 			Capacity Reservation Fleet can't span Availability Zones. All instance type
   * 			specifications that you specify for the Fleet must use the same Availability
   * 			Zone.</p>
   * @public
   */
  AvailabilityZone?: string | undefined;

  /**
   * <p>The ID of the Availability Zone in which the Capacity Reservation Fleet reserves the
   * 			capacity. A Capacity Reservation Fleet can't span Availability Zones. All instance type
   * 			specifications that you specify for the Fleet must use the same Availability
   * 			Zone.</p>
   * @public
   */
  AvailabilityZoneId?: string | undefined;

  /**
   * <p>Indicates whether the Capacity Reservation Fleet supports EBS-optimized instances
   * 			types. This optimization provides dedicated throughput to Amazon EBS and an
   * 			optimized configuration stack to provide optimal I/O performance. This optimization
   * 			isn't available with all instance types. Additional usage charges apply when using
   * 			EBS-optimized instance types.</p>
   * @public
   */
  EbsOptimized?: boolean | undefined;

  /**
   * <p>The priority to assign to the instance type. This value is used to determine which of
   * 			the instance types specified for the Fleet should be prioritized for use. A lower value
   * 			indicates a high priority. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/crfleet-concepts.html#instance-priority">Instance type
   * 				priority</a> in the <i>Amazon EC2 User Guide</i>.</p>
   * @public
   */
  Priority?: number | undefined;
}

/**
 * @public
 */
export interface CreateCapacityReservationFleetRequest {
  /**
   * <p>The strategy used by the Capacity Reservation Fleet to determine which of the
   * 			specified instance types to use. Currently, only the <code>prioritized</code> allocation
   * 			strategy is supported. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/crfleet-concepts.html#allocation-strategy"> Allocation
   * 				strategy</a> in the <i>Amazon EC2 User Guide</i>.</p>
   *          <p>Valid values: <code>prioritized</code>
   *          </p>
   * @public
   */
  AllocationStrategy?: string | undefined;

  /**
   * <p>Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html">Ensure Idempotency</a>.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>Information about the instance types for which to reserve the capacity.</p>
   * @public
   */
  InstanceTypeSpecifications?: ReservationFleetInstanceSpecification[] | undefined;

  /**
   * <p>Reserved for internal use.</p>
   * @public
   */
  InstanceRequirements?: InstanceRequirementsRequest | undefined;

  /**
   * <p>Reserved for internal use.</p>
   * @public
   */
  AvailabilityZone?: string | undefined;

  /**
   * <p>Reserved for internal use.</p>
   * @public
   */
  AvailabilityZoneId?: string | undefined;

  /**
   * <p>Indicates the tenancy of the Capacity Reservation Fleet. All Capacity Reservations in
   * 			the Fleet inherit this tenancy. The Capacity Reservation Fleet can have one of the
   * 			following tenancy settings:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>default</code> - The Capacity Reservation Fleet is created on hardware
   * 					that is shared with other Amazon Web Services accounts.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>dedicated</code> - The Capacity Reservations are created on single-tenant
   * 					hardware that is dedicated to a single Amazon Web Services account.</p>
   *             </li>
   *          </ul>
   * @public
   */
  Tenancy?: FleetCapacityReservationTenancy | undefined;

  /**
   * <p>The total number of capacity units to be reserved by the Capacity Reservation Fleet.
   * 			This value, together with the instance type weights that you assign to each instance
   * 			type used by the Fleet determine the number of instances for which the Fleet reserves
   * 			capacity. Both values are based on units that make sense for your workload. For more
   * 			information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/crfleet-concepts.html#target-capacity">Total target
   * 				capacity</a> in the <i>Amazon EC2 User Guide</i>.</p>
   * @public
   */
  TotalTargetCapacity: number | undefined;

  /**
   * <p>The date and time at which the Capacity Reservation Fleet expires. When the Capacity
   * 			Reservation Fleet expires, its state changes to <code>expired</code> and all of the
   * 			Capacity Reservations in the Fleet expire.</p>
   *          <p>The Capacity Reservation Fleet expires within an hour after the specified time. For
   * 			example, if you specify <code>5/31/2019</code>, <code>13:30:55</code>, the Capacity
   * 			Reservation Fleet is guaranteed to expire between <code>13:30:55</code> and
   * 				<code>14:30:55</code> on <code>5/31/2019</code>. </p>
   * @public
   */
  EndDate?: Date | undefined;

  /**
   * <p>Indicates the type of instance launches that the Capacity Reservation Fleet accepts.
   * 			All Capacity Reservations in the Fleet inherit this instance matching criteria.</p>
   *          <p>Currently, Capacity Reservation Fleets support <code>open</code> instance matching
   * 			criteria only. This means that instances that have matching attributes (instance type,
   * 			platform, and Availability Zone) run in the Capacity Reservations automatically.
   * 			Instances do not need to explicitly target a Capacity Reservation Fleet to use its
   * 			reserved capacity.</p>
   * @public
   */
  InstanceMatchCriteria?: FleetInstanceMatchCriteria | undefined;

  /**
   * <p>The tags to assign to the Capacity Reservation Fleet. The tags are automatically
   * 			assigned to the Capacity Reservations in the Fleet.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request, and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>. Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * <p>Information about a Capacity Reservation in a Capacity Reservation Fleet.</p>
 * @public
 */
export interface FleetCapacityReservation {
  /**
   * <p>The ID of the Capacity Reservation.</p>
   * @public
   */
  CapacityReservationId?: string | undefined;

  /**
   * <p>The ID of the Availability Zone in which the Capacity Reservation reserves
   * 			capacity.</p>
   * @public
   */
  AvailabilityZoneId?: string | undefined;

  /**
   * <p>The instance type for which the Capacity Reservation reserves capacity.</p>
   * @public
   */
  InstanceType?: _InstanceType | undefined;

  /**
   * <p>The type of operating system for which the Capacity Reservation reserves
   * 			capacity.</p>
   * @public
   */
  InstancePlatform?: CapacityReservationInstancePlatform | undefined;

  /**
   * <p>The Availability Zone in which the Capacity Reservation reserves capacity.</p>
   * @public
   */
  AvailabilityZone?: string | undefined;

  /**
   * <p>The total number of instances for which the Capacity Reservation reserves
   * 			capacity.</p>
   * @public
   */
  TotalInstanceCount?: number | undefined;

  /**
   * <p>The number of capacity units fulfilled by the Capacity Reservation. For more
   * 			information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/crfleet-concepts.html#target-capacity">Total target
   * 				capacity</a> in the <i>Amazon EC2 User Guide</i>.</p>
   * @public
   */
  FulfilledCapacity?: number | undefined;

  /**
   * <p>Indicates whether the Capacity Reservation reserves capacity for EBS-optimized
   * 			instance types.</p>
   * @public
   */
  EbsOptimized?: boolean | undefined;

  /**
   * <p>The date and time at which the Capacity Reservation was created.</p>
   * @public
   */
  CreateDate?: Date | undefined;

  /**
   * <p>The weight of the instance type in the Capacity Reservation Fleet. For more
   * 			information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/crfleet-concepts.html#instance-weight">Instance type
   * 				weight</a> in the <i>Amazon EC2 User Guide</i>.</p>
   * @public
   */
  Weight?: number | undefined;

  /**
   * <p>The priority of the instance type in the Capacity Reservation Fleet. For more
   * 			information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/crfleet-concepts.html#instance-priority">Instance type
   * 				priority</a> in the <i>Amazon EC2 User Guide</i>.</p>
   * @public
   */
  Priority?: number | undefined;
}

/**
 * @public
 */
export interface CreateCapacityReservationFleetResult {
  /**
   * <p>The ID of the Capacity Reservation Fleet.</p>
   * @public
   */
  CapacityReservationFleetId?: string | undefined;

  /**
   * <p>The status of the Capacity Reservation Fleet.</p>
   * @public
   */
  State?: CapacityReservationFleetState | undefined;

  /**
   * <p>The total number of capacity units for which the Capacity Reservation Fleet reserves
   * 			capacity.</p>
   * @public
   */
  TotalTargetCapacity?: number | undefined;

  /**
   * <p>The requested capacity units that have been successfully reserved.</p>
   * @public
   */
  TotalFulfilledCapacity?: number | undefined;

  /**
   * <p>The instance matching criteria for the Capacity Reservation Fleet.</p>
   * @public
   */
  InstanceMatchCriteria?: FleetInstanceMatchCriteria | undefined;

  /**
   * <p>The allocation strategy used by the Capacity Reservation Fleet.</p>
   * @public
   */
  AllocationStrategy?: string | undefined;

  /**
   * <p>The date and time at which the Capacity Reservation Fleet was created.</p>
   * @public
   */
  CreateTime?: Date | undefined;

  /**
   * <p>The date and time at which the Capacity Reservation Fleet expires.</p>
   * @public
   */
  EndDate?: Date | undefined;

  /**
   * <p>Indicates the tenancy of Capacity Reservation Fleet.</p>
   * @public
   */
  Tenancy?: FleetCapacityReservationTenancy | undefined;

  /**
   * <p>Information about the individual Capacity Reservations in the Capacity Reservation
   * 			Fleet.</p>
   * @public
   */
  FleetCapacityReservations?: FleetCapacityReservation[] | undefined;

  /**
   * <p>The tags assigned to the Capacity Reservation Fleet.</p>
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateCarrierGatewayRequest {
  /**
   * <p>The ID of the VPC to associate with the carrier gateway.</p>
   * @public
   */
  VpcId: string | undefined;

  /**
   * <p>The tags to associate with the carrier gateway.</p>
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
   * <p>Unique, case-sensitive identifier that you provide to ensure the idempotency of the
   *             request. For more information, see <a href="https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html">How to ensure
   *                 idempotency</a>.</p>
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * <p>Describes a carrier gateway.</p>
 * @public
 */
export interface CarrierGateway {
  /**
   * <p>The ID of the carrier gateway.</p>
   * @public
   */
  CarrierGatewayId?: string | undefined;

  /**
   * <p>The ID of the VPC associated with the carrier gateway.</p>
   * @public
   */
  VpcId?: string | undefined;

  /**
   * <p>The state of the carrier gateway.</p>
   * @public
   */
  State?: CarrierGatewayState | undefined;

  /**
   * <p>The Amazon Web Services account ID of the owner of the carrier gateway.</p>
   * @public
   */
  OwnerId?: string | undefined;

  /**
   * <p>The tags assigned to the carrier gateway.</p>
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateCarrierGatewayResult {
  /**
   * <p>Information about the carrier gateway.</p>
   * @public
   */
  CarrierGateway?: CarrierGateway | undefined;
}

/**
 * <p>Describes the Active Directory to be used for client authentication.</p>
 * @public
 */
export interface DirectoryServiceAuthenticationRequest {
  /**
   * <p>The ID of the Active Directory to be used for authentication.</p>
   * @public
   */
  DirectoryId?: string | undefined;
}

/**
 * <p>The IAM SAML identity provider used for federated authentication.</p>
 * @public
 */
export interface FederatedAuthenticationRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the IAM SAML identity provider.</p>
   * @public
   */
  SAMLProviderArn?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the IAM SAML identity provider for the self-service portal.</p>
   * @public
   */
  SelfServiceSAMLProviderArn?: string | undefined;
}

/**
 * <p>Information about the client certificate to be used for authentication.</p>
 * @public
 */
export interface CertificateAuthenticationRequest {
  /**
   * <p>The ARN of the client certificate. The certificate must be signed by a certificate
   * 			authority (CA) and it must be provisioned in Certificate Manager (ACM).</p>
   * @public
   */
  ClientRootCertificateChainArn?: string | undefined;
}

/**
 * <p>Describes the authentication method to be used by a Client VPN endpoint. For more information, see <a href="https://docs.aws.amazon.com/vpn/latest/clientvpn-admin/authentication-authrization.html#client-authentication">Authentication</a>
 * 			in the <i>Client VPN Administrator Guide</i>.</p>
 * @public
 */
export interface ClientVpnAuthenticationRequest {
  /**
   * <p>The type of client authentication to be used.</p>
   * @public
   */
  Type?: ClientVpnAuthenticationType | undefined;

  /**
   * <p>Information about the Active Directory to be used, if applicable. You must provide this information if <b>Type</b> is <code>directory-service-authentication</code>.</p>
   * @public
   */
  ActiveDirectory?: DirectoryServiceAuthenticationRequest | undefined;

  /**
   * <p>Information about the authentication certificates to be used, if applicable. You must provide this information if <b>Type</b> is <code>certificate-authentication</code>.</p>
   * @public
   */
  MutualAuthentication?: CertificateAuthenticationRequest | undefined;

  /**
   * <p>Information about the IAM SAML identity provider to be used, if applicable. You must provide this information if <b>Type</b> is <code>federated-authentication</code>.</p>
   * @public
   */
  FederatedAuthentication?: FederatedAuthenticationRequest | undefined;
}

/**
 * <p>The options for managing connection authorization for new client connections.</p>
 * @public
 */
export interface ClientConnectOptions {
  /**
   * <p>Indicates whether client connect options are enabled. The default is <code>false</code> (not enabled).</p>
   * @public
   */
  Enabled?: boolean | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the Lambda function used for connection authorization.</p>
   * @public
   */
  LambdaFunctionArn?: string | undefined;
}

/**
 * <p>Options for enabling a customizable text banner that will be displayed on
 * 			Amazon Web Services provided clients when a VPN session is established.</p>
 * @public
 */
export interface ClientLoginBannerOptions {
  /**
   * <p>Enable or disable a customizable text banner that will be displayed on
   * 			Amazon Web Services provided clients when a VPN session is established.</p>
   *          <p>Valid values: <code>true | false</code>
   *          </p>
   *          <p>Default value: <code>false</code>
   *          </p>
   * @public
   */
  Enabled?: boolean | undefined;

  /**
   * <p>Customizable text that will be displayed in a banner on Amazon Web Services provided
   * 			clients when a VPN session is established. UTF-8 encoded characters only. Maximum of
   * 			1400 characters.</p>
   * @public
   */
  BannerText?: string | undefined;
}

/**
 * <p>Client Route Enforcement is a feature of Client VPN that helps enforce administrator defined
 * 			routes on devices connected through the VPN. This feature helps improve your security
 * 			posture by ensuring that network traffic originating from a connected client is not
 * 			inadvertently sent outside the VPN tunnel.</p>
 *          <p>Client Route Enforcement works by monitoring the route table of a connected device for
 * 			routing policy changes to the VPN connection. If the feature detects any VPN routing
 * 			policy modifications, it will automatically force an update to the route table,
 * 			reverting it back to the expected route configurations.</p>
 * @public
 */
export interface ClientRouteEnforcementOptions {
  /**
   * <p>Enable or disable Client Route Enforcement. The state can either be <code>true</code>
   * 			(enabled) or <code>false</code> (disabled). The default is <code>false</code>.</p>
   *          <p>Valid values: <code>true | false</code>
   *          </p>
   *          <p>Default value: <code>false</code>
   *          </p>
   * @public
   */
  Enforced?: boolean | undefined;
}

/**
 * <p>Describes the client connection logging options for the Client VPN endpoint.</p>
 * @public
 */
export interface ConnectionLogOptions {
  /**
   * <p>Indicates whether connection logging is enabled.</p>
   * @public
   */
  Enabled?: boolean | undefined;

  /**
   * <p>The name of the CloudWatch Logs log group. Required if connection logging is enabled.</p>
   * @public
   */
  CloudwatchLogGroup?: string | undefined;

  /**
   * <p>The name of the CloudWatch Logs log stream to which the connection data is published.</p>
   * @public
   */
  CloudwatchLogStream?: string | undefined;

  /**
   * <p>Specifies whether to include the authorization policy evaluation context in the connection logs for the Client VPN endpoint.</p>
   * @public
   */
  IncludeAuthorizationPolicyContext?: boolean | undefined;
}

/**
 * <p>Describes a device trust provider to configure for a Client VPN endpoint.</p>
 * @public
 */
export interface ClientVpnTrustProviderRequest {
  /**
   * <p>The type of the device trust provider. Possible values include:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>crowdstrike</code> - CrowdStrike device trust provider.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>jamf</code> - Jamf device trust provider.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>jumpcloud</code> - JumpCloud device trust provider.</p>
   *             </li>
   *          </ul>
   * @public
   */
  TrustProviderType?: ClientVpnDeviceTrustProviderType | undefined;

  /**
   * <p>The tenant ID associated with your device trust provider account.</p>
   * @public
   */
  TenantId?: string | undefined;

  /**
   * <p>The URL of the public signing key that is used to verify the identity token issued by the device trust provider.</p>
   * @public
   */
  PublicSigningKeyUrl?: string | undefined;
}

/**
 * <p>Describes the device posture options for a Client VPN endpoint. Device posture options specify the device trust providers that the endpoint uses to evaluate the security posture of connecting devices.</p>
 * @public
 */
export interface DevicePostureOptions {
  /**
   * <p>The device trust providers to configure for the Client VPN endpoint.</p>
   * @public
   */
  TrustProviders?: ClientVpnTrustProviderRequest[] | undefined;

  /**
   * <p>Indicates whether device posture evaluation is enabled for the Client VPN endpoint. Specify <code>false</code> to disable device posture, which clears the configured device trust providers.</p>
   * @public
   */
  Enabled?: boolean | undefined;
}

/**
 * <p>The Transit Gateway configuration for a Client VPN endpoint.</p>
 * @public
 */
export interface TransitGatewayConfigurationInputStructure {
  /**
   * <p>The ID of the Transit Gateway to associate with the Client VPN endpoint.</p>
   * @public
   */
  TransitGatewayId?: string | undefined;

  /**
   * <p>The Availability Zone names for the Transit Gateway association. You can specify up to the maximum number of Availability Zones supported by the Transit Gateway. You cannot specify both <code>AvailabilityZones</code> and <code>AvailabilityZoneIds</code>.</p>
   * @public
   */
  AvailabilityZones?: string[] | undefined;

  /**
   * <p>The Availability Zone IDs for the Transit Gateway association. You can specify up to the maximum number of Availability Zones supported by the Transit Gateway. You cannot specify both <code>AvailabilityZones</code> and <code>AvailabilityZoneIds</code>.</p>
   * @public
   */
  AvailabilityZoneIds?: string[] | undefined;
}

/**
 * @public
 */
export interface CreateClientVpnEndpointRequest {
  /**
   * <p>The IPv4 address range, in CIDR notation, from which to assign client IP addresses. The address range cannot overlap with the local CIDR of the VPC in which the associated subnet is located, or the routes that you add manually. The address range cannot be changed after the Client VPN endpoint has been created. Client CIDR range must have a size of at least /22 and must not be greater than /12.</p>
   * @public
   */
  ClientCidrBlock?: string | undefined;

  /**
   * <p>The ARN of the server certificate. For more information, see
   * 			the <a href="https://docs.aws.amazon.com/acm/latest/userguide/">Certificate Manager User Guide</a>.</p>
   * @public
   */
  ServerCertificateArn: string | undefined;

  /**
   * <p>Information about the authentication method to be used to authenticate clients.</p>
   * @public
   */
  AuthenticationOptions: ClientVpnAuthenticationRequest[] | undefined;

  /**
   * <p>Information about the client connection logging options.</p>
   *          <p>If you enable client connection logging, data about client connections is sent to a
   * 			Cloudwatch Logs log stream. The following information is logged:</p>
   *          <ul>
   *             <li>
   *                <p>Client connection requests</p>
   *             </li>
   *             <li>
   *                <p>Client connection results (successful and unsuccessful)</p>
   *             </li>
   *             <li>
   *                <p>Reasons for unsuccessful client connection requests</p>
   *             </li>
   *             <li>
   *                <p>Client connection termination time</p>
   *             </li>
   *          </ul>
   * @public
   */
  ConnectionLogOptions: ConnectionLogOptions | undefined;

  /**
   * <p>Information about the DNS servers to be used for DNS resolution. A Client VPN endpoint can
   * 			have up to two DNS servers. If no DNS server is specified, the DNS address configured on the device is used for the DNS server.</p>
   * @public
   */
  DnsServers?: string[] | undefined;

  /**
   * <p>The transport protocol to be used by the VPN session.</p>
   *          <p>Default value: <code>udp</code>
   *          </p>
   * @public
   */
  TransportProtocol?: TransportProtocol | undefined;

  /**
   * <p>The port number to assign to the Client VPN endpoint for TCP and UDP traffic.</p>
   *          <p>Valid Values: <code>443</code> | <code>1194</code>
   *          </p>
   *          <p>Default Value: <code>443</code>
   *          </p>
   * @public
   */
  VpnPort?: number | undefined;

  /**
   * <p>A brief description of the Client VPN endpoint.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>Indicates whether split-tunnel is enabled on the Client VPN endpoint.</p>
   *          <p>By default, split-tunnel on a VPN endpoint is disabled.</p>
   *          <p>For information about split-tunnel VPN endpoints, see <a href="https://docs.aws.amazon.com/vpn/latest/clientvpn-admin/split-tunnel-vpn.html">Split-tunnel Client VPN endpoint</a> in the
   * 			<i>Client VPN Administrator Guide</i>.</p>
   * @public
   */
  SplitTunnel?: boolean | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request, and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>. Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * For more information, see <a href="https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html">Ensuring idempotency</a>.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>The tags to apply to the Client VPN endpoint during creation.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * <p>The IDs of one or more security groups to apply to the target network. You must also specify the ID of the VPC that contains the security groups.</p>
   * @public
   */
  SecurityGroupIds?: string[] | undefined;

  /**
   * <p>The ID of the VPC to associate with the Client VPN endpoint. If no security group IDs are specified in the request, the default security group for the VPC is applied.</p>
   * @public
   */
  VpcId?: string | undefined;

  /**
   * <p>Specify whether to enable the self-service portal for the Client VPN endpoint.</p>
   *          <p>Default Value: <code>enabled</code>
   *          </p>
   * @public
   */
  SelfServicePortal?: SelfServicePortal | undefined;

  /**
   * <p>The options for managing connection authorization for new client connections.</p>
   * @public
   */
  ClientConnectOptions?: ClientConnectOptions | undefined;

  /**
   * <p>The maximum VPN session duration time in hours.</p>
   *          <p>Valid values: <code>8 | 10 | 12 | 24</code>
   *          </p>
   *          <p>Default value: <code>24</code>
   *          </p>
   * @public
   */
  SessionTimeoutHours?: number | undefined;

  /**
   * <p>Options for enabling a customizable text banner that will be displayed on
   * 			Amazon Web Services provided clients when a VPN session is established.</p>
   * @public
   */
  ClientLoginBannerOptions?: ClientLoginBannerOptions | undefined;

  /**
   * <p>Client route enforcement is a feature of the Client VPN service that helps enforce administrator defined routes on devices connected through the VPN. T
   * 		his feature helps improve your security posture by ensuring that network traffic originating from a connected client is not inadvertently sent outside the VPN tunnel.</p>
   *          <p>Client route enforcement works by monitoring the route table of a connected device for routing policy changes to the VPN connection. If the feature detects any VPN routing policy modifications, it will automatically force an update to the route table,
   * 			reverting it back to the expected route configurations.</p>
   * @public
   */
  ClientRouteEnforcementOptions?: ClientRouteEnforcementOptions | undefined;

  /**
   * <p>Indicates whether the client VPN session is disconnected after the maximum timeout specified in <code>SessionTimeoutHours</code> is reached. If <code>true</code>, users are prompted to reconnect client VPN. If <code>false</code>, client VPN attempts to reconnect automatically.
   *                    The default value is <code>true</code>.</p>
   * @public
   */
  DisconnectOnSessionTimeout?: boolean | undefined;

  /**
   * <p>The IP address type for the Client VPN endpoint. Valid values are <code>ipv4</code>
   * 			(default) for IPv4 addressing only, <code>ipv6</code> for IPv6 addressing only, or <code>dual-stack</code> for both IPv4 and IPv6
   * 			addressing. When set to <code>dual-stack,</code> clients can connect to the endpoint
   * 			using either IPv4 or IPv6 addresses..</p>
   * @public
   */
  EndpointIpAddressType?: EndpointIpAddressType | undefined;

  /**
   * <p>The IP address type for traffic within the Client VPN tunnel. Valid values are <code>ipv4</code> (default) for IPv4 traffic only, <code>ipv6</code> for IPv6 addressing only, or <code>dual-stack</code> for both IPv4 and IPv6 traffic. When set to <code>dual-stack</code>, clients can access both IPv4 and IPv6 resources through the VPN .</p>
   * @public
   */
  TrafficIpAddressType?: TrafficIpAddressType | undefined;

  /**
   * <p>The Transit Gateway configuration for the Client VPN endpoint. Use this parameter to associate the endpoint with a Transit Gateway instead of a VPC. You cannot specify both <code>TransitGatewayConfiguration</code> and <code>VpcId</code>/<code>SecurityGroupIds</code>.</p>
   * @public
   */
  TransitGatewayConfiguration?: TransitGatewayConfigurationInputStructure | undefined;

  /**
   * <p>The device posture options for the Client VPN endpoint. Use this parameter to specify the device trust providers that the endpoint uses to evaluate the security posture of connecting devices.</p>
   * @public
   */
  DevicePostureOptions?: DevicePostureOptions | undefined;
}

/**
 * <p>Describes the state of a Client VPN endpoint.</p>
 * @public
 */
export interface ClientVpnEndpointStatus {
  /**
   * <p>The state of the Client VPN endpoint. Possible states include:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>pending-associate</code> - The Client VPN endpoint has been created but no target networks
   * 					have been associated. The Client VPN endpoint cannot accept connections.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>available</code> - The Client VPN endpoint has been created and a target network has been
   * 					associated. The Client VPN endpoint can accept connections.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>deleting</code> - The Client VPN endpoint is being deleted. The Client VPN endpoint cannot accept
   * 					connections.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>deleted</code> - The Client VPN endpoint has been deleted. The Client VPN endpoint cannot accept
   * 					connections.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>pending</code> - The Client VPN endpoint has been created with a Transit Gateway configuration and is waiting for the Transit Gateway attachment to be accepted. The Client VPN endpoint cannot accept connections.</p>
   *             </li>
   *          </ul>
   * @public
   */
  Code?: ClientVpnEndpointStatusCode | undefined;

  /**
   * <p>A message about the status of the Client VPN endpoint.</p>
   * @public
   */
  Message?: string | undefined;
}

/**
 * @public
 */
export interface CreateClientVpnEndpointResult {
  /**
   * <p>The ID of the Client VPN endpoint.</p>
   * @public
   */
  ClientVpnEndpointId?: string | undefined;

  /**
   * <p>The current state of the Client VPN endpoint.</p>
   * @public
   */
  Status?: ClientVpnEndpointStatus | undefined;

  /**
   * <p>The DNS name to be used by clients when establishing their VPN session.</p>
   * @public
   */
  DnsName?: string | undefined;
}

/**
 * @public
 */
export interface CreateClientVpnRouteRequest {
  /**
   * <p>The ID of the Client VPN endpoint to which to add the route.</p>
   * @public
   */
  ClientVpnEndpointId: string | undefined;

  /**
   * <p>The IPv4 address range, in CIDR notation, of the route destination. For example:</p>
   *          <ul>
   *             <li>
   *                <p>To add a route for Internet access, enter <code>0.0.0.0/0</code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>To add a route for a peered VPC, enter the peered VPC's IPv4 CIDR range</p>
   *             </li>
   *             <li>
   *                <p>To add a route for an on-premises network, enter the Amazon Web Services Site-to-Site VPN connection's IPv4 CIDR range</p>
   *             </li>
   *             <li>
   *                <p>To add a route for the local network, enter the client CIDR range</p>
   *             </li>
   *          </ul>
   * @public
   */
  DestinationCidrBlock: string | undefined;

  /**
   * <p>The ID of the subnet through which you want to route traffic. The specified subnet must be
   * 			an existing target network of the Client VPN endpoint.</p>
   *          <p>Alternatively, if you're adding a route for the local network, specify <code>local</code>.</p>
   *          <p>This parameter is required for VPC-based Client VPN endpoints. For Transit Gateway-based endpoints, this parameter is not required.</p>
   * @public
   */
  TargetVpcSubnetId?: string | undefined;

  /**
   * <p>A brief description of the route.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * For more information, see <a href="https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html">Ensuring idempotency</a>.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request, and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>. Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * <p>Describes the state of a Client VPN endpoint route.</p>
 * @public
 */
export interface ClientVpnRouteStatus {
  /**
   * <p>The state of the Client VPN endpoint route.</p>
   * @public
   */
  Code?: ClientVpnRouteStatusCode | undefined;

  /**
   * <p>A message about the status of the Client VPN endpoint route, if applicable.</p>
   * @public
   */
  Message?: string | undefined;
}

/**
 * @public
 */
export interface CreateClientVpnRouteResult {
  /**
   * <p>The current state of the route.</p>
   * @public
   */
  Status?: ClientVpnRouteStatus | undefined;
}

/**
 * @public
 */
export interface CreateCoipCidrRequest {
  /**
   * <p>
   *       A customer-owned IP address range to create.
   *       </p>
   * @public
   */
  Cidr: string | undefined;

  /**
   * <p>
   *          The ID of the address pool.
   *       </p>
   * @public
   */
  CoipPoolId: string | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request,
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * <p>
 *       Information about a customer-owned IP address range.
 *       </p>
 * @public
 */
export interface CoipCidr {
  /**
   * <p>
   *       An address range in a customer-owned IP address space.
   *       </p>
   * @public
   */
  Cidr?: string | undefined;

  /**
   * <p>
   *          The ID of the address pool.
   *       </p>
   * @public
   */
  CoipPoolId?: string | undefined;

  /**
   * <p>
   *       The ID of the local gateway route table.
   *       </p>
   * @public
   */
  LocalGatewayRouteTableId?: string | undefined;
}

/**
 * @public
 */
export interface CreateCoipCidrResult {
  /**
   * <p>
   *          Information about a range of customer-owned IP addresses.
   *       </p>
   * @public
   */
  CoipCidr?: CoipCidr | undefined;
}

/**
 * @public
 */
export interface CreateCoipPoolRequest {
  /**
   * <p>
   *       The ID of the local gateway route table.
   *       </p>
   * @public
   */
  LocalGatewayRouteTableId: string | undefined;

  /**
   * <p>
   *       The tags to assign to the CoIP address pool.
   *       </p>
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
 * <p>Describes a customer-owned address pool.</p>
 * @public
 */
export interface CoipPool {
  /**
   * <p>The ID of the address pool.</p>
   * @public
   */
  PoolId?: string | undefined;

  /**
   * <p>The address ranges of the address pool.</p>
   * @public
   */
  PoolCidrs?: string[] | undefined;

  /**
   * <p>The ID of the local gateway route table.</p>
   * @public
   */
  LocalGatewayRouteTableId?: string | undefined;

  /**
   * <p>The tags.</p>
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * <p>The ARN of the address pool.</p>
   * @public
   */
  PoolArn?: string | undefined;
}

/**
 * @public
 */
export interface CreateCoipPoolResult {
  /**
   * <p>Information about the CoIP address pool.</p>
   * @public
   */
  CoipPool?: CoipPool | undefined;
}

/**
 * <p>Contains the parameters for CreateCustomerGateway.</p>
 * @public
 */
export interface CreateCustomerGatewayRequest {
  /**
   * <p>For customer gateway devices that support BGP, specify the device's ASN. You must specify either <code>BgpAsn</code> or <code>BgpAsnExtended</code> when creating the customer gateway. If the ASN is larger than <code>2,147,483,647</code>, you must use <code>BgpAsnExtended</code>.</p>
   *          <p>Default: 65000</p>
   *          <p>Valid values: <code>1</code> to <code>2,147,483,647</code>
   *          </p>
   * @public
   */
  BgpAsn?: number | undefined;

  /**
   * <p>
   *             <i>This member has been deprecated.</i> The Internet-routable IP address for the customer gateway's outside interface. The
   *             address must be static.</p>
   * @public
   */
  PublicIp?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) for the customer gateway certificate.</p>
   * @public
   */
  CertificateArn?: string | undefined;

  /**
   * <p>The type of VPN connection that this customer gateway supports
   *             (<code>ipsec.1</code>).</p>
   * @public
   */
  Type: GatewayType | undefined;

  /**
   * <p>The tags to apply to the customer gateway.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * <p>A name for the customer gateway device.</p>
   *          <p>Length Constraints: Up to 255 characters.</p>
   * @public
   */
  DeviceName?: string | undefined;

  /**
   * <p>The IP address for the customer gateway device's outside interface. The address must be
   *             static. If <code>OutsideIpAddressType</code> in your VPN connection options is set to
   *                 <code>PrivateIpv4</code>, you can use an RFC6598 or RFC1918 private IPv4 address. If
   *                 <code>OutsideIpAddressType</code> is set to <code>Ipv6</code>, you can use an IPv6 address. </p>
   * @public
   */
  IpAddress?: string | undefined;

  /**
   * <p>For customer gateway devices that support BGP, specify the device's ASN. You must specify either <code>BgpAsn</code> or <code>BgpAsnExtended</code> when creating the customer gateway. If the ASN is larger than <code>2,147,483,647</code>, you must use <code>BgpAsnExtended</code>.</p>
   *          <p>Valid values: <code>2,147,483,648</code> to <code>4,294,967,295</code>
   *          </p>
   * @public
   */
  BgpAsnExtended?: number | undefined;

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
 * <p>Describes a customer gateway.</p>
 * @public
 */
export interface CustomerGateway {
  /**
   * <p>The Amazon Resource Name (ARN) for the customer gateway certificate.</p>
   * @public
   */
  CertificateArn?: string | undefined;

  /**
   * <p>The name of customer gateway device.</p>
   * @public
   */
  DeviceName?: string | undefined;

  /**
   * <p>Any tags assigned to the customer gateway.</p>
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * <p>The customer gateway device's Border Gateway Protocol (BGP) Autonomous System Number
   *             (ASN).</p>
   *          <p>Valid values: <code>2,147,483,648</code> to <code>4,294,967,295</code>
   *          </p>
   * @public
   */
  BgpAsnExtended?: string | undefined;

  /**
   * <p>The ID of the customer gateway.</p>
   * @public
   */
  CustomerGatewayId?: string | undefined;

  /**
   * <p>The current state of the customer gateway (<code>pending | available | deleting |
   *                 deleted</code>).</p>
   * @public
   */
  State?: string | undefined;

  /**
   * <p>The type of VPN connection the customer gateway supports
   *             (<code>ipsec.1</code>).</p>
   * @public
   */
  Type?: string | undefined;

  /**
   * <p>
   *             The IP address for the customer gateway device's outside interface. The address must be static. If <code>OutsideIpAddressType</code> in your VPN connection options is set to <code>PrivateIpv4</code>, you can use an RFC6598 or RFC1918 private IPv4 address. If
   *             <code>OutsideIpAddressType</code> is set to <code>PublicIpv4</code>, you can use a public IPv4 address. If <code>OutsideIpAddressType</code> is set to <code>Ipv6</code>, you can use a public IPv6 address.
   *         </p>
   * @public
   */
  IpAddress?: string | undefined;

  /**
   * <p>The customer gateway device's Border Gateway Protocol (BGP) Autonomous System Number
   *             (ASN).</p>
   *          <p>Valid values: <code>1</code> to <code>2,147,483,647</code>
   *          </p>
   * @public
   */
  BgpAsn?: string | undefined;
}

/**
 * <p>Contains the output of CreateCustomerGateway.</p>
 * @public
 */
export interface CreateCustomerGatewayResult {
  /**
   * <p>Information about the customer gateway.</p>
   * @public
   */
  CustomerGateway?: CustomerGateway | undefined;
}

/**
 * @public
 */
export interface CreateDefaultSubnetRequest {
  /**
   * <p>The Availability Zone in which to create the default subnet.</p>
   *          <p>Either <code>AvailabilityZone</code> or <code>AvailabilityZoneId</code> must be specified,
   *             but not both.</p>
   * @public
   */
  AvailabilityZone?: string | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request,
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>Indicates whether to create an IPv6 only subnet. If you already have a default subnet
   *             for this Availability Zone, you must delete it before you can create an IPv6 only subnet.</p>
   * @public
   */
  Ipv6Native?: boolean | undefined;

  /**
   * <p>The ID of the Availability Zone.</p>
   *          <p>Either <code>AvailabilityZone</code> or <code>AvailabilityZoneId</code> must be specified,
   *             but not both.</p>
   * @public
   */
  AvailabilityZoneId?: string | undefined;
}

/**
 * <p>The state of VPC Block Public Access (BPA).</p>
 * @public
 */
export interface BlockPublicAccessStates {
  /**
   * <p>The mode of VPC BPA.</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>off</code>: VPC BPA is not enabled and traffic is allowed to and from internet gateways and egress-only internet gateways in this Region.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>block-bidirectional</code>: Block all traffic to and from internet gateways and egress-only internet gateways in this Region (except for excluded VPCs and subnets).</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>block-ingress</code>: Block all internet traffic to the VPCs in this Region (except for VPCs or subnets which are excluded). Only traffic to and from NAT gateways and egress-only internet gateways is allowed because these gateways only allow outbound connections to be established.</p>
   *             </li>
   *          </ul>
   * @public
   */
  InternetGatewayBlockMode?: BlockPublicAccessMode | undefined;
}

/**
 * <p>Describes the options for instance hostnames.</p>
 * @public
 */
export interface PrivateDnsNameOptionsOnLaunch {
  /**
   * <p>The type of hostname for EC2 instances. For IPv4 only subnets, an instance DNS name
   *             must be based on the instance IPv4 address. For IPv6 only subnets, an instance DNS name
   *             must be based on the instance ID. For dual-stack subnets, you can specify whether DNS
   *             names use the instance IPv4 address or the instance ID.</p>
   * @public
   */
  HostnameType?: HostnameType | undefined;

  /**
   * <p>Indicates whether to respond to DNS queries for instance hostnames with DNS A
   *             records.</p>
   * @public
   */
  EnableResourceNameDnsARecord?: boolean | undefined;

  /**
   * <p>Indicates whether to respond to DNS queries for instance hostname with DNS AAAA
   *             records.</p>
   * @public
   */
  EnableResourceNameDnsAAAARecord?: boolean | undefined;
}

/**
 * <p>Describes a subnet.</p>
 * @public
 */
export interface Subnet {
  /**
   * <p>The AZ ID of the subnet.</p>
   * @public
   */
  AvailabilityZoneId?: string | undefined;

  /**
   * <p>
   *             Indicates the device position for local network interfaces in this subnet. For example,
   *             <code>1</code> indicates local network interfaces in this subnet are the secondary
   *             network interface (eth1).
   *         </p>
   * @public
   */
  EnableLniAtDeviceIndex?: number | undefined;

  /**
   * <p>Indicates whether a network interface created in this subnet (including a network
   *             interface created by <a>RunInstances</a>) receives a customer-owned IPv4 address.</p>
   * @public
   */
  MapCustomerOwnedIpOnLaunch?: boolean | undefined;

  /**
   * <p>The customer-owned IPv4 address pool associated with the subnet.</p>
   * @public
   */
  CustomerOwnedIpv4Pool?: string | undefined;

  /**
   * <p>The ID of the Amazon Web Services account that owns the subnet.</p>
   * @public
   */
  OwnerId?: string | undefined;

  /**
   * <p>Indicates whether a network interface created in this subnet (including a network
   *             interface created by <a>RunInstances</a>) receives an IPv6 address.</p>
   * @public
   */
  AssignIpv6AddressOnCreation?: boolean | undefined;

  /**
   * <p>Information about the IPv6 CIDR blocks associated with the subnet.</p>
   * @public
   */
  Ipv6CidrBlockAssociationSet?: SubnetIpv6CidrBlockAssociation[] | undefined;

  /**
   * <p>Any tags assigned to the subnet.</p>
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the subnet.</p>
   * @public
   */
  SubnetArn?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the Outpost.</p>
   * @public
   */
  OutpostArn?: string | undefined;

  /**
   * <p>Indicates whether DNS queries made to the Amazon-provided DNS Resolver in this subnet
   *             should return synthetic IPv6 addresses for IPv4-only destinations.</p>
   * @public
   */
  EnableDns64?: boolean | undefined;

  /**
   * <p>Indicates whether this is an IPv6 only subnet.</p>
   * @public
   */
  Ipv6Native?: boolean | undefined;

  /**
   * <p>The type of hostnames to assign to instances in the subnet at launch. An instance hostname
   *             is based on the IPv4 address or ID of the instance.</p>
   * @public
   */
  PrivateDnsNameOptionsOnLaunch?: PrivateDnsNameOptionsOnLaunch | undefined;

  /**
   * <p>The state of VPC Block Public Access (BPA).</p>
   * @public
   */
  BlockPublicAccessStates?: BlockPublicAccessStates | undefined;

  /**
   * <p>Indicates if this is a subnet used with Amazon Elastic VMware Service (EVS).
   *             Possible values are <code>Elastic VMware Service</code> or no value. For more
   *             information about Amazon EVS, see <a href="https://docs.aws.amazon.com/evs/latest/APIReference/Welcome.html">
   *                <i>Amazon Elastic VMware Service
   *                     API Reference</i>
   *             </a>.</p>
   * @public
   */
  Type?: string | undefined;

  /**
   * <p>The internet connectivity treatment that the Automated Internet Firewall applies to the subnet. The response includes this value only if the subnet is in a VPC that has a firewall. Possible values:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>az-unsupported</code>: The firewall doesn't support the subnet's Availability Zone, so it doesn't inspect traffic for the subnet.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>bidirectional</code>: Provides bidirectional internet connectivity to every network interface that has a public IP association. Any network interface without a public IP cannot communicate with the internet unless a NAT device is explicitly inserted in the path. All inbound and outbound traffic is inspected against your firewall rules.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>exclude</code>: The firewall doesn't inspect traffic for the subnet. The subnet bypasses the firewall, and its traffic passes directly through the internet gateway.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>flexible</code>: Sets the connectivity for each network interface in the subnet based on whether it is associated with a public IP address. A network interface with a public IP address gets bidirectional internet connectivity. A network interface without a public IP address gets outbound-only connectivity. All traffic is inspected against your firewall rules.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>outbound-only</code>: Provides egress-only connectivity for all network interfaces in the subnet. All outbound traffic and inbound responses are inspected against your firewall rules. Unsolicited inbound connections are dropped. For IPv4 traffic, the firewall performs NAT.</p>
   *             </li>
   *          </ul>
   * @public
   */
  NetworkFirewallConnectivityType?: NetworkFirewallConnectivityType | undefined;

  /**
   * <p>The ID of the subnet.</p>
   * @public
   */
  SubnetId?: string | undefined;

  /**
   * <p>The current state of the subnet.</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>failed</code>: The underlying infrastructure to support the subnet failed to provision
   *                     as expected.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>failed-insufficient-capacity</code>: The underlying infrastructure to support the subnet
   *                     failed to provision due to a shortage of EC2 instance capacity.</p>
   *             </li>
   *          </ul>
   * @public
   */
  State?: SubnetState | undefined;

  /**
   * <p>The ID of the VPC the subnet is in.</p>
   * @public
   */
  VpcId?: string | undefined;

  /**
   * <p>The IPv4 CIDR block assigned to the subnet.</p>
   * @public
   */
  CidrBlock?: string | undefined;

  /**
   * <p>The number of unused private IPv4 addresses in the subnet. The IPv4 addresses for any
   * 			stopped instances are considered unavailable.</p>
   * @public
   */
  AvailableIpAddressCount?: number | undefined;

  /**
   * <p>The Availability Zone of the subnet.</p>
   * @public
   */
  AvailabilityZone?: string | undefined;

  /**
   * <p>Indicates whether this is the default subnet for the Availability Zone.</p>
   * @public
   */
  DefaultForAz?: boolean | undefined;

  /**
   * <p>Indicates whether instances launched in this subnet receive a public IPv4 address.</p>
   *          <p>Amazon Web Services charges for all public IPv4 addresses, including public IPv4 addresses
   * associated with running instances and Elastic IP addresses. For more information, see the <i>Public IPv4 Address</i> tab on the <a href="http://aws.amazon.com/vpc/pricing/">Amazon VPC pricing page</a>.</p>
   * @public
   */
  MapPublicIpOnLaunch?: boolean | undefined;
}

/**
 * @public
 */
export interface CreateDefaultSubnetResult {
  /**
   * <p>Information about the subnet.</p>
   * @public
   */
  Subnet?: Subnet | undefined;
}

/**
 * @public
 */
export interface CreateDefaultVpcRequest {
  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request,
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * <p>Describes an exclusion configuration for VPC Encryption Control.</p>
 *          <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/vpc-encryption-controls.html">Enforce VPC encryption in transit</a> in the <i>Amazon VPC User Guide</i>.</p>
 * @public
 */
export interface VpcEncryptionControlExclusion {
  /**
   * <p>The current state of the exclusion configuration.</p>
   * @public
   */
  State?: VpcEncryptionControlExclusionState | undefined;

  /**
   * <p>A message providing additional information about the exclusion state.</p>
   * @public
   */
  StateMessage?: string | undefined;
}

/**
 * <p>Describes the exclusion configurations for various resource types in VPC Encryption Control.</p>
 *          <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/vpc-encryption-controls.html">Enforce VPC encryption in transit</a> in the <i>Amazon VPC User Guide</i>.</p>
 * @public
 */
export interface VpcEncryptionControlExclusions {
  /**
   * <p>The exclusion configuration for internet gateway traffic.</p>
   * @public
   */
  InternetGateway?: VpcEncryptionControlExclusion | undefined;

  /**
   * <p>The exclusion configuration for egress-only internet gateway traffic.</p>
   * @public
   */
  EgressOnlyInternetGateway?: VpcEncryptionControlExclusion | undefined;

  /**
   * <p>The exclusion configuration for NAT gateway traffic.</p>
   * @public
   */
  NatGateway?: VpcEncryptionControlExclusion | undefined;

  /**
   * <p>The exclusion configuration for virtual private gateway traffic.</p>
   * @public
   */
  VirtualPrivateGateway?: VpcEncryptionControlExclusion | undefined;

  /**
   * <p>The exclusion configuration for VPC peering connection traffic.</p>
   * @public
   */
  VpcPeering?: VpcEncryptionControlExclusion | undefined;

  /**
   * <p>The exclusion configuration for Lambda function traffic.</p>
   * @public
   */
  Lambda?: VpcEncryptionControlExclusion | undefined;

  /**
   * <p>The exclusion configuration for VPC Lattice traffic.</p>
   * @public
   */
  VpcLattice?: VpcEncryptionControlExclusion | undefined;

  /**
   * <p>The exclusion configuration for Elastic File System traffic.</p>
   * @public
   */
  ElasticFileSystem?: VpcEncryptionControlExclusion | undefined;

  /**
   * <p>The exclusion configuration for Amazon Web Services Global Accelerator traffic.</p>
   * @public
   */
  GlobalAccelerator?: VpcEncryptionControlExclusion | undefined;

  /**
   * <p>The exclusion configuration for Amazon API Gateway V2 traffic.</p>
   * @public
   */
  ApiGatewayV2?: VpcEncryptionControlExclusion | undefined;
}

/**
 * <p>Describes the configuration and state of VPC encryption controls.</p>
 *          <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/vpc-encryption-controls.html">Enforce VPC encryption in transit</a> in the <i>Amazon VPC User Guide</i>.</p>
 * @public
 */
export interface VpcEncryptionControl {
  /**
   * <p>The ID of the VPC associated with the encryption control configuration.</p>
   * @public
   */
  VpcId?: string | undefined;

  /**
   * <p>The ID of the VPC Encryption Control configuration.</p>
   * @public
   */
  VpcEncryptionControlId?: string | undefined;

  /**
   * <p>The encryption mode for the VPC Encryption Control configuration.</p>
   * @public
   */
  Mode?: VpcEncryptionControlMode | undefined;

  /**
   * <p>The current state of the VPC Encryption Control configuration.</p>
   * @public
   */
  State?: VpcEncryptionControlState | undefined;

  /**
   * <p>A message providing additional information about the encryption control state.</p>
   * @public
   */
  StateMessage?: string | undefined;

  /**
   * <p>Information about resource exclusions for the VPC Encryption Control configuration.</p>
   * @public
   */
  ResourceExclusions?: VpcEncryptionControlExclusions | undefined;

  /**
   * <p>The tags assigned to the VPC Encryption Control configuration.</p>
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * <p>Describes an Automated Internet Firewall that inspects traffic between a VPC and its internet gateway or egress-only internet gateway.</p>
 * @public
 */
export interface NetworkFirewallAssociation {
  /**
   * <p>The Amazon Resource Name (ARN) of the firewall.</p>
   * @public
   */
  FirewallArn?: string | undefined;

  /**
   * <p>The status of the firewall for the VPC. Possible values:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>active</code>: The firewall inspects traffic for the VPC.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>disabling</code>: Amazon Web Services is removing the firewall from the VPC.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>pending</code>: Amazon Web Services is setting up the firewall for the VPC. The firewall might not inspect traffic yet.</p>
   *             </li>
   *          </ul>
   * @public
   */
  FirewallOnboardingStatus?: FirewallOnboardingStatus | undefined;

  /**
   * <p>The mode of the firewall. Possible values:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>enforce</code>: The firewall applies its policy to traffic.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>monitor</code>: The firewall logs traffic that its policy would act on, but doesn't block it.</p>
   *             </li>
   *          </ul>
   * @public
   */
  FirewallMode?: FirewallMode | undefined;
}

/**
 * <p>Describes a VPC.</p>
 * @public
 */
export interface Vpc {
  /**
   * <p>The ID of the Amazon Web Services account that owns the VPC.</p>
   * @public
   */
  OwnerId?: string | undefined;

  /**
   * <p>The allowed tenancy of instances launched into the VPC.</p>
   * @public
   */
  InstanceTenancy?: Tenancy | undefined;

  /**
   * <p>Information about the IPv6 CIDR blocks associated with the VPC.</p>
   * @public
   */
  Ipv6CidrBlockAssociationSet?: VpcIpv6CidrBlockAssociation[] | undefined;

  /**
   * <p>Information about the IPv4 CIDR blocks associated with the VPC.</p>
   * @public
   */
  CidrBlockAssociationSet?: VpcCidrBlockAssociation[] | undefined;

  /**
   * <p>Indicates whether the VPC is the default VPC.</p>
   * @public
   */
  IsDefault?: boolean | undefined;

  /**
   * <p>Describes the configuration and state of VPC encryption controls.</p>
   *          <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/vpc-encryption-controls.html">Enforce VPC encryption in transit</a> in the <i>Amazon VPC User Guide</i>.</p>
   * @public
   */
  EncryptionControl?: VpcEncryptionControl | undefined;

  /**
   * <p>Any tags assigned to the VPC.</p>
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * <p>The state of VPC Block Public Access (BPA).</p>
   * @public
   */
  BlockPublicAccessStates?: BlockPublicAccessStates | undefined;

  /**
   * <p>Information about the firewall associations for the VPC. Automated Internet Firewall, a feature of Amazon Virtual Private Cloud (Amazon VPC), inspects traffic between the VPC and its internet gateway or egress-only internet gateway. This list is empty if the VPC doesn't have a firewall.</p>
   * @public
   */
  NetworkFirewallAssociations?: NetworkFirewallAssociation[] | undefined;

  /**
   * <p>The ID of the VPC.</p>
   * @public
   */
  VpcId?: string | undefined;

  /**
   * <p>The current state of the VPC.</p>
   * @public
   */
  State?: VpcState | undefined;

  /**
   * <p>The primary IPv4 CIDR block for the VPC.</p>
   * @public
   */
  CidrBlock?: string | undefined;

  /**
   * <p>The ID of the set of DHCP options you've associated with the VPC.</p>
   * @public
   */
  DhcpOptionsId?: string | undefined;
}

/**
 * @public
 */
export interface CreateDefaultVpcResult {
  /**
   * <p>Information about the VPC.</p>
   * @public
   */
  Vpc?: Vpc | undefined;
}

/**
 * @public
 */
export interface CreateDelegateMacVolumeOwnershipTaskRequest {
  /**
   * <p>Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html">Ensuring Idempotency</a>.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request, and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>. Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>The ID of the Amazon EC2 Mac instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>Specifies the following credentials:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <b>Internal disk administrative user</b>
   *                </p>
   *                <ul>
   *                   <li>
   *                      <p>
   *                         <b>Username</b> - Only the default administrative user
   *                      (<code>aws-managed-user</code>) is supported and it is used by default. You can't
   *                      specify a different administrative user.</p>
   *                   </li>
   *                   <li>
   *                      <p>
   *                         <b>Password</b> - If you did not change the default
   *                      password for <code>aws-managed-user</code>, specify the default password, which is
   *                      <i>blank</i>. Otherwise, specify your password.</p>
   *                   </li>
   *                </ul>
   *             </li>
   *             <li>
   *                <p>
   *                   <b>Amazon EBS root volume administrative user</b>
   *                </p>
   *                <ul>
   *                   <li>
   *                      <p>
   *                         <b>Username</b> - If you did not change the default
   *                      administrative user, specify <code>ec2-user</code>. Otherwise, specify the username
   *                      for your administrative user.</p>
   *                   </li>
   *                   <li>
   *                      <p>
   *                         <b>Password</b> - Specify the password for the
   *                      administrative user.</p>
   *                   </li>
   *                </ul>
   *             </li>
   *          </ul>
   *          <p>The credentials must be specified in the following JSON format:</p>
   *          <p>
   *             <code>\{
   *   "internalDiskPassword":"<i>internal-disk-admin_password</i>",
   *   "rootVolumeUsername":"<i>root-volume-admin_username</i>",
   *   "rootVolumepassword":"<i>root-volume-admin_password</i>"
   * \}</code>
   *          </p>
   * @public
   */
  MacCredentials: string | undefined;

  /**
   * <p>The tags to assign to the volume ownership delegation task.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;
}

/**
 * <p>Describes the configuration for a System Integrity Protection (SIP) modification task.</p>
 * @public
 */
export interface MacSystemIntegrityProtectionConfiguration {
  /**
   * <p>Indicates whether Apple Internal was enabled or disabled by the task.</p>
   * @public
   */
  AppleInternal?: MacSystemIntegrityProtectionSettingStatus | undefined;

  /**
   * <p>Indicates whether Base System was enabled or disabled by the task.</p>
   * @public
   */
  BaseSystem?: MacSystemIntegrityProtectionSettingStatus | undefined;

  /**
   * <p>Indicates whether Debugging Restrictions was enabled or disabled by the task.</p>
   * @public
   */
  DebuggingRestrictions?: MacSystemIntegrityProtectionSettingStatus | undefined;

  /**
   * <p>Indicates whether Dtrace Restrictions was enabled or disabled by the task.</p>
   * @public
   */
  DTraceRestrictions?: MacSystemIntegrityProtectionSettingStatus | undefined;

  /**
   * <p>Indicates whether Filesystem Protections was enabled or disabled by the task.</p>
   * @public
   */
  FilesystemProtections?: MacSystemIntegrityProtectionSettingStatus | undefined;

  /**
   * <p>Indicates whether Kext Signing was enabled or disabled by the task.</p>
   * @public
   */
  KextSigning?: MacSystemIntegrityProtectionSettingStatus | undefined;

  /**
   * <p>Indicates whether NVRAM Protections was enabled or disabled by the task.</p>
   * @public
   */
  NvramProtections?: MacSystemIntegrityProtectionSettingStatus | undefined;

  /**
   * <p>Indicates SIP was enabled or disabled by the task.</p>
   * @public
   */
  Status?: MacSystemIntegrityProtectionSettingStatus | undefined;
}

/**
 * <p>Information about a System Integrity Protection (SIP) modification task or volume
 *          ownership delegation task for an Amazon EC2 Mac instance.</p>
 * @public
 */
export interface MacModificationTask {
  /**
   * <p>The ID of the Amazon EC2 Mac instance.</p>
   * @public
   */
  InstanceId?: string | undefined;

  /**
   * <p>The ID of task.</p>
   * @public
   */
  MacModificationTaskId?: string | undefined;

  /**
   * <p>[SIP modification tasks only] Information about the SIP
   *          configuration.</p>
   * @public
   */
  MacSystemIntegrityProtectionConfig?: MacSystemIntegrityProtectionConfiguration | undefined;

  /**
   * <p>The date and time the task was created, in the UTC timezone
   *          (<code>YYYY-MM-DDThh:mm:ss.sssZ</code>).</p>
   * @public
   */
  StartTime?: Date | undefined;

  /**
   * <p>The tags assigned to the task.</p>
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * <p>The state of the task.</p>
   * @public
   */
  TaskState?: MacModificationTaskState | undefined;

  /**
   * <p>The type of task.</p>
   * @public
   */
  TaskType?: MacModificationTaskType | undefined;
}

/**
 * @public
 */
export interface CreateDelegateMacVolumeOwnershipTaskResult {
  /**
   * <p>Information about the volume ownership delegation task.</p>
   * @public
   */
  MacModificationTask?: MacModificationTask | undefined;
}

/**
 * <p>Describes a DHCP configuration option.</p>
 * @public
 */
export interface NewDhcpConfiguration {
  /**
   * <p>The name of a DHCP option.</p>
   * @public
   */
  Key?: string | undefined;

  /**
   * <p>The values for the DHCP option.</p>
   * @public
   */
  Values?: string[] | undefined;
}

/**
 * @public
 */
export interface CreateDhcpOptionsRequest {
  /**
   * <p>A DHCP configuration option.</p>
   * @public
   */
  DhcpConfigurations: NewDhcpConfiguration[] | undefined;

  /**
   * <p>The tags to assign to the DHCP option.</p>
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
 * <p>Describes a value for a resource attribute that is a String.</p>
 * @public
 */
export interface AttributeValue {
  /**
   * <p>The attribute value. The value is case-sensitive.</p>
   * @public
   */
  Value?: string | undefined;
}

/**
 * <p>Describes a DHCP configuration option.</p>
 * @public
 */
export interface DhcpConfiguration {
  /**
   * <p>The name of a DHCP option.</p>
   * @public
   */
  Key?: string | undefined;

  /**
   * <p>The values for the DHCP option.</p>
   * @public
   */
  Values?: AttributeValue[] | undefined;
}

/**
 * <p>The set of DHCP options.</p>
 * @public
 */
export interface DhcpOptions {
  /**
   * <p>The ID of the Amazon Web Services account that owns the DHCP options set.</p>
   * @public
   */
  OwnerId?: string | undefined;

  /**
   * <p>Any tags assigned to the DHCP options set.</p>
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * <p>The ID of the set of DHCP options.</p>
   * @public
   */
  DhcpOptionsId?: string | undefined;

  /**
   * <p>The DHCP options in the set.</p>
   * @public
   */
  DhcpConfigurations?: DhcpConfiguration[] | undefined;
}

/**
 * @public
 */
export interface CreateDhcpOptionsResult {
  /**
   * <p>A set of DHCP options.</p>
   * @public
   */
  DhcpOptions?: DhcpOptions | undefined;
}

/**
 * @public
 */
export interface CreateEgressOnlyInternetGatewayRequest {
  /**
   * <p>Unique, case-sensitive identifier that you provide to ensure the idempotency of the
   * 			request. For more information, see <a href="https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html">Ensuring idempotency</a>.</p>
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
   * <p>The ID of the VPC for which to create the egress-only internet gateway.</p>
   * @public
   */
  VpcId: string | undefined;

  /**
   * <p>The tags to assign to the egress-only internet gateway.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;
}

/**
 * <p>Describes the attachment of a VPC to an internet gateway or an egress-only internet gateway.</p>
 * @public
 */
export interface InternetGatewayAttachment {
  /**
   * <p>The current state of the attachment. For an internet gateway, the state is
   * 				<code>available</code> when attached to a VPC; otherwise, this value is not
   * 			returned.</p>
   * @public
   */
  State?: AttachmentStatus | undefined;

  /**
   * <p>The ID of the VPC.</p>
   * @public
   */
  VpcId?: string | undefined;
}

/**
 * <p>Describes an egress-only internet gateway.</p>
 * @public
 */
export interface EgressOnlyInternetGateway {
  /**
   * <p>Information about the attachment of the egress-only internet gateway.</p>
   * @public
   */
  Attachments?: InternetGatewayAttachment[] | undefined;

  /**
   * <p>The ID of the egress-only internet gateway.</p>
   * @public
   */
  EgressOnlyInternetGatewayId?: string | undefined;

  /**
   * <p>The tags assigned to the egress-only internet gateway.</p>
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateEgressOnlyInternetGatewayResult {
  /**
   * <p>Unique, case-sensitive identifier that you provide to ensure the idempotency of the
   * 			request.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>Information about the egress-only internet gateway.</p>
   * @public
   */
  EgressOnlyInternetGateway?: EgressOnlyInternetGateway | undefined;
}

/**
 * <p>The Amazon EC2 launch template that can be used by
 *          an EC2 Fleet to configure Amazon EC2 instances. You must specify either the ID or name of the launch template in the request, but not both.</p>
 *          <p>For information about launch templates, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-launch-templates.html">Launch
 *             an instance from a launch template</a> in the
 *          <i>Amazon EC2 User Guide</i>.</p>
 * @public
 */
export interface FleetLaunchTemplateSpecificationRequest {
  /**
   * <p>The ID of the launch template.</p>
   *          <p>You must specify the <code>LaunchTemplateId</code> or the <code>LaunchTemplateName</code>, but not both.</p>
   * @public
   */
  LaunchTemplateId?: string | undefined;

  /**
   * <p>The name of the launch template.</p>
   *          <p>You must specify the <code>LaunchTemplateName</code> or the <code>LaunchTemplateId</code>, but not both.</p>
   * @public
   */
  LaunchTemplateName?: string | undefined;

  /**
   * <p>The launch template version number, <code>$Latest</code>, or <code>$Default</code>. You must specify a value, otherwise the request fails.</p>
   *          <p>If the value is <code>$Latest</code>, Amazon EC2 uses the latest version of the launch template.</p>
   *          <p>If the value is <code>$Default</code>, Amazon EC2 uses the default version of the launch template.</p>
   * @public
   */
  Version?: string | undefined;

  /**
   * <p>The base64-encoded user data for instances launched by the fleet. User data is limited
   *          to 16 KB, in raw form, before it is base64-encoded.</p>
   *          <p>Supported only for fleets of type <code>instant</code>.</p>
   * @public
   */
  LaunchTemplateSpecificationUserData?: string | undefined;
}

/**
 * <p>Describes a block device for an EBS volume.</p>
 * @public
 */
export interface FleetEbsBlockDeviceRequest {
  /**
   * <p>Indicates whether the encryption state of an EBS volume is changed while being restored
   *          from a backing snapshot. The effect of setting the encryption state to <code>true</code>
   *          depends on the volume origin (new or from a snapshot), starting encryption state,
   *          ownership, and whether encryption by default is enabled. For more information, see <a href="https://docs.aws.amazon.com/ebs/latest/userguide/ebs-encryption.html">Amazon EBS
   *             encryption</a> in the <i>Amazon EBS User Guide</i>.</p>
   *          <p>In no case can you remove encryption from an encrypted volume.</p>
   *          <p>Encrypted volumes can only be attached to instances that support Amazon EBS encryption. For
   *          more information, see <a href="https://docs.aws.amazon.com/ebs/latest/userguide/ebs-encryption-requirements.html#ebs-encryption_supported_instances">Supported instance types</a>.</p>
   *          <p>This parameter is not returned by <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeImageAttribute">DescribeImageAttribute</a>.</p>
   *          <p>For <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateImage">CreateImage</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RegisterImage">RegisterImage</a>, whether you
   *          can include this parameter, and the allowed values differ depending on the type of block
   *          device mapping you are creating.</p>
   *          <ul>
   *             <li>
   *                <p>If you are creating a block device mapping for a <b>new (empty)
   *                   volume</b>, you can include this parameter, and specify either
   *                   <code>true</code> for an encrypted volume, or <code>false</code> for an
   *                unencrypted volume. If you omit this parameter, it defaults to <code>false</code>
   *                (unencrypted).</p>
   *             </li>
   *             <li>
   *                <p>If you are creating a block device mapping from an <b>existing encrypted or
   *                   unencrypted snapshot</b>, you must omit this parameter. If you include this
   *                parameter, the request will fail, regardless of the value that you specify.</p>
   *             </li>
   *             <li>
   *                <p>If you are creating a block device mapping from an <b>existing unencrypted
   *                   volume</b>, you can include this parameter, but you must specify
   *                   <code>false</code>. If you specify <code>true</code>, the request will fail. In
   *                this case, we recommend that you omit the parameter.</p>
   *             </li>
   *             <li>
   *                <p>If you are creating a block device mapping from an <b>existing encrypted
   *                   volume</b>, you can include this parameter, and specify either
   *                   <code>true</code> or <code>false</code>. However, if you specify
   *                   <code>false</code>, the parameter is ignored and the block device mapping is
   *                always encrypted. In this case, we recommend that you omit the parameter.</p>
   *             </li>
   *          </ul>
   * @public
   */
  Encrypted?: boolean | undefined;

  /**
   * <p>Indicates whether the EBS volume is deleted on instance termination. For more
   *          information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/preserving-volumes-on-termination.html">Preserve data when
   *             an instance is terminated</a> in the <i>Amazon EC2 User Guide</i>.</p>
   * @public
   */
  DeleteOnTermination?: boolean | undefined;

  /**
   * <p>The number of I/O operations per second (IOPS). For <code>gp3</code>, <code>io1</code>, and <code>io2</code> volumes,
   *          this represents the number of IOPS that are provisioned for the volume. For <code>gp2</code>
   *          volumes, this represents the baseline performance of the volume and the rate at which
   *          the volume accumulates I/O credits for bursting.</p>
   *          <p>The following are the supported values for each volume type:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>gp3</code>: 3,000 - 80,000 IOPS</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>io1</code>: 100 - 64,000 IOPS</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>io2</code>: 100 - 256,000 IOPS</p>
   *             </li>
   *          </ul>
   *          <p>For <code>io2</code> volumes, you can achieve up to 256,000 IOPS on
   * <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html#ec2-nitro-instances">instances
   * built on the Nitro System</a>. On other instances, you can achieve performance up to 32,000 IOPS.</p>
   *          <p>This parameter is required for <code>io1</code> and <code>io2</code> volumes. The default for <code>gp3</code> volumes
   *          is 3,000 IOPS.</p>
   * @public
   */
  Iops?: number | undefined;

  /**
   * <p>The throughput that the volume supports, in MiB/s.</p>
   *          <p>This parameter is valid only for <code>gp3</code> volumes.</p>
   *          <p>Valid Range: Minimum value of 125. Maximum value of 2,000.</p>
   * @public
   */
  Throughput?: number | undefined;

  /**
   * <p>Identifier (key ID, key alias, key ARN, or alias ARN) of the customer managed KMS key
   *          to use for EBS encryption.</p>
   *          <p>This parameter is only supported on <code>BlockDeviceMapping</code> objects called by
   *             <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet.html">CreateFleet</a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RequestSpotInstances.html">RequestSpotInstances</a>, and <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RunInstances.html">RunInstances</a>.</p>
   * @public
   */
  KmsKeyId?: string | undefined;

  /**
   * <p>The ID of the snapshot.</p>
   * @public
   */
  SnapshotId?: string | undefined;

  /**
   * <p>The size of the volume, in GiBs. You must specify either a snapshot ID or a volume
   *          size. If you specify a snapshot, the default is the snapshot size. You can specify a
   *          volume size that is equal to or larger than the snapshot size.</p>
   *          <p>The following are the supported sizes for each volume type:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>gp2</code>: 1 - 16,384 GiB</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>gp3</code>: 1 - 65,536 GiB</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>io1</code>: 4 - 16,384 GiB</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>io2</code>: 4 - 65,536 GiB</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>st1</code> and <code>sc1</code>: 125 - 16,384 GiB</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>standard</code>: 1 - 1024 GiB</p>
   *             </li>
   *          </ul>
   * @public
   */
  VolumeSize?: number | undefined;

  /**
   * <p>The volume type. For more information, see <a href="https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volume-types.html">Amazon EBS volume types</a> in the
   *          <i>Amazon EBS User Guide</i>.</p>
   * @public
   */
  VolumeType?: VolumeType | undefined;
}

/**
 * <p>Describes a block device mapping, which defines the EBS volumes and instance store
 *          volumes to attach to an instance at launch.</p>
 *          <p>To override a block device mapping specified in the launch template:</p>
 *          <ul>
 *             <li>
 *                <p>Specify the exact same <code>DeviceName</code> here as specified in the launch
 *                template.</p>
 *             </li>
 *             <li>
 *                <p>Only specify the parameters you want to change.</p>
 *             </li>
 *             <li>
 *                <p>Any parameters you don't specify here will keep their original launch template
 *                values.</p>
 *             </li>
 *          </ul>
 *          <p>To add a new block device mapping:</p>
 *          <ul>
 *             <li>
 *                <p>Specify a <code>DeviceName</code> that doesn't exist in the launch
 *                template.</p>
 *             </li>
 *             <li>
 *                <p>Specify all desired parameters here.</p>
 *             </li>
 *          </ul>
 * @public
 */
export interface FleetBlockDeviceMappingRequest {
  /**
   * <p>The device name (for example, <code>/dev/sdh</code> or <code>xvdh</code>).</p>
   * @public
   */
  DeviceName?: string | undefined;

  /**
   * <p>The virtual device name (<code>ephemeralN</code>). Instance store volumes are numbered
   *          starting from 0. An instance type with 2 available instance store volumes can specify
   *          mappings for <code>ephemeral0</code> and <code>ephemeral1</code>. The number of available
   *          instance store volumes depends on the instance type. After you connect to the instance, you
   *          must mount the volume.</p>
   *          <p>NVMe instance store volumes are automatically enumerated and assigned a device name.
   *          Including them in your block device mapping has no effect.</p>
   *          <p>Constraints: For M3 instances, you must specify instance store volumes in the block
   *          device mapping for the instance. When you launch an M3 instance, we ignore any instance
   *          store volumes specified in the block device mapping for the AMI.</p>
   * @public
   */
  VirtualName?: string | undefined;

  /**
   * <p>Parameters used to automatically set up EBS volumes when the instance is
   *          launched.</p>
   * @public
   */
  Ebs?: FleetEbsBlockDeviceRequest | undefined;

  /**
   * <p>To omit the device from the block device mapping, specify an empty string. When this
   *          property is specified, the device is removed from the block device mapping regardless of
   *          the assigned value.</p>
   * @public
   */
  NoDevice?: string | undefined;
}

/**
 * <p>Describes an IAM instance profile. Supported only for fleets of type
 *          <code>instant</code>.</p>
 * @public
 */
export interface FleetIamInstanceProfileSpecificationRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the instance profile.</p>
   * @public
   */
  Arn?: string | undefined;

  /**
   * <p>The name of the instance profile.</p>
   * @public
   */
  Name?: string | undefined;
}

/**
 * <p>Describes the metadata options for the instances. Supported only for fleets of type
 *          <code>instant</code>.</p>
 * @public
 */
export interface FleetInstanceMetadataOptionsRequest {
  /**
   * <p>Indicates whether IMDSv2 is required.</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>optional</code> - IMDSv2 is optional, which means that you can use either
   *                IMDSv2 or IMDSv1.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>required</code> - IMDSv2 is required, which means that IMDSv1 is
   *                disabled, and you must use IMDSv2.</p>
   *             </li>
   *          </ul>
   * @public
   */
  HttpTokens?: FleetHttpTokensState | undefined;

  /**
   * <p>The desired HTTP PUT response hop limit for instance metadata requests. The larger the
   *          number, the further instance metadata requests can travel.</p>
   *          <p>Default: <code>1</code>
   *          </p>
   *          <p>Possible values: Integers from 1 to 64</p>
   * @public
   */
  HttpPutResponseHopLimit?: number | undefined;

  /**
   * <p>Enables or disables the HTTP metadata endpoint on your instances.</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>enabled</code> - The HTTP metadata endpoint is enabled.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>disabled</code> - The HTTP metadata endpoint is disabled.</p>
   *             </li>
   *          </ul>
   * @public
   */
  HttpEndpoint?: FleetInstanceMetadataEndpointState | undefined;
}

/**
 * <p>Describes the placement of an instance.</p>
 * @public
 */
export interface Placement {
  /**
   * <p>The ID of the Availability Zone of the instance.</p>
   *          <p>On input, you can specify <code>AvailabilityZone</code> or <code>AvailabilityZoneId</code>,
   *             but not both. If you specify neither one, Amazon EC2 automatically selects an Availability Zone
   *             for you.</p>
   *          <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet">CreateFleet</a>.</p>
   * @public
   */
  AvailabilityZoneId?: string | undefined;

  /**
   * <p>The affinity setting for the instance on the Dedicated Host.</p>
   *          <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet">CreateFleet</a> or <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ImportInstance.html">ImportInstance</a>.</p>
   * @public
   */
  Affinity?: string | undefined;

  /**
   * <p>The name of the placement group that the instance is in.</p>
   *          <p>On input, you can specify <code>GroupId</code> or <code>GroupName</code>,
   *             but not both.</p>
   * @public
   */
  GroupName?: string | undefined;

  /**
   * <p>The number of the partition that the instance is in. Valid only if the placement group
   *             strategy is set to <code>partition</code>.</p>
   *          <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet">CreateFleet</a>.</p>
   * @public
   */
  PartitionNumber?: number | undefined;

  /**
   * <p>The ID of the Dedicated Host on which the instance resides.</p>
   *          <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet">CreateFleet</a> or <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ImportInstance.html">ImportInstance</a>.</p>
   * @public
   */
  HostId?: string | undefined;

  /**
   * <p>The tenancy of the instance. An instance with a
   *             tenancy of <code>dedicated</code> runs on single-tenant hardware.</p>
   *          <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet">CreateFleet</a>. The
   *                 <code>host</code> tenancy is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ImportInstance.html">ImportInstance</a> or
   *             for T3 instances that are configured for the <code>unlimited</code> CPU credit
   *             option.</p>
   * @public
   */
  Tenancy?: Tenancy | undefined;

  /**
   * <p>Reserved for future use.</p>
   * @public
   */
  SpreadDomain?: string | undefined;

  /**
   * <p>The ARN of the host resource group in which to launch the instances.</p>
   *          <p>On input, if you specify this parameter, either omit the <b>Tenancy</b> parameter or set it to <code>host</code>.</p>
   *          <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet">CreateFleet</a>.</p>
   * @public
   */
  HostResourceGroupArn?: string | undefined;

  /**
   * <p>The ID of the placement group that the instance is in.</p>
   *          <p>On input, you can specify <code>GroupId</code> or <code>GroupName</code>,
   *             but not both.</p>
   * @public
   */
  GroupId?: string | undefined;

  /**
   * <p>The Availability Zone of the instance.</p>
   *          <p>On input, you can specify <code>AvailabilityZone</code> or <code>AvailabilityZoneId</code>,
   *             but not both. If you specify neither one, Amazon EC2 automatically selects an Availability Zone
   *             for you.</p>
   *          <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet">CreateFleet</a>.</p>
   * @public
   */
  AvailabilityZone?: string | undefined;
}

/**
 * <p>Describes overrides for a launch template.</p>
 * @public
 */
export interface FleetLaunchTemplateOverridesRequest {
  /**
   * <p>The instance type.</p>
   *          <p>
   *             <code>mac1.metal</code> is not supported as a launch template override.</p>
   *          <note>
   *             <p>If you specify <code>InstanceType</code>, you can't specify
   *                <code>InstanceRequirements</code>.</p>
   *          </note>
   * @public
   */
  InstanceType?: _InstanceType | undefined;

  /**
   * <p>The maximum price per unit hour that you are willing to pay for a Spot Instance. We do not
   *          recommend using this parameter because it can lead to increased interruptions. If you
   *          do not specify this parameter, you will pay the current Spot price.
   *       </p>
   *          <important>
   *             <p>If you specify a maximum price, your instances will be interrupted more
   *             frequently than if you do not specify this parameter.</p>
   *             <p>If you specify a maximum price, it must be more than USD $0.001. Specifying a value
   *             below USD $0.001 will result in an <code>InvalidParameterValue</code> error
   *             message.</p>
   *          </important>
   * @public
   */
  MaxPrice?: string | undefined;

  /**
   * <p>The IDs of the subnets in which to launch the instances. Separate multiple subnet IDs using commas (for example, <code>subnet-1234abcdeexample1, subnet-0987cdef6example2</code>). A request of type <code>instant</code> can have only one subnet ID.</p>
   * @public
   */
  SubnetId?: string | undefined;

  /**
   * <p>The Availability Zone in which to launch the instances. For example,
   *             <code>us-east-2a</code>.</p>
   *          <p>Either <code>AvailabilityZone</code> or <code>AvailabilityZoneId</code> must be
   *          specified in the request, but not both.</p>
   * @public
   */
  AvailabilityZone?: string | undefined;

  /**
   * <p>The number of units provided by the specified instance type. These are the same units
   *          that you chose to set the target capacity in terms of instances, or a performance
   *          characteristic such as vCPUs, memory, or I/O.</p>
   *          <p>If the target capacity divided by this value is not a whole number, Amazon EC2 rounds the
   *          number of instances to the next whole number. If this value is not specified, the default
   *          is 1.</p>
   *          <note>
   *             <p>When specifying weights, the price used in the <code>lowest-price</code> and
   *                <code>price-capacity-optimized</code> allocation strategies is per
   *                <i>unit</i> hour (where the instance price is divided by the specified
   *             weight). However, if all the specified weights are above the requested
   *                <code>TargetCapacity</code>, resulting in only 1 instance being launched, the price
   *             used is per <i>instance</i> hour.</p>
   *          </note>
   * @public
   */
  WeightedCapacity?: number | undefined;

  /**
   * <p>The priority for the launch template override. The highest priority is launched
   *          first.</p>
   *          <p>If the On-Demand <code>AllocationStrategy</code> is set to <code>prioritized</code>,
   *          EC2 Fleet uses priority to determine which launch template override to use first in fulfilling
   *          On-Demand capacity.</p>
   *          <p>If the Spot <code>AllocationStrategy</code> is set to
   *             <code>capacity-optimized-prioritized</code>, EC2 Fleet uses priority on a best-effort basis
   *          to determine which launch template override to use in fulfilling Spot capacity, but
   *          optimizes for capacity first.</p>
   *          <p>Valid values are whole numbers starting at <code>0</code>. The lower the number, the
   *          higher the priority. If no number is set, the launch template override has the lowest
   *          priority. You can set the same priority for different launch template overrides.</p>
   * @public
   */
  Priority?: number | undefined;

  /**
   * <p>The location where the instance launched, if applicable.</p>
   * @public
   */
  Placement?: Placement | undefined;

  /**
   * <p>The name of the key pair to use for the instances.</p>
   *          <p>Supported only for fleets of type <code>instant</code>.</p>
   *          <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-key-pairs.html">Amazon EC2 key pairs</a>
   *          in the <i>Amazon EC2 User Guide</i>.</p>
   * @public
   */
  KeyName?: string | undefined;

  /**
   * <p>The block device mappings, which define the EBS volumes and instance store volumes to
   *          attach to the instance at launch.</p>
   *          <p>Supported only for fleets of type <code>instant</code>.</p>
   *          <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/block-device-mapping-concepts.html">Block device mappings
   *             for volumes on Amazon EC2 instances</a> in the <i>Amazon EC2 User
   *          Guide</i>.</p>
   * @public
   */
  BlockDeviceMappings?: FleetBlockDeviceMappingRequest[] | undefined;

  /**
   * <p>The IAM instance profile to associate with the instances.</p>
   *          <p>Supported only for fleets of type <code>instant</code>.</p>
   *          <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/iam-roles-for-amazon-ec2.html">IAM roles for Amazon EC2</a>
   *          in the <i>Amazon EC2 User Guide</i>.</p>
   * @public
   */
  IamInstanceProfile?: FleetIamInstanceProfileSpecificationRequest | undefined;

  /**
   * <p>The metadata options for the instances.</p>
   *          <p>Supported only for fleets of type <code>instant</code>.</p>
   *          <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-instance-metadata-service.html">Configure the
   *             instance metadata service</a> in the <i>Amazon EC2 User Guide</i>.</p>
   * @public
   */
  MetadataOptions?: FleetInstanceMetadataOptionsRequest | undefined;

  /**
   * <p>The attributes for the instance types. When you specify instance attributes, Amazon EC2 will
   *          identify instance types with those attributes.</p>
   *          <note>
   *             <p>If you specify <code>InstanceRequirements</code>, you can't specify
   *             <code>InstanceType</code>.</p>
   *          </note>
   * @public
   */
  InstanceRequirements?: InstanceRequirementsRequest | undefined;

  /**
   * <p>The ID of the AMI in the format <code>ami-17characters00000</code>.</p>
   *          <p>Alternatively, you can specify a Systems Manager parameter, using one of the following
   *          formats. The Systems Manager parameter will resolve to an AMI ID on launch.</p>
   *          <p>To reference a public parameter:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>resolve:ssm:<i>public-parameter</i>
   *                   </code>
   *                </p>
   *             </li>
   *          </ul>
   *          <p>To reference a parameter stored in the same account:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>resolve:ssm:<i>parameter-name</i>
   *                   </code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>resolve:ssm:<i>parameter-name:version-number</i>
   *                   </code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>resolve:ssm:<i>parameter-name:label</i>
   *                   </code>
   *                </p>
   *             </li>
   *          </ul>
   *          <p>To reference a parameter shared from another Amazon Web Services account:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>resolve:ssm:<i>parameter-ARN</i>
   *                   </code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>resolve:ssm:<i>parameter-ARN:version-number</i>
   *                   </code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>resolve:ssm:<i>parameter-ARN:label</i>
   *                   </code>
   *                </p>
   *             </li>
   *          </ul>
   *          <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/create-launch-template.html#use-an-ssm-parameter-instead-of-an-ami-id">Use a Systems Manager parameter instead of an AMI ID</a> in the
   *          <i>Amazon EC2 User Guide</i>.</p>
   *          <note>
   *             <p>This parameter is only available for fleets of type <code>instant</code>. For fleets
   *             of type <code>maintain</code> and <code>request</code>, you must specify the AMI ID in
   *             the launch template.</p>
   *          </note>
   * @public
   */
  ImageId?: string | undefined;

  /**
   * <p>The ID of the Availability Zone in which to launch the instances. For example,
   *             <code>use2-az1</code>.</p>
   *          <p>Either <code>AvailabilityZone</code> or <code>AvailabilityZoneId</code> must be
   *          specified in the request, but not both.</p>
   * @public
   */
  AvailabilityZoneId?: string | undefined;
}

/**
 * <p>Describes a launch template and overrides.</p>
 * @public
 */
export interface FleetLaunchTemplateConfigRequest {
  /**
   * <p>The launch template to use. You must specify either the launch template ID or launch
   *          template name in the request. </p>
   * @public
   */
  LaunchTemplateSpecification?: FleetLaunchTemplateSpecificationRequest | undefined;

  /**
   * <p>Any parameters that you specify override the same parameters in the launch
   *          template.</p>
   *          <p>For fleets of type <code>request</code> and <code>maintain</code>, a maximum of 300
   *          items is allowed across all launch templates.</p>
   * @public
   */
  Overrides?: FleetLaunchTemplateOverridesRequest[] | undefined;
}

/**
 * <p>Describes the strategy for using unused Capacity Reservations for fulfilling On-Demand
 *          capacity.</p>
 *          <note>
 *             <p>This strategy can only be used if the EC2 Fleet is of type <code>instant</code>.</p>
 *          </note>
 *          <p>For more information about Capacity Reservations, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-capacity-reservations.html">On-Demand Capacity
 *             Reservations</a> in the <i>Amazon EC2 User Guide</i>. For examples of using
 *          Capacity Reservations in an EC2 Fleet, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-fleet-examples.html">EC2 Fleet example
 *             configurations</a> in the <i>Amazon EC2 User Guide</i>.</p>
 * @public
 */
export interface CapacityReservationOptionsRequest {
  /**
   * <p>Indicates whether to use unused Capacity Reservations for fulfilling On-Demand capacity.</p>
   *          <p>If you specify <code>use-capacity-reservations-first</code>, the fleet uses unused
   *          Capacity Reservations to fulfill On-Demand capacity up to the target On-Demand capacity. If
   *          multiple instance pools have unused Capacity Reservations, the On-Demand allocation
   *          strategy (<code>lowest-price</code> or <code>prioritized</code>) is applied. If the number
   *          of unused Capacity Reservations is less than the On-Demand target capacity, the remaining
   *          On-Demand target capacity is launched according to the On-Demand allocation strategy
   *             (<code>lowest-price</code> or <code>prioritized</code>).</p>
   *          <p>If you do not specify a value, the fleet fulfils the On-Demand capacity according to the
   *          chosen On-Demand allocation strategy.</p>
   * @public
   */
  UsageStrategy?: FleetCapacityReservationUsageStrategy | undefined;
}

/**
 * <p>Describes the configuration of On-Demand Instances in an EC2 Fleet.</p>
 * @public
 */
export interface OnDemandOptionsRequest {
  /**
   * <p>The strategy that determines the order of the launch template overrides to use in
   *          fulfilling On-Demand capacity.</p>
   *          <p>
   *             <code>lowest-price</code> - EC2 Fleet uses price to determine the order, launching the lowest
   *          price first.</p>
   *          <p>
   *             <code>prioritized</code> - EC2 Fleet uses the priority that you assigned to each launch
   *          template override, launching the highest priority first.</p>
   *          <p>Default: <code>lowest-price</code>
   *          </p>
   * @public
   */
  AllocationStrategy?: FleetOnDemandAllocationStrategy | undefined;

  /**
   * <p>The strategy for using unused Capacity Reservations for fulfilling On-Demand
   *          capacity.</p>
   *          <p>Supported only for fleets of type <code>instant</code>.</p>
   * @public
   */
  CapacityReservationOptions?: CapacityReservationOptionsRequest | undefined;

  /**
   * <p>Indicates that the fleet uses a single instance type to launch all On-Demand Instances in the
   *          fleet.</p>
   *          <p>Supported only for fleets of type <code>instant</code>.</p>
   * @public
   */
  SingleInstanceType?: boolean | undefined;

  /**
   * <p>Indicates that the fleet launches all On-Demand Instances into a single Availability Zone.</p>
   *          <p>Supported only for fleets of type <code>instant</code>.</p>
   * @public
   */
  SingleAvailabilityZone?: boolean | undefined;

  /**
   * <p>The minimum target capacity for On-Demand Instances in the fleet. If this minimum capacity isn't
   *          reached, no instances are launched.</p>
   *          <p>Constraints: Maximum value of <code>1000</code>. Supported only for fleets of type
   *             <code>instant</code>.</p>
   *          <p>At least one of the following must be specified: <code>SingleAvailabilityZone</code> |
   *          <code>SingleInstanceType</code>
   *          </p>
   * @public
   */
  MinTargetCapacity?: number | undefined;

  /**
   * <p>The maximum amount per hour for On-Demand Instances that you're willing to pay.</p>
   *          <note>
   *             <p>If your fleet includes T instances that are configured as <code>unlimited</code>,
   *             and if their average CPU usage exceeds the baseline utilization, you will incur a charge
   *             for surplus credits. The <code>MaxTotalPrice</code> does not account for surplus
   *             credits, and, if you use surplus credits, your final cost might be higher than what you
   *             specified for <code>MaxTotalPrice</code>. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/burstable-performance-instances-unlimited-mode-concepts.html#unlimited-mode-surplus-credits">Surplus credits can incur charges</a> in the <i>Amazon EC2 User Guide</i>.</p>
   *          </note>
   * @public
   */
  MaxTotalPrice?: string | undefined;
}

/**
 * <p>Describes the target Capacity Reservations or Capacity Reservation Resource Groups for an EC2 Fleet
 *             that launches into reserved capacity. You can specify Capacity Reservation IDs or a
 *             Capacity Reservation Resource Group ARN, but not both.</p>
 * @public
 */
export interface FleetCapacityReservationTargetRequest {
  /**
   * <p>The IDs of the Capacity Reservations in which to launch the instances.</p>
   * @public
   */
  CapacityReservationIds?: string[] | undefined;

  /**
   * <p>The ARNs of the Capacity Reservation Resource Groups in which to launch the
   *             instances.</p>
   * @public
   */
  CapacityReservationResourceGroupArns?: string[] | undefined;
}

/**
 * <p>Describes the fallback behavior for an EC2 Fleet that uses reserved capacity when the
 *             reserved capacity is not enough to meet the target capacity. If you don't specify
 *             fallback options, EC2 Fleet does not fall back to any other market type after the specified
 *             reservation types are exhausted.</p>
 * @public
 */
export interface ReservedCapacityFallbackOptionsRequest {
  /**
   * <p>The instance purchasing options to fall back to when the reserved capacity is not
   *             enough to meet the target capacity. The only supported value is <code>on-demand</code>,
   *             which launches On-Demand Instances to fulfill the remaining target capacity.</p>
   * @public
   */
  MarketTypes?: ReservedCapacityFallbackMarketType[] | undefined;
}

/**
 * <p>Defines EC2 Fleet preferences for utilizing reserved capacity when <code>DefaultTargetCapacityType</code>
 *             is set to <code>reserved-capacity</code>. EC2 Fleet can fulfill reserved capacity using On-Demand Capacity Reservations,
 *             Capacity Blocks for ML, and interruptible Capacity Reservations.</p>
 *          <note>
 *             <p>This configuration can only be used if the EC2 Fleet is of type
 *               <code>instant</code>.</p>
 *          </note>
 *          <p>When you specify <code>ReservedCapacityOptions</code>, you must also set
 *            <code>DefaultTargetCapacityType</code> to <code>reserved-capacity</code> in the
 *            <code>TargetCapacitySpecification</code>.</p>
 *          <p>For more information about interruptible Capacity Reservations, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-fleet-launch-instances-interruptible-cr-walkthrough.html">Launch
 *               instances into an interruptible Capacity Reservation</a> in the <i>Amazon EC2 User Guide</i>.</p>
 * @public
 */
export interface ReservedCapacityOptionsRequest {
  /**
   * <p>The strategy that determines the order in which EC2 Fleet launches instances across the
   *             reservation types that you specify. The only supported value is <code>prioritized</code>,
   *             which launches instances in the priority order that you specify in your launch template
   *             overrides. If you don't specify an allocation strategy, instances are launched in a
   *             random order.</p>
   * @public
   */
  AllocationStrategy?: ReservedCapacityAllocationStrategy | undefined;

  /**
   * <p>The types of Capacity Reservations to use for fulfilling the EC2 Fleet request. This is an
   *             ordered list: EC2 Fleet attempts to launch instances into each Capacity Reservation type in the order
   *             that you specify them before moving on to the next type.</p>
   * @public
   */
  ReservationTypes?: FleetReservationType[] | undefined;

  /**
   * <p>The Capacity Reservations or Capacity Reservation Resource Groups to use for fulfilling the EC2 Fleet
   *             request. You can specify Capacity Reservation IDs or a Capacity Reservation Resource Group
   *             ARN, but not both.</p>
   * @public
   */
  CapacityReservationTarget?: FleetCapacityReservationTargetRequest | undefined;

  /**
   * <p>The fallback behavior for the EC2 Fleet when there is not enough reserved capacity available
   *             to meet the target capacity. This member takes a
   *             <code>ReservedCapacityFallbackOptionsRequest</code> structure, in which you set
   *             <code>MarketTypes</code> to the instance purchasing options to fall back to.</p>
   * @public
   */
  ReservedCapacityFallbackOptions?: ReservedCapacityFallbackOptionsRequest | undefined;
}

/**
 * <p>The Spot Instance replacement strategy to use when Amazon EC2 emits a rebalance
 *          notification signal that your Spot Instance is at an elevated risk of being interrupted.
 *          For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-fleet-capacity-rebalance.html">Capacity rebalancing</a> in the <i>Amazon EC2 User Guide</i>.</p>
 * @public
 */
export interface FleetSpotCapacityRebalanceRequest {
  /**
   * <p>The replacement strategy to use. Only available for fleets of type
   *          <code>maintain</code>.</p>
   *          <p>
   *             <code>launch</code> - EC2 Fleet launches a replacement Spot Instance when a rebalance
   *          notification is emitted for an existing Spot Instance in the fleet. EC2 Fleet does not
   *          terminate the instances that receive a rebalance notification. You can terminate the old
   *          instances, or you can leave them running. You are charged for all instances while they are
   *          running. </p>
   *          <p>
   *             <code>launch-before-terminate</code> - EC2 Fleet launches a replacement Spot Instance
   *          when a rebalance notification is emitted for an existing Spot Instance in the fleet, and
   *          then, after a delay that you specify (in <code>TerminationDelay</code>), terminates the
   *          instances that received a rebalance notification.</p>
   * @public
   */
  ReplacementStrategy?: FleetReplacementStrategy | undefined;

  /**
   * <p>The amount of time (in seconds) that Amazon EC2 waits before terminating the old Spot
   *          Instance after launching a new replacement Spot Instance.</p>
   *          <p>Required when <code>ReplacementStrategy</code> is set to <code>launch-before-terminate</code>.</p>
   *          <p>Not valid when <code>ReplacementStrategy</code> is set to <code>launch</code>.</p>
   *          <p>Valid values: Minimum value of <code>120</code> seconds. Maximum value of <code>7200</code> seconds.</p>
   * @public
   */
  TerminationDelay?: number | undefined;
}

/**
 * <p>The strategies for managing your Spot Instances that are at an elevated risk of being interrupted.</p>
 * @public
 */
export interface FleetSpotMaintenanceStrategiesRequest {
  /**
   * <p>The strategy to use when Amazon EC2 emits a signal that your Spot Instance is at an
   *          elevated risk of being interrupted.</p>
   * @public
   */
  CapacityRebalance?: FleetSpotCapacityRebalanceRequest | undefined;
}

/**
 * <p>Describes the configuration of Spot Instances in an EC2 Fleet request.</p>
 * @public
 */
export interface SpotOptionsRequest {
  /**
   * <p>The strategy that determines how to allocate the target Spot Instance capacity across the Spot Instance
   *          pools specified by the EC2 Fleet launch configuration. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-fleet-allocation-strategy.html">Allocation strategies for Spot Instances</a> in the
   *          <i>Amazon EC2 User Guide</i>.</p>
   *          <dl>
   *             <dt>price-capacity-optimized (recommended)</dt>
   *             <dd>
   *                <p>EC2 Fleet identifies the pools with
   *                   the highest capacity availability for the number of instances that are launching. This means
   *                   that we will request Spot Instances from the pools that we believe have the lowest chance of interruption
   *                   in the near term. EC2 Fleet then requests Spot Instances from the lowest priced of these pools.</p>
   *             </dd>
   *             <dt>capacity-optimized</dt>
   *             <dd>
   *                <p>EC2 Fleet identifies the pools with
   *                   the highest capacity availability for the number of instances that are launching. This means
   *                   that we will request Spot Instances from the pools that we believe have the lowest chance of interruption
   *                   in the near term. To give certain
   *                   instance types a higher chance of launching first, use
   *                   <code>capacity-optimized-prioritized</code>. Set a priority for each instance type by
   *                   using the <code>Priority</code> parameter for <code>LaunchTemplateOverrides</code>. You can
   *                   assign the same priority to different <code>LaunchTemplateOverrides</code>. EC2 implements
   *                   the priorities on a best-effort basis, but optimizes for capacity first.
   *                   <code>capacity-optimized-prioritized</code> is supported only if your EC2 Fleet uses a
   *                   launch template. Note that if the On-Demand <code>AllocationStrategy</code> is set to
   *                   <code>prioritized</code>, the same priority is applied when fulfilling On-Demand
   *                   capacity.</p>
   *             </dd>
   *             <dt>diversified</dt>
   *             <dd>
   *                <p>EC2 Fleet requests instances from all of the Spot Instance pools that you
   *                   specify.</p>
   *             </dd>
   *             <dt>lowest-price (not recommended)</dt>
   *             <dd>
   *                <important>
   *                   <p>We don't recommend the <code>lowest-price</code> allocation strategy because
   *                      it has the highest risk of interruption for your Spot Instances.</p>
   *                </important>
   *                <p>EC2 Fleet requests instances from the lowest priced Spot Instance pool that
   *                   has available capacity. If the lowest priced pool doesn't have available capacity, the Spot Instances
   *                   come from the next lowest priced pool that has available capacity. If a pool runs out of
   *                   capacity before fulfilling your desired capacity, EC2 Fleet will continue to fulfill your
   *                   request by drawing from the next lowest priced pool. To ensure that your desired capacity is
   *                   met, you might receive Spot Instances from several pools. Because this strategy only considers instance
   *                   price and not capacity availability, it might lead to high interruption rates.</p>
   *             </dd>
   *          </dl>
   *          <p>Default: <code>lowest-price</code>
   *          </p>
   * @public
   */
  AllocationStrategy?: SpotAllocationStrategy | undefined;

  /**
   * <p>The strategies for managing your Spot Instances that are at an elevated risk of being
   *          interrupted.</p>
   * @public
   */
  MaintenanceStrategies?: FleetSpotMaintenanceStrategiesRequest | undefined;

  /**
   * <p>The behavior when a Spot Instance is interrupted.</p>
   *          <p>Default: <code>terminate</code>
   *          </p>
   * @public
   */
  InstanceInterruptionBehavior?: SpotInstanceInterruptionBehavior | undefined;

  /**
   * <p>The number of Spot pools across which to allocate your target Spot capacity. Supported
   *          only when Spot <code>AllocationStrategy</code> is set to <code>lowest-price</code>. EC2 Fleet
   *          selects the cheapest Spot pools and evenly allocates your target Spot capacity across the
   *          number of Spot pools that you specify.</p>
   *          <p>Note that EC2 Fleet attempts to draw Spot Instances from the number of pools that you specify on a
   *          best effort basis. If a pool runs out of Spot capacity before fulfilling your target
   *          capacity, EC2 Fleet will continue to fulfill your request by drawing from the next cheapest
   *          pool. To ensure that your target capacity is met, you might receive Spot Instances from more than
   *          the number of pools that you specified. Similarly, if most of the pools have no Spot
   *          capacity, you might receive your full target capacity from fewer than the number of pools
   *          that you specified.</p>
   * @public
   */
  InstancePoolsToUseCount?: number | undefined;

  /**
   * <p>Indicates that the fleet uses a single instance type to launch all Spot Instances in the
   *          fleet.</p>
   *          <p>Supported only for fleets of type <code>instant</code>.</p>
   * @public
   */
  SingleInstanceType?: boolean | undefined;

  /**
   * <p>Indicates that the fleet launches all Spot Instances into a single Availability Zone.</p>
   *          <p>Supported only for fleets of type <code>instant</code>.</p>
   * @public
   */
  SingleAvailabilityZone?: boolean | undefined;

  /**
   * <p>The minimum target capacity for Spot Instances in the fleet. If this minimum capacity isn't
   *          reached, no instances are launched.</p>
   *          <p>Constraints: Maximum value of <code>1000</code>. Supported only for fleets of type
   *             <code>instant</code>.</p>
   *          <p>At least one of the following must be specified: <code>SingleAvailabilityZone</code> |
   *          <code>SingleInstanceType</code>
   *          </p>
   * @public
   */
  MinTargetCapacity?: number | undefined;

  /**
   * <p>The maximum amount per hour for Spot Instances that you're willing to pay. We do not recommend
   *          using this parameter because it can lead to increased interruptions. If you do not specify
   *          this parameter, you will pay the current Spot price.</p>
   *          <important>
   *             <p>If you specify a maximum price, your Spot Instances will be interrupted more frequently than if you do not specify this parameter.</p>
   *          </important>
   *          <note>
   *             <p>If your fleet includes T instances that are configured as <code>unlimited</code>, and
   *             if their average CPU usage exceeds the baseline utilization, you will incur a charge for
   *             surplus credits. The <code>MaxTotalPrice</code> does not account for surplus credits,
   *             and, if you use surplus credits, your final cost might be higher than what you specified
   *             for <code>MaxTotalPrice</code>. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/burstable-performance-instances-unlimited-mode-concepts.html#unlimited-mode-surplus-credits">Surplus credits can incur charges</a> in the
   *                <i>Amazon EC2 User Guide</i>.</p>
   *          </note>
   * @public
   */
  MaxTotalPrice?: string | undefined;
}

/**
 * <p>The number of units to request. You can choose to set the target capacity as the number of
 *          instances. Or you can set the target capacity to a performance characteristic that is important to your application workload,
 *          such as vCPUs, memory, or I/O. If the request type is <code>maintain</code>, you can
 *          specify a target capacity of 0 and add capacity later.</p>
 *          <p>You can use the On-Demand Instance <code>MaxTotalPrice</code> parameter, the Spot Instance
 *             <code>MaxTotalPrice</code> parameter, or both parameters to ensure that your fleet cost
 *          does not exceed your budget. If you set a maximum price per hour for the On-Demand Instances and Spot Instances
 *          in your request, EC2 Fleet will launch instances until it reaches the maximum amount that you're
 *          willing to pay. When the maximum amount you're willing to pay is reached, the fleet stops
 *          launching instances even if it hasn't met the target capacity. The
 *          <code>MaxTotalPrice</code> parameters are located in <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_OnDemandOptionsRequest">OnDemandOptionsRequest</a>
 *          and <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_SpotOptionsRequest">SpotOptionsRequest</a>.</p>
 * @public
 */
export interface TargetCapacitySpecificationRequest {
  /**
   * <p>The number of units to request, filled using the default target capacity type.</p>
   * @public
   */
  TotalTargetCapacity: number | undefined;

  /**
   * <p>The number of On-Demand units to request.</p>
   * @public
   */
  OnDemandTargetCapacity?: number | undefined;

  /**
   * <p>The number of Spot units to request.</p>
   * @public
   */
  SpotTargetCapacity?: number | undefined;

  /**
   * <p>The default target capacity type.</p>
   * @public
   */
  DefaultTargetCapacityType?: DefaultTargetCapacityType | undefined;

  /**
   * <p>The unit for the target capacity. You can specify this parameter only when using
   *          attributed-based instance type selection.</p>
   *          <p>Default: <code>units</code> (the number of instances)</p>
   * @public
   */
  TargetCapacityUnitType?: TargetCapacityUnitType | undefined;
}

/**
 * @public
 */
export interface CreateFleetRequest {
  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request,
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>Unique, case-sensitive identifier that you provide to ensure the idempotency of the
   *           request. If you do not specify a client token, a randomly generated token is used for
   *           the request to ensure idempotency.</p>
   *          <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html">Ensuring
   *             idempotency</a>.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>Describes the configuration of Spot Instances in an EC2 Fleet.</p>
   * @public
   */
  SpotOptions?: SpotOptionsRequest | undefined;

  /**
   * <p>Describes the configuration of On-Demand Instances in an EC2 Fleet.</p>
   * @public
   */
  OnDemandOptions?: OnDemandOptionsRequest | undefined;

  /**
   * <p>Defines EC2 Fleet preferences for utilizing reserved capacity when DefaultTargetCapacityType is set to <code>reserved-capacity</code>.</p>
   *          <p>Supported only for fleets of type <code>instant</code>.</p>
   * @public
   */
  ReservedCapacityOptions?: ReservedCapacityOptionsRequest | undefined;

  /**
   * <p>Indicates whether running instances should be terminated if the total target capacity of
   *          the EC2 Fleet is decreased below the current size of the EC2 Fleet.</p>
   *          <p>Supported only for fleets of type <code>maintain</code>.</p>
   * @public
   */
  ExcessCapacityTerminationPolicy?: FleetExcessCapacityTerminationPolicy | undefined;

  /**
   * <p>The configuration for the EC2 Fleet.</p>
   * @public
   */
  LaunchTemplateConfigs: FleetLaunchTemplateConfigRequest[] | undefined;

  /**
   * <p>The number of units to request.</p>
   * @public
   */
  TargetCapacitySpecification: TargetCapacitySpecificationRequest | undefined;

  /**
   * <p>Indicates whether running instances should be terminated when the EC2 Fleet expires.</p>
   * @public
   */
  TerminateInstancesWithExpiration?: boolean | undefined;

  /**
   * <p>The fleet type. The default value is <code>maintain</code>.</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>maintain</code> - The EC2 Fleet places an asynchronous request for your desired
   *                capacity, and continues to maintain your desired Spot capacity by replenishing
   *                interrupted Spot Instances.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>request</code> - The EC2 Fleet places an asynchronous one-time request for your
   *                desired capacity, but does submit Spot requests in alternative capacity pools if Spot
   *                capacity is unavailable, and does not maintain Spot capacity if Spot Instances are
   *                interrupted.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>instant</code> - The EC2 Fleet places a synchronous one-time request for your
   *                desired capacity, and returns errors for any instances that could not be
   *                launched.</p>
   *             </li>
   *          </ul>
   *          <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-fleet-request-type.html">EC2 Fleet
   *             request types</a> in the <i>Amazon EC2 User Guide</i>.</p>
   * @public
   */
  Type?: FleetType | undefined;

  /**
   * <p>The start date and time of the request, in UTC format (for example,
   *             <i>YYYY</i>-<i>MM</i>-<i>DD</i>T<i>HH</i>:<i>MM</i>:<i>SS</i>Z).
   *          The default is to start fulfilling the request immediately.</p>
   * @public
   */
  ValidFrom?: Date | undefined;

  /**
   * <p>The end date and time of the request, in UTC format (for example,
   *             <i>YYYY</i>-<i>MM</i>-<i>DD</i>T<i>HH</i>:<i>MM</i>:<i>SS</i>Z).
   *          At this point, no new EC2 Fleet requests are placed or able to fulfill the request. If no value is specified, the request remains until you cancel it.</p>
   * @public
   */
  ValidUntil?: Date | undefined;

  /**
   * <p>Indicates whether EC2 Fleet should replace unhealthy Spot Instances. Supported only for
   *          fleets of type <code>maintain</code>. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/manage-ec2-fleet.html#ec2-fleet-health-checks">EC2 Fleet
   *             health checks</a> in the <i>Amazon EC2 User Guide</i>.</p>
   * @public
   */
  ReplaceUnhealthyInstances?: boolean | undefined;

  /**
   * <p>The key-value pair for tagging the EC2 Fleet request on creation. For more information, see
   *          <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_Tags.html#tag-resources">Tag your resources</a>.</p>
   *          <p>If the fleet type is <code>instant</code>, specify a resource type of <code>fleet</code>
   *          to tag the fleet, <code>instance</code> to tag the instances at launch,
   *          <code>volume</code> to tag the volumes at launch, or <code>network-interface</code> to
   *          tag the network interfaces at launch.</p>
   *          <p>If the fleet type is <code>maintain</code> or <code>request</code>, specify a resource
   *          type of <code>fleet</code> to tag the fleet. You cannot specify a resource type of
   *             <code>instance</code>, <code>volume</code>, or <code>network-interface</code>. To tag instances at launch, specify the tags in a <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-launch-templates.html#create-launch-template">launch template</a>.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * <p>Reserved.</p>
   * @public
   */
  Context?: string | undefined;
}

/**
 * <p>The Amazon EC2 launch template that can be used by
 *             a Spot Fleet to configure Amazon EC2 instances. You must specify either the ID or name of the launch template in the request, but not both.</p>
 *          <p>For information about launch templates,
 *             see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-launch-templates.html">Launch an instance from a launch template</a> in the
 *                 <i>Amazon EC2 User Guide</i>.</p>
 * @public
 */
export interface FleetLaunchTemplateSpecification {
  /**
   * <p>The ID of the launch template.</p>
   *          <p>You must specify the <code>LaunchTemplateId</code> or the <code>LaunchTemplateName</code>, but not both.</p>
   * @public
   */
  LaunchTemplateId?: string | undefined;

  /**
   * <p>The name of the launch template.</p>
   *          <p>You must specify the <code>LaunchTemplateName</code> or the <code>LaunchTemplateId</code>, but not both.</p>
   * @public
   */
  LaunchTemplateName?: string | undefined;

  /**
   * <p>The launch template version number, <code>$Latest</code>, or <code>$Default</code>.
   *             You must specify a value, otherwise the request fails.</p>
   *          <p>If the value is <code>$Latest</code>, Amazon EC2 uses the latest version of the launch
   *             template.</p>
   *          <p>If the value is <code>$Default</code>, Amazon EC2 uses the default version of the launch
   *             template.</p>
   * @public
   */
  Version?: string | undefined;
}

/**
 * <p>Describes a block device for an EBS volume.</p>
 * @public
 */
export interface EbsBlockDeviceResponse {
  /**
   * <p>Indicates whether the volume is encrypted.</p>
   * @public
   */
  Encrypted?: boolean | undefined;

  /**
   * <p>Indicates whether the volume is deleted on instance termination.</p>
   * @public
   */
  DeleteOnTermination?: boolean | undefined;

  /**
   * <p>The number of I/O operations per second (IOPS). For <code>gp3</code>, <code>io1</code>, and <code>io2</code> volumes,
   *          this represents the number of IOPS that are provisioned for the volume. For <code>gp2</code>
   *          volumes, this represents the baseline performance of the volume and the rate at which
   *          the volume accumulates I/O credits for bursting.</p>
   * @public
   */
  Iops?: number | undefined;

  /**
   * <p>The throughput that the volume supports, in MiB/s.</p>
   * @public
   */
  Throughput?: number | undefined;

  /**
   * <p>Identifier (key ID, key alias, key ARN, or alias ARN) of the customer managed KMS key
   *          to use for EBS encryption.</p>
   * @public
   */
  KmsKeyId?: string | undefined;

  /**
   * <p>The ID of the snapshot.</p>
   * @public
   */
  SnapshotId?: string | undefined;

  /**
   * <p>The size of the volume, in GiBs.</p>
   * @public
   */
  VolumeSize?: number | undefined;

  /**
   * <p>The volume type. For more information, see <a href="https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volume-types.html">Amazon EBS volume types</a> in the
   *          <i>Amazon EBS User Guide</i>.</p>
   * @public
   */
  VolumeType?: VolumeType | undefined;
}

/**
 * <p>Describes a block device mapping, which defines the EBS volumes and instance store
 *          volumes to attach to an instance at launch.</p>
 * @public
 */
export interface BlockDeviceMappingResponse {
  /**
   * <p>The device name (for example, <code>/dev/sdh</code> or <code>xvdh</code>).</p>
   * @public
   */
  DeviceName?: string | undefined;

  /**
   * <p>The virtual device name.</p>
   * @public
   */
  VirtualName?: string | undefined;

  /**
   * <p>Parameters used to automatically set up EBS volumes when the instance is
   *          launched.</p>
   * @public
   */
  Ebs?: EbsBlockDeviceResponse | undefined;

  /**
   * <p>Suppresses the specified device included in the block device mapping.</p>
   * @public
   */
  NoDevice?: string | undefined;
}

/**
 * <p>The minimum and maximum baseline bandwidth to Amazon EBS, in Mbps. For more information, see
 *             <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-optimized.html">Amazon
 *             EBS–optimized instances</a> in the <i>Amazon EC2 User Guide</i>.</p>
 * @public
 */
export interface BaselineEbsBandwidthMbps {
  /**
   * <p>The minimum baseline bandwidth, in Mbps. If this parameter is not specified, there is no
   *          minimum limit.</p>
   * @public
   */
  Min?: number | undefined;

  /**
   * <p>The maximum baseline bandwidth, in Mbps. If this parameter is not specified, there is no
   *          maximum limit.</p>
   * @public
   */
  Max?: number | undefined;
}

/**
 * <p>Specify an instance family to use as the baseline reference for CPU performance. All
 *          instance types that match your specified attributes will be compared against the CPU
 *          performance of the referenced instance family, regardless of CPU manufacturer or
 *          architecture.</p>
 *          <note>
 *             <p>Currently, only one instance family can be specified in the list.</p>
 *          </note>
 * @public
 */
export interface PerformanceFactorReference {
  /**
   * <p>The instance family to use as a baseline reference.</p>
   *          <note>
   *             <p>Ensure that you specify the correct value for the instance family. The instance
   *             family is everything before the period (<code>.</code>) in the instance type name. For
   *             example, in the instance type <code>c6i.large</code>, the instance family is
   *             <code>c6i</code>, not <code>c6</code>. For more information, see <a href="https://docs.aws.amazon.com/ec2/latest/instancetypes/instance-type-names.html">Amazon EC2
   *                instance type naming conventions</a> in <i>Amazon EC2 Instance
   *                   Types</i>.</p>
   *          </note>
   *          <p>The following instance families are <i>not supported</i> for performance
   *          protection:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>c1</code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>g3</code> | <code>g3s</code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>hpc7g</code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>m1</code> | <code>m2</code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>mac1</code> | <code>mac2</code> | <code>mac2-m1ultra</code> |
   *                <code>mac2-m2</code> | <code>mac2-m2pro</code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>p3dn</code> | <code>p4d</code> | <code>p5</code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>t1</code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>u-12tb1</code> | <code>u-18tb1</code> | <code>u-24tb1</code> |
   *                <code>u-3tb1</code> | <code>u-6tb1</code> | <code>u-9tb1</code> |
   *                <code>u7i-12tb</code> | <code>u7in-16tb</code> | <code>u7in-24tb</code> |
   *                <code>u7in-32tb</code>
   *                </p>
   *             </li>
   *          </ul>
   *          <p>If you enable performance protection by specifying a supported instance family, the
   *          returned instance types will exclude the above unsupported instance families.</p>
   *          <p>If you specify an unsupported instance family as a value for baseline performance, the
   *          API returns an empty response for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_GetInstanceTypesFromInstanceRequirements">GetInstanceTypesFromInstanceRequirements</a> and an exception for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet">CreateFleet</a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RequestSpotFleet">RequestSpotFleet</a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ModifyFleet">ModifyFleet</a>, and <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ModifySpotFleetRequest">ModifySpotFleetRequest</a>.</p>
   * @public
   */
  InstanceFamily?: string | undefined;
}

/**
 * <p>The CPU performance to consider, using an instance family as the baseline reference.</p>
 * @public
 */
export interface CpuPerformanceFactor {
  /**
   * <p>Specify an instance family to use as the baseline reference for CPU performance. All
   *          instance types that match your specified attributes will be compared against the CPU
   *          performance of the referenced instance family, regardless of CPU manufacturer or
   *          architecture differences.</p>
   *          <note>
   *             <p>Currently, only one instance family can be specified in the list.</p>
   *          </note>
   * @public
   */
  References?: PerformanceFactorReference[] | undefined;
}

/**
 * <p>The baseline performance to consider, using an instance family as a baseline reference.
 *          The instance family establishes the lowest acceptable level of performance. Amazon EC2 uses this
 *          baseline to guide instance type selection, but there is no guarantee that the selected
 *          instance types will always exceed the baseline for every application.</p>
 *          <p>Currently, this parameter only supports CPU performance as a baseline performance
 *          factor. For example, specifying <code>c6i</code> would use the CPU performance of the
 *          <code>c6i</code> family as the baseline reference.</p>
 * @public
 */
export interface BaselinePerformanceFactors {
  /**
   * <p>The CPU performance to consider, using an instance family as the baseline reference.</p>
   * @public
   */
  Cpu?: CpuPerformanceFactor | undefined;
}

/**
 * <p>The minimum and maximum amount of memory per vCPU, in GiB.</p>
 *          <p></p>
 * @public
 */
export interface MemoryGiBPerVCpu {
  /**
   * <p>The minimum amount of memory per vCPU, in GiB. If this parameter is not specified, there is
   *          no minimum limit.</p>
   * @public
   */
  Min?: number | undefined;

  /**
   * <p>The maximum amount of memory per vCPU, in GiB. If this parameter is not specified, there is
   *          no maximum limit.</p>
   * @public
   */
  Max?: number | undefined;
}

/**
 * <p>The minimum and maximum amount of memory, in MiB.</p>
 * @public
 */
export interface MemoryMiB {
  /**
   * <p>The minimum amount of memory, in MiB. If this parameter is not specified, there is no minimum
   *          limit.</p>
   * @public
   */
  Min?: number | undefined;

  /**
   * <p>The maximum amount of memory, in MiB. If this parameter is not specified, there is no
   *          maximum limit.</p>
   * @public
   */
  Max?: number | undefined;
}

/**
 * <p>The minimum and maximum amount of network bandwidth, in gigabits per second (Gbps).</p>
 *          <note>
 *             <p>Setting the minimum bandwidth does not guarantee that your instance will achieve the
 *             minimum bandwidth. Amazon EC2 will identify instance types that support the specified minimum
 *             bandwidth, but the actual bandwidth of your instance might go below the specified minimum
 *             at times. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-network-bandwidth.html#available-instance-bandwidth">Available instance bandwidth</a> in the
 *             <i>Amazon EC2 User Guide</i>.</p>
 *          </note>
 * @public
 */
export interface NetworkBandwidthGbps {
  /**
   * <p>The minimum amount of network bandwidth, in Gbps. If this parameter is not specified, there is no minimum
   *          limit.</p>
   * @public
   */
  Min?: number | undefined;

  /**
   * <p>The maximum amount of network bandwidth, in Gbps. If this parameter is not specified, there is no
   *          maximum limit.</p>
   * @public
   */
  Max?: number | undefined;
}

/**
 * <p>The minimum and maximum number of network interfaces.</p>
 * @public
 */
export interface NetworkInterfaceCount {
  /**
   * <p>The minimum number of network interfaces. If this parameter is not specified, there is no
   *          minimum limit.</p>
   * @public
   */
  Min?: number | undefined;

  /**
   * <p>The maximum number of network interfaces. If this parameter is not specified, there is no
   *          maximum limit.</p>
   * @public
   */
  Max?: number | undefined;
}

/**
 * <p>The minimum and maximum amount of total local storage, in GB.</p>
 * @public
 */
export interface TotalLocalStorageGB {
  /**
   * <p>The minimum amount of total local storage, in GB. If this parameter is not specified, there is
   *          no minimum limit.</p>
   * @public
   */
  Min?: number | undefined;

  /**
   * <p>The maximum amount of total local storage, in GB. If this parameter is not specified, there is
   *          no maximum limit.</p>
   * @public
   */
  Max?: number | undefined;
}

/**
 * <p>The minimum and maximum number of vCPUs.</p>
 * @public
 */
export interface VCpuCountRange {
  /**
   * <p>The minimum number of vCPUs. If the value is <code>0</code>, there is no minimum
   *          limit.</p>
   * @public
   */
  Min?: number | undefined;

  /**
   * <p>The maximum number of vCPUs. If this parameter is not specified, there is no maximum
   *          limit.</p>
   * @public
   */
  Max?: number | undefined;
}

/**
 * <p>The attributes for the instance types. When you specify instance attributes, Amazon EC2 will
 *          identify instance types with these attributes.</p>
 *          <p>You must specify <code>VCpuCount</code> and <code>MemoryMiB</code>. All other attributes
 *          are optional. Any unspecified optional attribute is set to its default.</p>
 *          <p>When you specify multiple attributes, you get instance types that satisfy all of the
 *          specified attributes. If you specify multiple values for an attribute, you get instance
 *          types that satisfy any of the specified values.</p>
 *          <p>To limit the list of instance types from which Amazon EC2 can identify matching instance types,
 *          you can use one of the following parameters, but not both in the same request:</p>
 *          <ul>
 *             <li>
 *                <p>
 *                   <code>AllowedInstanceTypes</code> - The instance types to include in the list. All
 *                other instance types are ignored, even if they match your specified attributes.</p>
 *             </li>
 *             <li>
 *                <p>
 *                   <code>ExcludedInstanceTypes</code> - The instance types to exclude from the list,
 *                even if they match your specified attributes.</p>
 *             </li>
 *          </ul>
 *          <note>
 *             <p>If you specify <code>InstanceRequirements</code>, you can't specify
 *             <code>InstanceType</code>.</p>
 *             <p>Attribute-based instance type selection is only supported when using Auto Scaling
 *             groups, EC2 Fleet, and Spot Fleet to launch instances. If you plan to use the launch template in
 *             the <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-launch-instance-wizard.html">launch instance
 *                wizard</a> or with the <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RunInstances.html">RunInstances API</a>, you
 *             can't specify <code>InstanceRequirements</code>.</p>
 *          </note>
 *          <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-mixed-instances-group-attribute-based-instance-type-selection.html">Create mixed instances group using attribute-based instance type selection</a> in
 *          the <i>Amazon EC2 Auto Scaling User Guide</i>, and also <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-fleet-attribute-based-instance-type-selection.html">Specify attributes for instance type selection for EC2 Fleet or Spot Fleet</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-placement-score.html">Spot
 *             placement score</a> in the <i>Amazon EC2 User Guide</i>.</p>
 * @public
 */
export interface InstanceRequirements {
  /**
   * <p>The minimum and maximum number of vCPUs.</p>
   * @public
   */
  VCpuCount?: VCpuCountRange | undefined;

  /**
   * <p>The minimum and maximum amount of memory, in MiB.</p>
   * @public
   */
  MemoryMiB?: MemoryMiB | undefined;

  /**
   * <p>The CPU manufacturers to include.</p>
   *          <ul>
   *             <li>
   *                <p>For instance types with Intel CPUs, specify <code>intel</code>.</p>
   *             </li>
   *             <li>
   *                <p>For instance types with AMD CPUs, specify <code>amd</code>.</p>
   *             </li>
   *             <li>
   *                <p>For instance types with Amazon Web Services CPUs, specify <code>amazon-web-services</code>.</p>
   *             </li>
   *             <li>
   *                <p>For instance types with Apple CPUs, specify <code>apple</code>.</p>
   *             </li>
   *          </ul>
   *          <note>
   *             <p>Don't confuse the CPU manufacturer with the CPU architecture. Instances will
   *          be launched with a compatible CPU architecture based on the Amazon Machine Image (AMI) that you
   *          specify in your launch template.</p>
   *          </note>
   *          <p>Default: Any manufacturer</p>
   * @public
   */
  CpuManufacturers?: CpuManufacturer[] | undefined;

  /**
   * <p>The minimum and maximum amount of memory per vCPU, in GiB.</p>
   *          <p>Default: No minimum or maximum limits</p>
   * @public
   */
  MemoryGiBPerVCpu?: MemoryGiBPerVCpu | undefined;

  /**
   * <p>The instance types to exclude.</p>
   *          <p>You can use strings with one or more wild cards, represented by
   *       an asterisk (<code>*</code>), to exclude an instance type, size, or generation. The
   *       following are examples: <code>m5.8xlarge</code>, <code>c5*.*</code>, <code>m5a.*</code>,
   *       <code>r*</code>, <code>*3*</code>.</p>
   *          <p>For example, if you specify <code>c5*</code>,Amazon EC2 will exclude the entire C5 instance
   *       family, which includes all C5a and C5n instance types. If you specify
   *       <code>m5a.*</code>, Amazon EC2 will exclude all the M5a instance types, but not the M5n
   *       instance types.</p>
   *          <note>
   *             <p>If you specify <code>ExcludedInstanceTypes</code>, you can't specify <code>AllowedInstanceTypes</code>.</p>
   *          </note>
   *          <p>Default: No excluded instance types</p>
   * @public
   */
  ExcludedInstanceTypes?: string[] | undefined;

  /**
   * <p>Indicates whether current or previous generation instance types are included. The
   *       current generation instance types are recommended for use. Current generation instance types are
   *       typically the latest two to three generations in each instance family. For more
   *       information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">Instance types</a> in the
   *       <i>Amazon EC2 User Guide</i>.</p>
   *          <p>For current generation instance types, specify <code>current</code>.</p>
   *          <p>For previous generation instance types, specify <code>previous</code>.</p>
   *          <p>Default: Current and previous generation instance types</p>
   * @public
   */
  InstanceGenerations?: InstanceGeneration[] | undefined;

  /**
   * <p>[Price protection] The price protection threshold for Spot Instances, as a percentage higher than
   *          an identified Spot price. The identified Spot price is the Spot price of the lowest priced
   *          current generation C, M, or R instance type with your specified attributes. If no current
   *          generation C, M, or R instance type matches your attributes, then the identified Spot price
   *          is from the lowest priced current generation instance types, and failing that, from the
   *          lowest priced previous generation instance types that match your attributes. When Amazon EC2
   *          selects instance types with your attributes, it will exclude instance types whose Spot
   *          price exceeds your specified threshold.</p>
   *          <p>The parameter accepts an integer, which Amazon EC2 interprets as a percentage.</p>
   *          <p>If you set <code>TargetCapacityUnitType</code> to <code>vcpu</code> or
   *             <code>memory-mib</code>, the price protection threshold is applied based on the per-vCPU
   *          or per-memory price instead of the per-instance price.</p>
   *          <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_GetSpotPlacementScores.html">GetSpotPlacementScores</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_GetInstanceTypesFromInstanceRequirements.html">GetInstanceTypesFromInstanceRequirements</a>.</p>
   *          <note>
   *             <p>Only one of <code>SpotMaxPricePercentageOverLowestPrice</code> or
   *                <code>MaxSpotPriceAsPercentageOfOptimalOnDemandPrice</code> can be specified. If you
   *             don't specify either, Amazon EC2 will automatically apply optimal price protection to
   *             consistently select from a wide range of instance types. To indicate no price protection
   *             threshold for Spot Instances, meaning you want to consider all instance types that match your
   *             attributes, include one of these parameters and specify a high value, such as
   *                <code>999999</code>.</p>
   *          </note>
   *          <p>Default: <code>100</code>
   *          </p>
   * @public
   */
  SpotMaxPricePercentageOverLowestPrice?: number | undefined;

  /**
   * <p>[Price protection] The price protection threshold for On-Demand Instances, as a percentage higher
   *          than an identified On-Demand price. The identified On-Demand price is the price of the
   *          lowest priced current generation C, M, or R instance type with your specified attributes.
   *          When Amazon EC2 selects instance types with your attributes, it will exclude instance types
   *          whose price exceeds your specified threshold.</p>
   *          <p>The parameter accepts an integer, which Amazon EC2 interprets as a percentage.</p>
   *          <p>To turn off price protection, specify a high value, such as <code>999999</code>.</p>
   *          <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_GetSpotPlacementScores.html">GetSpotPlacementScores</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_GetInstanceTypesFromInstanceRequirements.html">GetInstanceTypesFromInstanceRequirements</a>.</p>
   *          <note>
   *             <p>If you set <code>TargetCapacityUnitType</code> to <code>vcpu</code> or
   *          <code>memory-mib</code>, the price protection threshold is applied based on the
   *          per-vCPU or per-memory price instead of the per-instance price.</p>
   *          </note>
   *          <p>Default: <code>20</code>
   *          </p>
   * @public
   */
  OnDemandMaxPricePercentageOverLowestPrice?: number | undefined;

  /**
   * <p>Indicates whether bare metal instance types must be included, excluded, or required.</p>
   *          <ul>
   *             <li>
   *                <p>To include bare metal instance types, specify <code>included</code>.</p>
   *             </li>
   *             <li>
   *                <p>To require only bare metal instance types, specify <code>required</code>.</p>
   *             </li>
   *             <li>
   *                <p>To exclude bare metal instance types, specify <code>excluded</code>.</p>
   *             </li>
   *          </ul>
   *          <p>Default: <code>excluded</code>
   *          </p>
   * @public
   */
  BareMetal?: BareMetal | undefined;

  /**
   * <p>Indicates whether burstable performance T instance types are included, excluded, or required. For more information, see
   *       <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/burstable-performance-instances.html">Burstable performance instances</a>.</p>
   *          <ul>
   *             <li>
   *                <p>To include burstable performance instance types, specify <code>included</code>.</p>
   *             </li>
   *             <li>
   *                <p>To require only burstable performance instance types, specify <code>required</code>.</p>
   *             </li>
   *             <li>
   *                <p>To exclude burstable performance instance types, specify <code>excluded</code>.</p>
   *             </li>
   *          </ul>
   *          <p>Default: <code>excluded</code>
   *          </p>
   * @public
   */
  BurstablePerformance?: BurstablePerformance | undefined;

  /**
   * <p>Indicates whether instance types must support hibernation for On-Demand
   *          Instances.</p>
   *          <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_GetSpotPlacementScores.html">GetSpotPlacementScores</a>.</p>
   *          <p>Default: <code>false</code>
   *          </p>
   * @public
   */
  RequireHibernateSupport?: boolean | undefined;

  /**
   * <p>The minimum and maximum number of network interfaces.</p>
   *          <p>Default: No minimum or maximum limits</p>
   * @public
   */
  NetworkInterfaceCount?: NetworkInterfaceCount | undefined;

  /**
   * <p>Indicates whether instance types with instance store volumes are included, excluded, or required. For more information,
   *             <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/InstanceStorage.html">Amazon
   *             EC2 instance store</a> in the <i>Amazon EC2 User Guide</i>.</p>
   *          <ul>
   *             <li>
   *                <p>To include instance types with instance store volumes, specify
   *                <code>included</code>.</p>
   *             </li>
   *             <li>
   *                <p>To require only instance types with instance store volumes, specify
   *                   <code>required</code>.</p>
   *             </li>
   *             <li>
   *                <p>To exclude instance types with instance store volumes, specify
   *                <code>excluded</code>.</p>
   *             </li>
   *          </ul>
   *          <p>Default: <code>included</code>
   *          </p>
   * @public
   */
  LocalStorage?: LocalStorage | undefined;

  /**
   * <p>The type of local storage that is required.</p>
   *          <ul>
   *             <li>
   *                <p>For instance types with hard disk drive (HDD) storage, specify <code>hdd</code>.</p>
   *             </li>
   *             <li>
   *                <p>For instance types with solid state drive (SSD) storage, specify
   *                <code>ssd</code>.</p>
   *             </li>
   *          </ul>
   *          <p>Default: <code>hdd</code> and <code>ssd</code>
   *          </p>
   * @public
   */
  LocalStorageTypes?: LocalStorageType[] | undefined;

  /**
   * <p>The minimum and maximum amount of total local storage, in GB.</p>
   *          <p>Default: No minimum or maximum limits</p>
   * @public
   */
  TotalLocalStorageGB?: TotalLocalStorageGB | undefined;

  /**
   * <p>The minimum and maximum baseline bandwidth to Amazon EBS, in Mbps. For more information, see
   *             <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-optimized.html">Amazon
   *             EBS–optimized instances</a> in the <i>Amazon EC2 User Guide</i>.</p>
   *          <p>Default: No minimum or maximum limits</p>
   * @public
   */
  BaselineEbsBandwidthMbps?: BaselineEbsBandwidthMbps | undefined;

  /**
   * <p>The accelerator types that must be on the instance type.</p>
   *          <ul>
   *             <li>
   *                <p>For instance types with FPGA accelerators, specify <code>fpga</code>.</p>
   *             </li>
   *             <li>
   *                <p>For instance types with GPU accelerators, specify <code>gpu</code>.</p>
   *             </li>
   *             <li>
   *                <p>For instance types with Inference accelerators, specify <code>inference</code>.</p>
   *             </li>
   *             <li>
   *                <p>For instance types with Media accelerators, specify <code>media</code>.</p>
   *             </li>
   *          </ul>
   *          <p>Default: Any accelerator type</p>
   * @public
   */
  AcceleratorTypes?: AcceleratorType[] | undefined;

  /**
   * <p>The minimum and maximum number of accelerators (GPUs, FPGAs, or Amazon Web Services Inferentia chips) on
   *          an instance.</p>
   *          <p>To exclude accelerator-enabled instance types, set <code>Max</code> to <code>0</code>.</p>
   *          <p>Default: No minimum or maximum limits</p>
   * @public
   */
  AcceleratorCount?: AcceleratorCount | undefined;

  /**
   * <p>Indicates whether instance types must have accelerators by specific manufacturers.</p>
   *          <ul>
   *             <li>
   *                <p>For instance types with Amazon Web Services devices, specify <code>amazon-web-services</code>.</p>
   *             </li>
   *             <li>
   *                <p>For instance types with AMD devices, specify <code>amd</code>.</p>
   *             </li>
   *             <li>
   *                <p>For instance types with Habana devices, specify <code>habana</code>.</p>
   *             </li>
   *             <li>
   *                <p>For instance types with NVIDIA devices, specify <code>nvidia</code>.</p>
   *             </li>
   *             <li>
   *                <p>For instance types with Xilinx devices, specify <code>xilinx</code>.</p>
   *             </li>
   *          </ul>
   *          <p>Default: Any manufacturer</p>
   * @public
   */
  AcceleratorManufacturers?: AcceleratorManufacturer[] | undefined;

  /**
   * <p>The accelerators that must be on the instance type.</p>
   *          <ul>
   *             <li>
   *                <p>For instance types with NVIDIA A10G GPUs, specify <code>a10g</code>.</p>
   *             </li>
   *             <li>
   *                <p>For instance types with NVIDIA A100 GPUs, specify <code>a100</code>.</p>
   *             </li>
   *             <li>
   *                <p>For instance types with NVIDIA H100 GPUs, specify <code>h100</code>.</p>
   *             </li>
   *             <li>
   *                <p>For instance types with Amazon Web Services Inferentia chips, specify <code>inferentia</code>.</p>
   *             </li>
   *             <li>
   *                <p>For instance types with Amazon Web Services Inferentia2 chips, specify <code>inferentia2</code>.</p>
   *             </li>
   *             <li>
   *                <p>For instance types with Habana Gaudi HL-205 GPUs, specify <code>gaudi-hl-205</code>.</p>
   *             </li>
   *             <li>
   *                <p>For instance types with NVIDIA GRID K520 GPUs, specify <code>k520</code>.</p>
   *             </li>
   *             <li>
   *                <p>For instance types with NVIDIA K80 GPUs, specify <code>k80</code>.</p>
   *             </li>
   *             <li>
   *                <p>For instance types with NVIDIA L4 GPUs, specify <code>l4</code>.</p>
   *             </li>
   *             <li>
   *                <p>For instance types with NVIDIA L40S GPUs, specify <code>l40s</code>.</p>
   *             </li>
   *             <li>
   *                <p>For instance types with NVIDIA M60 GPUs, specify <code>m60</code>.</p>
   *             </li>
   *             <li>
   *                <p>For instance types with AMD Radeon Pro V520 GPUs, specify <code>radeon-pro-v520</code>.</p>
   *             </li>
   *             <li>
   *                <p>For instance types with Amazon Web Services Trainium chips, specify <code>trainium</code>.</p>
   *             </li>
   *             <li>
   *                <p>For instance types with Amazon Web Services Trainium2 chips, specify <code>trainium2</code>.</p>
   *             </li>
   *             <li>
   *                <p>For instance types with NVIDIA T4 GPUs, specify <code>t4</code>.</p>
   *             </li>
   *             <li>
   *                <p>For instance types with NVIDIA T4G GPUs, specify <code>t4g</code>.</p>
   *             </li>
   *             <li>
   *                <p>For instance types with Xilinx U30 cards, specify <code>u30</code>.</p>
   *             </li>
   *             <li>
   *                <p>For instance types with Xilinx VU9P FPGAs, specify <code>vu9p</code>.</p>
   *             </li>
   *             <li>
   *                <p>For instance types with NVIDIA V100 GPUs, specify <code>v100</code>.</p>
   *             </li>
   *          </ul>
   *          <p>Default: Any accelerator</p>
   * @public
   */
  AcceleratorNames?: AcceleratorName[] | undefined;

  /**
   * <p>The minimum and maximum amount of total accelerator memory, in MiB.</p>
   *          <p>Default: No minimum or maximum limits</p>
   * @public
   */
  AcceleratorTotalMemoryMiB?: AcceleratorTotalMemoryMiB | undefined;

  /**
   * <p>The minimum and maximum amount of network bandwidth, in gigabits per second (Gbps).</p>
   *          <p>Default: No minimum or maximum limits</p>
   * @public
   */
  NetworkBandwidthGbps?: NetworkBandwidthGbps | undefined;

  /**
   * <p>The instance types to apply your specified attributes against. All other instance types
   *          are ignored, even if they match your specified attributes.</p>
   *          <p>You can use strings with one or more wild cards, represented by
   *          an asterisk (<code>*</code>), to allow an instance type, size, or generation. The
   *          following are examples: <code>m5.8xlarge</code>, <code>c5*.*</code>, <code>m5a.*</code>,
   *          <code>r*</code>, <code>*3*</code>.</p>
   *          <p>For example, if you specify <code>c5*</code>,Amazon EC2 will allow the entire C5 instance
   *          family, which includes all C5a and C5n instance types. If you specify
   *          <code>m5a.*</code>, Amazon EC2 will allow all the M5a instance types, but not the M5n
   *          instance types.</p>
   *          <note>
   *             <p>If you specify <code>AllowedInstanceTypes</code>, you can't specify <code>ExcludedInstanceTypes</code>.</p>
   *          </note>
   *          <p>Default: All instance types</p>
   * @public
   */
  AllowedInstanceTypes?: string[] | undefined;

  /**
   * <p>[Price protection] The price protection threshold for Spot Instances, as a percentage of an
   *          identified On-Demand price. The identified On-Demand price is the price of the lowest
   *          priced current generation C, M, or R instance type with your specified attributes. If no
   *          current generation C, M, or R instance type matches your attributes, then the identified
   *          price is from the lowest priced current generation instance types, and failing that, from
   *          the lowest priced previous generation instance types that match your attributes. When Amazon EC2
   *          selects instance types with your attributes, it will exclude instance types whose price
   *          exceeds your specified threshold.</p>
   *          <p>The parameter accepts an integer, which Amazon EC2 interprets as a percentage.</p>
   *          <p>If you set <code>TargetCapacityUnitType</code> to <code>vcpu</code> or
   *             <code>memory-mib</code>, the price protection threshold is based on the per vCPU or per
   *          memory price instead of the per instance price.</p>
   *          <note>
   *             <p>Only one of <code>SpotMaxPricePercentageOverLowestPrice</code> or
   *                <code>MaxSpotPriceAsPercentageOfOptimalOnDemandPrice</code> can be specified. If you
   *             don't specify either, Amazon EC2 will automatically apply optimal price protection to
   *             consistently select from a wide range of instance types. To indicate no price protection
   *             threshold for Spot Instances, meaning you want to consider all instance types that match your
   *             attributes, include one of these parameters and specify a high value, such as
   *                <code>999999</code>.</p>
   *          </note>
   * @public
   */
  MaxSpotPriceAsPercentageOfOptimalOnDemandPrice?: number | undefined;

  /**
   * <p>The baseline performance to consider, using an instance family as a baseline reference.
   *          The instance family establishes the lowest acceptable level of performance. Amazon EC2 uses this
   *          baseline to guide instance type selection, but there is no guarantee that the selected
   *          instance types will always exceed the baseline for every application. Currently, this
   *          parameter only supports CPU performance as a baseline performance factor. For more
   *          information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-fleet-attribute-based-instance-type-selection.html#ec2fleet-abis-performance-protection">Performance protection</a> in the <i>Amazon EC2 User Guide</i>.</p>
   * @public
   */
  BaselinePerformanceFactors?: BaselinePerformanceFactors | undefined;

  /**
   * <p>Specifies whether instance types must support encrypting in-transit traffic between
   *          instances. For more information, including the supported instance types, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/data-protection.html#encryption-transit">Encryption in
   *             transit</a> in the <i>Amazon EC2 User Guide</i>.</p>
   *          <p>Default: <code>false</code>
   *          </p>
   * @public
   */
  RequireEncryptionInTransit?: boolean | undefined;
}

/**
 * <p>Describes the placement of an instance.</p>
 * @public
 */
export interface PlacementResponse {
  /**
   * <p>The name of the placement group that the instance is in.</p>
   * @public
   */
  GroupName?: string | undefined;
}

/**
 * <p>Describes overrides for a launch template.</p>
 * @public
 */
export interface FleetLaunchTemplateOverrides {
  /**
   * <p>The instance type.</p>
   *          <p>
   *             <code>mac1.metal</code> is not supported as a launch template override.</p>
   *          <note>
   *             <p>If you specify <code>InstanceType</code>, you can't specify
   *                <code>InstanceRequirements</code>.</p>
   *          </note>
   * @public
   */
  InstanceType?: _InstanceType | undefined;

  /**
   * <p>The maximum price per unit hour that you are willing to pay for a Spot Instance. We do not
   *          recommend using this parameter because it can lead to increased interruptions. If you
   *          do not specify this parameter, you will pay the current Spot price.
   *       </p>
   *          <important>
   *             <p>If you specify a maximum price, your instances will be interrupted more frequently
   *          than if you do not specify this parameter.</p>
   *             <p>If you specify a maximum price, it must be more than USD $0.001. Specifying a value
   *          below USD $0.001 will result in an <code>InvalidParameterValue</code> error
   *          message.</p>
   *          </important>
   * @public
   */
  MaxPrice?: string | undefined;

  /**
   * <p>The ID of the subnet in which to launch the instances.</p>
   * @public
   */
  SubnetId?: string | undefined;

  /**
   * <p>The Availability Zone in which to launch the instances. For example,
   *             <code>us-east-2a</code>.</p>
   *          <p>Either <code>AvailabilityZone</code> or <code>AvailabilityZoneId</code> must be specified in the request, but not both.</p>
   * @public
   */
  AvailabilityZone?: string | undefined;

  /**
   * <p>The number of units provided by the specified instance type. These are the same units
   *          that you chose to set the target capacity in terms of instances, or a performance
   *          characteristic such as vCPUs, memory, or I/O.</p>
   *          <p>If the target capacity divided by this value is not a whole number, Amazon EC2 rounds the
   *          number of instances to the next whole number. If this value is not specified, the default
   *          is 1.</p>
   *          <note>
   *             <p>When specifying weights, the price used in the <code>lowest-price</code> and
   *             <code>price-capacity-optimized</code> allocation strategies is per
   *             <i>unit</i> hour (where the instance price is divided by the specified
   *             weight). However, if all the specified weights are above the requested
   *             <code>TargetCapacity</code>, resulting in only 1 instance being launched, the price
   *             used is per <i>instance</i> hour.</p>
   *          </note>
   * @public
   */
  WeightedCapacity?: number | undefined;

  /**
   * <p>The priority for the launch template override. The highest priority is launched
   *          first.</p>
   *          <p>If the On-Demand <code>AllocationStrategy</code> is set to <code>prioritized</code>,
   *          EC2 Fleet uses priority to determine which launch template override to use first in fulfilling
   *          On-Demand capacity.</p>
   *          <p>If the Spot <code>AllocationStrategy</code> is set to
   *             <code>capacity-optimized-prioritized</code>, EC2 Fleet uses priority on a best-effort basis
   *          to determine which launch template override to use in fulfilling Spot capacity, but
   *          optimizes for capacity first.</p>
   *          <p>Valid values are whole numbers starting at <code>0</code>. The lower the number, the
   *          higher the priority. If no number is set, the override has the lowest priority. You can set
   *          the same priority for different launch template overrides.</p>
   * @public
   */
  Priority?: number | undefined;

  /**
   * <p>The location where the instance launched, if applicable.</p>
   * @public
   */
  Placement?: PlacementResponse | undefined;

  /**
   * <p>The attributes for the instance types. When you specify instance attributes, Amazon EC2 will
   *          identify instance types with those attributes.</p>
   *          <note>
   *             <p>If you specify <code>InstanceRequirements</code>, you can't specify
   *             <code>InstanceType</code>.</p>
   *          </note>
   * @public
   */
  InstanceRequirements?: InstanceRequirements | undefined;

  /**
   * <p>The ID of the AMI in the format <code>ami-17characters00000</code>.</p>
   *          <p>Alternatively, you can specify a Systems Manager parameter, using one of the following
   *          formats. The Systems Manager parameter will resolve to an AMI ID on launch.</p>
   *          <p>To reference a public parameter:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>resolve:ssm:<i>public-parameter</i>
   *                   </code>
   *                </p>
   *             </li>
   *          </ul>
   *          <p>To reference a parameter stored in the same account:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>resolve:ssm:<i>parameter-name</i>
   *                   </code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>resolve:ssm:<i>parameter-name:version-number</i>
   *                   </code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>resolve:ssm:<i>parameter-name:label</i>
   *                   </code>
   *                </p>
   *             </li>
   *          </ul>
   *          <p>To reference a parameter shared from another Amazon Web Services account:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>resolve:ssm:<i>parameter-ARN</i>
   *                   </code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>resolve:ssm:<i>parameter-ARN:version-number</i>
   *                   </code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>resolve:ssm:<i>parameter-ARN:label</i>
   *                   </code>
   *                </p>
   *             </li>
   *          </ul>
   *          <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/create-launch-template.html#use-an-ssm-parameter-instead-of-an-ami-id">Use a Systems Manager parameter instead of an AMI ID</a> in the
   *             <i>Amazon EC2 User Guide</i>.</p>
   *          <note>
   *             <p>This parameter is only available for fleets of type <code>instant</code>. For fleets
   *             of type <code>maintain</code> and <code>request</code>, you must specify the AMI ID in
   *             the launch template.</p>
   *          </note>
   * @public
   */
  ImageId?: string | undefined;

  /**
   * <p>The block device mappings, which define the EBS volumes and instance store volumes to
   *          attach to the instance at launch.</p>
   *          <p>Supported only for fleets of type <code>instant</code>.</p>
   *          <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/block-device-mapping-concepts.html">Block device mappings
   *             for volumes on Amazon EC2 instances</a> in the <i>Amazon EC2 User
   *          Guide</i>.</p>
   * @public
   */
  BlockDeviceMappings?: BlockDeviceMappingResponse[] | undefined;

  /**
   * <p>The ID of the Availability Zone in which to launch the instances. For example,
   *             <code>use2-az1</code>.</p>
   *          <p>Either <code>AvailabilityZone</code> or <code>AvailabilityZoneId</code> must be
   *          specified in the request, but not both.</p>
   * @public
   */
  AvailabilityZoneId?: string | undefined;
}

/**
 * <p>Describes a launch template and overrides.</p>
 * @public
 */
export interface LaunchTemplateAndOverridesResponse {
  /**
   * <p>The launch template.</p>
   * @public
   */
  LaunchTemplateSpecification?: FleetLaunchTemplateSpecification | undefined;

  /**
   * <p>Any parameters that you specify override the same parameters in the launch
   *          template.</p>
   * @public
   */
  Overrides?: FleetLaunchTemplateOverrides | undefined;
}

/**
 * <p>Describes the instances that could not be launched by the fleet.</p>
 * @public
 */
export interface CreateFleetError {
  /**
   * <p>The launch templates and overrides that were used for launching the instances. The
   *          values that you specify in the Overrides replace the values in the launch template.</p>
   * @public
   */
  LaunchTemplateAndOverrides?: LaunchTemplateAndOverridesResponse | undefined;

  /**
   * <p>Indicates if the instance that could not be launched was a Spot, On-Demand, Capacity Block for ML,
   *          or interruptible Capacity Reservation instance. If you are using <code>ReservedCapacityOptions</code> with
   *          <code>on-demand-capacity-reservation</code> in the <code>ReservationTypes</code> list, the
   *          value can also be <code>on-demand-capacity-reservation</code>.</p>
   * @public
   */
  Lifecycle?: InstanceLifecycle | undefined;

  /**
   * <p>The error code that indicates why the instance could not be launched. For more
   *          information about error codes, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/errors-overview.html">Error codes</a>.</p>
   * @public
   */
  ErrorCode?: string | undefined;

  /**
   * <p>The error message that describes why the instance could not be launched. For more
   *          information about error messages, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/errors-overview.html">Error codes</a>.</p>
   * @public
   */
  ErrorMessage?: string | undefined;
}

/**
 * <p>Describes the instances that were launched by the fleet.</p>
 * @public
 */
export interface CreateFleetInstance {
  /**
   * <p>The launch templates and overrides that were used for launching the instances. The
   *          values that you specify in the Overrides replace the values in the launch template.</p>
   * @public
   */
  LaunchTemplateAndOverrides?: LaunchTemplateAndOverridesResponse | undefined;

  /**
   * <p>Indicates if the instance that was launched is a Spot, On-Demand, Capacity Block for ML,
   *          or interruptible Capacity Reservation instance.</p>
   * @public
   */
  Lifecycle?: InstanceLifecycle | undefined;

  /**
   * <p>The IDs of the instances.</p>
   * @public
   */
  InstanceIds?: string[] | undefined;

  /**
   * <p>The instance type.</p>
   * @public
   */
  InstanceType?: _InstanceType | undefined;

  /**
   * <p>The value is <code>windows</code> for Windows instances in an EC2 Fleet. Otherwise, the value is
   *          blank.</p>
   * @public
   */
  Platform?: PlatformValues | undefined;

  /**
   * <p>The ID of the Availability Zone in which the instance was launched. For example,
   *             <code>use2-az1</code>.</p>
   *          <p>Supported only for fleets of type <code>instant</code>.</p>
   * @public
   */
  AvailabilityZoneId?: string | undefined;

  /**
   * <p>The name of the Availability Zone in which the instance was launched. For example,
   *             <code>us-east-2a</code>.</p>
   *          <p>Supported only for fleets of type <code>instant</code>.</p>
   * @public
   */
  AvailabilityZone?: string | undefined;

  /**
   * <p>The ID of the subnet in which the instance was launched.</p>
   *          <p>Supported only for fleets of type <code>instant</code>.</p>
   * @public
   */
  SubnetId?: string | undefined;
}

/**
 * @public
 */
export interface CreateFleetResult {
  /**
   * <p>The ID of the EC2 Fleet.</p>
   * @public
   */
  FleetId?: string | undefined;

  /**
   * <p>Information about the instances that could not be launched by the fleet. Supported only for
   *             fleets of type <code>instant</code>.</p>
   * @public
   */
  Errors?: CreateFleetError[] | undefined;

  /**
   * <p>Information about the instances that were launched by the fleet. Supported only for
   *             fleets of type <code>instant</code>.</p>
   * @public
   */
  Instances?: CreateFleetInstance[] | undefined;
}

/**
 * <p>Describes the destination options for a flow log.</p>
 * @public
 */
export interface DestinationOptionsRequest {
  /**
   * <p>The format for the flow log. The default is <code>plain-text</code>.</p>
   * @public
   */
  FileFormat?: DestinationFileFormat | undefined;

  /**
   * <p>Indicates whether to use Hive-compatible prefixes for flow logs stored in Amazon S3.
   *             The default is <code>false</code>.</p>
   * @public
   */
  HiveCompatiblePartitions?: boolean | undefined;

  /**
   * <p>Indicates whether to partition the flow log per hour. This reduces the cost and response
   *             time for queries. The default is <code>false</code>.</p>
   * @public
   */
  PerHourPartition?: boolean | undefined;
}

/**
 * <p>A single resource's tag configuration associated with the Flow Logs Amazon EC2 Tags feature fields in your custom log format.</p>
 * @public
 */
export interface TagFieldSpecificationRequest {
  /**
   * <p>The resource type for the tag keys associated with the Flow Logs Amazon EC2 Tags feature fields in your custom log format.</p>
   * @public
   */
  ResourceType?: TaggableResourceType | undefined;

  /**
   * <p>The tag keys on your tagged resources to be displayed by the Flow Logs Amazon EC2 Tags feature fields in your custom log format.</p>
   * @public
   */
  TagKeys?: string[] | undefined;
}

/**
 * @public
 */
export interface CreateFlowLogsRequest {
  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request,
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>Unique, case-sensitive identifier that you provide to ensure the idempotency of the
   *             request. For more information, see <a href="https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html">How to ensure
   *                 idempotency</a>.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>The ARN of the IAM role that allows Amazon EC2 to publish flow logs to the log destination.</p>
   *          <p>This parameter is required if the destination type is <code>cloud-watch-logs</code>,
   *             or if the destination type is <code>kinesis-data-firehose</code> and the delivery stream
   *             and the resources to monitor are in different accounts.</p>
   * @public
   */
  DeliverLogsPermissionArn?: string | undefined;

  /**
   * <p>The ARN of the IAM role that allows Amazon EC2 to publish flow logs across accounts.</p>
   * @public
   */
  DeliverCrossAccountRole?: string | undefined;

  /**
   * <p>The name of a new or existing CloudWatch Logs log group where Amazon EC2 publishes your flow logs.</p>
   *          <p>This parameter is valid only if the destination type is <code>cloud-watch-logs</code>.</p>
   * @public
   */
  LogGroupName?: string | undefined;

  /**
   * <p>The IDs of the resources to monitor. For example, if the resource type is
   *                 <code>VPC</code>, specify the IDs of the VPCs.</p>
   *          <p>Constraints: Maximum of 25 for transit gateway resource types. Maximum of 300 for the
   *             other resource types.</p>
   * @public
   */
  ResourceIds: string[] | undefined;

  /**
   * <p>The type of resource to monitor.</p>
   * @public
   */
  ResourceType: FlowLogsResourceType | undefined;

  /**
   * <p>The type of traffic to monitor (accepted traffic, rejected traffic, or all traffic).
   *             This parameter is not supported for transit gateway or Cloud WAN resource types. It is
   *             required for the other resource types.</p>
   * @public
   */
  TrafficType?: TrafficType | undefined;

  /**
   * <p>The type of destination for the flow log data.</p>
   *          <p>Default: <code>cloud-watch-logs</code>
   *          </p>
   * @public
   */
  LogDestinationType?: LogDestinationType | undefined;

  /**
   * <p>The destination for the flow log data. The meaning of this parameter depends on the destination type.</p>
   *          <ul>
   *             <li>
   *                <p>If the destination type is <code>cloud-watch-logs</code>, specify the ARN of a CloudWatch Logs log group. For example:</p>
   *                <p>arn:aws:logs:<i>region</i>:<i>account_id</i>:log-group:<i>my_group</i>
   *                </p>
   *                <p>Alternatively, use the <code>LogGroupName</code> parameter.</p>
   *             </li>
   *             <li>
   *                <p>If the destination type is <code>s3</code>, specify the ARN of an S3 bucket. For example:</p>
   *                <p>arn:aws:s3:::<i>my_bucket</i>/<i>my_subfolder</i>/</p>
   *                <p>The subfolder is optional. Note that you can't use <code>AWSLogs</code> as a subfolder name.</p>
   *             </li>
   *             <li>
   *                <p>If the destination type is <code>kinesis-data-firehose</code>, specify the ARN of a Kinesis Data Firehose delivery stream. For example:</p>
   *                <p>arn:aws:firehose:<i>region</i>:<i>account_id</i>:deliverystream:<i>my_stream</i>
   *                </p>
   *             </li>
   *          </ul>
   * @public
   */
  LogDestination?: string | undefined;

  /**
   * <p>The fields to include in the flow log record. List the fields in the order in which
   *             they should appear. If you omit this parameter, the flow log is created using the
   *             default format. If you specify this parameter, you must include at least one
   *             field. For more information about the available fields, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/flow-log-records.html">Flow log records</a>
   *             in the <i>Amazon VPC User Guide</i>, <a href="https://docs.aws.amazon.com/vpc/latest/tgw/tgw-flow-logs.html#flow-log-records">Transit Gateway Flow Log
   *                     records</a> in the <i>Amazon Web Services Transit Gateway Guide</i>,
   *             or <a href="https://docs.aws.amazon.com/network-manager/latest/cloudwan/cwan-flow-logs.html">Cloud WAN Flow Log
   *                     records</a> in the <i>Amazon Web Services Cloud WAN User Guide</i>.</p>
   *          <p>Specify the fields using the <code>$\{field-id\}</code> format, separated by spaces.</p>
   * @public
   */
  LogFormat?: string | undefined;

  /**
   * <p>The tags to apply to the flow logs.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * <p>The maximum interval of time during which a flow of packets is captured and aggregated into a flow log record.
   *             The possible values are 60 seconds (1 minute) or 600 seconds (10 minutes).
   *             This parameter must be 60 seconds for transit gateway and Cloud WAN resource types.</p>
   *          <p>When a network interface is attached to a <a href="https://docs.aws.amazon.com/ec2/latest/instancetypes/ec2-nitro-instances.html">Nitro-based
   *                 instance</a>, the aggregation interval is always 60 seconds or less, regardless
   *             of the value that you specify.</p>
   *          <p>Default: 600</p>
   * @public
   */
  MaxAggregationInterval?: number | undefined;

  /**
   * <p>The destination options.</p>
   * @public
   */
  DestinationOptions?: DestinationOptionsRequest | undefined;

  /**
   * <p>The tag configuration associated with the Flow Logs Amazon EC2 Tags feature fields in your custom log format.</p>
   * @public
   */
  TagFieldSpecifications?: TagFieldSpecificationRequest[] | undefined;
}

/**
 * @public
 */
export interface CreateFlowLogsResult {
  /**
   * <p>Unique, case-sensitive identifier that you provide to ensure the idempotency of the
   *             request.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>The IDs of the flow logs.</p>
   * @public
   */
  FlowLogIds?: string[] | undefined;

  /**
   * <p>Information about the flow logs that could not be created successfully.</p>
   * @public
   */
  Unsuccessful?: UnsuccessfulItem[] | undefined;
}

/**
 * <p>Describes a storage location in Amazon S3.</p>
 * @public
 */
export interface StorageLocation {
  /**
   * <p>The name of the S3 bucket.</p>
   * @public
   */
  Bucket?: string | undefined;

  /**
   * <p>The key.</p>
   * @public
   */
  Key?: string | undefined;
}

/**
 * @public
 */
export interface CreateFpgaImageRequest {
  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request,
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>The location of the encrypted design checkpoint in Amazon S3. The input must be a tarball.</p>
   * @public
   */
  InputStorageLocation: StorageLocation | undefined;

  /**
   * <p>The location in Amazon S3 for the output logs.</p>
   * @public
   */
  LogsStorageLocation?: StorageLocation | undefined;

  /**
   * <p>A description for the AFI.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>A name for the AFI.</p>
   * @public
   */
  Name?: string | undefined;

  /**
   * <p>Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   *       	For more information, see <a href="https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html">Ensuring Idempotency</a>.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>The tags to apply to the FPGA image during creation.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;
}

/**
 * @public
 */
export interface CreateFpgaImageResult {
  /**
   * <p>The FPGA image identifier (AFI ID).</p>
   * @public
   */
  FpgaImageId?: string | undefined;

  /**
   * <p>The global FPGA image identifier (AGFI ID).</p>
   * @public
   */
  FpgaImageGlobalId?: string | undefined;
}

/**
 * <p>Describes a block device for an EBS volume.</p>
 * @public
 */
export interface EbsBlockDevice {
  /**
   * <p>Indicates whether the EBS volume is deleted on instance termination. For more
   *             information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/terminating-instances.html#preserving-volumes-on-termination">Preserving Amazon EBS volumes on instance termination</a> in the
   *                 <i>Amazon EC2 User Guide</i>.</p>
   * @public
   */
  DeleteOnTermination?: boolean | undefined;

  /**
   * <p>The number of I/O operations per second (IOPS). For <code>gp3</code>, <code>io1</code>, and <code>io2</code> volumes,
   *             this represents the number of IOPS that are provisioned for the volume. For <code>gp2</code>
   *             volumes, this represents the baseline performance of the volume and the rate at which
   *             the volume accumulates I/O credits for bursting.</p>
   *          <p>The following are the supported values for each volume type:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>gp3</code>: 3,000 - 80,000 IOPS</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>io1</code>: 100 - 64,000 IOPS</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>io2</code>: 100 - 256,000 IOPS</p>
   *             </li>
   *          </ul>
   *          <p>For <code>io2</code> volumes, you can achieve up to 256,000 IOPS on
   * <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html#ec2-nitro-instances">instances
   * built on the Nitro System</a>. On other instances, you can achieve performance up to 32,000 IOPS.</p>
   *          <p>This parameter is required for <code>io1</code> and <code>io2</code> volumes. The default for <code>gp3</code> volumes
   *             is 3,000 IOPS.</p>
   * @public
   */
  Iops?: number | undefined;

  /**
   * <p>The ID of the snapshot.</p>
   * @public
   */
  SnapshotId?: string | undefined;

  /**
   * <p>The size of the volume, in GiBs. You must specify either a snapshot ID or a volume
   *             size. If you specify a snapshot, the default is the snapshot size. You can specify a
   *             volume size that is equal to or larger than the snapshot size.</p>
   *          <p>The following are the supported sizes for each volume type:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>gp2</code>: 1 - 16,384 GiB</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>gp3</code>: 1 - 65,536 GiB</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>io1</code>: 4 - 16,384 GiB</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>io2</code>: 4 - 65,536 GiB</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>st1</code> and <code>sc1</code>: 125 - 16,384 GiB</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>standard</code>: 1 - 1024 GiB</p>
   *             </li>
   *          </ul>
   * @public
   */
  VolumeSize?: number | undefined;

  /**
   * <p>The volume type. For more information, see <a href="https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volume-types.html">Amazon EBS volume types</a> in the
   *                 <i>Amazon EBS User Guide</i>.</p>
   * @public
   */
  VolumeType?: VolumeType | undefined;

  /**
   * <p>Identifier (key ID, key alias, key ARN, or alias ARN) of the customer managed KMS key
   *             to use for EBS encryption.</p>
   *          <p>This parameter is only supported on <code>BlockDeviceMapping</code> objects called by
   *                 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RunInstances.html">RunInstances</a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RequestSpotFleet.html">RequestSpotFleet</a>,
   *             and <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RequestSpotInstances.html">RequestSpotInstances</a>.</p>
   * @public
   */
  KmsKeyId?: string | undefined;

  /**
   * <p>The throughput that the volume supports, in MiB/s.</p>
   *          <p>This parameter is valid only for <code>gp3</code> volumes.</p>
   *          <p>Valid Range: Minimum value of 125. Maximum value of 2,000.</p>
   * @public
   */
  Throughput?: number | undefined;

  /**
   * <p>The ARN of the Outpost on which the snapshot is stored.</p>
   *          <p>This parameter is not supported when using <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateImage.html">CreateImage</a>.</p>
   * @public
   */
  OutpostArn?: string | undefined;

  /**
   * <p>The Availability Zone where the EBS volume will be created (for example,
   *             <code>us-east-1a</code>).</p>
   *          <p>Either <code>AvailabilityZone</code> or <code>AvailabilityZoneId</code> can be specified,
   *             but not both. If neither is specified, Amazon EC2 automatically selects an Availability Zone within
   *             the Region.</p>
   *          <p>This parameter is not supported when using
   *             <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet.html">CreateFleet</a>,
   *             <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateImage.html">CreateImage</a>,
   *             <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeImages.html">DescribeImages</a>,
   *             <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RequestSpotFleet.html">RequestSpotFleet</a>,
   *             <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RequestSpotInstances.html">RequestSpotInstances</a>, and
   *             <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RunInstances.html">RunInstances</a>.</p>
   * @public
   */
  AvailabilityZone?: string | undefined;

  /**
   * <p>Indicates whether the encryption state of an EBS volume is changed while being
   *             restored from a backing snapshot. The effect of setting the encryption state to <code>true</code> depends on
   * the volume origin (new or from a snapshot), starting encryption state, ownership, and whether encryption by default is enabled. For more information, see <a href="https://docs.aws.amazon.com/ebs/latest/userguide/ebs-encryption.html#encryption-parameters">Amazon EBS encryption</a> in the <i>Amazon EBS User Guide</i>.</p>
   *          <p>In no case can you remove encryption from an encrypted volume.</p>
   *          <p>Encrypted volumes can only be attached to instances that support Amazon EBS encryption. For
   *             more information, see <a href="https://docs.aws.amazon.com/ebs/latest/userguide/ebs-encryption-requirements.html#ebs-encryption_supported_instances">Supported instance types</a>.</p>
   *          <p>This parameter is not returned by <a>DescribeImageAttribute</a>.</p>
   *          <p>For <a>CreateImage</a> and <a>RegisterImage</a>, whether you can
   *             include this parameter, and the allowed values differ depending on the type of block
   *             device mapping you are creating.</p>
   *          <ul>
   *             <li>
   *                <p>If you are creating a block device mapping for a <b>new (empty)
   *                     volume</b>, you can include this parameter, and specify either <code>true</code>
   *                     for an encrypted volume, or <code>false</code> for an unencrypted volume. If you omit
   *                     this parameter, it defaults to <code>false</code> (unencrypted).</p>
   *             </li>
   *             <li>
   *                <p>If you are creating a block device mapping from an <b>existing
   *                     encrypted or unencrypted snapshot</b>, you must omit this parameter. If you
   *                     include this parameter, the request will fail, regardless of the value that you
   *                     specify.</p>
   *             </li>
   *             <li>
   *                <p>If you are creating a block device mapping from an <b>existing
   *                     unencrypted volume</b>, you can include this parameter, but you must specify
   *                     <code>false</code>. If you specify <code>true</code>, the request will fail. In this
   *                     case, we recommend that you omit the parameter.</p>
   *             </li>
   *             <li>
   *                <p>If you are creating a block device mapping from an <b>existing
   *                     encrypted volume</b>, you can include this parameter, and specify either
   *                     <code>true</code> or <code>false</code>. However, if you specify <code>false</code>,
   *                     the parameter is ignored and the block device mapping is always encrypted. In this
   *                     case, we recommend that you omit the parameter.</p>
   *             </li>
   *          </ul>
   * @public
   */
  Encrypted?: boolean | undefined;

  /**
   * <p>Specifies the Amazon EBS Provisioned Rate for Volume Initialization (volume initialization rate), in MiB/s, at which to download the snapshot
   *             blocks from Amazon S3 to the volume. This is also known as <i>volume
   *                 initialization</i>. Specifying a volume initialization rate ensures that the volume is initialized
   *             at a predictable and consistent rate after creation. For more information, see
   *             <a href="https://docs.aws.amazon.com/ebs/latest/userguide/initalize-volume.html">Initialize
   *                 Amazon EBS volumes</a> in the <i>Amazon EC2 User Guide</i>.</p>
   *          <p>This parameter is supported only for volumes created from snapshots. Omit this parameter
   *             if:</p>
   *          <ul>
   *             <li>
   *                <p>You want to create the volume using fast snapshot restore. You must specify a snapshot
   *                     that is enabled for fast snapshot restore. In this case, the volume is fully initialized at
   *                     creation.</p>
   *                <note>
   *                   <p>If you specify a snapshot that is enabled for fast snapshot restore and a volume initialization rate,
   *                         the volume will be initialized at the specified rate instead of fast snapshot restore.</p>
   *                </note>
   *             </li>
   *             <li>
   *                <p>You want to create a volume that is initialized at the default rate.</p>
   *             </li>
   *          </ul>
   *          <p>This parameter is not supported when using <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateImage.html">CreateImage</a>
   *             and <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeImages.html">DescribeImages</a>.</p>
   *          <p>Valid range: 100 - 300 MiB/s</p>
   * @public
   */
  VolumeInitializationRate?: number | undefined;

  /**
   * <p>The ID of the Availability Zone where the EBS volume will be created (for example,
   *             <code>use1-az1</code>).</p>
   *          <p>Either <code>AvailabilityZone</code> or <code>AvailabilityZoneId</code> can be specified,
   *             but not both. If neither is specified, Amazon EC2 automatically selects an Availability Zone within
   *             the Region.</p>
   *          <p>This parameter is not supported when using
   *             <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet.html">CreateFleet</a>,
   *             <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateImage.html">CreateImage</a>,
   *             <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeImages.html">DescribeImages</a>,
   *             <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RequestSpotFleet.html">RequestSpotFleet</a>,
   *             <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RequestSpotInstances.html">RequestSpotInstances</a>, and
   *             <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RunInstances.html">RunInstances</a>.</p>
   * @public
   */
  AvailabilityZoneId?: string | undefined;

  /**
   * <p>The index of the EBS card. Some instance types support multiple EBS cards. The default EBS card index is 0.</p>
   * @public
   */
  EbsCardIndex?: number | undefined;
}

/**
 * <p>Describes a block device mapping, which defines the EBS volumes and instance store
 *             volumes to attach to an instance at launch.</p>
 * @public
 */
export interface BlockDeviceMapping {
  /**
   * <p>Parameters used to automatically set up EBS volumes when the instance is
   *             launched.</p>
   * @public
   */
  Ebs?: EbsBlockDevice | undefined;

  /**
   * <p>To omit the device from the block device mapping, specify an empty string. When this
   *             property is specified, the device is removed from the block device mapping regardless of
   *             the assigned value.</p>
   * @public
   */
  NoDevice?: string | undefined;

  /**
   * <p>The device name. For available device names, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/device_naming.html">Device names for volumes</a>.</p>
   * @public
   */
  DeviceName?: string | undefined;

  /**
   * <p>The virtual device name (<code>ephemeral</code>N). Instance store volumes are numbered
   *             starting from 0. An instance type with 2 available instance store volumes can specify
   *             mappings for <code>ephemeral0</code> and <code>ephemeral1</code>. The number of
   *             available instance store volumes depends on the instance type. After you connect to the
   *             instance, you must mount the volume.</p>
   *          <p>NVMe instance store volumes are automatically enumerated and assigned a device name.
   *             Including them in your block device mapping has no effect.</p>
   *          <p>Constraints: For M3 instances, you must specify instance store volumes in the block
   *             device mapping for the instance. When you launch an M3 instance, we ignore any instance
   *             store volumes specified in the block device mapping for the AMI.</p>
   * @public
   */
  VirtualName?: string | undefined;
}

/**
 * @public
 */
export interface CreateImageRequest {
  /**
   * <p>The tags to apply to the AMI and snapshots on creation. You can tag the AMI, the
   *       snapshots, or both.</p>
   *          <ul>
   *             <li>
   *                <p>To tag the AMI, the value for <code>ResourceType</code> must be
   *           <code>image</code>.</p>
   *             </li>
   *             <li>
   *                <p>To tag the snapshots that are created of the root volume and of other Amazon EBS volumes
   *           that are attached to the instance, the value for <code>ResourceType</code> must be
   *             <code>snapshot</code>. The same tag is applied to all of the snapshots that are
   *           created.</p>
   *             </li>
   *          </ul>
   *          <p>If you specify other values for <code>ResourceType</code>, the request fails.</p>
   *          <p>To tag an AMI or snapshot after it has been created, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateTags.html">CreateTags</a>. </p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * <note>
   *             <p>Only supported for instances in Local Zones and for instances on Outposts that support
   *         local snapshots. If the source instance is not in one of these locations, omit this
   *         parameter.</p>
   *          </note>
   *          <p>The Amazon S3 location where the snapshots will be stored.</p>
   *          <ul>
   *             <li>
   *                <p>To create local snapshots in the same Local Zone or on the same Outpost as the source
   *           instance, specify <code>local</code>.</p>
   *             </li>
   *             <li>
   *                <p>To create regional snapshots in the parent Region of the Local Zone or Outpost, specify
   *             <code>regional</code>.</p>
   *             </li>
   *          </ul>
   *          <p>If the source instance is in a Local Zone and you omit this parameter, regional snapshots
   *       are created in the parent Region of the Local Zone.</p>
   *          <p>If the source instance is on an Outpost that supports local snapshots, this parameter is
   *       required. If you omit it, the request fails with an
   *       <code>InvalidParameterValue</code> error.</p>
   *          <p>Default: <code>regional</code> (for instances in Local Zones only)</p>
   * @public
   */
  SnapshotLocation?: SnapshotLocationEnum | undefined;

  /**
   * <p>The boot mode of the new image, which overrides the default boot mode. By default,
   *       if you do not specify this parameter, the new image inherits
   *       the <code>boot-mode</code> from the source instance.</p>
   *          <p>A value of <code>uefi</code> indicates that the image only supports UEFI boot mode. You can
   *       specify this parameter only if the <code>current-instance-boot-mode</code> of the source instance is
   *         <code>uefi</code>. To find the <code>boot-mode</code> or <code>current-instance-boot-mode</code> of
   *         an instance, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeInstances.html">DescribeInstances</a>.</p>
   *          <note>
   *             <p>The operating system contained in the AMI must be configured to support the specified
   *         boot mode.</p>
   *          </note>
   *          <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ami-boot.html">Instance launch behavior with Amazon EC2 boot modes</a> in
   *       the <i>Amazon EC2 User Guide</i>.</p>
   * @public
   */
  BootModeOverride?: BootModeOverrideValues | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request,
   * 			and provides an error response. If you have the required permissions, the error response is
   * 			<code>DryRunOperation</code>. Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>The ID of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>A name for the new image.</p>
   *          <p>Constraints: 3-128 alphanumeric characters, parentheses (()), square brackets ([]), spaces
   *       ( ), periods (.), slashes (/), dashes (-), single quotes ('), at-signs (@), or
   *       underscores(_)</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>A description for the new image.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>Indicates whether or not the instance should be automatically rebooted before creating the
   *       image. Specify one of the following values:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>true</code> - The instance is not rebooted before creating the image. This
   *           creates crash-consistent snapshots that include only the data that has been written to the
   *           volumes at the time the snapshots are created. Buffered data and data in memory that has
   *           not yet been written to the volumes is not included in the snapshots.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>false</code> - The instance is rebooted before creating the image. This ensures
   *           that all buffered data and data in memory is written to the volumes before the snapshots
   *           are created.</p>
   *             </li>
   *          </ul>
   *          <p>Default: <code>false</code>
   *          </p>
   * @public
   */
  NoReboot?: boolean | undefined;

  /**
   * <p>The block device mappings.</p>
   *          <p>When using the CreateImage action:</p>
   *          <ul>
   *             <li>
   *                <p>You can't change the volume size using the VolumeSize parameter. If you want a
   *           different volume size, you must first change the volume size of the source
   *           instance.</p>
   *             </li>
   *             <li>
   *                <p>You can't modify the encryption status of existing volumes or snapshots. To create an
   *           AMI with volumes or snapshots that have a different encryption status (for example, where
   *           the source volume and snapshots are unencrypted, and you want to create an AMI with
   *           encrypted volumes or snapshots), copy the image instead.</p>
   *             </li>
   *             <li>
   *                <p>The only option that can be changed for existing mappings or snapshots is
   *             <code>DeleteOnTermination</code>.</p>
   *             </li>
   *          </ul>
   * @public
   */
  BlockDeviceMappings?: BlockDeviceMapping[] | undefined;
}

/**
 * @public
 */
export interface CreateImageResult {
  /**
   * <p>The ID of the new AMI.</p>
   * @public
   */
  ImageId?: string | undefined;
}

/**
 * <p>The options that affect the scope of the report.</p>
 * @public
 */
export interface ImageUsageResourceTypeOptionRequest {
  /**
   * <p>The name of the option.</p>
   *          <p>Valid value: <code>version-depth</code> - The number of launch template versions to
   *       check.</p>
   * @public
   */
  OptionName?: string | undefined;

  /**
   * <p>A value for the specified option.</p>
   *          <p>Valid values: Integers between <code>1</code> and <code>10000</code>
   *          </p>
   *          <p>Default: <code>20</code>
   *          </p>
   * @public
   */
  OptionValues?: string[] | undefined;
}

/**
 * <p>A resource type to include in the report. Associated options can also be specified if the
 *       resource type is a launch template.</p>
 * @public
 */
export interface ImageUsageResourceTypeRequest {
  /**
   * <p>The resource type.</p>
   *          <p>Valid values: <code>ec2:Instance</code> | <code>ec2:LaunchTemplate</code> |
   *       <code>imagebuilder:ImageRecipe</code> | <code>imagebuilder:ContainerRecipe</code>
   *          </p>
   * @public
   */
  ResourceType?: string | undefined;

  /**
   * <p>The options that affect the scope of the report. Valid only when <code>ResourceType</code>
   *       is <code>ec2:LaunchTemplate</code>.</p>
   * @public
   */
  ResourceTypeOptions?: ImageUsageResourceTypeOptionRequest[] | undefined;
}

/**
 * @public
 */
export interface CreateImageUsageReportRequest {
  /**
   * <p>The ID of the image to report on.</p>
   * @public
   */
  ImageId: string | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request,
   * 			and provides an error response. If you have the required permissions, the error response is
   * 			<code>DryRunOperation</code>. Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>The resource types to include in the report.</p>
   * @public
   */
  ResourceTypes: ImageUsageResourceTypeRequest[] | undefined;

  /**
   * <p>The Amazon Web Services account IDs to include in the report. To include all accounts, omit this
   *       parameter.</p>
   * @public
   */
  AccountIds?: string[] | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure idempotency of the request.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>The tags to apply to the report on creation. The <code>ResourceType</code> must be set to
   *       <code>image-usage-report</code>; any other value will cause the report creation to
   *       fail.</p>
   *          <p>To tag a report after it has been created, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateTags.html">CreateTags</a>.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;
}

/**
 * @public
 */
export interface CreateImageUsageReportResult {
  /**
   * <p>The ID of the report.</p>
   * @public
   */
  ReportId?: string | undefined;
}

/**
 * @public
 */
export interface CreateInstanceConnectEndpointRequest {
  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request,
   *             and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *             Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>The ID of the subnet in which to create the EC2 Instance Connect Endpoint.</p>
   * @public
   */
  SubnetId: string | undefined;

  /**
   * <p>One or more security groups to associate with the endpoint. If you don't specify a security group,
   *             the default security group for your VPC will be associated with the endpoint.</p>
   * @public
   */
  SecurityGroupIds?: string[] | undefined;

  /**
   * <p>Indicates whether the client IP address is preserved as the source. The following are the possible values.</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>true</code> - Use the client IP address as the source.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>false</code> - Use the network interface IP address as the source.</p>
   *             </li>
   *          </ul>
   *          <note>
   *             <p>
   *                <code>PreserveClientIp</code> is only supported on IPv4 EC2 Instance Connect
   *                 Endpoints. To use <code>PreserveClientIp</code>, the value for
   *                     <code>IpAddressType</code> must be <code>ipv4</code>.</p>
   *          </note>
   *          <p>Default: <code>false</code>
   *          </p>
   * @public
   */
  PreserveClientIp?: boolean | undefined;

  /**
   * <p>Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>The tags to apply to the EC2 Instance Connect Endpoint during creation.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * <p>The IP address type of the endpoint.</p>
   *          <p>If no value is specified, the default value is determined by the IP address type of
   *             the subnet:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>dualstack</code> - If the subnet has both IPv4 and IPv6 CIDRs</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>ipv4</code> - If the subnet has only IPv4 CIDRs</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>ipv6</code> - If the subnet has only IPv6 CIDRs</p>
   *             </li>
   *          </ul>
   *          <note>
   *             <p>
   *                <code>PreserveClientIp</code> is only supported on IPv4 EC2 Instance Connect
   *                 Endpoints. To use <code>PreserveClientIp</code>, the value for
   *                 <code>IpAddressType</code> must be <code>ipv4</code>.</p>
   *          </note>
   * @public
   */
  IpAddressType?: IpAddressType | undefined;
}

/**
 * <p>The DNS names of the endpoint.</p>
 * @public
 */
export interface InstanceConnectEndpointDnsNames {
  /**
   * <p>The DNS name of the EC2 Instance Connect Endpoint.</p>
   * @public
   */
  DnsName?: string | undefined;

  /**
   * <p>The Federal Information Processing Standards (FIPS) compliant DNS name of the EC2 Instance Connect Endpoint.</p>
   * @public
   */
  FipsDnsName?: string | undefined;
}

/**
 * <p>The public DNS names of the endpoint, including IPv4-only and dualstack DNS
 *             names.</p>
 * @public
 */
export interface InstanceConnectEndpointPublicDnsNames {
  /**
   * <p>The IPv4-only DNS name of the EC2 Instance Connect Endpoint.</p>
   * @public
   */
  Ipv4?: InstanceConnectEndpointDnsNames | undefined;

  /**
   * <p>The dualstack DNS name of the EC2 Instance Connect Endpoint. A dualstack DNS name supports connections from both IPv4 and IPv6 clients.</p>
   * @public
   */
  Dualstack?: InstanceConnectEndpointDnsNames | undefined;
}

/**
 * <p>Describes an EC2 Instance Connect Endpoint.</p>
 * @public
 */
export interface Ec2InstanceConnectEndpoint {
  /**
   * <p>The ID of the Amazon Web Services account that created the EC2 Instance Connect Endpoint.</p>
   * @public
   */
  OwnerId?: string | undefined;

  /**
   * <p>The ID of the EC2 Instance Connect Endpoint.</p>
   * @public
   */
  InstanceConnectEndpointId?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the EC2 Instance Connect Endpoint.</p>
   * @public
   */
  InstanceConnectEndpointArn?: string | undefined;

  /**
   * <p>The current state of the EC2 Instance Connect Endpoint.</p>
   * @public
   */
  State?: Ec2InstanceConnectEndpointState | undefined;

  /**
   * <p>The message for the current state of the EC2 Instance Connect Endpoint.
   *         Can include a failure message.</p>
   * @public
   */
  StateMessage?: string | undefined;

  /**
   * <p>The DNS name of the EC2 Instance Connect Endpoint.</p>
   * @public
   */
  DnsName?: string | undefined;

  /**
   * <p>The Federal Information Processing Standards (FIPS) compliant DNS name of the EC2
   *             Instance Connect Endpoint.</p>
   * @public
   */
  FipsDnsName?: string | undefined;

  /**
   * <p>The ID of the elastic network interface that Amazon EC2 automatically created when creating the EC2
   *             Instance Connect Endpoint.</p>
   * @public
   */
  NetworkInterfaceIds?: string[] | undefined;

  /**
   * <p>The ID of the VPC in which the EC2 Instance Connect Endpoint was created.</p>
   * @public
   */
  VpcId?: string | undefined;

  /**
   * <p>The Availability Zone of the EC2 Instance Connect Endpoint.</p>
   * @public
   */
  AvailabilityZone?: string | undefined;

  /**
   * <p>The date and time that the EC2 Instance Connect Endpoint was created.</p>
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * <p>The ID of the subnet in which the EC2 Instance Connect Endpoint was created.</p>
   * @public
   */
  SubnetId?: string | undefined;

  /**
   * <p>Indicates whether your client's IP address is preserved as the source when you connect to a resource.
   *             The following are the possible values.</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>true</code> - Use the IP address of the client. Your instance must have an IPv4 address.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>false</code> - Use the IP address of the network interface.</p>
   *             </li>
   *          </ul>
   *          <p>Default: <code>false</code>
   *          </p>
   * @public
   */
  PreserveClientIp?: boolean | undefined;

  /**
   * <p>The security groups associated with the endpoint. If you didn't specify a security group,
   *             the default security group for your VPC is associated with the endpoint.</p>
   * @public
   */
  SecurityGroupIds?: string[] | undefined;

  /**
   * <p>The tags assigned to the EC2 Instance Connect Endpoint.</p>
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * <p>The IP address type of the endpoint.</p>
   * @public
   */
  IpAddressType?: IpAddressType | undefined;

  /**
   * <p>The public DNS names of the endpoint.</p>
   * @public
   */
  PublicDnsNames?: InstanceConnectEndpointPublicDnsNames | undefined;

  /**
   * <p>The ID of the Availability Zone of the EC2 Instance Connect Endpoint.</p>
   * @public
   */
  AvailabilityZoneId?: string | undefined;
}

/**
 * @public
 */
export interface CreateInstanceConnectEndpointResult {
  /**
   * <p>Information about the EC2 Instance Connect Endpoint.</p>
   * @public
   */
  InstanceConnectEndpoint?: Ec2InstanceConnectEndpoint | undefined;

  /**
   * <p>Unique, case-sensitive idempotency token provided by the client in the the request.</p>
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * <p>The start day and time and the end day and time of the time range, in UTC.</p>
 * @public
 */
export interface InstanceEventWindowTimeRangeRequest {
  /**
   * <p>The day on which the time range begins.</p>
   * @public
   */
  StartWeekDay?: WeekDay | undefined;

  /**
   * <p>The hour when the time range begins.</p>
   * @public
   */
  StartHour?: number | undefined;

  /**
   * <p>The day on which the time range ends.</p>
   * @public
   */
  EndWeekDay?: WeekDay | undefined;

  /**
   * <p>The hour when the time range ends.</p>
   * @public
   */
  EndHour?: number | undefined;
}

/**
 * @public
 */
export interface CreateInstanceEventWindowRequest {
  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request,
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>The name of the event window.</p>
   * @public
   */
  Name?: string | undefined;

  /**
   * <p>The time range for the event window. If you specify a time range, you can't specify a
   *          cron expression.</p>
   * @public
   */
  TimeRanges?: InstanceEventWindowTimeRangeRequest[] | undefined;

  /**
   * <p>The cron expression for the event window, for example, <code>* 0-4,20-23 * * 1,5</code>.
   *          If you specify a cron expression, you can't specify a time range.</p>
   *          <p>Constraints:</p>
   *          <ul>
   *             <li>
   *                <p>Only hour and day of the week values are supported.</p>
   *             </li>
   *             <li>
   *                <p>For day of the week values, you can specify either integers <code>0</code> through
   *                   <code>6</code>, or alternative single values <code>SUN</code> through
   *                   <code>SAT</code>.</p>
   *             </li>
   *             <li>
   *                <p>The minute, month, and year must be specified by <code>*</code>.</p>
   *             </li>
   *             <li>
   *                <p>The hour value must be one or a multiple range, for example, <code>0-4</code> or
   *                   <code>0-4,20-23</code>.</p>
   *             </li>
   *             <li>
   *                <p>Each hour range must be >= 2 hours, for example, <code>0-2</code> or
   *                   <code>20-23</code>.</p>
   *             </li>
   *             <li>
   *                <p>The event window must be >= 4 hours. The combined total time ranges in the event
   *                window must be >= 4 hours.</p>
   *             </li>
   *          </ul>
   *          <p>For more information about cron expressions, see <a href="https://en.wikipedia.org/wiki/Cron">cron</a> on the <i>Wikipedia
   *             website</i>.</p>
   * @public
   */
  CronExpression?: string | undefined;

  /**
   * <p>The tags to apply to the event window.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;
}

/**
 * @public
 */
export interface CreateInstanceEventWindowResult {
  /**
   * <p>Information about the event window.</p>
   * @public
   */
  InstanceEventWindow?: InstanceEventWindow | undefined;
}

/**
 * <p>Describes an export instance task.</p>
 * @public
 */
export interface ExportToS3TaskSpecification {
  /**
   * <p>The format for the exported image.</p>
   * @public
   */
  DiskImageFormat?: DiskImageFormat | undefined;

  /**
   * <p>The container format used to combine disk images with metadata (such as OVF). If absent, only the disk image is
   *    exported.</p>
   * @public
   */
  ContainerFormat?: ContainerFormat | undefined;

  /**
   * <p>The Amazon S3 bucket for the destination image. The destination bucket must exist and have
   *    an access control list (ACL) attached that specifies the Region-specific canonical account ID for
   *    the <code>Grantee</code>. For more information about the ACL to your S3 bucket, see <a href="https://docs.aws.amazon.com/vm-import/latest/userguide/vmexport.html#vmexport-prerequisites">Prerequisites</a> in the VM Import/Export User Guide.</p>
   * @public
   */
  S3Bucket?: string | undefined;

  /**
   * <p>The image is written to a single object in the Amazon S3 bucket at the S3 key s3prefix +
   *    exportTaskId + '.' + diskImageFormat.</p>
   * @public
   */
  S3Prefix?: string | undefined;
}

/**
 * @public
 */
export interface CreateInstanceExportTaskRequest {
  /**
   * <p>The tags to apply to the export instance task during creation.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * <p>A description for the conversion task or the resource being exported. The maximum length is 255 characters.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The ID of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The target virtualization environment.</p>
   * @public
   */
  TargetEnvironment: ExportEnvironment | undefined;

  /**
   * <p>The format and location for an export instance task.</p>
   * @public
   */
  ExportToS3Task: ExportToS3TaskSpecification | undefined;
}

/**
 * <p>Describes the format and location for the export task.</p>
 * @public
 */
export interface ExportToS3Task {
  /**
   * <p>The container format used to combine disk images with metadata (such as OVF). If absent, only the disk image is
   *    exported.</p>
   * @public
   */
  ContainerFormat?: ContainerFormat | undefined;

  /**
   * <p>The format for the exported image.</p>
   * @public
   */
  DiskImageFormat?: DiskImageFormat | undefined;

  /**
   * <p>The Amazon S3 bucket for the destination image. The destination bucket must exist and have
   *    an access control list (ACL) attached that specifies the Region-specific canonical account ID for
   *    the <code>Grantee</code>. For more information about the ACL to your S3 bucket, see <a href="https://docs.aws.amazon.com/vm-import/latest/userguide/vmexport.html#vmexport-prerequisites">Prerequisites</a> in the VM Import/Export User Guide.</p>
   * @public
   */
  S3Bucket?: string | undefined;

  /**
   * <p>The encryption key for your S3 bucket.</p>
   * @public
   */
  S3Key?: string | undefined;
}

/**
 * <p>Describes an instance to export.</p>
 * @public
 */
export interface InstanceExportDetails {
  /**
   * <p>The ID of the resource being exported.</p>
   * @public
   */
  InstanceId?: string | undefined;

  /**
   * <p>The target virtualization environment.</p>
   * @public
   */
  TargetEnvironment?: ExportEnvironment | undefined;
}

/**
 * <p>Describes an export instance task.</p>
 * @public
 */
export interface ExportTask {
  /**
   * <p>A description of the resource being exported.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The ID of the export task.</p>
   * @public
   */
  ExportTaskId?: string | undefined;

  /**
   * <p>Information about the export task.</p>
   * @public
   */
  ExportToS3Task?: ExportToS3Task | undefined;

  /**
   * <p>Information about the instance to export.</p>
   * @public
   */
  InstanceExportDetails?: InstanceExportDetails | undefined;

  /**
   * <p>The state of the export task.</p>
   * @public
   */
  State?: ExportTaskState | undefined;

  /**
   * <p>The status message related to the export task.</p>
   * @public
   */
  StatusMessage?: string | undefined;

  /**
   * <p>The tags for the export task.</p>
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateInstanceExportTaskResult {
  /**
   * <p>Information about the export instance task.</p>
   * @public
   */
  ExportTask?: ExportTask | undefined;
}

/**
 * @public
 */
export interface CreateInternetGatewayRequest {
  /**
   * <p>The tags to assign to the internet gateway.</p>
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
 * <p>Describes an internet gateway.</p>
 * @public
 */
export interface InternetGateway {
  /**
   * <p>Any VPCs attached to the internet gateway.</p>
   * @public
   */
  Attachments?: InternetGatewayAttachment[] | undefined;

  /**
   * <p>The ID of the internet gateway.</p>
   * @public
   */
  InternetGatewayId?: string | undefined;

  /**
   * <p>The ID of the Amazon Web Services account that owns the internet gateway.</p>
   * @public
   */
  OwnerId?: string | undefined;

  /**
   * <p>Any tags assigned to the internet gateway.</p>
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateInternetGatewayResult {
  /**
   * <p>Information about the internet gateway.</p>
   * @public
   */
  InternetGateway?: InternetGateway | undefined;
}

/**
 * @public
 */
export interface CreateInterruptibleCapacityReservationAllocationRequest {
  /**
   * <p>
   * 			The ID of the source Capacity Reservation from which to create the interruptible Capacity Reservation. Your Capacity Reservation must be in active state with no end date set and have available capacity for allocation.
   * 		</p>
   * @public
   */
  CapacityReservationId: string | undefined;

  /**
   * <p>
   * 			The number of instances to allocate from your source reservation. You can only allocate available instances (also called unused capacity).
   * 		</p>
   * @public
   */
  InstanceCount: number | undefined;

  /**
   * <p>
   * 			Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * 		</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>
   * 			Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * 		</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>
   * 			The tags to apply to the interruptible Capacity Reservation during creation.
   * 		</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * <p>
   * 			Specifies the behavior for the interruptible Capacity Reservation when you reduce its allocation to zero instances. Specify <code>retain</code> to keep the interruptible Capacity Reservation active at zero capacity so that you can allocate instances to it again later. Specify <code>default</code> to cancel the interruptible Capacity Reservation and return the capacity to your source Capacity Reservation. The default value is <code>default</code>.
   * 		</p>
   * @public
   */
  ZeroSizePreference?: ZeroSizePreference | undefined;
}

/**
 * @public
 */
export interface CreateInterruptibleCapacityReservationAllocationResult {
  /**
   * <p>
   * 			The ID of the source Capacity Reservation from which the interruptible Capacity Reservation was created.
   * 		</p>
   * @public
   */
  SourceCapacityReservationId?: string | undefined;

  /**
   * <p>
   * 			The number of instances allocated to the interruptible reservation.
   * 		</p>
   * @public
   */
  TargetInstanceCount?: number | undefined;

  /**
   * <p>
   * 			The current status of the allocation request (creating, active, updating).
   * 		</p>
   * @public
   */
  Status?: InterruptibleCapacityReservationAllocationStatus | undefined;

  /**
   * <p>
   * 			The type of interruption applied to the interruptible reservation.
   * 		</p>
   * @public
   */
  InterruptionType?: InterruptionType | undefined;
}

/**
 * @public
 */
export interface CreateIpamRequest {
  /**
   * <p>A check for whether you have the required permissions for the action without actually making the request
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>A description for the IPAM.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The operating Regions for the IPAM. Operating Regions are Amazon Web Services Regions where the IPAM is allowed to manage IP address CIDRs. IPAM only discovers and monitors resources in the Amazon Web Services Regions you select as operating Regions. </p>
   *          <p>For more information about operating Regions, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/create-ipam.html">Create an IPAM</a> in the <i>Amazon VPC IPAM User Guide</i>.
   *       </p>
   * @public
   */
  OperatingRegions?: AddIpamOperatingRegion[] | undefined;

  /**
   * <p>The key/value combination of a tag assigned to the resource. Use the tag key in the filter name and the tag value as the filter value.
   *     For example, to find all resources that have a tag with the key <code>Owner</code> and the value <code>TeamA</code>, specify <code>tag:Owner</code> for the filter name and <code>TeamA</code> for the filter value.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. For more information, see <a href="https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html">Ensuring idempotency</a>.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>IPAM is offered in a Free Tier and an Advanced Tier. For more information about the features available in each tier and the costs associated with the tiers, see <a href="http://aws.amazon.com/vpc/pricing/">Amazon VPC pricing > IPAM tab</a>.</p>
   * @public
   */
  Tier?: IpamTier | undefined;

  /**
   * <p>Enable this option to use your own GUA ranges as private IPv6 addresses. This option is disabled by default.</p>
   * @public
   */
  EnablePrivateGua?: boolean | undefined;

  /**
   * <p>A metered account is an Amazon Web Services account that is charged for active IP addresses managed in IPAM. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/ipam-enable-cost-distro.html">Enable cost distribution</a> in the <i>Amazon VPC IPAM User Guide</i>.</p>
   *          <p>Possible values:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>ipam-owner</code> (default): The Amazon Web Services account which owns the IPAM is charged for all active IP addresses managed in IPAM.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>resource-owner</code>: The Amazon Web Services account that owns the IP address is charged for the active IP address.</p>
   *             </li>
   *          </ul>
   * @public
   */
  MeteredAccount?: IpamMeteredAccount | undefined;
}

/**
 * <p>The operating Regions for an IPAM. Operating Regions are Amazon Web Services Regions where the IPAM is allowed to manage IP address CIDRs. IPAM only discovers and monitors resources in the Amazon Web Services Regions you select as operating Regions.</p>
 *          <p>For more information about operating Regions, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/create-ipam.html">Create an IPAM</a> in the <i>Amazon VPC IPAM User Guide</i>.</p>
 * @public
 */
export interface IpamOperatingRegion {
  /**
   * <p>The name of the operating Region.</p>
   * @public
   */
  RegionName?: string | undefined;
}

/**
 * <p>IPAM is a VPC feature that you can use to automate your IP address management workflows including assigning, tracking, troubleshooting, and auditing IP addresses across Amazon Web Services Regions and accounts throughout your Amazon Web Services Organization. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/what-is-it-ipam.html">What is IPAM?</a> in the <i>Amazon VPC IPAM User Guide</i>.</p>
 * @public
 */
export interface Ipam {
  /**
   * <p>The Amazon Web Services account ID of the owner of the IPAM.</p>
   * @public
   */
  OwnerId?: string | undefined;

  /**
   * <p>The ID of the IPAM.</p>
   * @public
   */
  IpamId?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the IPAM.</p>
   * @public
   */
  IpamArn?: string | undefined;

  /**
   * <p>The Amazon Web Services Region of the IPAM.</p>
   * @public
   */
  IpamRegion?: string | undefined;

  /**
   * <p>The ID of the IPAM's default public scope.</p>
   * @public
   */
  PublicDefaultScopeId?: string | undefined;

  /**
   * <p>The ID of the IPAM's default private scope.</p>
   * @public
   */
  PrivateDefaultScopeId?: string | undefined;

  /**
   * <p>The number of scopes in the IPAM. The scope quota is 5. For more information on quotas, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/quotas-ipam.html">Quotas in IPAM</a> in the <i>Amazon VPC IPAM User Guide</i>.
   *       </p>
   * @public
   */
  ScopeCount?: number | undefined;

  /**
   * <p>The description for the IPAM.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The operating Regions for an IPAM. Operating Regions are Amazon Web Services Regions where the IPAM is allowed to manage IP address CIDRs. IPAM only discovers and monitors resources in the Amazon Web Services Regions you select as operating Regions.</p>
   *          <p>For more information about operating Regions, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/create-ipam.html">Create an IPAM</a> in the <i>Amazon VPC IPAM User Guide</i>.</p>
   * @public
   */
  OperatingRegions?: IpamOperatingRegion[] | undefined;

  /**
   * <p>The state of the IPAM.</p>
   * @public
   */
  State?: IpamState | undefined;

  /**
   * <p>The key/value combination of a tag assigned to the resource. Use the tag key in the filter name and the tag value as the filter value.
   *     For example, to find all resources that have a tag with the key <code>Owner</code> and the value <code>TeamA</code>, specify <code>tag:Owner</code> for the filter name and <code>TeamA</code> for the filter value.</p>
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * <p>The IPAM's default resource discovery ID.</p>
   * @public
   */
  DefaultResourceDiscoveryId?: string | undefined;

  /**
   * <p>The IPAM's default resource discovery association ID.</p>
   * @public
   */
  DefaultResourceDiscoveryAssociationId?: string | undefined;

  /**
   * <p>The IPAM's resource discovery association count.</p>
   * @public
   */
  ResourceDiscoveryAssociationCount?: number | undefined;

  /**
   * <p>The state message.</p>
   * @public
   */
  StateMessage?: string | undefined;

  /**
   * <p>IPAM is offered in a Free Tier and an Advanced Tier. For more information about the features available in each tier and the costs associated with the tiers, see <a href="http://aws.amazon.com/vpc/pricing/">Amazon VPC pricing > IPAM tab</a>.</p>
   * @public
   */
  Tier?: IpamTier | undefined;

  /**
   * <p>Enable this option to use your own GUA ranges as private IPv6 addresses. This option is disabled by default.</p>
   * @public
   */
  EnablePrivateGua?: boolean | undefined;

  /**
   * <p>A metered account is an Amazon Web Services account that is charged for active IP addresses managed in IPAM. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/ipam-enable-cost-distro.html">Enable cost distribution</a> in the <i>Amazon VPC IPAM User Guide</i>.</p>
   *          <p>Possible values:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>ipam-owner</code> (default): The Amazon Web Services account which owns the IPAM is charged for all active IP addresses managed in IPAM.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>resource-owner</code>: The Amazon Web Services account that owns the IP address is charged for the active IP address.</p>
   *             </li>
   *          </ul>
   * @public
   */
  MeteredAccount?: IpamMeteredAccount | undefined;
}

/**
 * @public
 */
export interface CreateIpamResult {
  /**
   * <p>Information about the IPAM created.</p>
   * @public
   */
  Ipam?: Ipam | undefined;
}

/**
 * @public
 */
export interface CreateIpamExternalResourceVerificationTokenRequest {
  /**
   * <p>A check for whether you have the required permissions for the action without actually making the request
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>The ID of the IPAM that will create the token.</p>
   * @public
   */
  IpamId: string | undefined;

  /**
   * <p>Token tags.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. For more information, see <a href="https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html">Ensuring idempotency</a>.</p>
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * <p>A verification token is an Amazon Web Services-generated random value that you can use to prove ownership of an external resource. For example, you can use a verification token to validate that you control a public IP address range when you bring an IP address range to Amazon Web Services (BYOIP).
 * </p>
 * @public
 */
export interface IpamExternalResourceVerificationToken {
  /**
   * <p>The ID of the token.</p>
   * @public
   */
  IpamExternalResourceVerificationTokenId?: string | undefined;

  /**
   * <p>Token ARN.</p>
   * @public
   */
  IpamExternalResourceVerificationTokenArn?: string | undefined;

  /**
   * <p>The ID of the IPAM that created the token.</p>
   * @public
   */
  IpamId?: string | undefined;

  /**
   * <p>ARN of the IPAM that created the token.</p>
   * @public
   */
  IpamArn?: string | undefined;

  /**
   * <p>Region of the IPAM that created the token.</p>
   * @public
   */
  IpamRegion?: string | undefined;

  /**
   * <p>Token value.</p>
   * @public
   */
  TokenValue?: string | undefined;

  /**
   * <p>Token name.</p>
   * @public
   */
  TokenName?: string | undefined;

  /**
   * <p>Token expiration.</p>
   * @public
   */
  NotAfter?: Date | undefined;

  /**
   * <p>Token status.</p>
   * @public
   */
  Status?: TokenState | undefined;

  /**
   * <p>Token tags.</p>
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * <p>Token state.</p>
   * @public
   */
  State?: IpamExternalResourceVerificationTokenState | undefined;
}

/**
 * @public
 */
export interface CreateIpamExternalResourceVerificationTokenResult {
  /**
   * <p>The verification token.</p>
   * @public
   */
  IpamExternalResourceVerificationToken?: IpamExternalResourceVerificationToken | undefined;
}

/**
 * @public
 */
export interface CreateIpamInternetRegistryAssociationRequest {
  /**
   * <p>Checks whether you have the required permissions for the operation, without actually making the request, and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>. Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>The ID of the IPAM to associate with the internet registry.</p>
   * @public
   */
  IpamId: string | undefined;

  /**
   * <p>The internet registry to associate with. Possible values:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>ripe</code> - RIPE NCC (Europe, the Middle East, and Central Asia).</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>apnic</code> - APNIC (Asia Pacific).</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>arin</code> - ARIN (North America).</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>lacnic</code> - LACNIC (Latin America and the Caribbean).</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>nicbr</code> - NIC.br (Brazil).</p>
   *             </li>
   *          </ul>
   * @public
   */
  Rir: Rir | undefined;

  /**
   * <p>The organization handle at the internet registry (for example, a RIPE NCC organization ID or ARIN Org ID).</p>
   * @public
   */
  OrganizationHandle: string | undefined;

  /**
   * <p>A description for the internet registry association.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The tags to assign to the internet registry association.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * <p>A unique, case-sensitive identifier to ensure that the operation completes no more than one time. If this token matches a previous request, the operation ignores the request, but does not return an error.</p>
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * <p>Contains information about an association between an IPAM and a Regional Internet Registry (RIR) for delegated RPKI management.</p>
 * @public
 */
export interface IpamInternetRegistryAssociation {
  /**
   * <p>The ID of the Amazon Web Services account that owns the internet registry association.</p>
   * @public
   */
  OwnerId?: string | undefined;

  /**
   * <p>The ID of the internet registry association.</p>
   * @public
   */
  IpamInternetRegistryAssociationId?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the internet registry association.</p>
   * @public
   */
  IpamInternetRegistryAssociationArn?: string | undefined;

  /**
   * <p>The ID of the associated IPAM.</p>
   * @public
   */
  IpamId?: string | undefined;

  /**
   * <p>The Amazon Web Services Region of the IPAM.</p>
   * @public
   */
  IpamRegion?: string | undefined;

  /**
   * <p>The internet registry. Possible values:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>ripe</code> - RIPE NCC (Europe, the Middle East, and Central Asia).</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>apnic</code> - APNIC (Asia Pacific).</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>arin</code> - ARIN (North America).</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>lacnic</code> - LACNIC (Latin America and the Caribbean).</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>nicbr</code> - NIC.br (Brazil).</p>
   *             </li>
   *          </ul>
   * @public
   */
  Rir?: Rir | undefined;

  /**
   * <p>The organization handle at the internet registry.</p>
   * @public
   */
  OrganizationHandle?: string | undefined;

  /**
   * <p>The description of the internet registry association.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The state of the internet registry association. Valid values: <code>pending-enable</code> | <code>create-in-progress</code> | <code>create-failed</code> | <code>enable-in-progress</code> | <code>enable-complete</code> | <code>enable-failed</code> | <code>disable-in-progress</code> | <code>disable-complete</code> | <code>disable-failed</code> | <code>delete-in-progress</code> | <code>delete-complete</code> | <code>delete-failed</code>.</p>
   * @public
   */
  State?: IpamInternetRegistryAssociationState | undefined;

  /**
   * <p>A message describing the current state of the internet registry association, including additional details such as the reason for a failure.</p>
   * @public
   */
  StateMessage?: string | undefined;

  /**
   * <p>The XML content for the child request to be submitted to the internet registry to complete the BPKI setup.</p>
   * @public
   */
  ChildRequestXml?: string | undefined;

  /**
   * <p>The tags assigned to the internet registry association.</p>
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateIpamInternetRegistryAssociationResult {
  /**
   * <p>Information about the internet registry association.</p>
   * @public
   */
  IpamInternetRegistryAssociation?: IpamInternetRegistryAssociation | undefined;
}

/**
 * @public
 */
export interface CreateIpamPolicyRequest {
  /**
   * <p>A check for whether you have the required permissions for the action without actually making the request
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>The tags to assign to the IPAM policy.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * <p>A unique, case-sensitive identifier to ensure the idempotency of the request.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>The ID of the IPAM for which you're creating the policy.</p>
   * @public
   */
  IpamId: string | undefined;
}

/**
 * <p>Information about an IPAM policy.</p>
 *          <p>An IPAM policy is a set of rules that define how public IPv4 addresses from IPAM pools are allocated to Amazon Web Services resources. Each rule maps an Amazon Web Services service to IPAM pools that the service will use to get IP addresses. A single policy can have multiple rules and be applied to multiple Amazon Web Services Regions. If the IPAM pool run out of addresses then the services fallback to Amazon-provided IP addresses. A policy can be applied to an individual Amazon Web Services account or an entity within Amazon Web Services Organizations.</p>
 * @public
 */
export interface IpamPolicy {
  /**
   * <p>The account ID that owns the IPAM policy.</p>
   * @public
   */
  OwnerId?: string | undefined;

  /**
   * <p>The ID of the IPAM policy.</p>
   * @public
   */
  IpamPolicyId?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the IPAM policy.</p>
   * @public
   */
  IpamPolicyArn?: string | undefined;

  /**
   * <p>The Region of the IPAM policy.</p>
   * @public
   */
  IpamPolicyRegion?: string | undefined;

  /**
   * <p>The state of the IPAM policy.</p>
   * @public
   */
  State?: IpamPolicyState | undefined;

  /**
   * <p>A message about the state of the IPAM policy.</p>
   * @public
   */
  StateMessage?: string | undefined;

  /**
   * <p>The tags assigned to the IPAM policy.</p>
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * <p>The ID of the IPAM this policy belongs to.</p>
   * @public
   */
  IpamId?: string | undefined;
}

/**
 * @public
 */
export interface CreateIpamPolicyResult {
  /**
   * <p>Information about the created IPAM policy.</p>
   *          <p>An IPAM policy is a set of rules that define how public IPv4 addresses from IPAM pools are allocated to Amazon Web Services resources. Each rule maps an Amazon Web Services service to IPAM pools that the service will use to get IP addresses. A single policy can have multiple rules and be applied to multiple Amazon Web Services Regions. If the IPAM pool run out of addresses then the services fallback to Amazon-provided IP addresses. A policy can be applied to an individual Amazon Web Services account or an entity within Amazon Web Services Organizations.</p>
   * @public
   */
  IpamPolicy?: IpamPolicy | undefined;
}

/**
 * <p>A tag on an IPAM resource.</p>
 * @public
 */
export interface RequestIpamResourceTag {
  /**
   * <p>The key of a tag assigned to the resource. Use this filter to find all resources assigned a tag with a specific key, regardless of the tag value.</p>
   * @public
   */
  Key?: string | undefined;

  /**
   * <p>The value for the tag.</p>
   * @public
   */
  Value?: string | undefined;
}

/**
 * <p>The resource used to provision CIDRs to a resource planning pool.</p>
 * @public
 */
export interface IpamPoolSourceResourceRequest {
  /**
   * <p>The source resource ID.</p>
   * @public
   */
  ResourceId?: string | undefined;

  /**
   * <p>The source resource type.</p>
   * @public
   */
  ResourceType?: IpamPoolSourceResourceType | undefined;

  /**
   * <p>The source resource Region.</p>
   * @public
   */
  ResourceRegion?: string | undefined;

  /**
   * <p>The source resource owner.</p>
   * @public
   */
  ResourceOwner?: string | undefined;
}

/**
 * @public
 */
export interface CreateIpamPoolRequest {
  /**
   * <p>A check for whether you have the required permissions for the action without actually making the request
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>The ID of the scope in which you would like to create the IPAM pool.</p>
   * @public
   */
  IpamScopeId: string | undefined;

  /**
   * <p>The locale for the pool should be one of the following:</p>
   *          <ul>
   *             <li>
   *                <p>An Amazon Web Services Region where you want this IPAM pool to be available for allocations.</p>
   *             </li>
   *             <li>
   *                <p>The network border group for an Amazon Web Services Local Zone where you want this IPAM pool to be available for allocations (<a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-byoip.html#byoip-zone-avail">supported Local Zones</a>). This option is only available for IPAM IPv4 pools in the public scope.</p>
   *             </li>
   *          </ul>
   *          <p>Possible values: Any Amazon Web Services Region or supported Amazon Web Services Local Zone. Default is <code>none</code> and means any locale.</p>
   * @public
   */
  Locale?: string | undefined;

  /**
   * <p>The ID of the source IPAM pool. Use this option to create a pool within an existing pool. Note that the CIDR you provision for the pool within the source pool must be available in the source pool's CIDR range.</p>
   * @public
   */
  SourceIpamPoolId?: string | undefined;

  /**
   * <p>A description for the IPAM pool.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The IP protocol assigned to this IPAM pool. You must choose either IPv4 or IPv6 protocol for a pool.</p>
   * @public
   */
  AddressFamily: AddressFamily | undefined;

  /**
   * <p>If selected, IPAM will continuously look for resources within the CIDR range of this pool
   *          and automatically import them as allocations into your IPAM. The CIDRs that will be allocated for
   *          these resources must not already be allocated to other resources in order for the import to succeed. IPAM will import
   *          a CIDR regardless of its compliance with the pool's allocation rules, so a resource might be imported and subsequently
   *          marked as noncompliant. If IPAM discovers multiple CIDRs that overlap, IPAM will import the largest CIDR only. If IPAM
   *          discovers multiple CIDRs with matching CIDRs, IPAM will randomly import one of them only.
   *       </p>
   *          <p>A locale must be set on the pool for this feature to work.</p>
   * @public
   */
  AutoImport?: boolean | undefined;

  /**
   * <p>Determines if the pool is publicly advertisable. The request can only contain <code>PubliclyAdvertisable</code> if <code>AddressFamily</code> is <code>ipv6</code> and <code>PublicIpSource</code> is <code>byoip</code>.</p>
   * @public
   */
  PubliclyAdvertisable?: boolean | undefined;

  /**
   * <p>The minimum netmask length required for CIDR allocations in this IPAM pool to be compliant. The minimum netmask length must be
   *          less than the maximum netmask length. Possible netmask lengths for IPv4 addresses are 0 - 32. Possible netmask lengths for IPv6 addresses are  0 - 128.</p>
   * @public
   */
  AllocationMinNetmaskLength?: number | undefined;

  /**
   * <p>The maximum netmask length possible for CIDR allocations in this IPAM pool to be compliant. The maximum netmask length must be
   *          greater than the minimum netmask length. Possible netmask lengths for IPv4 addresses are 0 - 32. Possible netmask lengths for IPv6 addresses are  0 - 128.</p>
   * @public
   */
  AllocationMaxNetmaskLength?: number | undefined;

  /**
   * <p>The default netmask length for allocations added to this pool. If, for example, the CIDR assigned to this pool is 10.0.0.0/8 and you enter 16 here,
   *          new allocations will default to 10.0.0.0/16.</p>
   * @public
   */
  AllocationDefaultNetmaskLength?: number | undefined;

  /**
   * <p>Tags that are required for resources that use CIDRs from this IPAM pool. Resources that do not have these tags will not be allowed to allocate space from the pool. If the resources have their tags changed after they have allocated space or if the allocation tagging requirements are changed on the pool, the resource may be marked as noncompliant.</p>
   * @public
   */
  AllocationResourceTags?: RequestIpamResourceTag[] | undefined;

  /**
   * <p>The key/value combination of a tag assigned to the resource. Use the tag key in the filter name and the tag value as the filter value.
   *     For example, to find all resources that have a tag with the key <code>Owner</code> and the value <code>TeamA</code>, specify <code>tag:Owner</code> for the filter name and <code>TeamA</code> for the filter value.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. For more information, see <a href="https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html">Ensuring idempotency</a>.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>Limits which service in Amazon Web Services that the pool can be used in. "ec2", for example, allows users to use space for Elastic IP addresses and VPCs.</p>
   * @public
   */
  AwsService?: IpamPoolAwsService | undefined;

  /**
   * <p>The IP address source for pools in the public scope. Only used for provisioning IP address CIDRs to pools in the public scope. Default is <code>byoip</code>. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/intro-create-ipv6-pools.html">Create IPv6 pools</a> in the <i>Amazon VPC IPAM User Guide</i>.
   *          By default, you can add only one Amazon-provided IPv6 CIDR block to a top-level IPv6 pool if PublicIpSource is <code>amazon</code>. For information on increasing the default limit, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/quotas-ipam.html"> Quotas for your IPAM</a> in the <i>Amazon VPC IPAM User Guide</i>.</p>
   * @public
   */
  PublicIpSource?: IpamPoolPublicIpSource | undefined;

  /**
   * <p>The resource used to provision CIDRs to a resource planning pool.</p>
   * @public
   */
  SourceResource?: IpamPoolSourceResourceRequest | undefined;
}

/**
 * <p>The key/value combination of a tag assigned to the resource. Use the tag key in the filter name and the tag value as the filter value.
 *     For example, to find all resources that have a tag with the key <code>Owner</code> and the value <code>TeamA</code>, specify <code>tag:Owner</code> for the filter name and <code>TeamA</code> for the filter value.</p>
 * @public
 */
export interface IpamResourceTag {
  /**
   * <p>The key of a tag assigned to the resource. Use this filter to find all resources assigned a tag with a specific key, regardless of the tag value.</p>
   * @public
   */
  Key?: string | undefined;

  /**
   * <p>The value of the tag.</p>
   * @public
   */
  Value?: string | undefined;
}

/**
 * <p>The resource used to provision CIDRs to a resource planning pool.</p>
 * @public
 */
export interface IpamPoolSourceResource {
  /**
   * <p>The source resource ID.</p>
   * @public
   */
  ResourceId?: string | undefined;

  /**
   * <p>The source resource type.</p>
   * @public
   */
  ResourceType?: IpamPoolSourceResourceType | undefined;

  /**
   * <p>The source resource Region.</p>
   * @public
   */
  ResourceRegion?: string | undefined;

  /**
   * <p>The source resource owner.</p>
   * @public
   */
  ResourceOwner?: string | undefined;
}

/**
 * <p>In IPAM, a pool is a collection of contiguous IP addresses CIDRs. Pools enable you to organize your IP addresses according to your routing and security needs. For example, if you have separate routing and security needs for development and production applications, you can create a pool for each.</p>
 * @public
 */
export interface IpamPool {
  /**
   * <p>The Amazon Web Services account ID of the owner of the IPAM pool.</p>
   * @public
   */
  OwnerId?: string | undefined;

  /**
   * <p>The ID of the IPAM pool.</p>
   * @public
   */
  IpamPoolId?: string | undefined;

  /**
   * <p>The ID of the source IPAM pool. You can use this option to create an IPAM pool within an existing source pool.</p>
   * @public
   */
  SourceIpamPoolId?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the IPAM pool.</p>
   * @public
   */
  IpamPoolArn?: string | undefined;

  /**
   * <p>The ARN of the scope of the IPAM pool.</p>
   * @public
   */
  IpamScopeArn?: string | undefined;

  /**
   * <p>In IPAM, a scope is the highest-level container within IPAM. An IPAM contains two default scopes. Each scope represents the IP space for a single network. The private scope is intended for all private IP address space. The public scope is intended for all public IP address space. Scopes enable you to reuse IP addresses across multiple unconnected networks without causing IP address overlap or conflict.</p>
   * @public
   */
  IpamScopeType?: IpamScopeType | undefined;

  /**
   * <p>The ARN of the IPAM.</p>
   * @public
   */
  IpamArn?: string | undefined;

  /**
   * <p>The Amazon Web Services Region of the IPAM pool.</p>
   * @public
   */
  IpamRegion?: string | undefined;

  /**
   * <p>The locale of the IPAM pool.</p>
   *          <p>The locale for the pool should be one of the following:</p>
   *          <ul>
   *             <li>
   *                <p>An Amazon Web Services Region where you want this IPAM pool to be available for allocations.</p>
   *             </li>
   *             <li>
   *                <p>The network border group for an Amazon Web Services Local Zone where you want this IPAM pool to be available for allocations (<a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-byoip.html#byoip-zone-avail">supported Local Zones</a>). This option is only available for IPAM IPv4 pools in the public scope.</p>
   *             </li>
   *          </ul>
   *          <p>If you choose an Amazon Web Services Region for locale that has not been configured as an operating Region for the IPAM, you'll get an error.</p>
   * @public
   */
  Locale?: string | undefined;

  /**
   * <p>The depth of pools in your IPAM pool. The pool depth quota is 10. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/quotas-ipam.html">Quotas in IPAM</a> in the <i>Amazon VPC IPAM User Guide</i>.
   *       </p>
   * @public
   */
  PoolDepth?: number | undefined;

  /**
   * <p>The state of the IPAM pool.</p>
   * @public
   */
  State?: IpamPoolState | undefined;

  /**
   * <p>The state message.</p>
   * @public
   */
  StateMessage?: string | undefined;

  /**
   * <p>The description of the IPAM pool.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>If selected, IPAM will continuously look for resources within the CIDR range of this pool
   *          and automatically import them as allocations into your IPAM. The CIDRs that will be allocated for
   *          these resources must not already be allocated to other resources in order for the import to succeed. IPAM will import
   *          a CIDR regardless of its compliance with the pool's allocation rules, so a resource might be imported and subsequently
   *          marked as noncompliant. If IPAM discovers multiple CIDRs that overlap, IPAM will import the largest CIDR only. If IPAM
   *          discovers multiple CIDRs with matching CIDRs, IPAM will randomly import one of them only.
   *       </p>
   *          <p>A locale must be set on the pool for this feature to work.</p>
   * @public
   */
  AutoImport?: boolean | undefined;

  /**
   * <p>Determines if a pool is publicly advertisable. This option is not available for pools with AddressFamily set to <code>ipv4</code>.</p>
   * @public
   */
  PubliclyAdvertisable?: boolean | undefined;

  /**
   * <p>The address family of the pool.</p>
   * @public
   */
  AddressFamily?: AddressFamily | undefined;

  /**
   * <p>The minimum netmask length required for CIDR allocations in this IPAM pool to be compliant. The minimum netmask length must be less than the maximum netmask length. Possible netmask lengths for IPv4 addresses are 0 - 32. Possible netmask lengths for IPv6 addresses are  0 - 128.</p>
   * @public
   */
  AllocationMinNetmaskLength?: number | undefined;

  /**
   * <p>The maximum netmask length possible for CIDR allocations in this IPAM pool to be compliant. The maximum netmask length must be greater than the minimum netmask length. Possible netmask lengths for IPv4 addresses are 0 - 32. Possible netmask lengths for IPv6 addresses are  0 - 128.</p>
   * @public
   */
  AllocationMaxNetmaskLength?: number | undefined;

  /**
   * <p>The default netmask length for allocations added to this pool. If, for example, the CIDR assigned to this pool is 10.0.0.0/8 and
   *          you enter 16 here, new allocations will default to 10.0.0.0/16.</p>
   * @public
   */
  AllocationDefaultNetmaskLength?: number | undefined;

  /**
   * <p>Tags that are required for resources that use CIDRs from this IPAM pool. Resources that do not have these tags will not be allowed to allocate space from the pool. If the resources have their tags changed after they have allocated space or if the allocation tagging requirements are changed on the pool, the resource may be marked as noncompliant.</p>
   * @public
   */
  AllocationResourceTags?: IpamResourceTag[] | undefined;

  /**
   * <p>The key/value combination of a tag assigned to the resource. Use the tag key in the filter name and the tag value as the filter value.
   *     For example, to find all resources that have a tag with the key <code>Owner</code> and the value <code>TeamA</code>, specify <code>tag:Owner</code> for the filter name and <code>TeamA</code> for the filter value.</p>
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * <p>Limits which service in Amazon Web Services that the pool can be used in. "ec2", for example, allows users to use space for Elastic IP addresses and VPCs.</p>
   * @public
   */
  AwsService?: IpamPoolAwsService | undefined;

  /**
   * <p>The IP address source for pools in the public scope. Only used for provisioning IP address CIDRs to pools in the public scope. Default is <code>BYOIP</code>. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/intro-create-ipv6-pools.html">Create IPv6 pools</a> in the <i>Amazon VPC IPAM User Guide</i>.
   *          By default, you can add only one Amazon-provided IPv6 CIDR block to a top-level IPv6 pool. For information on increasing the default limit, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/quotas-ipam.html">Quotas for your IPAM</a> in the <i>Amazon VPC IPAM User Guide</i>.</p>
   * @public
   */
  PublicIpSource?: IpamPoolPublicIpSource | undefined;

  /**
   * <p>The resource used to provision CIDRs to a resource planning pool.</p>
   * @public
   */
  SourceResource?: IpamPoolSourceResource | undefined;
}

/**
 * @public
 */
export interface CreateIpamPoolResult {
  /**
   * <p>Information about the IPAM pool created.</p>
   * @public
   */
  IpamPool?: IpamPool | undefined;
}

/**
 * <p>Describes a condition used when creating or modifying resolver rules.</p>
 *          <p>CIDR selection rules define the business logic for selecting CIDRs from IPAM. If a CIDR matches any of the rules, it will be included. If a rule has multiple conditions, the CIDR has to match every condition of that rule. You can create a prefix list resolver without any CIDR selection rules, but it will generate empty versions (containing no CIDRs) until you add rules.</p>
 *          <p>There are three rule types. Only 2 of the 3 rule types support conditions - <b>IPAM pool CIDR</b> and <b>Scope resource CIDR</b>. <b>Static CIDR</b> rules cannot have conditions.</p>
 *          <ul>
 *             <li>
 *                <p>
 *                   <b>Static CIDR</b>: A fixed list of CIDRs that do not change (like a manual list replicated across Regions)</p>
 *             </li>
 *             <li>
 *                <p>
 *                   <b>IPAM pool CIDR</b>: CIDRs from specific IPAM pools (like all CIDRs from your IPAM production pool)</p>
 *                <p>If you choose this option, choose the following:</p>
 *                <ul>
 *                   <li>
 *                      <p>
 *                         <b>IPAM scope</b>: Select the IPAM scope to search for resources</p>
 *                   </li>
 *                   <li>
 *                      <p>
 *                         <b>Conditions:</b>
 *                      </p>
 *                      <ul>
 *                         <li>
 *                            <p>
 *                               <b>Property</b>
 *                            </p>
 *                            <ul>
 *                               <li>
 *                                  <p>
 *                                     <b>IPAM pool ID</b>: Select an IPAM pool that contains the resources</p>
 *                               </li>
 *                               <li>
 *                                  <p>
 *                                     <b>CIDR</b> (like 10.24.34.0/23)</p>
 *                               </li>
 *                            </ul>
 *                         </li>
 *                         <li>
 *                            <p>
 *                               <b>Operation</b>: Equals/Not equals</p>
 *                         </li>
 *                         <li>
 *                            <p>
 *                               <b>Value</b>: The value on which to match the condition</p>
 *                         </li>
 *                      </ul>
 *                   </li>
 *                </ul>
 *             </li>
 *             <li>
 *                <p>
 *                   <b>Scope resource CIDR</b>: CIDRs from Amazon Web Services resources like VPCs, subnets, EIPs within an IPAM scope</p>
 *                <p>If you choose this option, choose the following:</p>
 *                <ul>
 *                   <li>
 *                      <p>
 *                         <b>IPAM scope</b>: Select the IPAM scope to search for resources</p>
 *                   </li>
 *                   <li>
 *                      <p>
 *                         <b>Resource type</b>: Select a resource, like a VPC or subnet.</p>
 *                   </li>
 *                   <li>
 *                      <p>
 *                         <b>Conditions</b>:</p>
 *                      <ul>
 *                         <li>
 *                            <p>
 *                               <b>Property</b>:</p>
 *                            <ul>
 *                               <li>
 *                                  <p>Resource ID: The unique ID of a resource (like vpc-1234567890abcdef0)</p>
 *                               </li>
 *                               <li>
 *                                  <p>Resource owner (like 111122223333)</p>
 *                               </li>
 *                               <li>
 *                                  <p>Resource region (like us-east-1)</p>
 *                               </li>
 *                               <li>
 *                                  <p>Resource tag (like key: name, value: dev-vpc-1)</p>
 *                               </li>
 *                               <li>
 *                                  <p>CIDR (like 10.24.34.0/23)</p>
 *                               </li>
 *                            </ul>
 *                         </li>
 *                         <li>
 *                            <p>
 *                               <b>Operation</b>: Equals/Not equals</p>
 *                         </li>
 *                         <li>
 *                            <p>
 *                               <b>Value</b>: The value on which to match the condition</p>
 *                         </li>
 *                      </ul>
 *                   </li>
 *                </ul>
 *             </li>
 *          </ul>
 * @public
 */
export interface IpamPrefixListResolverRuleConditionRequest {
  /**
   * <p>The operation to perform when evaluating this condition.</p>
   * @public
   */
  Operation: IpamPrefixListResolverRuleConditionOperation | undefined;

  /**
   * <p>The ID of the IPAM pool to match against. This condition selects CIDRs that belong to the specified IPAM pool.</p>
   * @public
   */
  IpamPoolId?: string | undefined;

  /**
   * <p>The ID of the Amazon Web Services resource to match against. This condition selects CIDRs associated with the specified resource.</p>
   * @public
   */
  ResourceId?: string | undefined;

  /**
   * <p>The Amazon Web Services account ID that owns the resources to match against. This condition selects CIDRs from resources owned by the specified account.</p>
   * @public
   */
  ResourceOwner?: string | undefined;

  /**
   * <p>The Amazon Web Services Region where the resources are located. This condition selects CIDRs from resources in the specified Region.</p>
   * @public
   */
  ResourceRegion?: string | undefined;

  /**
   * <p>A tag key-value pair to match against. This condition selects CIDRs from resources that have the specified tag.</p>
   * @public
   */
  ResourceTag?: RequestIpamResourceTag | undefined;

  /**
   * <p>A CIDR block to match against. This condition selects CIDRs that fall within or match the specified CIDR range.</p>
   * @public
   */
  Cidr?: string | undefined;
}

/**
 * <p>Describes a CIDR selection rule to include in a request. This is used when creating or modifying resolver rules.</p>
 *          <p>CIDR selection rules define the business logic for selecting CIDRs from IPAM. If a CIDR matches any of the rules, it will be included. If a rule has multiple conditions, the CIDR has to match every condition of that rule. You can create a prefix list resolver without any CIDR selection rules, but it will generate empty versions (containing no CIDRs) until you add rules.</p>
 *          <p>There are three rule types. Only 2 of the 3 rule types support conditions - <b>IPAM pool CIDR</b> and <b>Scope resource CIDR</b>. <b>Static CIDR</b> rules cannot have conditions.</p>
 *          <ul>
 *             <li>
 *                <p>
 *                   <b>Static CIDR</b>: A fixed list of CIDRs that do not change (like a manual list replicated across Regions)</p>
 *             </li>
 *             <li>
 *                <p>
 *                   <b>IPAM pool CIDR</b>: CIDRs from specific IPAM pools (like all CIDRs from your IPAM production pool)</p>
 *                <p>If you choose this option, choose the following:</p>
 *                <ul>
 *                   <li>
 *                      <p>
 *                         <b>IPAM scope</b>: Select the IPAM scope to search for resources</p>
 *                   </li>
 *                   <li>
 *                      <p>
 *                         <b>Conditions:</b>
 *                      </p>
 *                      <ul>
 *                         <li>
 *                            <p>
 *                               <b>Property</b>
 *                            </p>
 *                            <ul>
 *                               <li>
 *                                  <p>
 *                                     <b>IPAM pool ID</b>: Select an IPAM pool that contains the resources</p>
 *                               </li>
 *                               <li>
 *                                  <p>
 *                                     <b>CIDR</b> (like 10.24.34.0/23)</p>
 *                               </li>
 *                            </ul>
 *                         </li>
 *                         <li>
 *                            <p>
 *                               <b>Operation</b>: Equals/Not equals</p>
 *                         </li>
 *                         <li>
 *                            <p>
 *                               <b>Value</b>: The value on which to match the condition</p>
 *                         </li>
 *                      </ul>
 *                   </li>
 *                </ul>
 *             </li>
 *             <li>
 *                <p>
 *                   <b>Scope resource CIDR</b>: CIDRs from Amazon Web Services resources like VPCs, subnets, EIPs within an IPAM scope</p>
 *                <p>If you choose this option, choose the following:</p>
 *                <ul>
 *                   <li>
 *                      <p>
 *                         <b>IPAM scope</b>: Select the IPAM scope to search for resources</p>
 *                   </li>
 *                   <li>
 *                      <p>
 *                         <b>Resource type</b>: Select a resource, like a VPC or subnet.</p>
 *                   </li>
 *                   <li>
 *                      <p>
 *                         <b>Conditions</b>:</p>
 *                      <ul>
 *                         <li>
 *                            <p>
 *                               <b>Property</b>:</p>
 *                            <ul>
 *                               <li>
 *                                  <p>Resource ID: The unique ID of a resource (like vpc-1234567890abcdef0)</p>
 *                               </li>
 *                               <li>
 *                                  <p>Resource owner (like 111122223333)</p>
 *                               </li>
 *                               <li>
 *                                  <p>Resource region (like us-east-1)</p>
 *                               </li>
 *                               <li>
 *                                  <p>Resource tag (like key: name, value: dev-vpc-1)</p>
 *                               </li>
 *                               <li>
 *                                  <p>CIDR (like 10.24.34.0/23)</p>
 *                               </li>
 *                            </ul>
 *                         </li>
 *                         <li>
 *                            <p>
 *                               <b>Operation</b>: Equals/Not equals</p>
 *                         </li>
 *                         <li>
 *                            <p>
 *                               <b>Value</b>: The value on which to match the condition</p>
 *                         </li>
 *                      </ul>
 *                   </li>
 *                </ul>
 *             </li>
 *          </ul>
 * @public
 */
export interface IpamPrefixListResolverRuleRequest {
  /**
   * <p>The type of CIDR selection rule. Valid values include <code>include</code> for selecting CIDRs that match the conditions, and <code>exclude</code> for excluding CIDRs that match the conditions.</p>
   * @public
   */
  RuleType: IpamPrefixListResolverRuleType | undefined;

  /**
   * <p>A fixed list of CIDRs that do not change (like a manual list replicated across Regions).</p>
   * @public
   */
  StaticCidr?: string | undefined;

  /**
   * <p>The ID of the IPAM scope from which to select CIDRs. This determines whether to select from public or private IP address space.</p>
   * @public
   */
  IpamScopeId?: string | undefined;

  /**
   * <p>For rules of type <code>ipam-resource-cidr</code>, this is the resource type.</p>
   * @public
   */
  ResourceType?: IpamResourceType | undefined;

  /**
   * <p>The conditions that determine which CIDRs are selected by this rule. Conditions specify criteria such as resource type, tags, account IDs, and Regions.</p>
   * @public
   */
  Conditions?: IpamPrefixListResolverRuleConditionRequest[] | undefined;
}

/**
 * @public
 */
export interface CreateIpamPrefixListResolverRequest {
  /**
   * <p>A check for whether you have the required permissions for the action without actually making the request
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>The ID of the IPAM that will serve as the source of the IP address database for CIDR selection. The IPAM must be in the Advanced tier to use this feature.</p>
   * @public
   */
  IpamId: string | undefined;

  /**
   * <p>A description for the IPAM prefix list resolver to help you identify its purpose and configuration.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The address family for the IPAM prefix list resolver. Valid values are <code>ipv4</code> and <code>ipv6</code>. You must create separate resolvers for IPv4 and IPv6 CIDRs as they cannot be mixed in the same resolver.</p>
   * @public
   */
  AddressFamily: AddressFamily | undefined;

  /**
   * <p>The CIDR selection rules for the resolver.</p>
   *          <p>CIDR selection rules define the business logic for selecting CIDRs from IPAM. If a CIDR matches any of the rules, it will be included. If a rule has multiple conditions, the CIDR has to match every condition of that rule. You can create a prefix list resolver without any CIDR selection rules, but it will generate empty versions (containing no CIDRs) until you add rules.</p>
   * @public
   */
  Rules?: IpamPrefixListResolverRuleRequest[] | undefined;

  /**
   * <p>The tags to apply to the IPAM prefix list resolver during creation. Tags help you organize and manage your Amazon Web Services resources.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. For more information, see <a href="https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html">Ensuring idempotency</a>.</p>
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * <p>Describes an IPAM prefix list resolver.</p>
 *          <p>An IPAM prefix list resolver is a component that manages the synchronization between IPAM's CIDR selection rules and customer-managed prefix lists. It automates connectivity configurations by selecting CIDRs from IPAM's database based on your business logic and synchronizing them with prefix lists used in resources such as VPC route tables and security groups.</p>
 * @public
 */
export interface IpamPrefixListResolver {
  /**
   * <p>The ID of the Amazon Web Services account that owns the IPAM prefix list resolver.</p>
   * @public
   */
  OwnerId?: string | undefined;

  /**
   * <p>The ID of the IPAM prefix list resolver.</p>
   * @public
   */
  IpamPrefixListResolverId?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the IPAM prefix list resolver.</p>
   * @public
   */
  IpamPrefixListResolverArn?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the IPAM associated with this resolver.</p>
   * @public
   */
  IpamArn?: string | undefined;

  /**
   * <p>The Amazon Web Services Region where the associated IPAM is located.</p>
   * @public
   */
  IpamRegion?: string | undefined;

  /**
   * <p>The description of the IPAM prefix list resolver.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The address family (IPv4 or IPv6) for the IPAM prefix list resolver.</p>
   * @public
   */
  AddressFamily?: AddressFamily | undefined;

  /**
   * <p>The current state of the IPAM prefix list resolver. Valid values include <code>create-in-progress</code>, <code>create-complete</code>, <code>create-failed</code>, <code>modify-in-progress</code>, <code>modify-complete</code>, <code>modify-failed</code>, <code>delete-in-progress</code>, <code>delete-complete</code>, and <code>delete-failed</code>.</p>
   * @public
   */
  State?: IpamPrefixListResolverState | undefined;

  /**
   * <p>The tags assigned to the IPAM prefix list resolver.</p>
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * <p>The status for the last time a version was created.</p>
   *          <p>Each version is a snapshot of what CIDRs matched your rules at that moment in time. The version number increments every time the CIDR list
   * changes due to infrastructure changes.</p>
   * @public
   */
  LastVersionCreationStatus?: IpamPrefixListResolverVersionCreationStatus | undefined;

  /**
   * <p>The status message for the last time a version was created.</p>
   *          <p>Each version is a snapshot of what CIDRs matched your rules at that moment in time. The version number increments every time the CIDR list
   * changes due to infrastructure changes.</p>
   * @public
   */
  LastVersionCreationStatusMessage?: string | undefined;
}

/**
 * @public
 */
export interface CreateIpamPrefixListResolverResult {
  /**
   * <p>Information about the IPAM prefix list resolver that was created.</p>
   * @public
   */
  IpamPrefixListResolver?: IpamPrefixListResolver | undefined;
}

/**
 * @public
 */
export interface CreateIpamPrefixListResolverTargetRequest {
  /**
   * <p>A check for whether you have the required permissions for the action without actually making the request
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>The ID of the IPAM prefix list resolver that will manage the synchronization of CIDRs to the target prefix list.</p>
   * @public
   */
  IpamPrefixListResolverId: string | undefined;

  /**
   * <p>The ID of the managed prefix list that will be synchronized with CIDRs selected by the IPAM prefix list resolver. This prefix list becomes an IPAM managed prefix list.</p>
   *          <p>An IPAM-managed prefix list is a customer-managed prefix list that has been associated with an IPAM prefix list resolver target. When a prefix list becomes IPAM managed, its CIDRs are automatically synchronized based on the IPAM prefix list resolver's CIDR selection rules, and direct CIDR modifications are restricted.</p>
   * @public
   */
  PrefixListId: string | undefined;

  /**
   * <p>The Amazon Web Services Region where the prefix list is located. This is required when referencing a prefix list in a different Region.</p>
   * @public
   */
  PrefixListRegion: string | undefined;

  /**
   * <p>The specific version of the prefix list to target. If not specified, the resolver will target the latest version.</p>
   * @public
   */
  DesiredVersion?: number | undefined;

  /**
   * <p>Indicates whether the resolver target should automatically track the latest version of the prefix list. When enabled, the target will always synchronize with the most current version of the prefix list.</p>
   *          <p>Choose this for automatic updates when you want your prefix lists to stay current with infrastructure changes without manual intervention.</p>
   * @public
   */
  TrackLatestVersion: boolean | undefined;

  /**
   * <p>The tags to apply to the IPAM prefix list resolver target during creation. Tags help you organize and manage your Amazon Web Services resources.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. For more information, see <a href="https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html">Ensuring idempotency</a>.</p>
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * <p>Describes an IPAM prefix list resolver target.</p>
 *          <p>An IPAM prefix list resolver target is an association between a specific customer-managed prefix list and an IPAM prefix list resolver. The target enables the resolver to synchronize CIDRs selected by its rules into the specified prefix list, which can then be referenced in Amazon Web Services resources.</p>
 * @public
 */
export interface IpamPrefixListResolverTarget {
  /**
   * <p>The ID of the IPAM prefix list resolver target.</p>
   * @public
   */
  IpamPrefixListResolverTargetId?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the IPAM prefix list resolver target.</p>
   * @public
   */
  IpamPrefixListResolverTargetArn?: string | undefined;

  /**
   * <p>The ID of the IPAM prefix list resolver associated with this target.</p>
   * @public
   */
  IpamPrefixListResolverId?: string | undefined;

  /**
   * <p>The ID of the Amazon Web Services account that owns the IPAM prefix list resolver target.</p>
   * @public
   */
  OwnerId?: string | undefined;

  /**
   * <p>The ID of the managed prefix list associated with this target.</p>
   * @public
   */
  PrefixListId?: string | undefined;

  /**
   * <p>The Amazon Web Services Region where the prefix list associated with this target is located.</p>
   * @public
   */
  PrefixListRegion?: string | undefined;

  /**
   * <p>The desired version of the prefix list that this target should synchronize with.</p>
   * @public
   */
  DesiredVersion?: number | undefined;

  /**
   * <p>The version of the prefix list that was last successfully synchronized by this target.</p>
   * @public
   */
  LastSyncedVersion?: number | undefined;

  /**
   * <p>Indicates whether this target automatically tracks the latest version of the prefix list.</p>
   * @public
   */
  TrackLatestVersion?: boolean | undefined;

  /**
   * <p>A message describing the current state of the IPAM prefix list resolver target, including any error information.</p>
   * @public
   */
  StateMessage?: string | undefined;

  /**
   * <p>The current state of the IPAM prefix list resolver target. Valid values include <code>create-in-progress</code>, <code>create-complete</code>, <code>create-failed</code>, <code>modify-in-progress</code>, <code>modify-complete</code>, <code>modify-failed</code>, <code>delete-in-progress</code>, <code>delete-complete</code>, and <code>delete-failed</code>.</p>
   * @public
   */
  State?: IpamPrefixListResolverTargetState | undefined;

  /**
   * <p>The tags assigned to the IPAM prefix list resolver target.</p>
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateIpamPrefixListResolverTargetResult {
  /**
   * <p>Information about the IPAM prefix list resolver target that was created.</p>
   * @public
   */
  IpamPrefixListResolverTarget?: IpamPrefixListResolverTarget | undefined;
}

/**
 * @public
 */
export interface CreateIpamResourceDiscoveryRequest {
  /**
   * <p>A check for whether you have the required permissions for the action without actually making the request
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>A description for the IPAM resource discovery.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>Operating Regions for the IPAM resource discovery. Operating Regions are Amazon Web Services Regions where the IPAM is allowed to manage IP address CIDRs. IPAM only discovers and monitors resources in the Amazon Web Services Regions you select as operating Regions.</p>
   * @public
   */
  OperatingRegions?: AddIpamOperatingRegion[] | undefined;

  /**
   * <p>Tag specifications for the IPAM resource discovery.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * <p>A client token for the IPAM resource discovery.</p>
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * <p>If your IPAM is integrated with Amazon Web Services Organizations and you add an organizational unit (OU) exclusion, IPAM will not manage the IP addresses in accounts in that OU exclusion.</p>
 * @public
 */
export interface IpamOrganizationalUnitExclusion {
  /**
   * <p>An Amazon Web Services Organizations entity path. For more information on the entity path, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_last-accessed-view-data-orgs.html#access_policies_access-advisor-viewing-orgs-entity-path">Understand the Amazon Web Services Organizations entity path</a> in the <i>Amazon Web Services Identity and Access Management User Guide</i>.</p>
   * @public
   */
  OrganizationsEntityPath?: string | undefined;
}

/**
 * <p>A resource discovery is an IPAM component that enables IPAM to manage and monitor resources that belong to the owning account.</p>
 * @public
 */
export interface IpamResourceDiscovery {
  /**
   * <p>The ID of the owner.</p>
   * @public
   */
  OwnerId?: string | undefined;

  /**
   * <p>The resource discovery ID.</p>
   * @public
   */
  IpamResourceDiscoveryId?: string | undefined;

  /**
   * <p>The resource discovery Amazon Resource Name (ARN).</p>
   * @public
   */
  IpamResourceDiscoveryArn?: string | undefined;

  /**
   * <p>The resource discovery Region.</p>
   * @public
   */
  IpamResourceDiscoveryRegion?: string | undefined;

  /**
   * <p>The resource discovery description.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The operating Regions for the resource discovery. Operating Regions are Amazon Web Services Regions where the IPAM is allowed to manage IP address CIDRs. IPAM only discovers and monitors resources in the Amazon Web Services Regions you select as operating Regions.</p>
   * @public
   */
  OperatingRegions?: IpamOperatingRegion[] | undefined;

  /**
   * <p>Defines if the resource discovery is the default. The default resource discovery is the resource discovery automatically created when you create an IPAM.</p>
   * @public
   */
  IsDefault?: boolean | undefined;

  /**
   * <p>The lifecycle state of the resource discovery.</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>create-in-progress</code> - Resource discovery is being created.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>create-complete</code> - Resource discovery creation is complete.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>create-failed</code> - Resource discovery creation has failed.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>modify-in-progress</code> - Resource discovery is being modified.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>modify-complete</code> - Resource discovery modification is complete.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>modify-failed</code> - Resource discovery modification has failed.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>delete-in-progress</code> - Resource discovery is being deleted.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>delete-complete</code> - Resource discovery deletion is complete.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>delete-failed</code> - Resource discovery deletion has failed.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>isolate-in-progress</code> - Amazon Web Services account that created the resource discovery has been removed and the resource discovery is being isolated.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>isolate-complete</code> - Resource discovery isolation is complete.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>restore-in-progress</code> - Amazon Web Services account that created the resource discovery and was isolated has been restored.</p>
   *             </li>
   *          </ul>
   * @public
   */
  State?: IpamResourceDiscoveryState | undefined;

  /**
   * <p>A tag is a label that you assign to an Amazon Web Services resource. Each tag consists of a key and an optional value. You can use tags to search and filter your resources or track your Amazon Web Services costs.</p>
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * <p>If your IPAM is integrated with Amazon Web Services Organizations and you add an organizational unit (OU) exclusion, IPAM will not manage the IP addresses in accounts in that OU exclusion.</p>
   * @public
   */
  OrganizationalUnitExclusions?: IpamOrganizationalUnitExclusion[] | undefined;
}

/**
 * @public
 */
export interface CreateIpamResourceDiscoveryResult {
  /**
   * <p>An IPAM resource discovery.</p>
   * @public
   */
  IpamResourceDiscovery?: IpamResourceDiscovery | undefined;
}

/**
 * @public
 */
export interface CreateIpamRoutingPolicyRegistrationRequest {
  /**
   * <p>Checks whether you have the required permissions for the operation, without actually making the request, and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>. Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>The ID of the IPAM internet registry association.</p>
   * @public
   */
  IpamInternetRegistryAssociationId: string | undefined;

  /**
   * <p>The IP address prefix in CIDR notation to authorize in the ROA.</p>
   * @public
   */
  Cidr: string | undefined;

  /**
   * <p>The Autonomous System Numbers (ASNs) authorized to originate the prefix.</p>
   * @public
   */
  Asns: string[] | undefined;

  /**
   * <p>Specifies whether to permit more specific route announcements than the CIDR prefix. When enabled, ASNs can announce sub-prefixes of the authorized CIDR up to the specified maximum length. Default: <code>false</code>.</p>
   * @public
   */
  PermitMoreSpecificAnnouncements?: boolean | undefined;

  /**
   * <p>The maximum prefix length that the ASNs are authorized to announce. Must be greater than or equal to the prefix length of the CIDR. If not specified, defaults to the prefix length of the CIDR (exact match only).</p>
   * @public
   */
  MaxLength?: number | undefined;

  /**
   * <p>A description for the routing policy registration.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>Forces the creation of the routing policy registration even if it conflicts with an announced route. Default: <code>false</code>.</p>
   * @public
   */
  Force?: boolean | undefined;

  /**
   * <p>A unique, case-sensitive identifier to ensure that the operation completes no more than one time. If this token matches a previous request, the operation ignores the request, but does not return an error.</p>
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface CreateIpamRoutingPolicyRegistrationResult {
  /**
   * <p>Information about the routing policy registration delta created by this operation.</p>
   * @public
   */
  IpamRoutingPolicyRegistrationDelta?: IpamRoutingPolicyRegistrationDelta | undefined;
}

/**
 * <p>The configuration that links an Amazon VPC IPAM scope to an external authority system. It specifies the type of external system and the external resource identifier that identifies your account or instance in that system.</p>
 *          <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/integrate-infoblox-ipam.html">Integrate VPC IPAM with Infoblox infrastructure</a> in the <i>Amazon VPC IPAM User Guide</i>.</p>
 * @public
 */
export interface ExternalAuthorityConfiguration {
  /**
   * <p>The type of external authority.</p>
   * @public
   */
  Type?: IpamScopeExternalAuthorityType | undefined;

  /**
   * <p>The identifier for the external resource managing this scope. For Infoblox integrations, this is the Infoblox resource identifier in the format <code><version>.identity.account.<entity_realm>.<entity_id></code>.</p>
   * @public
   */
  ExternalResourceIdentifier?: string | undefined;
}

/**
 * @public
 */
export interface CreateIpamScopeRequest {
  /**
   * <p>A check for whether you have the required permissions for the action without actually making the request
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>The ID of the IPAM for which you're creating this scope.</p>
   * @public
   */
  IpamId: string | undefined;

  /**
   * <p>A description for the scope you're creating.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The key/value combination of a tag assigned to the resource. Use the tag key in the filter name and the tag value as the filter value.
   *     For example, to find all resources that have a tag with the key <code>Owner</code> and the value <code>TeamA</code>, specify <code>tag:Owner</code> for the filter name and <code>TeamA</code> for the filter value.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. For more information, see <a href="https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html">Ensuring idempotency</a>.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>The configuration that links an Amazon VPC IPAM scope to an external authority system. It specifies the type of external system and the external resource identifier that identifies your account or instance in that system.</p>
   *          <p>In IPAM, an external authority is a third-party IP address management system that provides CIDR blocks when you provision address space for top-level IPAM pools. This allows you to use your existing IP management system to control which address ranges are allocated to Amazon Web Services while using Amazon VPC IPAM to manage subnets within those ranges.</p>
   * @public
   */
  ExternalAuthorityConfiguration?: ExternalAuthorityConfiguration | undefined;
}

/**
 * <p>The configuration that links an Amazon VPC IPAM scope to an external authority system. It specifies the type of external system and the external resource identifier that identifies your account or instance in that system.</p>
 *          <p>In IPAM, an external authority is a third-party IP address management system that provides CIDR blocks when you provision address space for top-level IPAM pools. This allows you to use your existing IP management system to control which address ranges are allocated to Amazon Web Services while using Amazon VPC IPAM to manage subnets within those ranges.</p>
 * @public
 */
export interface IpamScopeExternalAuthorityConfiguration {
  /**
   * <p>The type of external authority managing this scope. Currently supports <code>Infoblox</code> for integration with Infoblox Universal DDI.</p>
   * @public
   */
  Type?: IpamScopeExternalAuthorityType | undefined;

  /**
   * <p>The identifier for the external resource managing this scope. For Infoblox integrations, this is the Infoblox resource identifier in the format <code><version>.identity.account.<entity_realm>.<entity_id></code>.</p>
   * @public
   */
  ExternalResourceIdentifier?: string | undefined;
}

/**
 * <p>In IPAM, a scope is the highest-level container within IPAM. An IPAM contains two default scopes. Each scope represents the IP space for a single network. The private scope is intended for all private IP address space. The public scope is intended for all public IP address space. Scopes enable you to reuse IP addresses across multiple unconnected networks without causing IP address overlap or conflict.</p>
 *          <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/how-it-works-ipam.html">How IPAM works</a> in the <i>Amazon VPC IPAM User Guide</i>.</p>
 * @public
 */
export interface IpamScope {
  /**
   * <p>The Amazon Web Services account ID of the owner of the scope.</p>
   * @public
   */
  OwnerId?: string | undefined;

  /**
   * <p>The ID of the scope.</p>
   * @public
   */
  IpamScopeId?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the scope.</p>
   * @public
   */
  IpamScopeArn?: string | undefined;

  /**
   * <p>The ARN of the IPAM.</p>
   * @public
   */
  IpamArn?: string | undefined;

  /**
   * <p>The Amazon Web Services Region of the IPAM scope.</p>
   * @public
   */
  IpamRegion?: string | undefined;

  /**
   * <p>The type of the scope.</p>
   * @public
   */
  IpamScopeType?: IpamScopeType | undefined;

  /**
   * <p>Defines if the scope is the default scope or not.</p>
   * @public
   */
  IsDefault?: boolean | undefined;

  /**
   * <p>The description of the scope.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The number of pools in the scope.</p>
   * @public
   */
  PoolCount?: number | undefined;

  /**
   * <p>The state of the IPAM scope.</p>
   * @public
   */
  State?: IpamScopeState | undefined;

  /**
   * <p>The key/value combination of a tag assigned to the resource. Use the tag key in the filter name and the tag value as the filter value.
   *     For example, to find all resources that have a tag with the key <code>Owner</code> and the value <code>TeamA</code>, specify <code>tag:Owner</code> for the filter name and <code>TeamA</code> for the filter value.</p>
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * <p>The external authority configuration for this IPAM scope, if configured.</p>
   *          <p>The configuration that links an Amazon VPC IPAM scope to an external authority system. It specifies the type of external system and the external resource identifier that identifies your account or instance in that system.</p>
   *          <p>In IPAM, an external authority is a third-party IP address management system that provides CIDR blocks when you provision address space for top-level IPAM pools. This allows you to use your existing IP management system to control which address ranges are allocated to Amazon Web Services while using Amazon VPC IPAM to manage subnets within those ranges.</p>
   * @public
   */
  ExternalAuthorityConfiguration?: IpamScopeExternalAuthorityConfiguration | undefined;
}

/**
 * @public
 */
export interface CreateIpamScopeResult {
  /**
   * <p>Information about the created scope.</p>
   * @public
   */
  IpamScope?: IpamScope | undefined;
}

/**
 * @public
 */
export interface CreateKeyPairRequest {
  /**
   * <p>A unique name for the key pair.</p>
   *          <p>Constraints: Up to 255 ASCII characters</p>
   * @public
   */
  KeyName: string | undefined;

  /**
   * <p>The type of key pair. Note that ED25519 keys are not supported for Windows instances.</p>
   *          <p>Default: <code>rsa</code>
   *          </p>
   * @public
   */
  KeyType?: KeyType | undefined;

  /**
   * <p>The tags to apply to the new key pair.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * <p>The format of the key pair.</p>
   *          <p>Default: <code>pem</code>
   *          </p>
   * @public
   */
  KeyFormat?: KeyFormat | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request,
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * <p>Describes a key pair.</p>
 * @public
 */
export interface KeyPair {
  /**
   * <p>The ID of the key pair.</p>
   * @public
   */
  KeyPairId?: string | undefined;

  /**
   * <p>Any tags applied to the key pair.</p>
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * <p>The name of the key pair.</p>
   * @public
   */
  KeyName?: string | undefined;

  /**
   * <ul>
   *             <li>
   *                <p>For RSA key pairs, the key fingerprint is the SHA-1 digest of the DER encoded private key.</p>
   *             </li>
   *             <li>
   *                <p>For ED25519 key pairs, the key fingerprint is the base64-encoded SHA-256 digest, which is the default for OpenSSH, starting with OpenSSH 6.8.</p>
   *             </li>
   *          </ul>
   * @public
   */
  KeyFingerprint?: string | undefined;

  /**
   * <p>An unencrypted PEM encoded RSA or ED25519 private key.</p>
   * @public
   */
  KeyMaterial?: string | undefined;
}

/**
 * <p>The parameters for a block device for an EBS volume.</p>
 * @public
 */
export interface LaunchTemplateEbsBlockDeviceRequest {
  /**
   * <p>Indicates whether the EBS volume is encrypted. Encrypted volumes can only be attached
   *             to instances that support Amazon EBS encryption. If you are creating a volume from a
   *             snapshot, you can't specify an encryption value.</p>
   * @public
   */
  Encrypted?: boolean | undefined;

  /**
   * <p>Indicates whether the EBS volume is deleted on instance termination.</p>
   * @public
   */
  DeleteOnTermination?: boolean | undefined;

  /**
   * <p>The number of I/O operations per second (IOPS). For <code>gp3</code>,
   *             <code>io1</code>, and <code>io2</code> volumes, this represents the number of IOPS that
   *             are provisioned for the volume. For <code>gp2</code> volumes, this represents the
   *             baseline performance of the volume and the rate at which the volume accumulates I/O
   *             credits for bursting.</p>
   *          <p>The following are the supported values for each volume type:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>gp3</code>: 3,000 - 80,000 IOPS</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>io1</code>: 100 - 64,000 IOPS</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>io2</code>: 100 - 256,000 IOPS</p>
   *             </li>
   *          </ul>
   *          <p>For <code>io2</code> volumes, you can achieve up to 256,000 IOPS on
   * <a href="https://docs.aws.amazon.com/ec2/latest/instancetypes/ec2-nitro-instances.html">instances
   * built on the Nitro System</a>. On other instances, you can achieve performance up to 32,000 IOPS.</p>
   *          <p>This parameter is supported for <code>io1</code>, <code>io2</code>, and <code>gp3</code> volumes only.</p>
   * @public
   */
  Iops?: number | undefined;

  /**
   * <p>Identifier (key ID, key alias, key ARN, or alias ARN) of the customer managed KMS key to use for EBS encryption.</p>
   * @public
   */
  KmsKeyId?: string | undefined;

  /**
   * <p>The ID of the snapshot.</p>
   * @public
   */
  SnapshotId?: string | undefined;

  /**
   * <p>The size of the volume, in GiBs. You must specify either a snapshot ID or a volume
   *             size. The following are the supported volumes sizes for each volume type:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>gp2</code>: 1 - 16,384 GiB</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>gp3</code>: 1 - 65,536 GiB</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>io1</code>: 4 - 16,384 GiB</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>io2</code>: 4 - 65,536 GiB</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>st1</code> and <code>sc1</code>: 125 - 16,384 GiB</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>standard</code>: 1 - 1024 GiB</p>
   *             </li>
   *          </ul>
   * @public
   */
  VolumeSize?: number | undefined;

  /**
   * <p>The volume type. For more information, see <a href="https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volume-types.html">Amazon EBS volume types</a> in the
   *                 <i>Amazon EBS User Guide</i>.</p>
   * @public
   */
  VolumeType?: VolumeType | undefined;

  /**
   * <p>The throughput to provision for a <code>gp3</code> volume, with a maximum of 2,000
   *             MiB/s.</p>
   *          <p>Valid Range: Minimum value of 125. Maximum value of 2,000.</p>
   * @public
   */
  Throughput?: number | undefined;

  /**
   * <p>Specifies the Amazon EBS Provisioned Rate for Volume Initialization (volume initialization rate), in MiB/s, at which to download
   *             the snapshot blocks from Amazon S3 to the volume. This is also known as <i>volume
   *                 initialization</i>. Specifying a volume initialization rate ensures that the volume is
   *             initialized at a predictable and consistent rate after creation.</p>
   *          <p>This parameter is supported only for volumes created from snapshots. Omit this parameter
   *             if:</p>
   *          <ul>
   *             <li>
   *                <p>You want to create the volume using fast snapshot restore. You must specify a snapshot
   *                     that is enabled for fast snapshot restore. In this case, the volume is fully initialized
   *                     at creation.</p>
   *                <note>
   *                   <p>If you specify a snapshot that is enabled for fast snapshot restore and a volume initialization rate,
   *                         the volume will be initialized at the specified rate instead of fast snapshot restore.</p>
   *                </note>
   *             </li>
   *             <li>
   *                <p>You want to create a volume that is initialized at the default rate.</p>
   *             </li>
   *          </ul>
   *          <p>For more information, see <a href="https://docs.aws.amazon.com/ebs/latest/userguide/initalize-volume.html">
   *             Initialize Amazon EBS volumes</a> in the <i>Amazon EC2 User Guide</i>.</p>
   *          <p>Valid range: 100 - 300 MiB/s</p>
   * @public
   */
  VolumeInitializationRate?: number | undefined;

  /**
   * <p>The index of the EBS card. Some instance types support multiple EBS cards. The default EBS card index is 0.</p>
   * @public
   */
  EbsCardIndex?: number | undefined;
}

/**
 * <p>Describes a block device mapping.</p>
 * @public
 */
export interface LaunchTemplateBlockDeviceMappingRequest {
  /**
   * <p>The device name (for example, /dev/sdh or xvdh).</p>
   * @public
   */
  DeviceName?: string | undefined;

  /**
   * <p>The virtual device name (ephemeralN). Instance store volumes are numbered starting
   *             from 0. An instance type with 2 available instance store volumes can specify mappings
   *             for ephemeral0 and ephemeral1. The number of available instance store volumes depends on
   *             the instance type. After you connect to the instance, you must mount the volume.</p>
   * @public
   */
  VirtualName?: string | undefined;

  /**
   * <p>Parameters used to automatically set up EBS volumes when the instance is
   *             launched.</p>
   * @public
   */
  Ebs?: LaunchTemplateEbsBlockDeviceRequest | undefined;

  /**
   * <p>To omit the device from the block device mapping, specify an empty string.</p>
   * @public
   */
  NoDevice?: string | undefined;
}

/**
 * <p>Describes a target Capacity Reservation or Capacity Reservation group.</p>
 * @public
 */
export interface CapacityReservationTarget {
  /**
   * <p>The ID of the Capacity Reservation in which to run the instance.</p>
   * @public
   */
  CapacityReservationId?: string | undefined;

  /**
   * <p>The ARN of the Capacity Reservation resource group in which to run the
   * 			instance.</p>
   * @public
   */
  CapacityReservationResourceGroupArn?: string | undefined;
}

/**
 * <p>Describes an instance's Capacity Reservation targeting option. You can specify only
 *             one option at a time. Use the <code>CapacityReservationPreference</code> parameter to
 *             configure the instance to run in On-Demand capacity or to run in any <code>open</code>
 *             Capacity Reservation that has matching attributes (instance type, platform, Availability
 *             Zone). Use the <code>CapacityReservationTarget</code> parameter to explicitly target a
 *             specific Capacity Reservation or a Capacity Reservation group.</p>
 * @public
 */
export interface LaunchTemplateCapacityReservationSpecificationRequest {
  /**
   * <p>Indicates the instance's Capacity Reservation preferences. Possible preferences
   *             include:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>capacity-reservations-only</code> - The instance will only run in a
   *                     Capacity Reservation or Capacity Reservation group. If capacity isn't available,
   *                     the instance will fail to launch.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>open</code> - The instance can run in any <code>open</code> Capacity
   *                     Reservation that has matching attributes (instance type, platform, Availability
   *                     Zone, tenancy).</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>none</code> - The instance avoids running in a Capacity Reservation even
   *                     if one is available. The instance runs in On-Demand capacity.</p>
   *             </li>
   *          </ul>
   * @public
   */
  CapacityReservationPreference?: CapacityReservationPreference | undefined;

  /**
   * <p>Information about the target Capacity Reservation or Capacity Reservation
   *             group.</p>
   * @public
   */
  CapacityReservationTarget?: CapacityReservationTarget | undefined;
}

/**
 * <p>The CPU options for the instance. Both the core count and threads per core must be
 *             specified in the request.</p>
 * @public
 */
export interface LaunchTemplateCpuOptionsRequest {
  /**
   * <p>The number of CPU cores for the instance.</p>
   * @public
   */
  CoreCount?: number | undefined;

  /**
   * <p>The number of threads per CPU core. To disable multithreading for the instance,
   *             specify a value of <code>1</code>. Otherwise, specify the default value of
   *                 <code>2</code>.</p>
   * @public
   */
  ThreadsPerCore?: number | undefined;

  /**
   * <p>Indicates whether to enable the instance for AMD SEV-SNP. AMD SEV-SNP is supported
   *             with M6a, R6a, and C6a instance types only. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/sev-snp.html">AMD SEV-SNP for
   *                 Amazon EC2 instances</a>.</p>
   * @public
   */
  AmdSevSnp?: AmdSevSnpSpecification | undefined;

  /**
   * <p>Indicates whether to enable the instance for nested virtualization.
   *             Nested virtualization is supported only on 8th generation Intel-based instance types (c8i, m8i, r8i, and their flex variants).
   *             When nested virtualization is enabled, Virtual Secure Mode (VSM) is automatically disabled for the instance.</p>
   * @public
   */
  NestedVirtualization?: NestedVirtualizationSpecification | undefined;
}

/**
 * <p>The credit option for CPU usage of a T instance.</p>
 * @public
 */
export interface CreditSpecificationRequest {
  /**
   * <p>The credit option for CPU usage of a T instance.</p>
   *          <p>Valid values: <code>standard</code> | <code>unlimited</code>
   *          </p>
   * @public
   */
  CpuCredits: string | undefined;
}

/**
 * <note>
 *             <p>Amazon Elastic Graphics reached end of life on January 8, 2024.</p>
 *          </note>
 *          <p>A specification for an Elastic Graphics accelerator.</p>
 * @public
 */
export interface ElasticGpuSpecification {
  /**
   * <p>The type of Elastic Graphics accelerator.</p>
   * @public
   */
  Type: string | undefined;
}

/**
 * <note>
 *             <p>Amazon Elastic Inference is no longer available.</p>
 *          </note>
 *          <p> Describes an elastic inference accelerator. </p>
 * @public
 */
export interface LaunchTemplateElasticInferenceAccelerator {
  /**
   * <p> The type of elastic inference accelerator. The possible values are eia1.medium,
   *             eia1.large, and eia1.xlarge. </p>
   * @public
   */
  Type: string | undefined;

  /**
   * <p>The number of elastic inference accelerators to attach to the instance. </p>
   * @public
   */
  Count?: number | undefined;
}

/**
 * <p>Indicates whether the instance is enabled for Amazon Web Services Nitro Enclaves. For more
 *             information, see <a href="https://docs.aws.amazon.com/enclaves/latest/user/nitro-enclave.html">What is Nitro Enclaves?</a> in the
 *                 <i>Amazon Web Services Nitro Enclaves User Guide</i>.</p>
 * @public
 */
export interface LaunchTemplateEnclaveOptionsRequest {
  /**
   * <p>To enable the instance for Amazon Web Services Nitro Enclaves, set this parameter to
   *                 <code>true</code>.</p>
   * @public
   */
  Enabled?: boolean | undefined;
}

/**
 * <p>Indicates whether the instance is configured for hibernation. This parameter is valid
 *             only if the instance meets the <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/hibernating-prerequisites.html">hibernation
 *                 prerequisites</a>.</p>
 * @public
 */
export interface LaunchTemplateHibernationOptionsRequest {
  /**
   * <p>If you set this parameter to <code>true</code>, the instance is enabled for
   *             hibernation.</p>
   *          <p>Default: <code>false</code>
   *          </p>
   * @public
   */
  Configured?: boolean | undefined;
}

/**
 * <p>An IAM instance profile.</p>
 * @public
 */
export interface LaunchTemplateIamInstanceProfileSpecificationRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the instance profile.</p>
   * @public
   */
  Arn?: string | undefined;

  /**
   * <p>The name of the instance profile.</p>
   * @public
   */
  Name?: string | undefined;
}

/**
 * <p>The options for Spot Instances.</p>
 * @public
 */
export interface LaunchTemplateSpotMarketOptionsRequest {
  /**
   * <p>The maximum hourly price you're willing to pay for a Spot Instance. We do not
   *             recommend using this parameter because it can lead to increased interruptions. If you do
   *             not specify this parameter, you will pay the current Spot price. If you do specify this
   *             parameter, it must be more than USD $0.001. Specifying a value below USD $0.001 will
   *             result in an <code>InvalidParameterValue</code> error message when the launch template
   *             is used to launch an instance.</p>
   *          <important>
   *             <p>If you specify a maximum price, your Spot Instances will be interrupted more
   *                 frequently than if you do not specify this parameter.</p>
   *          </important>
   * @public
   */
  MaxPrice?: string | undefined;

  /**
   * <p>The Spot Instance request type.</p>
   * @public
   */
  SpotInstanceType?: SpotInstanceType | undefined;

  /**
   * <p>Deprecated.</p>
   * @public
   */
  BlockDurationMinutes?: number | undefined;

  /**
   * <p>The end date of the request, in UTC format
   *                 (<i>YYYY-MM-DD</i>T<i>HH:MM:SS</i>Z). Supported only for
   *             persistent requests.</p>
   *          <ul>
   *             <li>
   *                <p>For a persistent request, the request remains active until the
   *                         <code>ValidUntil</code> date and time is reached. Otherwise, the request
   *                     remains active until you cancel it.</p>
   *             </li>
   *             <li>
   *                <p>For a one-time request, <code>ValidUntil</code> is not supported. The request
   *                     remains active until all instances launch or you cancel the request.</p>
   *             </li>
   *          </ul>
   *          <p>Default: 7 days from the current date</p>
   * @public
   */
  ValidUntil?: Date | undefined;

  /**
   * <p>The behavior when a Spot Instance is interrupted. The default is
   *                 <code>terminate</code>.</p>
   * @public
   */
  InstanceInterruptionBehavior?: InstanceInterruptionBehavior | undefined;
}

/**
 * <p>The market (purchasing) option for the instances.</p>
 * @public
 */
export interface LaunchTemplateInstanceMarketOptionsRequest {
  /**
   * <p>The market type.</p>
   * @public
   */
  MarketType?: MarketType | undefined;

  /**
   * <p>The options for Spot Instances.</p>
   * @public
   */
  SpotOptions?: LaunchTemplateSpotMarketOptionsRequest | undefined;
}

/**
 * <p>Describes a license configuration.</p>
 * @public
 */
export interface LaunchTemplateLicenseConfigurationRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the license configuration.</p>
   * @public
   */
  LicenseConfigurationArn?: string | undefined;
}

/**
 * <p>The maintenance options of your instance.</p>
 * @public
 */
export interface LaunchTemplateInstanceMaintenanceOptionsRequest {
  /**
   * <p>Disables the automatic recovery behavior of your instance or sets it to default. For
   *             more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-recover.html#instance-configuration-recovery">Simplified automatic recovery</a>.</p>
   * @public
   */
  AutoRecovery?: LaunchTemplateAutoRecoveryState | undefined;
}

/**
 * <p>The metadata options for the instance. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-metadata.html">Use
 *                 instance metadata to manage your EC2 instance</a> in the
 *                 <i>Amazon EC2 User Guide</i>.</p>
 * @public
 */
export interface LaunchTemplateInstanceMetadataOptionsRequest {
  /**
   * <p>Indicates whether IMDSv2 is required.</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>optional</code> - IMDSv2 is optional. You can choose whether to send a
   *                     session token in your instance metadata retrieval requests. If you retrieve IAM
   *                     role credentials without a session token, you receive the IMDSv1 role
   *                     credentials. If you retrieve IAM role credentials using a valid session token,
   *                     you receive the IMDSv2 role credentials.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>required</code> - IMDSv2 is required. You must send a session token in
   *                     your instance metadata retrieval requests. With this option, retrieving the IAM
   *                     role credentials always returns IMDSv2 credentials; IMDSv1 credentials are not
   *                     available.</p>
   *             </li>
   *          </ul>
   *          <p>Default: If the value of <code>ImdsSupport</code> for the Amazon Machine Image (AMI)
   *             for your instance is <code>v2.0</code>, the default is <code>required</code>.</p>
   * @public
   */
  HttpTokens?: LaunchTemplateHttpTokensState | undefined;

  /**
   * <p>The desired HTTP PUT response hop limit for instance metadata requests. The larger the
   *             number, the further instance metadata requests can travel.</p>
   *          <p>Default: <code>1</code>
   *          </p>
   *          <p>Possible values: Integers from 1 to 64</p>
   * @public
   */
  HttpPutResponseHopLimit?: number | undefined;

  /**
   * <p>Enables or disables the HTTP metadata endpoint on your instances. If the parameter is
   *             not specified, the default state is <code>enabled</code>.</p>
   *          <note>
   *             <p>If you specify a value of <code>disabled</code>, you will not be able to access
   *                 your instance metadata. </p>
   *          </note>
   * @public
   */
  HttpEndpoint?: LaunchTemplateInstanceMetadataEndpointState | undefined;

  /**
   * <p>Enables or disables the IPv6 endpoint for the instance metadata service.</p>
   *          <p>Default: <code>disabled</code>
   *          </p>
   * @public
   */
  HttpProtocolIpv6?: LaunchTemplateInstanceMetadataProtocolIpv6 | undefined;

  /**
   * <p>Set to <code>enabled</code> to allow access to instance tags from the instance
   *             metadata. Set to <code>disabled</code> to turn off access to instance tags from the
   *             instance metadata. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/work-with-tags-in-IMDS.html">View tags for your EC2
   *                 instances using instance metadata</a>.</p>
   *          <p>Default: <code>disabled</code>
   *          </p>
   * @public
   */
  InstanceMetadataTags?: LaunchTemplateInstanceMetadataTagsState | undefined;
}

/**
 * <p>Describes the monitoring for the instance.</p>
 * @public
 */
export interface LaunchTemplatesMonitoringRequest {
  /**
   * <p>Specify <code>true</code> to enable detailed monitoring. Otherwise, basic monitoring
   *             is enabled.</p>
   * @public
   */
  Enabled?: boolean | undefined;

  /**
   * <p>The IDs of the metric categories to associate with the instance. To specify metric
   *             categories, you must also enable detailed monitoring.</p>
   * @public
   */
  MetricCategoryIds?: string[] | undefined;
}

/**
 * <p>A security group connection tracking specification request that enables you to set the
 *             idle timeout for connection tracking on an Elastic network interface. For more
 *             information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/security-group-connection-tracking.html#connection-tracking-timeouts">Connection tracking timeouts</a> in the
 *             <i>Amazon EC2 User Guide</i>.</p>
 * @public
 */
export interface ConnectionTrackingSpecificationRequest {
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
 * <p>Configures ENA Express for UDP network traffic from your launch template.</p>
 * @public
 */
export interface EnaSrdUdpSpecificationRequest {
  /**
   * <p>Indicates whether UDP traffic uses ENA Express for your instance. To ensure that UDP
   *             traffic can use ENA Express when you launch an instance, you must also set <b>EnaSrdEnabled</b> in the <b>EnaSrdSpecificationRequest</b> to <code>true</code>.</p>
   * @public
   */
  EnaSrdUdpEnabled?: boolean | undefined;
}

/**
 * <p>Launch instances with ENA Express settings configured from your launch
 *             template.</p>
 * @public
 */
export interface EnaSrdSpecificationRequest {
  /**
   * <p>Specifies whether ENA Express is enabled for the network interface when you launch an
   *             instance.</p>
   * @public
   */
  EnaSrdEnabled?: boolean | undefined;

  /**
   * <p>Contains ENA Express settings for UDP network traffic for the network interface
   *             attached to the instance.</p>
   * @public
   */
  EnaSrdUdpSpecification?: EnaSrdUdpSpecificationRequest | undefined;
}

/**
 * <p>Describes the IPv4 prefix option for a network interface.</p>
 * @public
 */
export interface Ipv4PrefixSpecificationRequest {
  /**
   * <p>The IPv4 prefix. For information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-prefix-eni.html">
   *             Assigning prefixes to network interfaces</a> in the
   *                 <i>Amazon EC2 User Guide</i>.</p>
   * @public
   */
  Ipv4Prefix?: string | undefined;
}

/**
 * <p>Describes an IPv6 address.</p>
 * @public
 */
export interface InstanceIpv6AddressRequest {
  /**
   * <p>The IPv6 address.</p>
   * @public
   */
  Ipv6Address?: string | undefined;
}

/**
 * <p>Describes the IPv6 prefix option for a network interface.</p>
 * @public
 */
export interface Ipv6PrefixSpecificationRequest {
  /**
   * <p>The IPv6 prefix.</p>
   * @public
   */
  Ipv6Prefix?: string | undefined;
}

/**
 * <p>Describes a secondary private IPv4 address for a network interface.</p>
 * @public
 */
export interface PrivateIpAddressSpecification {
  /**
   * <p>Indicates whether the private IPv4 address is the primary private IPv4 address. Only
   *             one IPv4 address can be designated as primary.</p>
   * @public
   */
  Primary?: boolean | undefined;

  /**
   * <p>The private IPv4 address.</p>
   * @public
   */
  PrivateIpAddress?: string | undefined;
}

/**
 * <p>The parameters for a network interface.</p>
 * @public
 */
export interface LaunchTemplateInstanceNetworkInterfaceSpecificationRequest {
  /**
   * <p>Associates a Carrier IP address with eth0 for a new network interface.</p>
   *          <p>Use this option when you launch an instance in a Wavelength Zone and want to associate
   *             a Carrier IP address with the network interface. For more information about Carrier IP
   *             addresses, see <a href="https://docs.aws.amazon.com/wavelength/latest/developerguide/how-wavelengths-work.html#provider-owned-ip">Carrier IP addresses</a> in the <i>Wavelength Developer
   *             Guide</i>.</p>
   * @public
   */
  AssociateCarrierIpAddress?: boolean | undefined;

  /**
   * <p>Associates a public IPv4 address with eth0 for a new network interface.</p>
   *          <p>Amazon Web Services charges for all public IPv4 addresses, including public IPv4 addresses
   * associated with running instances and Elastic IP addresses. For more information, see the <i>Public IPv4 Address</i> tab on the <a href="http://aws.amazon.com/vpc/pricing/">Amazon VPC pricing page</a>.</p>
   * @public
   */
  AssociatePublicIpAddress?: boolean | undefined;

  /**
   * <p>Indicates whether the network interface is deleted when the instance is
   *             terminated.</p>
   * @public
   */
  DeleteOnTermination?: boolean | undefined;

  /**
   * <p>A description for the network interface.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The device index for the network interface attachment. The primary network interface
   *             has a device index of 0. Each network interface is of type <code>interface</code>, you
   *             must specify a device index. If you create a launch template that includes secondary
   *             network interfaces but not a primary network interface, then you must add a primary
   *             network interface as a launch parameter when you launch an instance from the
   *             template.</p>
   * @public
   */
  DeviceIndex?: number | undefined;

  /**
   * <p>The IDs of one or more security groups.</p>
   * @public
   */
  Groups?: string[] | undefined;

  /**
   * <p>The type of network interface. To create an Elastic Fabric Adapter (EFA), specify
   *                 <code>efa</code> or <code>efa</code>. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/efa.html">Elastic Fabric Adapter for AI/ML
   *                 and HPC workloads on Amazon EC2</a> in the
   *             <i>Amazon EC2 User Guide</i>.</p>
   *          <p>If you are not creating an EFA, specify <code>interface</code> or omit this
   *             parameter.</p>
   *          <p>If you specify <code>efa-only</code>, do not assign any IP addresses to the network
   *             interface. EFA-only network interfaces do not support IP addresses.</p>
   *          <p>Valid values: <code>interface</code> | <code>efa</code> | <code>efa-only</code>
   *          </p>
   * @public
   */
  InterfaceType?: string | undefined;

  /**
   * <p>The number of IPv6 addresses to assign to a network interface. Amazon EC2
   *             automatically selects the IPv6 addresses from the subnet range. You can't use this
   *             option if specifying specific IPv6 addresses.</p>
   * @public
   */
  Ipv6AddressCount?: number | undefined;

  /**
   * <p>One or more specific IPv6 addresses from the IPv6 CIDR block range of your subnet. You
   *             can't use this option if you're specifying a number of IPv6 addresses.</p>
   * @public
   */
  Ipv6Addresses?: InstanceIpv6AddressRequest[] | undefined;

  /**
   * <p>The ID of the network interface.</p>
   * @public
   */
  NetworkInterfaceId?: string | undefined;

  /**
   * <p>The primary private IPv4 address of the network interface.</p>
   * @public
   */
  PrivateIpAddress?: string | undefined;

  /**
   * <p>One or more private IPv4 addresses.</p>
   * @public
   */
  PrivateIpAddresses?: PrivateIpAddressSpecification[] | undefined;

  /**
   * <p>The number of secondary private IPv4 addresses to assign to a network
   *             interface.</p>
   * @public
   */
  SecondaryPrivateIpAddressCount?: number | undefined;

  /**
   * <p>The ID of the subnet for the network interface.</p>
   * @public
   */
  SubnetId?: string | undefined;

  /**
   * <p>The index of the network card. Some instance types support multiple network cards. The
   *             primary network interface must be assigned to network card index 0. The default is
   *             network card index 0.</p>
   * @public
   */
  NetworkCardIndex?: number | undefined;

  /**
   * <p>One or more IPv4 prefixes to be assigned to the network interface. You cannot use this
   *             option if you use the <code>Ipv4PrefixCount</code> option.</p>
   * @public
   */
  Ipv4Prefixes?: Ipv4PrefixSpecificationRequest[] | undefined;

  /**
   * <p>The number of IPv4 prefixes to be automatically assigned to the network interface. You
   *             cannot use this option if you use the <code>Ipv4Prefix</code> option.</p>
   * @public
   */
  Ipv4PrefixCount?: number | undefined;

  /**
   * <p>One or more IPv6 prefixes to be assigned to the network interface. You cannot use this
   *             option if you use the <code>Ipv6PrefixCount</code> option.</p>
   * @public
   */
  Ipv6Prefixes?: Ipv6PrefixSpecificationRequest[] | undefined;

  /**
   * <p>The number of IPv6 prefixes to be automatically assigned to the network interface. You
   *             cannot use this option if you use the <code>Ipv6Prefix</code> option.</p>
   * @public
   */
  Ipv6PrefixCount?: number | undefined;

  /**
   * <p>The primary IPv6 address of the network interface. When you enable an IPv6 GUA address
   *             to be a primary IPv6, the first IPv6 GUA will be made the primary IPv6 address until the
   *             instance is terminated or the network interface is detached. For more information about
   *             primary IPv6 addresses, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RunInstances.html">RunInstances</a>.</p>
   * @public
   */
  PrimaryIpv6?: boolean | undefined;

  /**
   * <p>Configure ENA Express settings for your launch template.</p>
   * @public
   */
  EnaSrdSpecification?: EnaSrdSpecificationRequest | undefined;

  /**
   * <p>A security group connection tracking specification that enables you to set the timeout
   *             for connection tracking on an Elastic network interface. For more information, see
   *                 <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/security-group-connection-tracking.html#connection-tracking-timeouts">Idle connection tracking timeout</a> in the
   *                 <i>Amazon EC2 User Guide</i>.</p>
   * @public
   */
  ConnectionTrackingSpecification?: ConnectionTrackingSpecificationRequest | undefined;

  /**
   * <p>The number of ENA queues to be created with the instance.</p>
   * @public
   */
  EnaQueueCount?: number | undefined;
}

/**
 * <p>When you configure network performance options in your launch template, your instance
 *             is geared for performance improvements based on the workload that it runs as soon as
 *             it's available.</p>
 * @public
 */
export interface LaunchTemplateNetworkPerformanceOptionsRequest {
  /**
   * <p>Specify the bandwidth weighting option to boost the associated type of baseline
   *             bandwidth, as follows:</p>
   *          <dl>
   *             <dt>default</dt>
   *             <dd>
   *                <p>This option uses the standard bandwidth configuration for your instance
   *                         type.</p>
   *             </dd>
   *             <dt>vpc-1</dt>
   *             <dd>
   *                <p>This option boosts your networking baseline bandwidth and reduces your EBS
   *                         baseline bandwidth.</p>
   *             </dd>
   *             <dt>ebs-1</dt>
   *             <dd>
   *                <p>This option boosts your EBS baseline bandwidth and reduces your networking
   *                         baseline bandwidth.</p>
   *             </dd>
   *          </dl>
   * @public
   */
  BandwidthWeighting?: InstanceBandwidthWeighting | undefined;
}

/**
 * <p>The service provider that manages the resource.</p>
 * @public
 */
export interface OperatorRequest {
  /**
   * <p>The service provider that manages the resource.</p>
   * @public
   */
  Principal?: string | undefined;
}

/**
 * <p>Describes the placement of an instance.</p>
 * @public
 */
export interface LaunchTemplatePlacementRequest {
  /**
   * <p>The Availability Zone for the instance.</p>
   *          <p>Either <code>AvailabilityZone</code> or <code>AvailabilityZoneId</code> can be specified, but not both</p>
   * @public
   */
  AvailabilityZone?: string | undefined;

  /**
   * <p>The ID of the Availability Zone for the instance.</p>
   *          <p>Either <code>AvailabilityZone</code> or <code>AvailabilityZoneId</code> can be specified, but not both</p>
   * @public
   */
  AvailabilityZoneId?: string | undefined;

  /**
   * <p>The affinity setting for an instance on a Dedicated Host.</p>
   * @public
   */
  Affinity?: string | undefined;

  /**
   * <p>The name of the placement group for the instance.</p>
   * @public
   */
  GroupName?: string | undefined;

  /**
   * <p>The ID of the Dedicated Host for the instance.</p>
   * @public
   */
  HostId?: string | undefined;

  /**
   * <p>The tenancy of the instance. An instance with a tenancy of dedicated runs on
   *             single-tenant hardware.</p>
   * @public
   */
  Tenancy?: Tenancy | undefined;

  /**
   * <p>Reserved for future use.</p>
   * @public
   */
  SpreadDomain?: string | undefined;

  /**
   * <p>The ARN of the host resource group in which to launch the instances. If you specify a
   *             host resource group ARN, omit the <b>Tenancy</b> parameter or
   *             set it to <code>host</code>.</p>
   * @public
   */
  HostResourceGroupArn?: string | undefined;

  /**
   * <p>The number of the partition the instance should launch in. Valid only if the placement
   *             group strategy is set to <code>partition</code>.</p>
   * @public
   */
  PartitionNumber?: number | undefined;

  /**
   * <p>The Group Id of a placement group. You must specify the Placement Group <b>Group Id</b> to launch an instance in a shared placement
   *             group.</p>
   * @public
   */
  GroupId?: string | undefined;
}

/**
 * <p>Describes the options for instance hostnames.</p>
 * @public
 */
export interface LaunchTemplatePrivateDnsNameOptionsRequest {
  /**
   * <p>The type of hostname for Amazon EC2 instances. For IPv4 only subnets, an instance DNS name
   *             must be based on the instance IPv4 address. For IPv6 native subnets, an instance DNS
   *             name must be based on the instance ID. For dual-stack subnets, you can specify whether
   *             DNS names use the instance IPv4 address or the instance ID.</p>
   * @public
   */
  HostnameType?: HostnameType | undefined;

  /**
   * <p>Indicates whether to respond to DNS queries for instance hostnames with DNS A
   *             records.</p>
   * @public
   */
  EnableResourceNameDnsARecord?: boolean | undefined;

  /**
   * <p>Indicates whether to respond to DNS queries for instance hostnames with DNS AAAA
   *             records.</p>
   * @public
   */
  EnableResourceNameDnsAAAARecord?: boolean | undefined;
}

/**
 * <p>Describes an IPv6 address to assign to a secondary interface in a launch template.</p>
 * @public
 */
export interface LaunchTemplateSecondaryInterfaceIpv6AddressRequest {
  /**
   * <p>The IPv6 address.</p>
   * @public
   */
  Ipv6Address?: string | undefined;
}

/**
 * <p>Describes a private IPv4 address specification for a secondary interface request.</p>
 * @public
 */
export interface SecondaryInterfacePrivateIpAddressSpecificationRequest {
  /**
   * <p>The private IPv4 address.</p>
   * @public
   */
  PrivateIpAddress?: string | undefined;
}

/**
 * <p>Describes a secondary interface specification for a launch template request.</p>
 * @public
 */
export interface LaunchTemplateInstanceSecondaryInterfaceSpecificationRequest {
  /**
   * <p>Indicates whether the secondary interface is deleted when the instance is terminated.</p>
   *          <p>The only supported value for this field is <code>true</code>.</p>
   * @public
   */
  DeleteOnTermination?: boolean | undefined;

  /**
   * <p>The device index for the secondary interface attachment.</p>
   * @public
   */
  DeviceIndex?: number | undefined;

  /**
   * <p>The private IPv4 addresses to assign to the secondary interface.</p>
   * @public
   */
  PrivateIpAddresses?: SecondaryInterfacePrivateIpAddressSpecificationRequest[] | undefined;

  /**
   * <p>The number of private IPv4 addresses to assign to the secondary interface.</p>
   * @public
   */
  PrivateIpAddressCount?: number | undefined;

  /**
   * <p>The ID of the secondary subnet.</p>
   * @public
   */
  SecondarySubnetId?: string | undefined;

  /**
   * <p>The type of secondary interface.</p>
   * @public
   */
  InterfaceType?: SecondaryInterfaceType | undefined;

  /**
   * <p>The index of the network card.</p>
   * @public
   */
  NetworkCardIndex?: number | undefined;

  /**
   * <p>The IPv6 addresses to assign to the secondary interface. When you launch an instance from the launch template, the same rules apply as for <code>Ipv6Addresses</code> in <a>InstanceSecondaryInterfaceSpecificationRequest</a>.</p>
   * @public
   */
  Ipv6Addresses?: LaunchTemplateSecondaryInterfaceIpv6AddressRequest[] | undefined;

  /**
   * <p>The number of IPv6 addresses to assign to the secondary interface. When you launch an instance from the launch template, the same rules apply as for <code>Ipv6AddressCount</code> in <a>InstanceSecondaryInterfaceSpecificationRequest</a>.</p>
   * @public
   */
  Ipv6AddressCount?: number | undefined;

  /**
   * <p>The number of ENA queues to create for the secondary interface. When you launch an instance from the launch template, the same rules apply as for <code>EnaQueueCount</code> in <a>InstanceSecondaryInterfaceSpecificationRequest</a>.</p>
   * @public
   */
  EnaQueueCount?: number | undefined;

  /**
   * <p>The VLAN mode of the secondary interface. When you launch an instance from the launch template, the same rules apply as for <code>VlanMode</code> in <a>InstanceSecondaryInterfaceSpecificationRequest</a>.</p>
   * @public
   */
  VlanMode?: SecondaryInterfaceVlanMode | undefined;
}

/**
 * <p>The tags specification for the resources that are created during instance
 *             launch.</p>
 * @public
 */
export interface LaunchTemplateTagSpecificationRequest {
  /**
   * <p>The type of resource to tag.</p>
   *          <p>Valid Values lists all resource types for Amazon EC2 that can be tagged. When you
   *             create a launch template, you can specify tags for the following resource types only:
   *                 <code>instance</code> | <code>volume</code> |
   *             <code>network-interface</code> | <code>spot-instances-request</code>. If the instance
   *             does not include the resource type that you specify, the instance launch fails. For
   *             example, not all instance types include a volume.</p>
   *          <p>To tag a resource after it has been created, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateTags.html">CreateTags</a>.</p>
   * @public
   */
  ResourceType?: ResourceType | undefined;

  /**
   * <p>The tags to apply to the resource.</p>
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * <p>The information to include in the launch template.</p>
 *          <note>
 *             <p>You must specify at least one parameter for the launch template data.</p>
 *          </note>
 * @public
 */
export interface RequestLaunchTemplateData {
  /**
   * <p>The ID of the kernel.</p>
   *          <important>
   *             <p>We recommend that you use PV-GRUB instead of kernels and RAM disks. For more
   *                 information, see <a href="https://docs.aws.amazon.com/linux/al2/ug/UserProvidedKernels.html">User provided kernels</a> in the
   *                     <i>Amazon Linux 2 User Guide</i>.</p>
   *          </important>
   * @public
   */
  KernelId?: string | undefined;

  /**
   * <p>Indicates whether the instance is optimized for Amazon EBS I/O. This optimization
   *             provides dedicated throughput to Amazon EBS and an optimized configuration stack to
   *             provide optimal Amazon EBS I/O performance. This optimization isn't available with all
   *             instance types. Additional usage charges apply when using an EBS-optimized
   *             instance.</p>
   * @public
   */
  EbsOptimized?: boolean | undefined;

  /**
   * <p>The name or Amazon Resource Name (ARN) of an IAM instance profile.</p>
   * @public
   */
  IamInstanceProfile?: LaunchTemplateIamInstanceProfileSpecificationRequest | undefined;

  /**
   * <p>The block device mapping.</p>
   * @public
   */
  BlockDeviceMappings?: LaunchTemplateBlockDeviceMappingRequest[] | undefined;

  /**
   * <p>The network interfaces for the instance.</p>
   * @public
   */
  NetworkInterfaces?: LaunchTemplateInstanceNetworkInterfaceSpecificationRequest[] | undefined;

  /**
   * <p>The ID of the AMI in the format <code>ami-0ac394d6a3example</code>.</p>
   *          <p>Alternatively, you can specify a Systems Manager parameter, using one of the following
   *             formats. The Systems Manager parameter will resolve to an AMI ID on launch.</p>
   *          <p>To reference a public parameter:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>resolve:ssm:<i>public-parameter</i>
   *                   </code>
   *                </p>
   *             </li>
   *          </ul>
   *          <p>To reference a parameter stored in the same account:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>resolve:ssm:<i>parameter-name</i>
   *                   </code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>resolve:ssm:<i>parameter-name:version-number</i>
   *                   </code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>resolve:ssm:<i>parameter-name:label</i>
   *                   </code>
   *                </p>
   *             </li>
   *          </ul>
   *          <p>To reference a parameter shared from another Amazon Web Services account:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>resolve:ssm:<i>parameter-ARN</i>
   *                   </code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>resolve:ssm:<i>parameter-ARN:version-number</i>
   *                   </code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>resolve:ssm:<i>parameter-ARN:label</i>
   *                   </code>
   *                </p>
   *             </li>
   *          </ul>
   *          <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/create-launch-template.html#use-an-ssm-parameter-instead-of-an-ami-id">Use a Systems Manager parameter instead of an AMI ID</a> in the
   *                 <i>Amazon EC2 User Guide</i>.</p>
   *          <note>
   *             <p>If the launch template will be used for an EC2 Fleet or Spot Fleet, note the
   *                 following:</p>
   *             <ul>
   *                <li>
   *                   <p>Only EC2 Fleets of type <code>instant</code> support specifying a Systems
   *                         Manager parameter.</p>
   *                </li>
   *                <li>
   *                   <p>For EC2 Fleets of type <code>maintain</code> or <code>request</code>, or
   *                         for Spot Fleets, you must specify the AMI ID.</p>
   *                </li>
   *             </ul>
   *          </note>
   * @public
   */
  ImageId?: string | undefined;

  /**
   * <p>The instance type. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">Amazon EC2 instance types</a> in
   *             the <i>Amazon EC2 User Guide</i>.</p>
   *          <p>If you specify <code>InstanceType</code>, you can't specify
   *                 <code>InstanceRequirements</code>.</p>
   * @public
   */
  InstanceType?: _InstanceType | undefined;

  /**
   * <p>The name of the key pair. You can create a key pair using <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateKeyPair.html">CreateKeyPair</a> or
   *                 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ImportKeyPair.html">ImportKeyPair</a>.</p>
   *          <important>
   *             <p>If you do not specify a key pair, you can't connect to the instance unless you
   *                 choose an AMI that is configured to allow users another way to log in.</p>
   *          </important>
   * @public
   */
  KeyName?: string | undefined;

  /**
   * <p>The monitoring for the instance.</p>
   * @public
   */
  Monitoring?: LaunchTemplatesMonitoringRequest | undefined;

  /**
   * <p>The placement for the instance.</p>
   * @public
   */
  Placement?: LaunchTemplatePlacementRequest | undefined;

  /**
   * <p>The ID of the RAM disk.</p>
   *          <important>
   *             <p>We recommend that you use PV-GRUB instead of kernels and RAM disks. For more
   *                 information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/UserProvidedkernels.html">User provided
   *                     kernels</a> in the <i>Amazon EC2 User Guide</i>.</p>
   *          </important>
   * @public
   */
  RamDiskId?: string | undefined;

  /**
   * <p>Indicates whether termination protection is enabled for the instance. The default is
   *                 <code>false</code>, which means that you can terminate the instance using the Amazon EC2
   *             console, command line tools, or API. You can enable termination protection when you
   *             launch an instance, while the instance is running, or while the instance is
   *             stopped.</p>
   * @public
   */
  DisableApiTermination?: boolean | undefined;

  /**
   * <p>Indicates whether an instance stops or terminates when you initiate shutdown from the
   *             instance (using the operating system command for system shutdown).</p>
   *          <p>Default: <code>stop</code>
   *          </p>
   * @public
   */
  InstanceInitiatedShutdownBehavior?: ShutdownBehavior | undefined;

  /**
   * <p>The user data to make available to the instance. You must provide base64-encoded text.
   *             User data is limited to 16 KB. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/user-data.html">Run commands when you launch an EC2
   *                 instance with user data input</a> in the
   *             <i>Amazon EC2 User Guide</i>.</p>
   *          <p>If you are creating the launch template for use with Batch, the user
   *             data must be provided in the <a href="https://cloudinit.readthedocs.io/en/latest/topics/format.html#mime-multi-part-archive">MIME multi-part archive format</a>. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/launch-templates.html#lt-user-data">Amazon EC2 user data in launch templates</a> in the
   *                     <i>Batch User Guide</i>.</p>
   * @public
   */
  UserData?: string | undefined;

  /**
   * <p>The tags to apply to the resources that are created during instance launch. These tags
   *             are not applied to the launch template.</p>
   * @public
   */
  TagSpecifications?: LaunchTemplateTagSpecificationRequest[] | undefined;

  /**
   * <p>Deprecated.</p>
   *          <note>
   *             <p>Amazon Elastic Graphics reached end of life on January 8, 2024.</p>
   *          </note>
   *
   * @deprecated (since 2024-01-08) Specifying Elastic Graphics accelerators is no longer supported on the RunInstances API.
   * @public
   */
  ElasticGpuSpecifications?: ElasticGpuSpecification[] | undefined;

  /**
   * <note>
   *             <p>Amazon Elastic Inference is no longer available.</p>
   *          </note>
   *          <p>An elastic inference accelerator to associate with the instance. Elastic inference
   *             accelerators are a resource you can attach to your Amazon EC2 instances to accelerate
   *             your Deep Learning (DL) inference workloads.</p>
   *          <p>You cannot specify accelerators from different generations in the same request.</p>
   *
   * @deprecated (since 2024-01-08) Specifying Elastic Inference accelerators is no longer supported on the RunInstances API.
   * @public
   */
  ElasticInferenceAccelerators?: LaunchTemplateElasticInferenceAccelerator[] | undefined;

  /**
   * <p>The IDs of the security groups.</p>
   *          <p>If you specify a network interface, you must specify any security groups as part of
   *             the network interface instead of using this parameter.</p>
   * @public
   */
  SecurityGroupIds?: string[] | undefined;

  /**
   * <p>The names of the security groups. For a nondefault VPC, you must use security group
   *             IDs instead.</p>
   *          <p>If you specify a network interface, you must specify any security groups as part of
   *             the network interface instead of using this parameter.</p>
   * @public
   */
  SecurityGroups?: string[] | undefined;

  /**
   * <p>The market (purchasing) option for the instances.</p>
   * @public
   */
  InstanceMarketOptions?: LaunchTemplateInstanceMarketOptionsRequest | undefined;

  /**
   * <p>The credit option for CPU usage of the instance. Valid only for T instances.</p>
   * @public
   */
  CreditSpecification?: CreditSpecificationRequest | undefined;

  /**
   * <p>The CPU options for the instance. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-optimize-cpu.html">CPU
   *                 options for Amazon EC2 instances</a> in the
   *             <i>Amazon EC2 User Guide</i>.</p>
   * @public
   */
  CpuOptions?: LaunchTemplateCpuOptionsRequest | undefined;

  /**
   * <p>The Capacity Reservation targeting option. If you do not specify this parameter, the
   *             instance's Capacity Reservation preference defaults to <code>open</code>, which enables
   *             it to run in any open Capacity Reservation that has matching attributes (instance type,
   *             platform, Availability Zone).</p>
   * @public
   */
  CapacityReservationSpecification?: LaunchTemplateCapacityReservationSpecificationRequest | undefined;

  /**
   * <p>The license configurations.</p>
   * @public
   */
  LicenseSpecifications?: LaunchTemplateLicenseConfigurationRequest[] | undefined;

  /**
   * <p>Indicates whether an instance is enabled for hibernation. This parameter is valid only
   *             if the instance meets the <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/hibernating-prerequisites.html">hibernation
   *                 prerequisites</a>. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Hibernate.html">Hibernate your Amazon EC2 instance</a>
   *             in the <i>Amazon EC2 User Guide</i>.</p>
   * @public
   */
  HibernationOptions?: LaunchTemplateHibernationOptionsRequest | undefined;

  /**
   * <p>The metadata options for the instance. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-instance-metadata-options.html">Configure
   *                 the Instance Metadata Service options</a> in the
   *                 <i>Amazon EC2 User Guide</i>.</p>
   * @public
   */
  MetadataOptions?: LaunchTemplateInstanceMetadataOptionsRequest | undefined;

  /**
   * <p>Indicates whether the instance is enabled for Amazon Web Services Nitro Enclaves. For more
   *             information, see <a href="https://docs.aws.amazon.com/enclaves/latest/user/nitro-enclave.html">What is Nitro Enclaves?</a> in the
   *                 <i>Amazon Web Services Nitro Enclaves User Guide</i>.</p>
   *          <p>You can't enable Amazon Web Services Nitro Enclaves and hibernation on the same instance.</p>
   * @public
   */
  EnclaveOptions?: LaunchTemplateEnclaveOptionsRequest | undefined;

  /**
   * <p>The attributes for the instance types. When you specify instance attributes, Amazon EC2 will
   *          identify instance types with these attributes.</p>
   *          <p>You must specify <code>VCpuCount</code> and <code>MemoryMiB</code>. All other attributes
   *          are optional. Any unspecified optional attribute is set to its default.</p>
   *          <p>When you specify multiple attributes, you get instance types that satisfy all of the
   *          specified attributes. If you specify multiple values for an attribute, you get instance
   *          types that satisfy any of the specified values.</p>
   *          <p>To limit the list of instance types from which Amazon EC2 can identify matching instance types,
   *          you can use one of the following parameters, but not both in the same request:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>AllowedInstanceTypes</code> - The instance types to include in the list. All
   *                other instance types are ignored, even if they match your specified attributes.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>ExcludedInstanceTypes</code> - The instance types to exclude from the list,
   *                even if they match your specified attributes.</p>
   *             </li>
   *          </ul>
   *          <note>
   *             <p>If you specify <code>InstanceRequirements</code>, you can't specify
   *             <code>InstanceType</code>.</p>
   *             <p>Attribute-based instance type selection is only supported when using Auto Scaling
   *             groups, EC2 Fleet, and Spot Fleet to launch instances. If you plan to use the launch template in
   *             the <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-launch-instance-wizard.html">launch instance
   *                wizard</a>, or with the <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RunInstances.html">RunInstances</a> API or
   *               <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-ec2-instance.html">AWS::EC2::Instance</a> Amazon Web Services CloudFormation resource, you can't specify <code>InstanceRequirements</code>.</p>
   *          </note>
   *          <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-fleet-attribute-based-instance-type-selection.html">Specify attributes for instance type selection for EC2 Fleet or Spot Fleet</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-placement-score.html">Spot
   *             placement score</a> in the <i>Amazon EC2 User Guide</i>.</p>
   * @public
   */
  InstanceRequirements?: InstanceRequirementsRequest | undefined;

  /**
   * <p>The options for the instance hostname. The default values are inherited from the
   *             subnet.</p>
   * @public
   */
  PrivateDnsNameOptions?: LaunchTemplatePrivateDnsNameOptionsRequest | undefined;

  /**
   * <p>The maintenance options for the instance.</p>
   * @public
   */
  MaintenanceOptions?: LaunchTemplateInstanceMaintenanceOptionsRequest | undefined;

  /**
   * <p>Indicates whether to enable the instance for stop protection. For more information,
   *             see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-stop-protection.html">Enable stop protection for your EC2 instances</a> in the
   *                 <i>Amazon EC2 User Guide</i>.</p>
   * @public
   */
  DisableApiStop?: boolean | undefined;

  /**
   * <p>The entity that manages the launch template.</p>
   * @public
   */
  Operator?: OperatorRequest | undefined;

  /**
   * <p>Contains launch template settings to boost network performance for the type of
   *             workload that runs on your instance.</p>
   * @public
   */
  NetworkPerformanceOptions?: LaunchTemplateNetworkPerformanceOptionsRequest | undefined;

  /**
   * <p>The secondary interfaces to associate with instances launched from the template.</p>
   * @public
   */
  SecondaryInterfaces?: LaunchTemplateInstanceSecondaryInterfaceSpecificationRequest[] | undefined;
}

/**
 * @public
 */
export interface CreateLaunchTemplateRequest {
  /**
   * <p>Checks whether you have the required permissions for the action, without actually
   *             making the request, and provides an error response. If you have the required
   *             permissions, the error response is <code>DryRunOperation</code>. Otherwise, it is
   *                 <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>Unique, case-sensitive identifier you provide to ensure the idempotency of the
   *             request. If a client token isn't specified, a randomly generated token is used in the
   *             request to ensure idempotency.</p>
   *          <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html">Ensuring
   *                 idempotency</a>.</p>
   *          <p>Constraint: Maximum 128 ASCII characters.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>A name for the launch template.</p>
   * @public
   */
  LaunchTemplateName: string | undefined;

  /**
   * <p>A description for the first version of the launch template.</p>
   * @public
   */
  VersionDescription?: string | undefined;

  /**
   * <p>The information for the launch template.</p>
   * @public
   */
  LaunchTemplateData: RequestLaunchTemplateData | undefined;

  /**
   * <p>Reserved for internal use.</p>
   * @public
   */
  Operator?: OperatorRequest | undefined;

  /**
   * <p>The tags to apply to the launch template on creation. To tag the launch template, the
   *             resource type must be <code>launch-template</code>.</p>
   *          <p>To specify the tags for the resources that are created when an instance is launched,
   *             you must use the <code>TagSpecifications</code> parameter in the <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RequestLaunchTemplateData.html">launch template
   *                 data</a> structure.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;
}

/**
 * <p>Describes a launch template.</p>
 * @public
 */
export interface LaunchTemplate {
  /**
   * <p>The ID of the launch template.</p>
   * @public
   */
  LaunchTemplateId?: string | undefined;

  /**
   * <p>The name of the launch template.</p>
   * @public
   */
  LaunchTemplateName?: string | undefined;

  /**
   * <p>The time launch template was created.</p>
   * @public
   */
  CreateTime?: Date | undefined;

  /**
   * <p>The principal that created the launch template. </p>
   * @public
   */
  CreatedBy?: string | undefined;

  /**
   * <p>The version number of the default version of the launch template.</p>
   * @public
   */
  DefaultVersionNumber?: number | undefined;

  /**
   * <p>The version number of the latest version of the launch template.</p>
   * @public
   */
  LatestVersionNumber?: number | undefined;

  /**
   * <p>The tags for the launch template.</p>
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * <p>The entity that manages the launch template.</p>
   * @public
   */
  Operator?: OperatorResponse | undefined;
}

/**
 * <p>The error code and error message that is returned for a parameter or parameter
 *             combination that is not valid when a new launch template or new version of a launch
 *             template is created.</p>
 * @public
 */
export interface ValidationError {
  /**
   * <p>The error code that indicates why the parameter or parameter combination is not valid.
   *             For more information about error codes, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/errors-overview.html">Error codes</a>.</p>
   * @public
   */
  Code?: string | undefined;

  /**
   * <p>The error message that describes why the parameter or parameter combination is not
   *             valid. For more information about error messages, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/errors-overview.html">Error codes</a>.</p>
   * @public
   */
  Message?: string | undefined;
}

/**
 * <p>The error codes and error messages that are returned for the parameters or parameter
 *             combinations that are not valid when a new launch template or new version of a launch
 *             template is created.</p>
 * @public
 */
export interface ValidationWarning {
  /**
   * <p>The error codes and error messages.</p>
   * @public
   */
  Errors?: ValidationError[] | undefined;
}

/**
 * @public
 */
export interface CreateLaunchTemplateResult {
  /**
   * <p>Information about the launch template.</p>
   * @public
   */
  LaunchTemplate?: LaunchTemplate | undefined;

  /**
   * <p>If the launch template contains parameters or parameter combinations that are not
   *             valid, an error code and an error message are returned for each issue that's
   *             found.</p>
   * @public
   */
  Warning?: ValidationWarning | undefined;
}

/**
 * @public
 */
export interface CreateLaunchTemplateVersionRequest {
  /**
   * <p>Checks whether you have the required permissions for the action, without actually
   *             making the request, and provides an error response. If you have the required
   *             permissions, the error response is <code>DryRunOperation</code>. Otherwise, it is
   *                 <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>Unique, case-sensitive identifier you provide to ensure the idempotency of the
   *             request. If a client token isn't specified, a randomly generated token is used in the
   *             request to ensure idempotency.</p>
   *          <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html">Ensuring
   *                 idempotency</a>.</p>
   *          <p>Constraint: Maximum 128 ASCII characters.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>The ID of the launch template.</p>
   *          <p>You must specify either the launch template ID or the launch template name, but not
   *             both.</p>
   * @public
   */
  LaunchTemplateId?: string | undefined;

  /**
   * <p>The name of the launch template.</p>
   *          <p>You must specify either the launch template ID or the launch template name, but not
   *             both.</p>
   * @public
   */
  LaunchTemplateName?: string | undefined;

  /**
   * <p>The version of the launch template on which to base the new version. Snapshots applied
   *             to the block device mapping are ignored when creating a new version unless they are
   *             explicitly included.</p>
   *          <p>If you specify this parameter, the new version inherits the launch parameters from the
   *             source version. If you specify additional launch parameters for the new version, they
   *             overwrite any corresponding launch parameters inherited from the source version.</p>
   *          <p>If you omit this parameter, the new version contains only the launch parameters that
   *             you specify for the new version.</p>
   * @public
   */
  SourceVersion?: string | undefined;

  /**
   * <p>A description for the version of the launch template.</p>
   * @public
   */
  VersionDescription?: string | undefined;

  /**
   * <p>The information for the launch template.</p>
   * @public
   */
  LaunchTemplateData: RequestLaunchTemplateData | undefined;

  /**
   * <p>If <code>true</code>, and if a Systems Manager parameter is specified for
   *                 <code>ImageId</code>, the AMI ID is displayed in the response for
   *                 <code>imageID</code>. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/create-launch-template.html#use-an-ssm-parameter-instead-of-an-ami-id">Use a Systems Manager parameter instead of an AMI ID</a> in the
   *                 <i>Amazon EC2 User Guide</i>.</p>
   *          <p>Default: <code>false</code>
   *          </p>
   * @public
   */
  ResolveAlias?: boolean | undefined;
}

/**
 * <p>Describes a block device for an EBS volume.</p>
 * @public
 */
export interface LaunchTemplateEbsBlockDevice {
  /**
   * <p>Indicates whether the EBS volume is encrypted.</p>
   * @public
   */
  Encrypted?: boolean | undefined;

  /**
   * <p>Indicates whether the EBS volume is deleted on instance termination.</p>
   * @public
   */
  DeleteOnTermination?: boolean | undefined;

  /**
   * <p>The number of I/O operations per second (IOPS) that the volume supports. </p>
   * @public
   */
  Iops?: number | undefined;

  /**
   * <p>Identifier (key ID, key alias, key ARN, or alias ARN) of the customer managed KMS key to use for EBS encryption.</p>
   * @public
   */
  KmsKeyId?: string | undefined;

  /**
   * <p>The ID of the snapshot.</p>
   * @public
   */
  SnapshotId?: string | undefined;

  /**
   * <p>The size of the volume, in GiB.</p>
   * @public
   */
  VolumeSize?: number | undefined;

  /**
   * <p>The volume type.</p>
   * @public
   */
  VolumeType?: VolumeType | undefined;

  /**
   * <p>The throughput that the volume supports, in MiB/s.</p>
   * @public
   */
  Throughput?: number | undefined;

  /**
   * <p>The Amazon EBS Provisioned Rate for Volume Initialization (volume initialization rate) specified for the volume, in MiB/s.
   *             If no volume initialization rate was specified, the value is <code>null</code>.</p>
   * @public
   */
  VolumeInitializationRate?: number | undefined;

  /**
   * <p>The index of the EBS card. Some instance types support multiple EBS cards. The default EBS card index is 0.</p>
   * @public
   */
  EbsCardIndex?: number | undefined;
}

/**
 * <p>Describes a block device mapping.</p>
 * @public
 */
export interface LaunchTemplateBlockDeviceMapping {
  /**
   * <p>The device name.</p>
   * @public
   */
  DeviceName?: string | undefined;

  /**
   * <p>The virtual device name (ephemeralN).</p>
   * @public
   */
  VirtualName?: string | undefined;

  /**
   * <p>Information about the block device for an EBS volume.</p>
   * @public
   */
  Ebs?: LaunchTemplateEbsBlockDevice | undefined;

  /**
   * <p>To omit the device from the block device mapping, specify an empty string.</p>
   * @public
   */
  NoDevice?: string | undefined;
}

/**
 * <p>Describes a target Capacity Reservation or Capacity Reservation group.</p>
 * @public
 */
export interface CapacityReservationTargetResponse {
  /**
   * <p>The ID of the targeted Capacity Reservation.</p>
   * @public
   */
  CapacityReservationId?: string | undefined;

  /**
   * <p>The ARN of the targeted Capacity Reservation group.</p>
   * @public
   */
  CapacityReservationResourceGroupArn?: string | undefined;
}

/**
 * <p>Information about the Capacity Reservation targeting option.</p>
 * @public
 */
export interface LaunchTemplateCapacityReservationSpecificationResponse {
  /**
   * <p>Indicates the instance's Capacity Reservation preferences. Possible preferences
   *             include:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>open</code> - The instance can run in any <code>open</code> Capacity
   *                     Reservation that has matching attributes (instance type, platform, Availability
   *                     Zone).</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>none</code> - The instance avoids running in a Capacity Reservation even
   *                     if one is available. The instance runs in On-Demand capacity.</p>
   *             </li>
   *          </ul>
   * @public
   */
  CapacityReservationPreference?: CapacityReservationPreference | undefined;

  /**
   * <p>Information about the target Capacity Reservation or Capacity Reservation
   *             group.</p>
   * @public
   */
  CapacityReservationTarget?: CapacityReservationTargetResponse | undefined;
}

/**
 * <p>The CPU options for the instance.</p>
 * @public
 */
export interface LaunchTemplateCpuOptions {
  /**
   * <p>The number of CPU cores for the instance.</p>
   * @public
   */
  CoreCount?: number | undefined;

  /**
   * <p>The number of threads per CPU core.</p>
   * @public
   */
  ThreadsPerCore?: number | undefined;

  /**
   * <p>Indicates whether the instance is enabled for AMD SEV-SNP. For more information, see
   *                 <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/sev-snp.html">AMD SEV-SNP
   *                 for Amazon EC2 instances</a>.</p>
   * @public
   */
  AmdSevSnp?: AmdSevSnpSpecification | undefined;

  /**
   * <p>Indicates whether the instance is enabled for nested virtualization. </p>
   * @public
   */
  NestedVirtualization?: NestedVirtualizationSpecification | undefined;
}

/**
 * <p>Describes the credit option for CPU usage of a T instance.</p>
 * @public
 */
export interface CreditSpecification {
  /**
   * <p>The credit option for CPU usage of a T instance.</p>
   *          <p>Valid values: <code>standard</code> | <code>unlimited</code>
   *          </p>
   * @public
   */
  CpuCredits?: string | undefined;
}

/**
 * <p>Deprecated.</p>
 *          <note>
 *             <p>Amazon Elastic Graphics reached end of life on January 8, 2024.</p>
 *          </note>
 * @public
 */
export interface ElasticGpuSpecificationResponse {
  /**
   * <p>Deprecated.</p>
   *          <note>
   *             <p>Amazon Elastic Graphics reached end of life on January 8, 2024.</p>
   *          </note>
   * @public
   */
  Type?: string | undefined;
}

/**
 * <note>
 *             <p>Amazon Elastic Inference is no longer available.</p>
 *          </note>
 *          <p> Describes an elastic inference accelerator. </p>
 * @public
 */
export interface LaunchTemplateElasticInferenceAcceleratorResponse {
  /**
   * <p>The type of elastic inference accelerator. The possible values are eia1.medium,
   *             eia1.large, and eia1.xlarge. </p>
   * @public
   */
  Type?: string | undefined;

  /**
   * <p>The number of elastic inference accelerators to attach to the instance. </p>
   * @public
   */
  Count?: number | undefined;
}

/**
 * <p>Indicates whether the instance is enabled for Amazon Web Services Nitro Enclaves.</p>
 * @public
 */
export interface LaunchTemplateEnclaveOptions {
  /**
   * <p>If this parameter is set to <code>true</code>, the instance is enabled for Amazon Web Services Nitro
   *             Enclaves; otherwise, it is not enabled for Amazon Web Services Nitro Enclaves.</p>
   * @public
   */
  Enabled?: boolean | undefined;
}

/**
 * <p>Indicates whether an instance is configured for hibernation.</p>
 * @public
 */
export interface LaunchTemplateHibernationOptions {
  /**
   * <p>If this parameter is set to <code>true</code>, the instance is enabled for
   *             hibernation; otherwise, it is not enabled for hibernation.</p>
   * @public
   */
  Configured?: boolean | undefined;
}

/**
 * <p>Describes an IAM instance profile.</p>
 * @public
 */
export interface LaunchTemplateIamInstanceProfileSpecification {
  /**
   * <p>The Amazon Resource Name (ARN) of the instance profile.</p>
   * @public
   */
  Arn?: string | undefined;

  /**
   * <p>The name of the instance profile.</p>
   * @public
   */
  Name?: string | undefined;
}

/**
 * <p>The options for Spot Instances.</p>
 * @public
 */
export interface LaunchTemplateSpotMarketOptions {
  /**
   * <p>The maximum hourly price you're willing to pay for a Spot Instance. We do not
   *             recommend using this parameter because it can lead to increased interruptions. If you do
   *             not specify this parameter, you will pay the current Spot price. If you do specify this
   *             parameter, it must be more than USD $0.001. Specifying a value below USD $0.001 will
   *             result in an <code>InvalidParameterValue</code> error message when the launch template
   *             is used to launch an instance.</p>
   * @public
   */
  MaxPrice?: string | undefined;

  /**
   * <p>The Spot Instance request type.</p>
   * @public
   */
  SpotInstanceType?: SpotInstanceType | undefined;

  /**
   * <p>The required duration for the Spot Instances (also known as Spot blocks), in minutes.
   *             This value must be a multiple of 60 (60, 120, 180, 240, 300, or 360).</p>
   * @public
   */
  BlockDurationMinutes?: number | undefined;

  /**
   * <p>The end date of the request. For a one-time request, the request remains active until
   *             all instances launch, the request is canceled, or this date is reached. If the request
   *             is persistent, it remains active until it is canceled or this date and time is
   *             reached.</p>
   * @public
   */
  ValidUntil?: Date | undefined;

  /**
   * <p>The behavior when a Spot Instance is interrupted.</p>
   * @public
   */
  InstanceInterruptionBehavior?: InstanceInterruptionBehavior | undefined;
}

/**
 * <p>The market (purchasing) option for the instances.</p>
 * @public
 */
export interface LaunchTemplateInstanceMarketOptions {
  /**
   * <p>The market type.</p>
   * @public
   */
  MarketType?: MarketType | undefined;

  /**
   * <p>The options for Spot Instances.</p>
   * @public
   */
  SpotOptions?: LaunchTemplateSpotMarketOptions | undefined;
}

/**
 * <p>Describes a license configuration.</p>
 * @public
 */
export interface LaunchTemplateLicenseConfiguration {
  /**
   * <p>The Amazon Resource Name (ARN) of the license configuration.</p>
   * @public
   */
  LicenseConfigurationArn?: string | undefined;
}

/**
 * <p>The maintenance options of your instance.</p>
 * @public
 */
export interface LaunchTemplateInstanceMaintenanceOptions {
  /**
   * <p>Disables the automatic recovery behavior of your instance or sets it to
   *             default.</p>
   * @public
   */
  AutoRecovery?: LaunchTemplateAutoRecoveryState | undefined;
}

/**
 * <p>The metadata options for the instance. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-metadata.html">Use
 *                 instance metadata to manage your EC2 instance</a> in the
 *                 <i>Amazon EC2 User Guide</i>.</p>
 * @public
 */
export interface LaunchTemplateInstanceMetadataOptions {
  /**
   * <p>The state of the metadata option changes.</p>
   *          <p>
   *             <code>pending</code> - The metadata options are being updated and the instance is not
   *             ready to process metadata traffic with the new selection.</p>
   *          <p>
   *             <code>applied</code> - The metadata options have been successfully applied on the
   *             instance.</p>
   * @public
   */
  State?: LaunchTemplateInstanceMetadataOptionsState | undefined;

  /**
   * <p>Indicates whether IMDSv2 is required.</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>optional</code> - IMDSv2 is optional. You can choose whether to send a
   *                     session token in your instance metadata retrieval requests. If you retrieve IAM
   *                     role credentials without a session token, you receive the IMDSv1 role
   *                     credentials. If you retrieve IAM role credentials using a valid session token,
   *                     you receive the IMDSv2 role credentials.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>required</code> - IMDSv2 is required. You must send a session token in
   *                     your instance metadata retrieval requests. With this option, retrieving the IAM
   *                     role credentials always returns IMDSv2 credentials; IMDSv1 credentials are not
   *                     available.</p>
   *             </li>
   *          </ul>
   * @public
   */
  HttpTokens?: LaunchTemplateHttpTokensState | undefined;

  /**
   * <p>The desired HTTP PUT response hop limit for instance metadata requests. The larger the
   *             number, the further instance metadata requests can travel.</p>
   *          <p>Possible values: Integers from 1 to 64</p>
   * @public
   */
  HttpPutResponseHopLimit?: number | undefined;

  /**
   * <p>Enables or disables the HTTP metadata endpoint on your instances. If the parameter is
   *             not specified, the default state is <code>enabled</code>.</p>
   *          <note>
   *             <p>If you specify a value of <code>disabled</code>, you will not be able to access
   *                 your instance metadata. </p>
   *          </note>
   * @public
   */
  HttpEndpoint?: LaunchTemplateInstanceMetadataEndpointState | undefined;

  /**
   * <p>Enables or disables the IPv6 endpoint for the instance metadata service.</p>
   *          <p>Default: <code>disabled</code>
   *          </p>
   * @public
   */
  HttpProtocolIpv6?: LaunchTemplateInstanceMetadataProtocolIpv6 | undefined;

  /**
   * <p>Set to <code>enabled</code> to allow access to instance tags from the instance
   *             metadata. Set to <code>disabled</code> to turn off access to instance tags from the
   *             instance metadata. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/work-with-tags-in-IMDS.html">View tags for your EC2
   *                 instances using instance metadata</a>.</p>
   *          <p>Default: <code>disabled</code>
   *          </p>
   * @public
   */
  InstanceMetadataTags?: LaunchTemplateInstanceMetadataTagsState | undefined;
}

/**
 * <p>Describes the monitoring for the instance.</p>
 * @public
 */
export interface LaunchTemplatesMonitoring {
  /**
   * <p>Indicates whether detailed monitoring is enabled. Otherwise, basic monitoring is
   *             enabled.</p>
   * @public
   */
  Enabled?: boolean | undefined;

  /**
   * <p>The IDs of the metric categories to associate with the instance.</p>
   * @public
   */
  MetricCategoryIds?: string[] | undefined;
}

/**
 * <p>A security group connection tracking specification that enables you to set the idle
 *             timeout for connection tracking on an Elastic network interface. For more information,
 *             see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/security-group-connection-tracking.html#connection-tracking-timeouts">Connection tracking timeouts</a> in the
 *             <i>Amazon EC2 User Guide</i>.</p>
 * @public
 */
export interface ConnectionTrackingSpecification {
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
   * <p>Timeout (in seconds) for idle UDP flows that
   * 						have seen traffic only in a single direction or a single request-response
   * 						transaction. Min: 30 seconds. Max: 60 seconds. Default: 30 seconds.</p>
   * @public
   */
  UdpTimeout?: number | undefined;

  /**
   * <p>Timeout (in seconds) for idle UDP
   * 						flows classified as streams which have seen more than one request-response
   * 						transaction. Min: 60 seconds. Max: 180 seconds (3 minutes). Default: 180
   * 						seconds.</p>
   * @public
   */
  UdpStreamTimeout?: number | undefined;
}

/**
 * <p>ENA Express is compatible with both TCP and UDP transport protocols. When it's enabled, TCP traffic
 * 			automatically uses it. However, some UDP-based applications are designed to handle network packets that are
 * 			out of order, without a need for retransmission, such as live video broadcasting or other near-real-time
 * 			applications. For UDP traffic, you can specify whether to use ENA Express, based on your application
 * 			environment needs.</p>
 * @public
 */
export interface LaunchTemplateEnaSrdUdpSpecification {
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
export interface LaunchTemplateEnaSrdSpecification {
  /**
   * <p>Indicates whether ENA Express is enabled for the network interface.</p>
   * @public
   */
  EnaSrdEnabled?: boolean | undefined;

  /**
   * <p>Configures ENA Express for UDP network traffic.</p>
   * @public
   */
  EnaSrdUdpSpecification?: LaunchTemplateEnaSrdUdpSpecification | undefined;
}

/**
 * <p>Information about the IPv4 delegated prefixes assigned to a network interface.</p>
 * @public
 */
export interface Ipv4PrefixSpecificationResponse {
  /**
   * <p>The IPv4 delegated prefixes assigned to the network interface.</p>
   * @public
   */
  Ipv4Prefix?: string | undefined;
}

/**
 * <p>Describes an IPv6 address.</p>
 * @public
 */
export interface InstanceIpv6Address {
  /**
   * <p>The IPv6 address.</p>
   * @public
   */
  Ipv6Address?: string | undefined;

  /**
   * <p>Determines if an IPv6 address associated with a network interface is the primary IPv6 address. When you enable an IPv6 GUA address to be a primary IPv6, the first IPv6 GUA will be made the primary IPv6 address until the instance is terminated or the network interface is detached.
   *             For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RunInstances.html">RunInstances</a>.</p>
   * @public
   */
  IsPrimaryIpv6?: boolean | undefined;
}

/**
 * <p>Information about the IPv6 delegated prefixes assigned to a network interface.</p>
 * @public
 */
export interface Ipv6PrefixSpecificationResponse {
  /**
   * <p>The IPv6 delegated prefixes assigned to the network interface.</p>
   * @public
   */
  Ipv6Prefix?: string | undefined;
}

/**
 * <p>Describes a network interface.</p>
 * @public
 */
export interface LaunchTemplateInstanceNetworkInterfaceSpecification {
  /**
   * <p>Indicates whether to associate a Carrier IP address with eth0 for a new network
   *             interface.</p>
   *          <p>Use this option when you launch an instance in a Wavelength Zone and want to associate
   *             a Carrier IP address with the network interface. For more information about Carrier IP
   *             addresses, see <a href="https://docs.aws.amazon.com/wavelength/latest/developerguide/how-wavelengths-work.html#provider-owned-ip">Carrier IP address</a> in the <i>Wavelength Developer
   *             Guide</i>.</p>
   * @public
   */
  AssociateCarrierIpAddress?: boolean | undefined;

  /**
   * <p>Indicates whether to associate a public IPv4 address with eth0 for a new network
   *             interface.</p>
   *          <p>Amazon Web Services charges for all public IPv4 addresses, including public IPv4 addresses
   * associated with running instances and Elastic IP addresses. For more information, see the <i>Public IPv4 Address</i> tab on the <a href="http://aws.amazon.com/vpc/pricing/">Amazon VPC pricing page</a>.</p>
   * @public
   */
  AssociatePublicIpAddress?: boolean | undefined;

  /**
   * <p>Indicates whether the network interface is deleted when the instance is
   *             terminated.</p>
   * @public
   */
  DeleteOnTermination?: boolean | undefined;

  /**
   * <p>A description for the network interface.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The device index for the network interface attachment.</p>
   * @public
   */
  DeviceIndex?: number | undefined;

  /**
   * <p>The IDs of one or more security groups.</p>
   * @public
   */
  Groups?: string[] | undefined;

  /**
   * <p>The type of network interface.</p>
   * @public
   */
  InterfaceType?: string | undefined;

  /**
   * <p>The number of IPv6 addresses for the network interface.</p>
   * @public
   */
  Ipv6AddressCount?: number | undefined;

  /**
   * <p>The IPv6 addresses for the network interface.</p>
   * @public
   */
  Ipv6Addresses?: InstanceIpv6Address[] | undefined;

  /**
   * <p>The ID of the network interface.</p>
   * @public
   */
  NetworkInterfaceId?: string | undefined;

  /**
   * <p>The primary private IPv4 address of the network interface.</p>
   * @public
   */
  PrivateIpAddress?: string | undefined;

  /**
   * <p>One or more private IPv4 addresses.</p>
   * @public
   */
  PrivateIpAddresses?: PrivateIpAddressSpecification[] | undefined;

  /**
   * <p>The number of secondary private IPv4 addresses for the network interface.</p>
   * @public
   */
  SecondaryPrivateIpAddressCount?: number | undefined;

  /**
   * <p>The ID of the subnet for the network interface.</p>
   * @public
   */
  SubnetId?: string | undefined;

  /**
   * <p>The index of the network card.</p>
   * @public
   */
  NetworkCardIndex?: number | undefined;

  /**
   * <p>One or more IPv4 prefixes assigned to the network interface.</p>
   * @public
   */
  Ipv4Prefixes?: Ipv4PrefixSpecificationResponse[] | undefined;

  /**
   * <p>The number of IPv4 prefixes that Amazon Web Services automatically assigned to the network
   *             interface.</p>
   * @public
   */
  Ipv4PrefixCount?: number | undefined;

  /**
   * <p>One or more IPv6 prefixes assigned to the network interface.</p>
   * @public
   */
  Ipv6Prefixes?: Ipv6PrefixSpecificationResponse[] | undefined;

  /**
   * <p>The number of IPv6 prefixes that Amazon Web Services automatically assigned to the network
   *             interface.</p>
   * @public
   */
  Ipv6PrefixCount?: number | undefined;

  /**
   * <p>The primary IPv6 address of the network interface. When you enable an IPv6 GUA address
   *             to be a primary IPv6, the first IPv6 GUA will be made the primary IPv6 address until the
   *             instance is terminated or the network interface is detached. For more information about
   *             primary IPv6 addresses, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RunInstances.html">RunInstances</a>.</p>
   * @public
   */
  PrimaryIpv6?: boolean | undefined;

  /**
   * <p>Contains the ENA Express settings for instances launched from your launch
   *             template.</p>
   * @public
   */
  EnaSrdSpecification?: LaunchTemplateEnaSrdSpecification | undefined;

  /**
   * <p>A security group connection tracking specification that enables you to set the timeout
   *             for connection tracking on an Elastic network interface. For more information, see
   *                 <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/security-group-connection-tracking.html#connection-tracking-timeouts">Idle connection tracking timeout</a> in the
   *                 <i>Amazon EC2 User Guide</i>.</p>
   * @public
   */
  ConnectionTrackingSpecification?: ConnectionTrackingSpecification | undefined;

  /**
   * <p>The number of ENA queues created with the instance.</p>
   * @public
   */
  EnaQueueCount?: number | undefined;
}

/**
 * <p>With network performance options, you can adjust your bandwidth preferences to meet
 *             the needs of the workload that runs on your instance at launch.</p>
 * @public
 */
export interface LaunchTemplateNetworkPerformanceOptions {
  /**
   * <p>When you configure network bandwidth weighting, you can boost baseline bandwidth for
   *             either networking or EBS by up to 25%. The total available baseline bandwidth for your
   *             instance remains the same. The default option uses the standard bandwidth configuration
   *             for your instance type.</p>
   * @public
   */
  BandwidthWeighting?: InstanceBandwidthWeighting | undefined;
}

/**
 * <p>Describes the placement of an instance.</p>
 * @public
 */
export interface LaunchTemplatePlacement {
  /**
   * <p>The Availability Zone of the instance.</p>
   * @public
   */
  AvailabilityZone?: string | undefined;

  /**
   * <p>The ID of the Availability Zone of the instance.</p>
   * @public
   */
  AvailabilityZoneId?: string | undefined;

  /**
   * <p>The affinity setting for the instance on the Dedicated Host.</p>
   * @public
   */
  Affinity?: string | undefined;

  /**
   * <p>The name of the placement group for the instance.</p>
   * @public
   */
  GroupName?: string | undefined;

  /**
   * <p>The ID of the Dedicated Host for the instance.</p>
   * @public
   */
  HostId?: string | undefined;

  /**
   * <p>The tenancy of the instance. An instance with a tenancy of <code>dedicated</code> runs
   *             on single-tenant hardware. </p>
   * @public
   */
  Tenancy?: Tenancy | undefined;

  /**
   * <p>Reserved for future use.</p>
   * @public
   */
  SpreadDomain?: string | undefined;

  /**
   * <p>The ARN of the host resource group in which to launch the instances. </p>
   * @public
   */
  HostResourceGroupArn?: string | undefined;

  /**
   * <p>The number of the partition the instance should launch in. Valid only if the placement
   *             group strategy is set to <code>partition</code>.</p>
   * @public
   */
  PartitionNumber?: number | undefined;

  /**
   * <p>The Group ID of the placement group. You must specify the Placement Group <b>Group ID</b> to launch an instance in a shared placement
   *             group.</p>
   * @public
   */
  GroupId?: string | undefined;
}

/**
 * <p>Describes the options for instance hostnames.</p>
 * @public
 */
export interface LaunchTemplatePrivateDnsNameOptions {
  /**
   * <p>The type of hostname to assign to an instance.</p>
   * @public
   */
  HostnameType?: HostnameType | undefined;

  /**
   * <p>Indicates whether to respond to DNS queries for instance hostnames with DNS A
   *             records.</p>
   * @public
   */
  EnableResourceNameDnsARecord?: boolean | undefined;

  /**
   * <p>Indicates whether to respond to DNS queries for instance hostnames with DNS AAAA
   *             records.</p>
   * @public
   */
  EnableResourceNameDnsAAAARecord?: boolean | undefined;
}

/**
 * <p>Describes an IPv6 address assigned to a secondary interface in a launch template.</p>
 * @public
 */
export interface LaunchTemplateSecondaryInterfaceIpv6Address {
  /**
   * <p>The IPv6 address.</p>
   * @public
   */
  Ipv6Address?: string | undefined;
}

/**
 * <p>Describes a private IPv4 address specification for a secondary interface.</p>
 * @public
 */
export interface SecondaryInterfacePrivateIpAddressSpecification {
  /**
   * <p>The private IPv4 address.</p>
   * @public
   */
  PrivateIpAddress?: string | undefined;
}

/**
 * <p>Describes a secondary interface specification in a launch template.</p>
 * @public
 */
export interface LaunchTemplateInstanceSecondaryInterfaceSpecification {
  /**
   * <p>Indicates whether the secondary interface is deleted when the instance is terminated.</p>
   *          <p>The only supported value for this field is <code>true</code>.</p>
   * @public
   */
  DeleteOnTermination?: boolean | undefined;

  /**
   * <p>The device index for the secondary interface attachment.</p>
   * @public
   */
  DeviceIndex?: number | undefined;

  /**
   * <p>The private IPv4 addresses to assign to the secondary interface.</p>
   *          <p>If you specify <code>privateIpAddresses</code> you cannot specify <code>privateIpAddressCount</code>
   *          </p>
   * @public
   */
  PrivateIpAddresses?: SecondaryInterfacePrivateIpAddressSpecification[] | undefined;

  /**
   * <p>The number of private IPv4 addresses to assign to the secondary interface.</p>
   *          <p>If you specify <code>privateIpAddressCount</code> you cannot specify <code>privateIpAddresses</code>
   *          </p>
   * @public
   */
  PrivateIpAddressCount?: number | undefined;

  /**
   * <p>The ID of the secondary subnet.</p>
   * @public
   */
  SecondarySubnetId?: string | undefined;

  /**
   * <p>The type of secondary interface.</p>
   * @public
   */
  InterfaceType?: SecondaryInterfaceType | undefined;

  /**
   * <p>The index of the network card.</p>
   * @public
   */
  NetworkCardIndex?: number | undefined;

  /**
   * <p>The IPv6 addresses to assign to the secondary interface. This value is returned only for secondary interfaces in <code>virtual-edge</code> secondary networks.</p>
   * @public
   */
  Ipv6Addresses?: LaunchTemplateSecondaryInterfaceIpv6Address[] | undefined;

  /**
   * <p>The number of IPv6 addresses to assign to the secondary interface. This value is returned only for secondary interfaces in <code>virtual-edge</code> secondary networks.</p>
   * @public
   */
  Ipv6AddressCount?: number | undefined;

  /**
   * <p>The number of ENA queues to create for the secondary interface. This value is returned only for secondary interfaces in <code>virtual-edge</code> secondary networks.</p>
   * @public
   */
  EnaQueueCount?: number | undefined;

  /**
   * <p>The VLAN mode of the secondary interface. This value is returned only for secondary interfaces in <code>virtual-edge</code> secondary networks.</p>
   * @public
   */
  VlanMode?: SecondaryInterfaceVlanMode | undefined;
}

/**
 * <p>The tags specification for the launch template.</p>
 * @public
 */
export interface LaunchTemplateTagSpecification {
  /**
   * <p>The type of resource to tag.</p>
   * @public
   */
  ResourceType?: ResourceType | undefined;

  /**
   * <p>The tags for the resource.</p>
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * <p>The information for a launch template. </p>
 * @public
 */
export interface ResponseLaunchTemplateData {
  /**
   * <p>The ID of the kernel, if applicable.</p>
   * @public
   */
  KernelId?: string | undefined;

  /**
   * <p>Indicates whether the instance is optimized for Amazon EBS I/O. </p>
   * @public
   */
  EbsOptimized?: boolean | undefined;

  /**
   * <p>The IAM instance profile.</p>
   * @public
   */
  IamInstanceProfile?: LaunchTemplateIamInstanceProfileSpecification | undefined;

  /**
   * <p>The block device mappings.</p>
   * @public
   */
  BlockDeviceMappings?: LaunchTemplateBlockDeviceMapping[] | undefined;

  /**
   * <p>The network interfaces.</p>
   * @public
   */
  NetworkInterfaces?: LaunchTemplateInstanceNetworkInterfaceSpecification[] | undefined;

  /**
   * <p>The ID of the AMI or a Systems Manager parameter. The Systems Manager parameter will
   *             resolve to the ID of the AMI at instance launch.</p>
   *          <p>The value depends on what you specified in the request. The possible values
   *             are:</p>
   *          <ul>
   *             <li>
   *                <p>If an AMI ID was specified in the request, then this is the AMI ID.</p>
   *             </li>
   *             <li>
   *                <p>If a Systems Manager parameter was specified in the request, and
   *                         <code>ResolveAlias</code> was configured as <code>true</code>, then this is
   *                     the AMI ID that the parameter is mapped to in the Parameter Store.</p>
   *             </li>
   *             <li>
   *                <p>If a Systems Manager parameter was specified in the request, and
   *                         <code>ResolveAlias</code> was configured as <code>false</code>, then this is
   *                     the parameter value.</p>
   *             </li>
   *          </ul>
   *          <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/create-launch-template.html#use-an-ssm-parameter-instead-of-an-ami-id">Use a Systems Manager parameter instead of an AMI ID</a> in the
   *                 <i>Amazon EC2 User Guide</i>.</p>
   * @public
   */
  ImageId?: string | undefined;

  /**
   * <p>The instance type.</p>
   * @public
   */
  InstanceType?: _InstanceType | undefined;

  /**
   * <p>The name of the key pair.</p>
   * @public
   */
  KeyName?: string | undefined;

  /**
   * <p>The monitoring for the instance.</p>
   * @public
   */
  Monitoring?: LaunchTemplatesMonitoring | undefined;

  /**
   * <p>The placement of the instance.</p>
   * @public
   */
  Placement?: LaunchTemplatePlacement | undefined;

  /**
   * <p>The ID of the RAM disk, if applicable.</p>
   * @public
   */
  RamDiskId?: string | undefined;

  /**
   * <p>If set to <code>true</code>, indicates that the instance cannot be terminated using
   *             the Amazon EC2 console, command line tool, or API.</p>
   * @public
   */
  DisableApiTermination?: boolean | undefined;

  /**
   * <p>Indicates whether an instance stops or terminates when you initiate shutdown from the
   *             instance (using the operating system command for system shutdown).</p>
   * @public
   */
  InstanceInitiatedShutdownBehavior?: ShutdownBehavior | undefined;

  /**
   * <p>The user data for the instance. </p>
   * @public
   */
  UserData?: string | undefined;

  /**
   * <p>The tags that are applied to the resources that are created during instance
   *             launch.</p>
   * @public
   */
  TagSpecifications?: LaunchTemplateTagSpecification[] | undefined;

  /**
   * <p>Deprecated.</p>
   *          <note>
   *             <p>Amazon Elastic Graphics reached end of life on January 8, 2024.</p>
   *          </note>
   * @public
   */
  ElasticGpuSpecifications?: ElasticGpuSpecificationResponse[] | undefined;

  /**
   * <note>
   *             <p>Amazon Elastic Inference is no longer available.</p>
   *          </note>
   *          <p>An elastic inference accelerator to associate with the instance. Elastic inference
   *             accelerators are a resource you can attach to your Amazon EC2 instances to accelerate
   *             your Deep Learning (DL) inference workloads.</p>
   *          <p>You cannot specify accelerators from different generations in the same request.</p>
   * @public
   */
  ElasticInferenceAccelerators?: LaunchTemplateElasticInferenceAcceleratorResponse[] | undefined;

  /**
   * <p>The security group IDs.</p>
   * @public
   */
  SecurityGroupIds?: string[] | undefined;

  /**
   * <p>The security group names.</p>
   * @public
   */
  SecurityGroups?: string[] | undefined;

  /**
   * <p>The market (purchasing) option for the instances.</p>
   * @public
   */
  InstanceMarketOptions?: LaunchTemplateInstanceMarketOptions | undefined;

  /**
   * <p>The credit option for CPU usage of the instance.</p>
   * @public
   */
  CreditSpecification?: CreditSpecification | undefined;

  /**
   * <p>The CPU options for the instance. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-optimize-cpu.html">CPU
   *                 options for Amazon EC2 instances</a> in the
   *             <i>Amazon EC2 User Guide</i>.</p>
   * @public
   */
  CpuOptions?: LaunchTemplateCpuOptions | undefined;

  /**
   * <p>Information about the Capacity Reservation targeting option.</p>
   * @public
   */
  CapacityReservationSpecification?: LaunchTemplateCapacityReservationSpecificationResponse | undefined;

  /**
   * <p>The license configurations.</p>
   * @public
   */
  LicenseSpecifications?: LaunchTemplateLicenseConfiguration[] | undefined;

  /**
   * <p>Indicates whether an instance is configured for hibernation. For more information, see
   *                 <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Hibernate.html">Hibernate
   *                 your Amazon EC2 instance</a> in the <i>Amazon EC2 User Guide</i>.</p>
   * @public
   */
  HibernationOptions?: LaunchTemplateHibernationOptions | undefined;

  /**
   * <p>The metadata options for the instance. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-instance-metadata-options.html">Configure
   *                 the Instance Metadata Service options</a> in the
   *                 <i>Amazon EC2 User Guide</i>.</p>
   * @public
   */
  MetadataOptions?: LaunchTemplateInstanceMetadataOptions | undefined;

  /**
   * <p>Indicates whether the instance is enabled for Amazon Web Services Nitro Enclaves.</p>
   * @public
   */
  EnclaveOptions?: LaunchTemplateEnclaveOptions | undefined;

  /**
   * <p>The attributes for the instance types. When you specify instance attributes, Amazon EC2 will
   *          identify instance types with these attributes.</p>
   *          <p>If you specify <code>InstanceRequirements</code>, you can't specify
   *          <code>InstanceTypes</code>.</p>
   * @public
   */
  InstanceRequirements?: InstanceRequirements | undefined;

  /**
   * <p>The options for the instance hostname.</p>
   * @public
   */
  PrivateDnsNameOptions?: LaunchTemplatePrivateDnsNameOptions | undefined;

  /**
   * <p>The maintenance options for your instance.</p>
   * @public
   */
  MaintenanceOptions?: LaunchTemplateInstanceMaintenanceOptions | undefined;

  /**
   * <p>Indicates whether the instance is enabled for stop protection. For more information,
   *             see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-stop-protection.html">Enable stop protection for your EC2 instances</a> in the
   *                 <i>Amazon EC2 User Guide</i>.</p>
   * @public
   */
  DisableApiStop?: boolean | undefined;

  /**
   * <p>The entity that manages the launch template.</p>
   * @public
   */
  Operator?: OperatorResponse | undefined;

  /**
   * <p>Contains the launch template settings for network performance options for your
   *             instance.</p>
   * @public
   */
  NetworkPerformanceOptions?: LaunchTemplateNetworkPerformanceOptions | undefined;

  /**
   * <p>The secondary interfaces associated with the launch template.</p>
   * @public
   */
  SecondaryInterfaces?: LaunchTemplateInstanceSecondaryInterfaceSpecification[] | undefined;
}

/**
 * <p>Describes a launch template version.</p>
 * @public
 */
export interface LaunchTemplateVersion {
  /**
   * <p>The ID of the launch template.</p>
   * @public
   */
  LaunchTemplateId?: string | undefined;

  /**
   * <p>The name of the launch template.</p>
   * @public
   */
  LaunchTemplateName?: string | undefined;

  /**
   * <p>The version number.</p>
   * @public
   */
  VersionNumber?: number | undefined;

  /**
   * <p>The description for the version.</p>
   * @public
   */
  VersionDescription?: string | undefined;

  /**
   * <p>The time the version was created.</p>
   * @public
   */
  CreateTime?: Date | undefined;

  /**
   * <p>The principal that created the version.</p>
   * @public
   */
  CreatedBy?: string | undefined;

  /**
   * <p>Indicates whether the version is the default version.</p>
   * @public
   */
  DefaultVersion?: boolean | undefined;

  /**
   * <p>Information about the launch template.</p>
   * @public
   */
  LaunchTemplateData?: ResponseLaunchTemplateData | undefined;

  /**
   * <p>The entity that manages the launch template.</p>
   * @public
   */
  Operator?: OperatorResponse | undefined;
}

/**
 * @public
 */
export interface CreateLaunchTemplateVersionResult {
  /**
   * <p>Information about the launch template version.</p>
   * @public
   */
  LaunchTemplateVersion?: LaunchTemplateVersion | undefined;

  /**
   * <p>If the new version of the launch template contains parameters or parameter
   *             combinations that are not valid, an error code and an error message are returned for
   *             each issue that's found.</p>
   * @public
   */
  Warning?: ValidationWarning | undefined;
}

/**
 * @public
 */
export interface CreateLocalGatewayRouteRequest {
  /**
   * <p>The CIDR range used for destination matches. Routing decisions are based on
   *         the most specific match.</p>
   * @public
   */
  DestinationCidrBlock?: string | undefined;

  /**
   * <p>The ID of the local gateway route table.</p>
   * @public
   */
  LocalGatewayRouteTableId: string | undefined;

  /**
   * <p>The ID of the virtual interface group.</p>
   * @public
   */
  LocalGatewayVirtualInterfaceGroupId?: string | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request,
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>The ID of the network interface.</p>
   * @public
   */
  NetworkInterfaceId?: string | undefined;

  /**
   * <p>
   *          The ID of the prefix list. Use a prefix list in place of <code>DestinationCidrBlock</code>. You
   *          cannot use <code>DestinationPrefixListId</code> and <code>DestinationCidrBlock</code> in the same request.
   *       </p>
   * @public
   */
  DestinationPrefixListId?: string | undefined;
}

/**
 * <p>Describes a route for a local gateway route table.</p>
 * @public
 */
export interface LocalGatewayRoute {
  /**
   * <p>The CIDR block used for destination matches.</p>
   * @public
   */
  DestinationCidrBlock?: string | undefined;

  /**
   * <p>The ID of the virtual interface group.</p>
   * @public
   */
  LocalGatewayVirtualInterfaceGroupId?: string | undefined;

  /**
   * <p>The route type.</p>
   * @public
   */
  Type?: LocalGatewayRouteType | undefined;

  /**
   * <p>The state of the route.</p>
   * @public
   */
  State?: LocalGatewayRouteState | undefined;

  /**
   * <p>The ID of the local gateway route table.</p>
   * @public
   */
  LocalGatewayRouteTableId?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the local gateway route table.</p>
   * @public
   */
  LocalGatewayRouteTableArn?: string | undefined;

  /**
   * <p>The ID of the Amazon Web Services account that owns the local gateway route.</p>
   * @public
   */
  OwnerId?: string | undefined;

  /**
   * <p>The ID of the subnet.</p>
   * @public
   */
  SubnetId?: string | undefined;

  /**
   * <p>The ID of the customer-owned address pool.</p>
   * @public
   */
  CoipPoolId?: string | undefined;

  /**
   * <p>The ID of the network interface.</p>
   * @public
   */
  NetworkInterfaceId?: string | undefined;

  /**
   * <p>
   *          The ID of the prefix list.
   *       </p>
   * @public
   */
  DestinationPrefixListId?: string | undefined;
}

/**
 * @public
 */
export interface CreateLocalGatewayRouteResult {
  /**
   * <p>Information about the route.</p>
   * @public
   */
  Route?: LocalGatewayRoute | undefined;
}

/**
 * @public
 */
export interface CreateLocalGatewayRouteTableRequest {
  /**
   * <p>
   *       The ID of the local gateway.
   *       </p>
   * @public
   */
  LocalGatewayId: string | undefined;

  /**
   * <p>
   *       The mode of the local gateway route table.
   *       </p>
   * @public
   */
  Mode?: LocalGatewayRouteTableMode | undefined;

  /**
   * <p>
   *       The tags assigned to the local gateway route table.
   *       </p>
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
 * <p>Describes a state change.</p>
 * @public
 */
export interface StateReason {
  /**
   * <p>The reason code for the state change.</p>
   * @public
   */
  Code?: string | undefined;

  /**
   * <p>The message for the state change.</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>Server.InsufficientInstanceCapacity</code>: There was insufficient
   *                     capacity available to satisfy the launch request.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>Server.InternalError</code>: An internal error caused the instance to
   *                     terminate during launch.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>Server.ScheduledStop</code>: The instance was stopped due to a scheduled
   *                     retirement.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>Server.SpotInstanceShutdown</code>: The instance was stopped because the
   *                     number of Spot requests with a maximum price equal to or higher than the Spot
   *                     price exceeded available capacity or because of an increase in the Spot
   *                     price.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>Server.SpotInstanceTermination</code>: The instance was terminated
   *                     because the number of Spot requests with a maximum price equal to or higher than
   *                     the Spot price exceeded available capacity or because of an increase in the Spot
   *                     price.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>Client.InstanceInitiatedShutdown</code>: The instance was shut down
   *                     from the operating system of the instance.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>Client.InstanceTerminated</code>: The instance was terminated or
   *                     rebooted during AMI creation.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>Client.InternalError</code>: A client error caused the instance to
   *                     terminate during launch.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>Client.InvalidSnapshot.NotFound</code>: The specified snapshot was not
   *                     found.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>Client.UserInitiatedHibernate</code>: Hibernation was initiated on the
   *                     instance.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>Client.UserInitiatedShutdown</code>: The instance was shut down using
   *                     the Amazon EC2 API.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>Client.VolumeLimitExceeded</code>: The limit on the number of EBS
   *                     volumes or total storage was exceeded. Decrease usage or request an increase in
   *                     your account limits.</p>
   *             </li>
   *          </ul>
   * @public
   */
  Message?: string | undefined;
}

/**
 * <p>Describes a local gateway route table.</p>
 * @public
 */
export interface LocalGatewayRouteTable {
  /**
   * <p>The ID of the local gateway route table.</p>
   * @public
   */
  LocalGatewayRouteTableId?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the local gateway route table.</p>
   * @public
   */
  LocalGatewayRouteTableArn?: string | undefined;

  /**
   * <p>The ID of the local gateway.</p>
   * @public
   */
  LocalGatewayId?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the Outpost.</p>
   * @public
   */
  OutpostArn?: string | undefined;

  /**
   * <p>The ID of the Amazon Web Services account that owns the local gateway route table.</p>
   * @public
   */
  OwnerId?: string | undefined;

  /**
   * <p>The state of the local gateway route table.</p>
   * @public
   */
  State?: string | undefined;

  /**
   * <p>The tags assigned to the local gateway route table.</p>
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * <p>The mode of the local gateway route table.</p>
   * @public
   */
  Mode?: LocalGatewayRouteTableMode | undefined;

  /**
   * <p>Information about the state change.</p>
   * @public
   */
  StateReason?: StateReason | undefined;
}

/**
 * @public
 */
export interface CreateLocalGatewayRouteTableResult {
  /**
   * <p>Information about the local gateway route table.</p>
   * @public
   */
  LocalGatewayRouteTable?: LocalGatewayRouteTable | undefined;
}

/**
 * @public
 */
export interface CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationRequest {
  /**
   * <p>
   *       The ID of the local gateway route table.
   *       </p>
   * @public
   */
  LocalGatewayRouteTableId: string | undefined;

  /**
   * <p>
   *       The ID of the local gateway route table virtual interface group association.
   *       </p>
   * @public
   */
  LocalGatewayVirtualInterfaceGroupId: string | undefined;

  /**
   * <p>
   *       The tags assigned to the local gateway route table virtual interface group association.
   *       </p>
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
 * <p>Describes an association between a local gateway route table and a virtual interface group.</p>
 * @public
 */
export interface LocalGatewayRouteTableVirtualInterfaceGroupAssociation {
  /**
   * <p>The ID of the association.</p>
   * @public
   */
  LocalGatewayRouteTableVirtualInterfaceGroupAssociationId?: string | undefined;

  /**
   * <p>The ID of the virtual interface group.</p>
   * @public
   */
  LocalGatewayVirtualInterfaceGroupId?: string | undefined;

  /**
   * <p>The ID of the local gateway.</p>
   * @public
   */
  LocalGatewayId?: string | undefined;

  /**
   * <p>The ID of the local gateway route table.</p>
   * @public
   */
  LocalGatewayRouteTableId?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the local gateway route table for the virtual interface group.</p>
   * @public
   */
  LocalGatewayRouteTableArn?: string | undefined;

  /**
   * <p>The ID of the Amazon Web Services account that owns the local gateway virtual interface group association.</p>
   * @public
   */
  OwnerId?: string | undefined;

  /**
   * <p>The state of the association.</p>
   * @public
   */
  State?: string | undefined;

  /**
   * <p>The tags assigned to the association.</p>
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationResult {
  /**
   * <p>Information about the local gateway route table virtual interface group association.</p>
   * @public
   */
  LocalGatewayRouteTableVirtualInterfaceGroupAssociation?: LocalGatewayRouteTableVirtualInterfaceGroupAssociation | undefined;
}

/**
 * @public
 */
export interface CreateLocalGatewayRouteTableVpcAssociationRequest {
  /**
   * <p>The ID of the local gateway route table.</p>
   * @public
   */
  LocalGatewayRouteTableId: string | undefined;

  /**
   * <p>The ID of the VPC.</p>
   * @public
   */
  VpcId: string | undefined;

  /**
   * <p>The tags to assign to the local gateway route table VPC association.</p>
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
 * <p>Describes an association between a local gateway route table and a VPC.</p>
 * @public
 */
export interface LocalGatewayRouteTableVpcAssociation {
  /**
   * <p>The ID of the association.</p>
   * @public
   */
  LocalGatewayRouteTableVpcAssociationId?: string | undefined;

  /**
   * <p>The ID of the local gateway route table.</p>
   * @public
   */
  LocalGatewayRouteTableId?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the local gateway route table for the association.</p>
   * @public
   */
  LocalGatewayRouteTableArn?: string | undefined;

  /**
   * <p>The ID of the local gateway.</p>
   * @public
   */
  LocalGatewayId?: string | undefined;

  /**
   * <p>The ID of the VPC.</p>
   * @public
   */
  VpcId?: string | undefined;

  /**
   * <p>The ID of the Amazon Web Services account that owns the local gateway route table for the association.</p>
   * @public
   */
  OwnerId?: string | undefined;

  /**
   * <p>The state of the association.</p>
   * @public
   */
  State?: string | undefined;

  /**
   * <p>The tags assigned to the association.</p>
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateLocalGatewayRouteTableVpcAssociationResult {
  /**
   * <p>Information about the association.</p>
   * @public
   */
  LocalGatewayRouteTableVpcAssociation?: LocalGatewayRouteTableVpcAssociation | undefined;
}

/**
 * @public
 */
export interface CreateLocalGatewayVirtualInterfaceRequest {
  /**
   * <p>The ID of the local gateway virtual interface group.</p>
   * @public
   */
  LocalGatewayVirtualInterfaceGroupId: string | undefined;

  /**
   * <p>References the Link Aggregation Group (LAG) that connects the Outpost to on-premises network devices.</p>
   * @public
   */
  OutpostLagId: string | undefined;

  /**
   * <p>The virtual local area network (VLAN) used for the local gateway virtual interface.</p>
   * @public
   */
  Vlan: number | undefined;

  /**
   * <p>The IP address assigned to the local gateway virtual interface on the Outpost side. Only IPv4 is supported.</p>
   * @public
   */
  LocalAddress: string | undefined;

  /**
   * <p>The peer IP address for the local gateway virtual interface. Only IPv4 is
   *          supported.</p>
   * @public
   */
  PeerAddress: string | undefined;

  /**
   * <p>The Autonomous System Number (ASN) of the Border Gateway Protocol (BGP) peer.</p>
   * @public
   */
  PeerBgpAsn?: number | undefined;

  /**
   * <p>The tags to apply to a resource when the local gateway virtual interface is being created. </p>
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
   * <p>The extended 32-bit ASN of the BGP peer for use with larger ASN values.</p>
   * @public
   */
  PeerBgpAsnExtended?: number | undefined;
}

/**
 * <p>Describes a local gateway virtual interface.</p>
 * @public
 */
export interface LocalGatewayVirtualInterface {
  /**
   * <p>The ID of the virtual interface.</p>
   * @public
   */
  LocalGatewayVirtualInterfaceId?: string | undefined;

  /**
   * <p>The ID of the local gateway.</p>
   * @public
   */
  LocalGatewayId?: string | undefined;

  /**
   * <p>The ID of the local gateway virtual interface group.</p>
   * @public
   */
  LocalGatewayVirtualInterfaceGroupId?: string | undefined;

  /**
   * <p>The Amazon Resource Number (ARN) of the local gateway virtual interface.</p>
   * @public
   */
  LocalGatewayVirtualInterfaceArn?: string | undefined;

  /**
   * <p>The Outpost LAG ID.</p>
   * @public
   */
  OutpostLagId?: string | undefined;

  /**
   * <p>The ID of the VLAN.</p>
   * @public
   */
  Vlan?: number | undefined;

  /**
   * <p>The local address.</p>
   * @public
   */
  LocalAddress?: string | undefined;

  /**
   * <p>The peer address.</p>
   * @public
   */
  PeerAddress?: string | undefined;

  /**
   * <p>The Border Gateway Protocol (BGP) Autonomous System Number (ASN) of the local gateway.</p>
   * @public
   */
  LocalBgpAsn?: number | undefined;

  /**
   * <p>The peer BGP ASN.</p>
   * @public
   */
  PeerBgpAsn?: number | undefined;

  /**
   * <p>The extended 32-bit ASN of the BGP peer for use with larger ASN values.</p>
   * @public
   */
  PeerBgpAsnExtended?: number | undefined;

  /**
   * <p>The ID of the Amazon Web Services account that owns the local gateway virtual interface.</p>
   * @public
   */
  OwnerId?: string | undefined;

  /**
   * <p>The tags assigned to the virtual interface.</p>
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * <p>The current state of the local gateway virtual interface.</p>
   * @public
   */
  ConfigurationState?: LocalGatewayVirtualInterfaceConfigurationState | undefined;
}

/**
 * @public
 */
export interface CreateLocalGatewayVirtualInterfaceResult {
  /**
   * <p>Information about the local gateway virtual interface.</p>
   * @public
   */
  LocalGatewayVirtualInterface?: LocalGatewayVirtualInterface | undefined;
}

/**
 * @public
 */
export interface CreateLocalGatewayVirtualInterfaceGroupRequest {
  /**
   * <p>The ID of the local gateway.</p>
   * @public
   */
  LocalGatewayId: string | undefined;

  /**
   * <p>The Autonomous System Number(ASN) for the local Border Gateway Protocol (BGP).</p>
   * @public
   */
  LocalBgpAsn?: number | undefined;

  /**
   * <p>The extended 32-bit ASN for the local BGP configuration.</p>
   * @public
   */
  LocalBgpAsnExtended?: number | undefined;

  /**
   * <p>The tags to apply to the local gateway virtual interface group when the resource is
   *          being created.</p>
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
 * <p>Describes a local gateway virtual interface group.</p>
 * @public
 */
export interface LocalGatewayVirtualInterfaceGroup {
  /**
   * <p>The ID of the virtual interface group.</p>
   * @public
   */
  LocalGatewayVirtualInterfaceGroupId?: string | undefined;

  /**
   * <p>The IDs of the virtual interfaces.</p>
   * @public
   */
  LocalGatewayVirtualInterfaceIds?: string[] | undefined;

  /**
   * <p>The ID of the local gateway.</p>
   * @public
   */
  LocalGatewayId?: string | undefined;

  /**
   * <p>The ID of the Amazon Web Services account that owns the local gateway virtual interface group.</p>
   * @public
   */
  OwnerId?: string | undefined;

  /**
   * <p>The Autonomous System Number(ASN) for the local Border Gateway Protocol (BGP).</p>
   * @public
   */
  LocalBgpAsn?: number | undefined;

  /**
   * <p>The extended 32-bit ASN for the local BGP configuration.</p>
   * @public
   */
  LocalBgpAsnExtended?: number | undefined;

  /**
   * <p>The Amazon Resource Number (ARN) of the local gateway virtual interface group.</p>
   * @public
   */
  LocalGatewayVirtualInterfaceGroupArn?: string | undefined;

  /**
   * <p>The tags assigned to the virtual interface group.</p>
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * <p>The current state of the local gateway virtual interface group.</p>
   * @public
   */
  ConfigurationState?: LocalGatewayVirtualInterfaceGroupConfigurationState | undefined;
}

/**
 * @public
 */
export interface CreateLocalGatewayVirtualInterfaceGroupResult {
  /**
   * <p>Information about the created local gateway virtual interface group.</p>
   * @public
   */
  LocalGatewayVirtualInterfaceGroup?: LocalGatewayVirtualInterfaceGroup | undefined;
}

/**
 * <p>Describes a custom configuration for a System Integrity Protection (SIP) modification task.</p>
 * @public
 */
export interface MacSystemIntegrityProtectionConfigurationRequest {
  /**
   * <p>Enables or disables Apple Internal.</p>
   * @public
   */
  AppleInternal?: MacSystemIntegrityProtectionSettingStatus | undefined;

  /**
   * <p>Enables or disables Base System.</p>
   * @public
   */
  BaseSystem?: MacSystemIntegrityProtectionSettingStatus | undefined;

  /**
   * <p>Enables or disables Debugging Restrictions.</p>
   * @public
   */
  DebuggingRestrictions?: MacSystemIntegrityProtectionSettingStatus | undefined;

  /**
   * <p>Enables or disables Dtrace Restrictions.</p>
   * @public
   */
  DTraceRestrictions?: MacSystemIntegrityProtectionSettingStatus | undefined;

  /**
   * <p>Enables or disables Filesystem Protections.</p>
   * @public
   */
  FilesystemProtections?: MacSystemIntegrityProtectionSettingStatus | undefined;

  /**
   * <p>Enables or disables Kext Signing.</p>
   * @public
   */
  KextSigning?: MacSystemIntegrityProtectionSettingStatus | undefined;

  /**
   * <p>Enables or disables Nvram Protections.</p>
   * @public
   */
  NvramProtections?: MacSystemIntegrityProtectionSettingStatus | undefined;
}

/**
 * @public
 */
export interface CreateMacSystemIntegrityProtectionModificationTaskRequest {
  /**
   * <p>Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html">Ensuring Idempotency</a>.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request, and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>. Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>The ID of the Amazon EC2 Mac instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>
   *             <b>[Apple silicon Mac instances only]</b> Specifies the
   *          following credentials:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <b>Internal disk administrative user</b>
   *                </p>
   *                <ul>
   *                   <li>
   *                      <p>
   *                         <b>Username</b> - Only the default administrative
   *                      user (<code>aws-managed-user</code>) is supported and it is used by default. You
   *                      can't specify a different administrative user.</p>
   *                   </li>
   *                   <li>
   *                      <p>
   *                         <b>Password</b> - If you did not change the default
   *                      password for <code>aws-managed-user</code>, specify the default password, which
   *                      is <i>blank</i>. Otherwise, specify your password.</p>
   *                   </li>
   *                </ul>
   *             </li>
   *             <li>
   *                <p>
   *                   <b>Amazon EBS root volume administrative user</b>
   *                </p>
   *                <ul>
   *                   <li>
   *                      <p>
   *                         <b>Username</b> - If you did not change the default
   *                      administrative user, specify <code>ec2-user</code>. Otherwise, specify the username
   *                      for your administrative user.</p>
   *                   </li>
   *                   <li>
   *                      <p>
   *                         <b>Password</b> - Specify the password for the
   *                      administrative user.</p>
   *                   </li>
   *                </ul>
   *             </li>
   *          </ul>
   *          <p>The credentials must be specified in the following JSON format:</p>
   *          <p>
   *             <code>\{
   *   "internalDiskPassword":"<i>internal-disk-admin_password</i>",
   *   "rootVolumeUsername":"<i>root-volume-admin_username</i>",
   *   "rootVolumepassword":"<i>root-volume-admin_password</i>"
   * \}</code>
   *          </p>
   * @public
   */
  MacCredentials?: string | undefined;

  /**
   * <p>Specifies the overrides to selectively enable or disable individual SIP settings.
   *          The individual settings you specify here override the overall SIP status you specify
   *          for <b>MacSystemIntegrityProtectionStatus</b>.</p>
   * @public
   */
  MacSystemIntegrityProtectionConfiguration?: MacSystemIntegrityProtectionConfigurationRequest | undefined;

  /**
   * <p>Specifies the overall SIP status for the instance. To enable all SIP settings, specify
   *          <code>enabled</code>. To disable all SIP settings, specify <code>disabled</code>.</p>
   * @public
   */
  MacSystemIntegrityProtectionStatus: MacSystemIntegrityProtectionSettingStatus | undefined;

  /**
   * <p>Specifies tags to apply to the SIP modification task.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;
}

/**
 * @public
 */
export interface CreateMacSystemIntegrityProtectionModificationTaskResult {
  /**
   * <p>Information about the SIP modification task.</p>
   * @public
   */
  MacModificationTask?: MacModificationTask | undefined;
}

/**
 * @public
 */
export interface CreateManagedPrefixListRequest {
  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request,
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>A name for the prefix list.</p>
   *          <p>Constraints: Up to 255 characters in length. The name cannot start with <code>com.amazonaws</code>.</p>
   * @public
   */
  PrefixListName: string | undefined;

  /**
   * <p>One or more entries for the prefix list.</p>
   * @public
   */
  Entries?: AddPrefixListEntry[] | undefined;

  /**
   * <p>The maximum number of entries for the prefix list.</p>
   * @public
   */
  MaxEntries: number | undefined;

  /**
   * <p>The tags to apply to the prefix list during creation.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * <p>The IP address type.</p>
   *          <p>Valid Values: <code>IPv4</code> | <code>IPv6</code>
   *          </p>
   * @public
   */
  AddressFamily: string | undefined;

  /**
   * <p>Unique, case-sensitive identifier you provide to ensure the idempotency of the
   *             request. For more information, see <a href="https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html">Ensuring
   *                 idempotency</a>.</p>
   *          <p>Constraints: Up to 255 UTF-8 characters in length.</p>
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * <p>Describes a managed prefix list.</p>
 * @public
 */
export interface ManagedPrefixList {
  /**
   * <p>The ID of the prefix list.</p>
   * @public
   */
  PrefixListId?: string | undefined;

  /**
   * <p>The IP address version.</p>
   * @public
   */
  AddressFamily?: string | undefined;

  /**
   * <p>The current state of the prefix list.</p>
   * @public
   */
  State?: PrefixListState | undefined;

  /**
   * <p>The state message.</p>
   * @public
   */
  StateMessage?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) for the prefix list.</p>
   * @public
   */
  PrefixListArn?: string | undefined;

  /**
   * <p>The name of the prefix list.</p>
   * @public
   */
  PrefixListName?: string | undefined;

  /**
   * <p>The maximum number of entries for the prefix list.</p>
   * @public
   */
  MaxEntries?: number | undefined;

  /**
   * <p>The version of the prefix list.</p>
   * @public
   */
  Version?: number | undefined;

  /**
   * <p>The tags for the prefix list.</p>
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * <p>The ID of the owner of the prefix list.</p>
   * @public
   */
  OwnerId?: string | undefined;

  /**
   * <p>The ID of the IPAM prefix list resolver target associated with this managed prefix list. When set, this prefix list becomes an IPAM managed prefix list.</p>
   *          <p>An IPAM-managed prefix list is a customer-managed prefix list that has been associated with an IPAM prefix list resolver target. When a prefix list becomes IPAM managed, its CIDRs are automatically synchronized based on the IPAM prefix list resolver's CIDR selection rules, and direct CIDR modifications are restricted.</p>
   * @public
   */
  IpamPrefixListResolverTargetId?: string | undefined;

  /**
   * <p>Indicates whether synchronization with an IPAM prefix list resolver is enabled for this managed prefix list. When enabled, the prefix list CIDRs are automatically updated based on the resolver's CIDR selection rules.</p>
   * @public
   */
  IpamPrefixListResolverSyncEnabled?: boolean | undefined;
}

/**
 * @public
 */
export interface CreateManagedPrefixListResult {
  /**
   * <p>Information about the prefix list.</p>
   * @public
   */
  PrefixList?: ManagedPrefixList | undefined;
}

/**
 * @public
 */
export interface CreateMetricCategoryRequest {
  /**
   * <p>The names of the metrics to include in the metric category.</p>
   *          <p>Specify each metric by its Amazon CloudWatch metric name or its OpenTelemetry metric name. The two
   *   names for a measurement are separate entries, and you can include both.</p>
   *          <p>In Regions where Amazon CloudWatch OpenTelemetry metrics aren't available, you can't specify
   *   OpenTelemetry metric names.</p>
   * @public
   */
  Metrics: string[] | undefined;

  /**
   * <p>The tags to apply to the metric category during creation.</p>
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;

  /**
   * <p>Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html">Ensure Idempotency</a>.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>Checks whether you have the required permissions for the operation, without actually making the
   *   request, and provides an error response. If you have the required permissions, the error response is
   *   <code>DryRunOperation</code>. Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * <p>Describes a metric category. A metric category is a set of additional metrics that
 *             you can associate with an instance that has detailed monitoring enabled.</p>
 * @public
 */
export interface MetricCategory {
  /**
   * <p>The ID of the metric category.</p>
   * @public
   */
  MetricCategoryId?: string | undefined;

  /**
   * <p>The names of the metrics in the metric category.</p>
   * @public
   */
  Metrics?: string[] | undefined;

  /**
   * <p>Any tags assigned to the metric category.</p>
   * @public
   */
  Tags?: Tag[] | undefined;
}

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
