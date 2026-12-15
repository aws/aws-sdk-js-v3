// smithy-typescript generated code
import type {
  _InstanceType,
  AllocationState,
  AllowsMultipleInstanceTypes,
  AmdSevSnp,
  AmdSevSnpSpecification,
  ArchitectureType,
  ArchitectureValues,
  AssociatedNetworkType,
  AttachmentLimitType,
  AttachmentStatus,
  AutoPlacement,
  BandwidthWeightingType,
  BootModeType,
  BootModeValues,
  CallerRole,
  CapacityBlockExtensionStatus,
  CapacityBlockInterconnectStatus,
  CapacityBlockResourceState,
  CapacityManagerDataExportStatus,
  CapacityReservationBillingRequestStatus,
  CapacityReservationFleetState,
  CapacityReservationPreference,
  CapacityReservationTenancy,
  ClientVpnAuthenticationType,
  ClientVpnConnectionStatusCode,
  ClientVpnDeviceTrustProviderType,
  ClientVpnEndpointAttributeStatusCode,
  ConversionTaskState,
  CurrencyCodeValues,
  DefaultTargetCapacityType,
  DestinationFileFormat,
  DeviceType,
  DiskImageFormat,
  DiskType,
  EbsEncryptionSupport,
  EbsNvmeSupport,
  EbsOptimizedSupport,
  ElasticGpuState,
  ElasticGpuStatus,
  EnaSupport,
  EndpointIpAddressType,
  EphemeralNvmeSupport,
  EventCode,
  FastLaunchResourceType,
  FastLaunchStateCode,
  FastSnapshotRestoreStateCode,
  FleetActivityStatus,
  FleetCapacityReservationTenancy,
  FleetCapacityReservationUsageStrategy,
  FleetEventType,
  FleetExcessCapacityTerminationPolicy,
  FleetInstanceMatchCriteria,
  FleetOnDemandAllocationStrategy,
  FleetReplacementStrategy,
  FleetReservationType,
  FleetStateCode,
  FleetType,
  FlexibleEnaQueuesSupport,
  FpgaImageAttributeName,
  FpgaImageStateCode,
  HaStatus,
  HostMaintenance,
  HostnameType,
  HostRecovery,
  HttpTokensState,
  HypervisorType,
  ImageAttributeName,
  ImageReferenceOptionName,
  ImageReferenceResourceType,
  ImageState,
  ImageTypeValues,
  ImdsSupportValues,
  InstanceAttributeName,
  InstanceAutoRecoveryState,
  InstanceBandwidthWeighting,
  InstanceBootModeValues,
  InstanceLifecycle,
  InstanceLifecycleType,
  InstanceMetadataEndpointState,
  InstanceMetadataOptionsState,
  InstanceMetadataProtocolState,
  InstanceMetadataTagsState,
  InstanceRebootMigrationState,
  InstanceStateName,
  InstanceStorageEncryptionSupport,
  InstanceTypeHypervisor,
  LocationType,
  LogDestinationType,
  MonitoringState,
  NestedVirtualizationSpecification,
  NetworkCardInterfaceType,
  NetworkInterfaceStatus,
  NitroEnclavesSupport,
  NitroTpmSupport,
  OutputFormat,
  PaymentOption,
  PermissionGroup,
  PhcSupport,
  PlacementGroupStrategy,
  PlatformValues,
  ProductCodeValues,
  RebootMigrationSupport,
  ReportState,
  ReservationState,
  ReservedCapacityAllocationStrategy,
  ReservedCapacityFallbackMarketType,
  RootDeviceType,
  Schedule,
  SecondaryInterfaceStatus,
  SecondaryInterfaceType,
  SecondaryInterfaceVlanMode,
  SeverityLabel,
  SpotAllocationStrategy,
  SpotInstanceInterruptionBehavior,
  SqlServerLicenseUsage,
  StatusName,
  StatusType,
  SummaryStatus,
  SupportedAdditionalProcessorFeature,
  TaggableResourceType,
  TargetCapacityUnitType,
  TpmSupportValues,
  TrafficIpAddressType,
  TrafficType,
  TransportProtocol,
  TrimState,
  UsageClassType,
  VirtualizationType,
  VpnProtocol,
} from "./enums";
import type {
  ActiveInstance,
  AssociationStatus,
  ByoipCidr,
  CapacityReservation,
  ClientVpnAuthorizationRuleStatus,
  IamInstanceProfile,
  IamInstanceProfileAssociation,
  InstanceEventWindow,
  MultiAvailabilityZoneVolumeConfiguration,
  OperatorResponse,
  Tag,
} from "./models_0";
import type {
  AttributeValue,
  BlockDeviceMapping,
  CapacityReservationCancellationQuote,
  CapacityReservationModificationQuote,
  CapacityReservationTargetResponse,
  CarrierGateway,
  ClientVpnEndpointStatus,
  ClientVpnRouteStatus,
  CoipPool,
  CustomerGateway,
  DhcpOptions,
  Ec2InstanceConnectEndpoint,
  EgressOnlyInternetGateway,
  ExportTask,
  FleetCapacityReservation,
  FleetLaunchTemplateOverrides,
  FleetLaunchTemplateSpecification,
  InstanceIpv6Address,
  InstanceRequirementsRequest,
  LaunchTemplateAndOverridesResponse,
  Placement,
  StateReason,
} from "./models_1";
import type { GroupIdentifier } from "./models_2";
import type { Filter, IdFormat, InstanceTagNotificationAttribute } from "./models_3";

/**
 * @public
 */
export interface DescribeByoipCidrsResult {
  /**
   * Information about your address ranges.
   *
   * @public
   */
  ByoipCidrs?: ByoipCidr[] | undefined;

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
export interface DescribeCapacityBlockExtensionHistoryRequest {
  /**
   * The IDs of Capacity Block reservations that you want to display the history for.
   *
   * @public
   */
  CapacityReservationIds?: string[] | undefined;

  /**
   * The token to use to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of items to return for this request. To get the next page of items, make another request with the token returned in
   * the output. For more information, see
   * [Pagination](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Query-Requests.html#api-pagination).
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * One or more filters
   *
   * - `availability-zone` - The Availability Zone of the extension.
   * - `availability-zone-id` - The Availability Zone ID of the extension.
   * - `capacity-block-extension-offering-id` - The ID of the extension offering.
   * - `capacity-block-extension-status` - The status of the extension (`payment-pending` | `payment-failed` | `payment-succeeded`).
   * - `capacity-reservation-id` - The reservation ID of the extension.
   * - `instance-type` - The instance type of the extension.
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
 * Describes a Capacity Block extension. With an extension, you can extend the duration of time for an existing Capacity Block.
 *
 * @public
 */
export interface CapacityBlockExtension {
  /**
   * The reservation ID of the Capacity Block extension.
   *
   * @public
   */
  CapacityReservationId?: string | undefined;

  /**
   * The instance type of the Capacity Block extension.
   *
   * @public
   */
  InstanceType?: string | undefined;

  /**
   * The number of instances in the Capacity Block extension.
   *
   * @public
   */
  InstanceCount?: number | undefined;

  /**
   * The Availability Zone of the Capacity Block extension.
   *
   * @public
   */
  AvailabilityZone?: string | undefined;

  /**
   * The Availability Zone ID of the Capacity Block extension.
   *
   * @public
   */
  AvailabilityZoneId?: string | undefined;

  /**
   * The ID of the Capacity Block extension offering.
   *
   * @public
   */
  CapacityBlockExtensionOfferingId?: string | undefined;

  /**
   * The duration of the Capacity Block extension in hours.
   *
   * @public
   */
  CapacityBlockExtensionDurationHours?: number | undefined;

  /**
   * The status of the Capacity Block extension. A Capacity Block extension can have one of the following statuses:
   *
   * - `payment-pending` - The Capacity Block extension payment is processing. If your payment can't be processed within 12 hours, the
   *   Capacity Block extension is failed.
   * - `payment-failed` - Payment for the Capacity Block extension request was not successful.
   * - `payment-succeeded` - Payment for the Capacity Block extension request was successful. You receive an invoice that reflects the
   *   one-time upfront payment. In the invoice, you can associate the paid amount with the Capacity Block reservation ID.
   *
   * @public
   */
  CapacityBlockExtensionStatus?: CapacityBlockExtensionStatus | undefined;

  /**
   * The date when the Capacity Block extension was purchased.
   *
   * @public
   */
  CapacityBlockExtensionPurchaseDate?: Date | undefined;

  /**
   * The start date of the Capacity Block extension.
   *
   * @public
   */
  CapacityBlockExtensionStartDate?: Date | undefined;

  /**
   * The end date of the Capacity Block extension.
   *
   * @public
   */
  CapacityBlockExtensionEndDate?: Date | undefined;

  /**
   * The total price to be paid up front.
   *
   * @public
   */
  UpfrontFee?: string | undefined;

  /**
   * The currency of the payment for the Capacity Block extension.
   *
   * @public
   */
  CurrencyCode?: string | undefined;

  /**
   * The type of zone where the Capacity Block extension is located.
   *
   * @public
   */
  ZoneType?: string | undefined;
}

/**
 * @public
 */
export interface DescribeCapacityBlockExtensionHistoryResult {
  /**
   * Describes one or more of your Capacity Block extensions. The results describe only the Capacity Block extensions in the Amazon Web
   * Services Region that you're currently using.
   *
   * @public
   */
  CapacityBlockExtensions?: CapacityBlockExtension[] | undefined;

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
export interface DescribeCapacityBlockExtensionOfferingsRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The duration of the Capacity Block extension offering in hours.
   *
   * @public
   */
  CapacityBlockExtensionDurationHours: number | undefined;

  /**
   * The ID of the Capacity reservation to be extended.
   *
   * @public
   */
  CapacityReservationId: string | undefined;

  /**
   * The token to use to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of items to return for this request. To get the next page of items, make another request with the token returned in
   * the output. For more information, see
   * [Pagination](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Query-Requests.html#api-pagination).
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * The recommended Capacity Block extension that fits your search requirements.
 *
 * @public
 */
export interface CapacityBlockExtensionOffering {
  /**
   * The ID of the Capacity Block extension offering.
   *
   * @public
   */
  CapacityBlockExtensionOfferingId?: string | undefined;

  /**
   * The instance type of the Capacity Block that will be extended.
   *
   * @public
   */
  InstanceType?: string | undefined;

  /**
   * The number of instances in the Capacity Block extension offering.
   *
   * @public
   */
  InstanceCount?: number | undefined;

  /**
   * The Availability Zone of the Capacity Block that will be extended.
   *
   * @public
   */
  AvailabilityZone?: string | undefined;

  /**
   * The Availability Zone ID of the Capacity Block that will be extended.
   *
   * @public
   */
  AvailabilityZoneId?: string | undefined;

  /**
   * The start date of the Capacity Block that will be extended.
   *
   * @public
   */
  StartDate?: Date | undefined;

  /**
   * The date and time at which the Capacity Block extension will start. This date is also the same as the end date of the Capacity Block
   * that will be extended.
   *
   * @public
   */
  CapacityBlockExtensionStartDate?: Date | undefined;

  /**
   * The date and time at which the Capacity Block extension expires. When a Capacity Block expires, the reserved capacity is released and
   * you can no longer launch instances into it. The Capacity Block's state changes to `expired` when it reaches its end date
   *
   * @public
   */
  CapacityBlockExtensionEndDate?: Date | undefined;

  /**
   * The amount of time of the Capacity Block extension offering in hours.
   *
   * @public
   */
  CapacityBlockExtensionDurationHours?: number | undefined;

  /**
   * The total price of the Capacity Block extension offering, to be paid up front.
   *
   * @public
   */
  UpfrontFee?: string | undefined;

  /**
   * The currency of the payment for the Capacity Block extension offering.
   *
   * @public
   */
  CurrencyCode?: string | undefined;

  /**
   * Indicates the tenancy of the Capacity Block extension offering. A Capacity Block can have one of the following tenancy settings:
   *
   * - `default` - The Capacity Block is created on hardware that is shared with other Amazon Web Services accounts.
   * - `dedicated` - The Capacity Block is created on single-tenant hardware that is dedicated to a single Amazon Web Services account.
   *
   * @public
   */
  Tenancy?: CapacityReservationTenancy | undefined;

  /**
   * The type of zone where the Capacity Block extension offering is available.
   *
   * @public
   */
  ZoneType?: string | undefined;
}

/**
 * @public
 */
export interface DescribeCapacityBlockExtensionOfferingsResult {
  /**
   * The recommended Capacity Block extension offerings for the dates specified.
   *
   * @public
   */
  CapacityBlockExtensionOfferings?: CapacityBlockExtensionOffering[] | undefined;

  /**
   * The token to use to retrieve the next page of results. This value is `null` when there are no more results to return.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Instance type preference for a Capacity Block search. Specifies one or more instance types to evaluate when searching for available
 * Capacity Blocks.
 *
 * @public
 */
export interface CapacityBlockInstanceTypePreference {
  /**
   * The instance type to consider in the Capacity Block search.
   *
   * @public
   */
  InstanceType?: string | undefined;
}

/**
 * @public
 */
export interface DescribeCapacityBlockOfferingsRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The type of instance for which the Capacity Block offering reserves capacity.
   *
   * @public
   */
  InstanceType?: string | undefined;

  /**
   * The number of instances for which to reserve capacity. Each Capacity Block can have up to 64 instances, and you can have up to 256
   * instances across Capacity Blocks.
   *
   * @public
   */
  InstanceCount?: number | undefined;

  /**
   * The earliest start date for the Capacity Block offering.
   *
   * @public
   */
  StartDateRange?: Date | undefined;

  /**
   * The latest end date for the Capacity Block offering.
   *
   * @public
   */
  EndDateRange?: Date | undefined;

  /**
   * The reservation duration for the Capacity Block, in hours. You must specify the duration in 1-day increments up 14 days, and in 7-day
   * increments up to 182 days.
   *
   * @public
   */
  CapacityDurationHours: number | undefined;

  /**
   * The token to use to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of items to return for this request. To get the next page of items, make another request with the token returned in
   * the output. For more information, see
   * [Pagination](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Query-Requests.html#api-pagination).
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The EC2 UltraServer type of the Capacity Block offerings.
   *
   * @public
   */
  UltraserverType?: string | undefined;

  /**
   * The number of EC2 UltraServers in the offerings.
   *
   * @public
   */
  UltraserverCount?: number | undefined;

  /**
   * Include all Availability Zones and Local Zones, regardless of your opt-in status. If you do not use this parameter, the results include
   * available offerings from all Availability Zones in the Amazon Web Services Region and Local Zones you are opted into.
   *
   * @public
   */
  AllAvailabilityZones?: boolean | undefined;

  /**
   * List of instance type preferences for the Capacity Block offering search. Accepts one or more instance type names. Either this or the
   * legacy `InstanceType` parameter is required.
   *
   * @public
   */
  InstanceTypePreferences?: CapacityBlockInstanceTypePreference[] | undefined;
}

/**
 * Describes an individual segment within a Capacity Block offering. Each segment represents a distinct block of capacity with its own
 * Availability Zone, instance type, duration, pricing, and schedule.
 *
 * @public
 */
export interface CapacityBlockOfferingSegment {
  /**
   * The instance type of the Capacity Block offering segment.
   *
   * @public
   */
  InstanceType?: string | undefined;

  /**
   * The Availability Zone of the Capacity Block offering segment.
   *
   * @public
   */
  AvailabilityZone?: string | undefined;

  /**
   * The ID of the Availability Zone for the Capacity Block offering segment.
   *
   * @public
   */
  AvailabilityZoneId?: string | undefined;

  /**
   * The number of instances in the Capacity Block offering segment.
   *
   * @public
   */
  InstanceCount?: number | undefined;

  /**
   * The start date of the Capacity Block offering segment.
   *
   * @public
   */
  StartDate?: Date | undefined;

  /**
   * The end date of the Capacity Block offering segment.
   *
   * @public
   */
  EndDate?: Date | undefined;

  /**
   * The number of hours for the duration of the Capacity Block offering segment.
   *
   * @public
   */
  CapacityBlockDurationHours?: number | undefined;

  /**
   * The number of minutes for the duration of the Capacity Block offering segment.
   *
   * @public
   */
  CapacityBlockDurationMinutes?: number | undefined;

  /**
   * The total price to be paid up front for the Capacity Block offering segment.
   *
   * @public
   */
  UpfrontFee?: string | undefined;

  /**
   * The currency of the payment for the Capacity Block offering segment.
   *
   * @public
   */
  CurrencyCode?: string | undefined;

  /**
   * The type of zone where the Capacity Block offering segment is available.
   *
   * @public
   */
  ZoneType?: string | undefined;
}

/**
 * The recommended Capacity Block that fits your search requirements.
 *
 * @public
 */
export interface CapacityBlockOffering {
  /**
   * The ID of the Capacity Block offering.
   *
   * @public
   */
  CapacityBlockOfferingId?: string | undefined;

  /**
   * The instance type of the Capacity Block offering.
   *
   * @public
   */
  InstanceType?: string | undefined;

  /**
   * The Availability Zone of the Capacity Block offering.
   *
   * @public
   */
  AvailabilityZone?: string | undefined;

  /**
   * The number of instances in the Capacity Block offering.
   *
   * @public
   */
  InstanceCount?: number | undefined;

  /**
   * The start date of the Capacity Block offering.
   *
   * @public
   */
  StartDate?: Date | undefined;

  /**
   * The end date of the Capacity Block offering.
   *
   * @public
   */
  EndDate?: Date | undefined;

  /**
   * The number of hours (in addition to `capacityBlockDurationMinutes`) for the duration of the Capacity Block reservation. For example, if
   * a Capacity Block starts at **04:55** and ends at **11:30**, the hours field would be **6**.
   *
   * @public
   */
  CapacityBlockDurationHours?: number | undefined;

  /**
   * The total price to be paid up front.
   *
   * @public
   */
  UpfrontFee?: string | undefined;

  /**
   * The currency of the payment for the Capacity Block.
   *
   * @public
   */
  CurrencyCode?: string | undefined;

  /**
   * The tenancy of the Capacity Block.
   *
   * @public
   */
  Tenancy?: CapacityReservationTenancy | undefined;

  /**
   * The EC2 UltraServer type of the Capacity Block offering.
   *
   * @public
   */
  UltraserverType?: string | undefined;

  /**
   * The number of EC2 UltraServers in the offering.
   *
   * @public
   */
  UltraserverCount?: number | undefined;

  /**
   * The number of minutes (in addition to `capacityBlockDurationHours`) for the duration of the Capacity Block reservation. For example, if
   * a Capacity Block starts at **08:55** and ends at **11:30**, the minutes field would be **35**.
   *
   * @public
   */
  CapacityBlockDurationMinutes?: number | undefined;

  /**
   * The type of zone where the Capacity Block offering is available.
   *
   * @public
   */
  ZoneType?: string | undefined;

  /**
   * The individual segments that compose the Capacity Block offering. Each segment describes a distinct block of capacity with its own
   * Availability Zone, instance type, schedule, and pricing.
   *
   * @public
   */
  CapacityBlockOfferingSegments?: CapacityBlockOfferingSegment[] | undefined;
}

/**
 * @public
 */
export interface DescribeCapacityBlockOfferingsResult {
  /**
   * The recommended Capacity Block offering for the dates specified.
   *
   * @public
   */
  CapacityBlockOfferings?: CapacityBlockOffering[] | undefined;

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
export interface DescribeCapacityBlocksRequest {
  /**
   * The IDs of the Capacity Blocks.
   *
   * @public
   */
  CapacityBlockIds?: string[] | undefined;

  /**
   * The token to use to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of items to return for this request. To get the next page of items, make another request with the token returned in
   * the output. For more information, see
   * [Pagination](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Query-Requests.html#api-pagination).
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * One or more filters.
   *
   * - `capacity-block-id` - The ID of the Capacity Block.
   * - `ultraserver-type` - The Capacity Block type. The type can be `instances` or `ultraservers`.
   * - `availability-zone` - The Availability Zone of the Capacity Block.
   * - `start-date` - The date and time at which the Capacity Block was started.
   * - `end-date` - The date and time at which the Capacity Block expires. When a Capacity Block expires, all instances in the Capacity
   *   Block are terminated.
   * - `create-date` - The date and time at which the Capacity Block was created.
   * - `state` - The state of the Capacity Block (`active` | `expired` | `unavailable` | `cancelled` | `failed` | `scheduled` |
   *   `payment-pending` | `payment-failed`).
   * - `tags` - The tags assigned to the Capacity Block.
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
 * Reserve powerful GPU instances on a future date to support your short duration machine learning (ML) workloads. Instances that run
 * inside a Capacity Block are automatically placed close together inside [Amazon EC2
 * UltraClusters](http://aws.amazon.com/ec2/ultraclusters/), for low-latency, petabit-scale, non-blocking networking.
 *
 * You can also reserve Amazon EC2 UltraServers. UltraServers connect multiple EC2 instances using a low-latency, high-bandwidth
 * accelerator interconnect (NeuronLink). They are built to tackle very large-scale AI/ML workloads that require significant processing
 * power. For more information, see Amazon EC2 UltraServers.
 *
 * @public
 */
export interface CapacityBlock {
  /**
   * The ID of the Capacity Block.
   *
   * @public
   */
  CapacityBlockId?: string | undefined;

  /**
   * The EC2 UltraServer type of the Capacity Block.
   *
   * @public
   */
  UltraserverType?: string | undefined;

  /**
   * The Availability Zone of the Capacity Block.
   *
   * @public
   */
  AvailabilityZone?: string | undefined;

  /**
   * The Availability Zone ID of the Capacity Block.
   *
   * @public
   */
  AvailabilityZoneId?: string | undefined;

  /**
   * The ID of the Capacity Reservation.
   *
   * @public
   */
  CapacityReservationIds?: string[] | undefined;

  /**
   * The date and time at which the Capacity Block was started.
   *
   * @public
   */
  StartDate?: Date | undefined;

  /**
   * The date and time at which the Capacity Block expires. When a Capacity Block expires, all instances in the Capacity Block are
   * terminated.
   *
   * @public
   */
  EndDate?: Date | undefined;

  /**
   * The date and time at which the Capacity Block was created.
   *
   * @public
   */
  CreateDate?: Date | undefined;

  /**
   * The state of the Capacity Block.
   *
   * @public
   */
  State?: CapacityBlockResourceState | undefined;

  /**
   * The tags assigned to the Capacity Block.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface DescribeCapacityBlocksResult {
  /**
   * The Capacity Blocks.
   *
   * @public
   */
  CapacityBlocks?: CapacityBlock[] | undefined;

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
export interface DescribeCapacityBlockStatusRequest {
  /**
   * The ID of the Capacity Block.
   *
   * @public
   */
  CapacityBlockIds?: string[] | undefined;

  /**
   * The token to use to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of items to return for this request. To get the next page of items, make another request with the token returned in
   * the output. For more information, see
   * [Pagination](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Query-Requests.html#api-pagination).
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * One or more filters.
   *
   * - `interconnect-status` - The status of the interconnect for the Capacity Block (`ok` | `impaired` | `insufficient-data`).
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
 * Describes the availability of capacity for a Capacity Reservation.
 *
 * @public
 */
export interface CapacityReservationStatus {
  /**
   * The ID of the Capacity Reservation.
   *
   * @public
   */
  CapacityReservationId?: string | undefined;

  /**
   * The combined amount of `Available` and `Unavailable` capacity in the Capacity Reservation.
   *
   * @public
   */
  TotalCapacity?: number | undefined;

  /**
   * The remaining capacity. Indicates the amount of resources that can be launched into the Capacity Reservation.
   *
   * @public
   */
  TotalAvailableCapacity?: number | undefined;

  /**
   * The used capacity. Indicates that the capacity is in use by resources that are running in the Capacity Reservation.
   *
   * @public
   */
  TotalUnavailableCapacity?: number | undefined;
}

/**
 * Describes the availability of capacity for a Capacity Block.
 *
 * @public
 */
export interface CapacityBlockStatus {
  /**
   * The ID of the Capacity Block.
   *
   * @public
   */
  CapacityBlockId?: string | undefined;

  /**
   * The status of the high-bandwidth accelerator interconnect. Possible states include:
   *
   * - `ok` the accelerator interconnect is healthy.
   * - `impaired` - accelerator interconnect communication is impaired.
   * - `insufficient-data` - insufficient data to determine accelerator interconnect status.
   *
   * @public
   */
  InterconnectStatus?: CapacityBlockInterconnectStatus | undefined;

  /**
   * The combined amount of `Available` and `Unavailable` capacity in the Capacity Block.
   *
   * @public
   */
  TotalCapacity?: number | undefined;

  /**
   * The remaining capacity. Indicates the number of resources that can be launched into the Capacity Block.
   *
   * @public
   */
  TotalAvailableCapacity?: number | undefined;

  /**
   * The unavailable capacity. Indicates the instance capacity that is unavailable for use due to a system status check failure.
   *
   * @public
   */
  TotalUnavailableCapacity?: number | undefined;

  /**
   * The availability of capacity for the Capacity Block reservations.
   *
   * @public
   */
  CapacityReservationStatuses?: CapacityReservationStatus[] | undefined;
}

/**
 * @public
 */
export interface DescribeCapacityBlockStatusResult {
  /**
   * The availability of capacity for a Capacity Block.
   *
   * @public
   */
  CapacityBlockStatuses?: CapacityBlockStatus[] | undefined;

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
export interface DescribeCapacityManagerDataExportsRequest {
  /**
   * The IDs of the data export configurations to describe. If not specified, all export configurations are returned.
   *
   * @public
   */
  CapacityManagerDataExportIds?: string[] | undefined;

  /**
   * The maximum number of results to return in a single call. If not specified, up to 1000 results are returned.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The token for the next page of results. Use this value in a subsequent call to retrieve additional results.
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

  /**
   * One or more filters to narrow the results. Supported filters include export status, creation date, and S3 bucket name.
   *
   * @public
   */
  Filters?: Filter[] | undefined;
}

/**
 * Contains information about a Capacity Manager data export configuration, including export settings, delivery status, and recent export
 * activity.
 *
 * @public
 */
export interface CapacityManagerDataExportResponse {
  /**
   * The unique identifier for the data export configuration.
   *
   * @public
   */
  CapacityManagerDataExportId?: string | undefined;

  /**
   * The name of the S3 bucket where export files are delivered.
   *
   * @public
   */
  S3BucketName?: string | undefined;

  /**
   * The S3 key prefix used for organizing export files within the bucket.
   *
   * @public
   */
  S3BucketPrefix?: string | undefined;

  /**
   * The frequency at which data exports are generated.
   *
   * @public
   */
  Schedule?: Schedule | undefined;

  /**
   * The file format of the exported data.
   *
   * @public
   */
  OutputFormat?: OutputFormat | undefined;

  /**
   * The timestamp when the data export configuration was created.
   *
   * @public
   */
  CreateTime?: Date | undefined;

  /**
   * The status of the most recent export delivery.
   *
   * @public
   */
  LatestDeliveryStatus?: CapacityManagerDataExportStatus | undefined;

  /**
   * A message describing the status of the most recent export delivery, including any error details if the delivery failed.
   *
   * @public
   */
  LatestDeliveryStatusMessage?: string | undefined;

  /**
   * The S3 URI of the most recently delivered export file.
   *
   * @public
   */
  LatestDeliveryS3LocationUri?: string | undefined;

  /**
   * The timestamp when the most recent export was delivered to S3.
   *
   * @public
   */
  LatestDeliveryTime?: Date | undefined;

  /**
   * The tags associated with the data export configuration.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface DescribeCapacityManagerDataExportsResult {
  /**
   * Information about the data export configurations, including export settings, delivery status, and recent activity.
   *
   * @public
   */
  CapacityManagerDataExports?: CapacityManagerDataExportResponse[] | undefined;

  /**
   * The token to use to retrieve the next page of results. This value is null when there are no more results to return.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface DescribeCapacityReservationBillingRequestsRequest {
  /**
   * The ID of the Capacity Reservation.
   *
   * @public
   */
  CapacityReservationIds?: string[] | undefined;

  /**
   * Specify one of the following:
   *
   * - `odcr-owner` - If you are the Capacity Reservation owner, specify this value to view requests that you have initiated. Not supported
   *   with the `requested-by` filter.
   * - `unused-reservation-billing-owner` - If you are the consumer account, specify this value to view requests that have been sent to you.
   *   Not supported with the `unused-reservation-billing-owner` filter.
   *
   * @public
   */
  Role: CallerRole | undefined;

  /**
   * The token to use to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of items to return for this request. To get the next page of items, make another request with the token returned in
   * the output. For more information, see
   * [Pagination](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Query-Requests.html#api-pagination).
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * One or more filters.
   *
   * - `status` - The state of the request (`pending` | `accepted` | `rejected` | `cancelled` | `revoked` | `expired`).
   * - `requested-by` - The account ID of the Capacity Reservation owner that initiated the request. Not supported if you specify
   *   `requested-by` for **Role**.
   * - `unused-reservation-billing-owner` - The ID of the consumer account to which the request was sent. Not supported if you specify
   *   `unused-reservation-billing-owner` for **Role**.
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
 * Information about a Capacity Reservation.
 *
 * @public
 */
export interface CapacityReservationInfo {
  /**
   * The instance type for the Capacity Reservation.
   *
   * @public
   */
  InstanceType?: string | undefined;

  /**
   * The Availability Zone for the Capacity Reservation.
   *
   * @public
   */
  AvailabilityZone?: string | undefined;

  /**
   * The tenancy of the Capacity Reservation.
   *
   * @public
   */
  Tenancy?: CapacityReservationTenancy | undefined;

  /**
   * The ID of the Availability Zone.
   *
   * @public
   */
  AvailabilityZoneId?: string | undefined;
}

/**
 * Information about a request to assign billing of the unused capacity of a Capacity Reservation.
 *
 * @public
 */
export interface CapacityReservationBillingRequest {
  /**
   * The ID of the Capacity Reservation.
   *
   * @public
   */
  CapacityReservationId?: string | undefined;

  /**
   * The ID of the Amazon Web Services account that initiated the request.
   *
   * @public
   */
  RequestedBy?: string | undefined;

  /**
   * The ID of the Amazon Web Services account to which the request was sent.
   *
   * @public
   */
  UnusedReservationBillingOwnerId?: string | undefined;

  /**
   * The date and time, in UTC time format, at which the request was initiated.
   *
   * @public
   */
  LastUpdateTime?: Date | undefined;

  /**
   * The status of the request. For more information, see [View billing assignment requests for a shared Amazon EC2 Capacity
   * Reservation](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/view-billing-transfers.html).
   *
   * @public
   */
  Status?: CapacityReservationBillingRequestStatus | undefined;

  /**
   * Information about the status.
   *
   * @public
   */
  StatusMessage?: string | undefined;

  /**
   * Information about the Capacity Reservation.
   *
   * @public
   */
  CapacityReservationInfo?: CapacityReservationInfo | undefined;
}

/**
 * @public
 */
export interface DescribeCapacityReservationBillingRequestsResult {
  /**
   * The token to use to retrieve the next page of results. This value is `null` when there are no more results to return.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * Information about the request.
   *
   * @public
   */
  CapacityReservationBillingRequests?: CapacityReservationBillingRequest[] | undefined;
}

/**
 * @public
 */
export interface DescribeCapacityReservationCancellationQuotesRequest {
  /**
   * The IDs of the cancellation quotes to describe.
   *
   * @public
   */
  CapacityReservationCancellationQuoteIds?: string[] | undefined;

  /**
   * The maximum number of items to return for this request. To get the next page of items, make another request with the token returned in
   * the output. For more information, see
   * [Pagination](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Query-Requests.html#api-pagination).
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The token to use to retrieve the next page of results.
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

  /**
   * One or more filters. Filter names and values are case-sensitive.
   *
   * @public
   */
  Filters?: Filter[] | undefined;
}

/**
 * @public
 */
export interface DescribeCapacityReservationCancellationQuotesResult {
  /**
   * Information about the Capacity Reservation cancellation quotes.
   *
   * @public
   */
  CapacityReservationCancellationQuotes?: CapacityReservationCancellationQuote[] | undefined;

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
export interface DescribeCapacityReservationDateChangeQuotesRequest {
  /**
   * The IDs of the date change quotes to describe.
   *
   * @public
   */
  CapacityReservationModificationQuoteIds?: string[] | undefined;

  /**
   * The maximum number of items to return for this request. To get the next page of items, make another request with the token returned in
   * the output. For more information, see
   * [Pagination](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Query-Requests.html#api-pagination).
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The token to use to retrieve the next page of results.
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

  /**
   * One or more filters. Filter names and values are case-sensitive.
   *
   * @public
   */
  Filters?: Filter[] | undefined;
}

/**
 * @public
 */
export interface DescribeCapacityReservationDateChangeQuotesResult {
  /**
   * Information about the Capacity Reservation date change quotes.
   *
   * @public
   */
  CapacityReservationModificationQuotes?: CapacityReservationModificationQuote[] | undefined;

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
export interface DescribeCapacityReservationFleetsRequest {
  /**
   * The IDs of the Capacity Reservation Fleets to describe.
   *
   * @public
   */
  CapacityReservationFleetIds?: string[] | undefined;

  /**
   * The token to use to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of items to return for this request. To get the next page of items, make another request with the token returned in
   * the output. For more information, see
   * [Pagination](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Query-Requests.html#api-pagination).
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * One or more filters.
   *
   * - `state` - The state of the Fleet (`submitted` | `modifying` | `active` | `partially_fulfilled` | `expiring` | `expired` |
   *   `cancelling` | `cancelled` | `failed`).
   * - `instance-match-criteria` - The instance matching criteria for the Fleet. Only `open` is supported.
   * - `tenancy` - The tenancy of the Fleet (`default` | `dedicated`).
   * - `allocation-strategy` - The allocation strategy used by the Fleet. Only `prioritized` is supported.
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
 * Information about a Capacity Reservation Fleet.
 *
 * @public
 */
export interface CapacityReservationFleet {
  /**
   * The ID of the Capacity Reservation Fleet.
   *
   * @public
   */
  CapacityReservationFleetId?: string | undefined;

  /**
   * The ARN of the Capacity Reservation Fleet.
   *
   * @public
   */
  CapacityReservationFleetArn?: string | undefined;

  /**
   * The state of the Capacity Reservation Fleet. Possible states include:
   *
   * - `submitted` - The Capacity Reservation Fleet request has been submitted and Amazon Elastic Compute Cloud is preparing to create the
   *   Capacity Reservations.
   * - `modifying` - The Capacity Reservation Fleet is being modified. The Fleet remains in this state until the modification is complete.
   * - `active` - The Capacity Reservation Fleet has fulfilled its total target capacity and it is attempting to maintain this capacity. The
   *   Fleet remains in this state until it is modified or deleted.
   * - `partially_fulfilled` - The Capacity Reservation Fleet has partially fulfilled its total target capacity. There is insufficient
   *   Amazon EC2 to fulfill the total target capacity. The Fleet is attempting to asynchronously fulfill its total target capacity.
   * - `expiring` - The Capacity Reservation Fleet has reach its end date and it is in the process of expiring. One or more of its Capacity
   *   reservations might still be active.
   * - `expired` - The Capacity Reservation Fleet has reach its end date. The Fleet and its Capacity Reservations are expired. The Fleet
   *   can't create new Capacity Reservations.
   * - `cancelling` - The Capacity Reservation Fleet is in the process of being cancelled. One or more of its Capacity reservations might
   *   still be active.
   * - `cancelled` - The Capacity Reservation Fleet has been manually cancelled. The Fleet and its Capacity Reservations are cancelled and
   *   the Fleet can't create new Capacity Reservations.
   * - `failed` - The Capacity Reservation Fleet failed to reserve capacity for the specified instance types.
   *
   * @public
   */
  State?: CapacityReservationFleetState | undefined;

  /**
   * The total number of capacity units for which the Capacity Reservation Fleet reserves capacity. For more information, see [Total target
   * capacity](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/crfleet-concepts.html#target-capacity) in the *Amazon EC2 User Guide*.
   *
   * @public
   */
  TotalTargetCapacity?: number | undefined;

  /**
   * The capacity units that have been fulfilled.
   *
   * @public
   */
  TotalFulfilledCapacity?: number | undefined;

  /**
   * The tenancy of the Capacity Reservation Fleet. Tenancies include:
   *
   * - `default` - The Capacity Reservation Fleet is created on hardware that is shared with other Amazon Web Services accounts.
   * - `dedicated` - The Capacity Reservation Fleet is created on single-tenant hardware that is dedicated to a single Amazon Web Services
   *   account.
   *
   * @public
   */
  Tenancy?: FleetCapacityReservationTenancy | undefined;

  /**
   * The date and time at which the Capacity Reservation Fleet expires.
   *
   * @public
   */
  EndDate?: Date | undefined;

  /**
   * The date and time at which the Capacity Reservation Fleet was created.
   *
   * @public
   */
  CreateTime?: Date | undefined;

  /**
   * Indicates the type of instance launches that the Capacity Reservation Fleet accepts. All Capacity Reservations in the Fleet inherit
   * this instance matching criteria.
   *
   * Currently, Capacity Reservation Fleets support `open` instance matching criteria only. This means that instances that have matching
   * attributes (instance type, platform, and Availability Zone) run in the Capacity Reservations automatically. Instances do not need to
   * explicitly target a Capacity Reservation Fleet to use its reserved capacity.
   *
   * @public
   */
  InstanceMatchCriteria?: FleetInstanceMatchCriteria | undefined;

  /**
   * The strategy used by the Capacity Reservation Fleet to determine which of the specified instance types to use. For more information,
   * see For more information, see [Allocation
   * strategy](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/crfleet-concepts.html#allocation-strategy) in the *Amazon EC2 User
   * Guide*.
   *
   * @public
   */
  AllocationStrategy?: string | undefined;

  /**
   * Information about the instance types for which to reserve the capacity.
   *
   * @public
   */
  InstanceTypeSpecifications?: FleetCapacityReservation[] | undefined;

  /**
   * Reserved for internal use.
   *
   * @public
   */
  InstanceRequirements?: InstanceRequirementsRequest | undefined;

  /**
   * Reserved for internal use.
   *
   * @public
   */
  AvailabilityZone?: string | undefined;

  /**
   * Reserved for internal use.
   *
   * @public
   */
  AvailabilityZoneId?: string | undefined;

  /**
   * The tags assigned to the Capacity Reservation Fleet.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface DescribeCapacityReservationFleetsResult {
  /**
   * Information about the Capacity Reservation Fleets.
   *
   * @public
   */
  CapacityReservationFleets?: CapacityReservationFleet[] | undefined;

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
export interface DescribeCapacityReservationsRequest {
  /**
   * The ID of the Capacity Reservation.
   *
   * @public
   */
  CapacityReservationIds?: string[] | undefined;

  /**
   * The token to use to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of items to return for this request. To get the next page of items, make another request with the token returned in
   * the output. For more information, see
   * [Pagination](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Query-Requests.html#api-pagination).
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * One or more filters.
   *
   * - `instance-type` - The type of instance for which the Capacity Reservation reserves capacity.
   * - `owner-id` - The ID of the Amazon Web Services account that owns the Capacity Reservation.
   * - `instance-platform` - The type of operating system for which the Capacity Reservation reserves capacity.
   * - `availability-zone` - The Availability Zone of the Capacity Reservation.
   * - `tenancy` - Indicates the tenancy of the Capacity Reservation. A Capacity Reservation can have one of the following tenancy settings:
   *
   *   - `default` - The Capacity Reservation is created on hardware that is shared with other Amazon Web Services accounts.
   *   - `dedicated` - The Capacity Reservation is created on single-tenant hardware that is dedicated to a single Amazon Web Services
   *     account.
   * - `outpost-arn` - The Amazon Resource Name (ARN) of the Outpost on which the Capacity Reservation was created.
   * - `state` - The current state of the Capacity Reservation. A Capacity Reservation can be in one of the following states:
   *
   *   - `active`- The Capacity Reservation is active and the capacity is available for your use.
   *   - `expired` - The Capacity Reservation expired automatically at the date and time specified in your request. The reserved capacity is
   *     no longer available for your use.
   *   - `cancelled` - The Capacity Reservation was cancelled. The reserved capacity is no longer available for your use.
   *   - `pending` - The Capacity Reservation request was successful but the capacity provisioning is still pending.
   *   - `failed` - The Capacity Reservation request has failed. A request might fail due to invalid request parameters, capacity
   *     constraints, or instance limit constraints. Failed requests are retained for 60 minutes.
   * - `start-date` - The date and time at which the Capacity Reservation was started.
   * - `end-date` - The date and time at which the Capacity Reservation expires. When a Capacity Reservation expires, the reserved capacity
   *   is released and you can no longer launch instances into it. The Capacity Reservation's state changes to expired when it reaches its
   *   end date and time.
   * - `end-date-type` - Indicates the way in which the Capacity Reservation ends. A Capacity Reservation can have one of the following end
   *   types:
   *
   *   - `unlimited` - The Capacity Reservation remains active until you explicitly cancel it.
   *   - `limited` - The Capacity Reservation expires automatically at a specified date and time.
   * - `instance-match-criteria` - Indicates the type of instance launches that the Capacity Reservation accepts. The options include:
   *
   *   - `open` - The Capacity Reservation accepts all instances that have matching attributes (instance type, platform, and Availability
   *     Zone). Instances that have matching attributes launch into the Capacity Reservation automatically without specifying any additional
   *     parameters.
   *   - `targeted` - The Capacity Reservation only accepts instances that have matching attributes (instance type, platform, and
   *     Availability Zone), and explicitly target the Capacity Reservation. This ensures that only permitted instances can use the reserved
   *     capacity.
   * - `placement-group-arn` - The ARN of the cluster placement group in which the Capacity Reservation was created.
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
 * @public
 */
export interface DescribeCapacityReservationsResult {
  /**
   * The token to use to retrieve the next page of results. This value is `null` when there are no more results to return.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * Information about the Capacity Reservations.
   *
   * @public
   */
  CapacityReservations?: CapacityReservation[] | undefined;
}

/**
 * @public
 */
export interface DescribeCapacityReservationTopologyRequest {
  /**
   * Checks whether you have the required permissions for the operation, without actually making the request, and provides an error
   * response. If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The token returned from a previous paginated request. Pagination continues from the end of the items returned by the previous request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of items to return for this request. To get the next page of items, make another request with the token returned in
   * the output. For more information, see
   * [Pagination](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Query-Requests.html#api-pagination).
   *
   * You can't specify this parameter and the Capacity Reservation IDs parameter in the same request.
   *
   * Default: `10`
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The Capacity Reservation IDs.
   *
   * Default: Describes all your Capacity Reservations.
   *
   * Constraints: Maximum 10 explicitly specified Capacity Reservation IDs.
   *
   * @public
   */
  CapacityReservationIds?: string[] | undefined;

  /**
   * The filters.
   *
   * - `availability-zone` - The name of the Availability Zone (for example, `us-west-2a`) or Local Zone (for example, `us-west-2-lax-1b`)
   *   that the Capacity Reservation is in.
   * - `instance-type` - The instance type (for example, `p4d.24xlarge`) or instance family (for example, `p4d*`). You can use the `*`
   *   wildcard to match zero or more characters, or the `?` wildcard to match zero or one character.
   *
   * @public
   */
  Filters?: Filter[] | undefined;
}

/**
 * Information about the Capacity Reservation topology.
 *
 * @public
 */
export interface CapacityReservationTopology {
  /**
   * The ID of the Capacity Reservation.
   *
   * @public
   */
  CapacityReservationId?: string | undefined;

  /**
   * The ID of the Capacity Block. This parameter is only supported for UltraServer instances and identifies instances within the
   * UltraServer domain.
   *
   * @public
   */
  CapacityBlockId?: string | undefined;

  /**
   * The current state of the Capacity Reservation. For the list of possible states, see
   * [DescribeCapacityReservations](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeCapacityReservations.html).
   *
   * @public
   */
  State?: string | undefined;

  /**
   * The instance type.
   *
   * @public
   */
  InstanceType?: string | undefined;

  /**
   * The name of the placement group that the Capacity Reservation is in.
   *
   * @public
   */
  GroupName?: string | undefined;

  /**
   * The network nodes. The nodes are hashed based on your account. Capacity Reservations from different accounts running under the same
   * server will return a different hashed list of strings.
   *
   * The value is `null` or empty if:
   *
   * - The instance type is not supported.
   * - The Capacity Reservation is in a state other than `active` or `pending`.
   *
   * @public
   */
  NetworkNodes?: string[] | undefined;

  /**
   * The ID of the Availability Zone or Local Zone that the Capacity Reservation is in.
   *
   * @public
   */
  AvailabilityZoneId?: string | undefined;

  /**
   * The name of the Availability Zone or Local Zone that the Capacity Reservation is in.
   *
   * @public
   */
  AvailabilityZone?: string | undefined;
}

/**
 * @public
 */
export interface DescribeCapacityReservationTopologyResult {
  /**
   * The token to include in another request to get the next page of items. This value is `null` when there are no more items to return.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * Information about the topology of each Capacity Reservation.
   *
   * @public
   */
  CapacityReservations?: CapacityReservationTopology[] | undefined;
}

/**
 * @public
 */
export interface DescribeCarrierGatewaysRequest {
  /**
   * One or more carrier gateway IDs.
   *
   * @public
   */
  CarrierGatewayIds?: string[] | undefined;

  /**
   * One or more filters.
   *
   * - `carrier-gateway-id` - The ID of the carrier gateway.
   * - `state` - The state of the carrier gateway (`pending` | `failed` | `available` | `deleting` | `deleted`).
   * - `owner-id` - The Amazon Web Services account ID of the owner of the carrier gateway.
   * - `tag`:&lt;key&gt; - The key/value combination of a tag assigned to the resource. Use the tag key in the filter name and the tag value
   *   as the filter value. For example, to find all resources that have a tag with the key `Owner` and the value `TeamA`, specify
   *   `tag:Owner` for the filter name and `TeamA` for the filter value.
   * - `tag-key` - The key of a tag assigned to the resource. Use this filter to find all resources assigned a tag with a specific key,
   *   regardless of the tag value.
   * - `vpc-id` - The ID of the VPC associated with the carrier gateway.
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
export interface DescribeCarrierGatewaysResult {
  /**
   * Information about the carrier gateway.
   *
   * @public
   */
  CarrierGateways?: CarrierGateway[] | undefined;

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
export interface DescribeClassicLinkInstancesRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The instance IDs. Must be instances linked to a VPC through ClassicLink.
   *
   * @public
   */
  InstanceIds?: string[] | undefined;

  /**
   * The filters.
   *
   * - `group-id` - The ID of a VPC security group that's associated with the instance.
   * - `instance-id` - The ID of the instance.
   * - `tag` - The key/value combination of a tag assigned to the resource. Use the tag key in the filter name and the tag value as the
   *   filter value. For example, to find all resources that have a tag with the key `Owner` and the value `TeamA`, specify `tag:Owner` for
   *   the filter name and `TeamA` for the filter value.
   * - `tag-key` - The key of a tag assigned to the resource. Use this filter to find all resources assigned a tag with a specific key,
   *   regardless of the tag value.
   * - `vpc-id` - The ID of the VPC to which the instance is linked.
   *
   * @public
   */
  Filters?: Filter[] | undefined;

  /**
   * The token returned from a previous paginated request. Pagination continues from the end of the items returned by the previous request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of items to return for this request. To get the next page of items, make another request with the token returned in
   * the output. For more information, see
   * [Pagination](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Query-Requests.html#api-pagination).
   *
   * Constraint: If the value is greater than 1000, we return only 1000 items.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * > **Note:** Deprecated.
 *
 * Describes a linked EC2-Classic instance.
 *
 * @public
 */
export interface ClassicLinkInstance {
  /**
   * The security groups.
   *
   * @public
   */
  Groups?: GroupIdentifier[] | undefined;

  /**
   * The ID of the instance.
   *
   * @public
   */
  InstanceId?: string | undefined;

  /**
   * Any tags assigned to the instance.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * The ID of the VPC.
   *
   * @public
   */
  VpcId?: string | undefined;
}

/**
 * @public
 */
export interface DescribeClassicLinkInstancesResult {
  /**
   * Information about one or more linked EC2-Classic instances.
   *
   * @public
   */
  Instances?: ClassicLinkInstance[] | undefined;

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
export interface DescribeClientVpnAuthorizationRulesRequest {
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

  /**
   * The token to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * One or more filters. Filter names and values are case-sensitive.
   *
   * - `description` - The description of the authorization rule.
   * - `destination-cidr` - The CIDR of the network to which the authorization rule applies.
   * - `group-id` - The ID of the Active Directory group to which the authorization rule grants access.
   *
   * @public
   */
  Filters?: Filter[] | undefined;

  /**
   * The maximum number of results to return for the request in a single page. The remaining results can be seen by sending another request
   * with the nextToken value.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * Information about an authorization rule.
 *
 * @public
 */
export interface AuthorizationRule {
  /**
   * The ID of the Client VPN endpoint with which the authorization rule is associated.
   *
   * @public
   */
  ClientVpnEndpointId?: string | undefined;

  /**
   * A brief description of the authorization rule.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The ID of the Active Directory group to which the authorization rule grants access.
   *
   * @public
   */
  GroupId?: string | undefined;

  /**
   * Indicates whether the authorization rule grants access to all clients.
   *
   * @public
   */
  AccessAll?: boolean | undefined;

  /**
   * The IPv4 address range, in CIDR notation, of the network to which the authorization rule applies.
   *
   * @public
   */
  DestinationCidr?: string | undefined;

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
export interface DescribeClientVpnAuthorizationRulesResult {
  /**
   * Information about the authorization rules.
   *
   * @public
   */
  AuthorizationRules?: AuthorizationRule[] | undefined;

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
export interface DescribeClientVpnConnectionsRequest {
  /**
   * The ID of the Client VPN endpoint.
   *
   * @public
   */
  ClientVpnEndpointId: string | undefined;

  /**
   * One or more filters. Filter names and values are case-sensitive.
   *
   * - `connection-id` - The ID of the connection.
   * - `username` - For Active Directory client authentication, the user name of the client who established the client connection.
   *
   * @public
   */
  Filters?: Filter[] | undefined;

  /**
   * The token to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to return for the request in a single page. The remaining results can be seen by sending another request
   * with the nextToken value.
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
 * Describes the status of a client connection.
 *
 * @public
 */
export interface ClientVpnConnectionStatus {
  /**
   * The state of the client connection.
   *
   * @public
   */
  Code?: ClientVpnConnectionStatusCode | undefined;

  /**
   * A message about the status of the client connection, if applicable.
   *
   * @public
   */
  Message?: string | undefined;
}

/**
 * Describes a client connection.
 *
 * @public
 */
export interface ClientVpnConnection {
  /**
   * The ID of the Client VPN endpoint to which the client is connected.
   *
   * @public
   */
  ClientVpnEndpointId?: string | undefined;

  /**
   * The current date and time.
   *
   * @public
   */
  Timestamp?: string | undefined;

  /**
   * The ID of the client connection.
   *
   * @public
   */
  ConnectionId?: string | undefined;

  /**
   * The username of the client who established the client connection. This information is only provided if Active Directory client
   * authentication is used.
   *
   * @public
   */
  Username?: string | undefined;

  /**
   * The date and time the client connection was established.
   *
   * @public
   */
  ConnectionEstablishedTime?: string | undefined;

  /**
   * The number of bytes sent by the client.
   *
   * @public
   */
  IngressBytes?: string | undefined;

  /**
   * The number of bytes received by the client.
   *
   * @public
   */
  EgressBytes?: string | undefined;

  /**
   * The number of packets sent by the client.
   *
   * @public
   */
  IngressPackets?: string | undefined;

  /**
   * The number of packets received by the client.
   *
   * @public
   */
  EgressPackets?: string | undefined;

  /**
   * The IP address of the client.
   *
   * @public
   */
  ClientIp?: string | undefined;

  /**
   * The IPv6 address assigned to the client connection when using a dual-stack Client VPN endpoint. This field is only populated when the
   * endpoint is configured for dual-stack addressing, and the client is using IPv6 for connectivity.
   *
   * @public
   */
  ClientIpv6Address?: string | undefined;

  /**
   * The common name associated with the client. This is either the name of the client certificate, or the Active Directory user name.
   *
   * @public
   */
  CommonName?: string | undefined;

  /**
   * The current state of the client connection.
   *
   * @public
   */
  Status?: ClientVpnConnectionStatus | undefined;

  /**
   * The date and time the client connection was terminated.
   *
   * @public
   */
  ConnectionEndTime?: string | undefined;

  /**
   * The statuses returned by the client connect handler for posture compliance, if applicable.
   *
   * @public
   */
  PostureComplianceStatuses?: string[] | undefined;

  /**
   * The date and time the authorization policy was last evaluated for the client connection, if applicable.
   *
   * @public
   */
  AuthorizationPolicyLastEvaluatedTime?: string | undefined;
}

/**
 * @public
 */
export interface DescribeClientVpnConnectionsResult {
  /**
   * Information about the active and terminated client connections.
   *
   * @public
   */
  Connections?: ClientVpnConnection[] | undefined;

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
export interface DescribeClientVpnEndpointsRequest {
  /**
   * The ID of the Client VPN endpoint.
   *
   * @public
   */
  ClientVpnEndpointIds?: string[] | undefined;

  /**
   * The maximum number of results to return for the request in a single page. The remaining results can be seen by sending another request
   * with the nextToken value.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The token to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * One or more filters. Filter names and values are case-sensitive.
   *
   * - `endpoint-id` - The ID of the Client VPN endpoint.
   * - `transport-protocol` - The transport protocol (`tcp` | `udp`).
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
 * Describes a target network that is associated with a Client VPN endpoint. A target network is a subnet in a VPC.
 *
 * @public
 */
export interface AssociatedTargetNetwork {
  /**
   * The ID of the subnet.
   *
   * @public
   */
  NetworkId?: string | undefined;

  /**
   * The target network type.
   *
   * @public
   */
  NetworkType?: AssociatedNetworkType | undefined;
}

/**
 * Describes an Active Directory.
 *
 * @public
 */
export interface DirectoryServiceAuthentication {
  /**
   * The ID of the Active Directory used for authentication.
   *
   * @public
   */
  DirectoryId?: string | undefined;
}

/**
 * Describes the IAM SAML identity providers used for federated authentication.
 *
 * @public
 */
export interface FederatedAuthentication {
  /**
   * The Amazon Resource Name (ARN) of the IAM SAML identity provider.
   *
   * @public
   */
  SamlProviderArn?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the IAM SAML identity provider for the self-service portal.
   *
   * @public
   */
  SelfServiceSamlProviderArn?: string | undefined;
}

/**
 * Information about the client certificate used for authentication.
 *
 * @public
 */
export interface CertificateAuthentication {
  /**
   * The ARN of the client certificate.
   *
   * @public
   */
  ClientRootCertificateChain?: string | undefined;
}

/**
 * Describes the authentication methods used by a Client VPN endpoint. For more information, see
 * [Authentication](https://docs.aws.amazon.com/vpn/latest/clientvpn-admin/client-authentication.html) in the *Client VPN Administrator
 * Guide*.
 *
 * @public
 */
export interface ClientVpnAuthentication {
  /**
   * The authentication type used.
   *
   * @public
   */
  Type?: ClientVpnAuthenticationType | undefined;

  /**
   * Information about the Active Directory, if applicable.
   *
   * @public
   */
  ActiveDirectory?: DirectoryServiceAuthentication | undefined;

  /**
   * Information about the authentication certificates, if applicable.
   *
   * @public
   */
  MutualAuthentication?: CertificateAuthentication | undefined;

  /**
   * Information about the IAM SAML identity provider, if applicable.
   *
   * @public
   */
  FederatedAuthentication?: FederatedAuthentication | undefined;
}

/**
 * Describes the status of the Client VPN endpoint attribute.
 *
 * @public
 */
export interface ClientVpnEndpointAttributeStatus {
  /**
   * The status code.
   *
   * @public
   */
  Code?: ClientVpnEndpointAttributeStatusCode | undefined;

  /**
   * The status message.
   *
   * @public
   */
  Message?: string | undefined;
}

/**
 * The options for managing connection authorization for new client connections.
 *
 * @public
 */
export interface ClientConnectResponseOptions {
  /**
   * Indicates whether client connect options are enabled.
   *
   * @public
   */
  Enabled?: boolean | undefined;

  /**
   * The Amazon Resource Name (ARN) of the Lambda function used for connection authorization.
   *
   * @public
   */
  LambdaFunctionArn?: string | undefined;

  /**
   * The status of any updates to the client connect options.
   *
   * @public
   */
  Status?: ClientVpnEndpointAttributeStatus | undefined;
}

/**
 * Current state of options for customizable text banner that will be displayed on Amazon Web Services provided clients when a VPN session
 * is established.
 *
 * @public
 */
export interface ClientLoginBannerResponseOptions {
  /**
   * Current state of text banner feature.
   *
   * Valid values: `true | false`
   *
   * @public
   */
  Enabled?: boolean | undefined;

  /**
   * Customizable text that will be displayed in a banner on Amazon Web Services provided clients when a VPN session is established. UTF-8
   * encoded characters only. Maximum of 1400 characters.
   *
   * @public
   */
  BannerText?: string | undefined;
}

/**
 * The current status of Client Route Enforcement.
 *
 * @public
 */
export interface ClientRouteEnforcementResponseOptions {
  /**
   * Status of the client route enforcement feature, indicating whether Client Route Enforcement is `true` (enabled) or `false` (disabled).
   *
   * Valid values: `true | false`
   *
   * Default value: `false`
   *
   * @public
   */
  Enforced?: boolean | undefined;
}

/**
 * Information about the client connection logging options for a Client VPN endpoint.
 *
 * @public
 */
export interface ConnectionLogResponseOptions {
  /**
   * Indicates whether client connection logging is enabled for the Client VPN endpoint.
   *
   * @public
   */
  Enabled?: boolean | undefined;

  /**
   * The name of the Amazon CloudWatch Logs log group to which connection logging data is published.
   *
   * @public
   */
  CloudwatchLogGroup?: string | undefined;

  /**
   * The name of the Amazon CloudWatch Logs log stream to which connection logging data is published.
   *
   * @public
   */
  CloudwatchLogStream?: string | undefined;

  /**
   * Specifies whether the authorization policy evaluation context is included in the connection logs for the Client VPN endpoint.
   *
   * @public
   */
  IncludeAuthorizationPolicyContext?: boolean | undefined;
}

/**
 * Information about a device trust provider configured for a Client VPN endpoint.
 *
 * @public
 */
export interface ClientVpnTrustProvider {
  /**
   * The type of the device trust provider. Possible values include:
   *
   * - `crowdstrike` - CrowdStrike device trust provider.
   * - `jamf` - Jamf device trust provider.
   * - `jumpcloud` - JumpCloud device trust provider.
   *
   * @public
   */
  TrustProviderType?: ClientVpnDeviceTrustProviderType | undefined;

  /**
   * The tenant ID associated with your device trust provider account.
   *
   * @public
   */
  TenantId?: string | undefined;

  /**
   * The URL of the public signing key that is used to verify the identity token issued by the device trust provider.
   *
   * @public
   */
  PublicSigningKeyUrl?: string | undefined;
}

/**
 * Information about the device posture options for a Client VPN endpoint.
 *
 * @public
 */
export interface DevicePostureResponseOptions {
  /**
   * The device trust providers configured for the Client VPN endpoint.
   *
   * @public
   */
  TrustProviders?: ClientVpnTrustProvider[] | undefined;
}

/**
 * Describes the Transit Gateway configuration for a Client VPN endpoint.
 *
 * @public
 */
export interface TransitGatewayConfigurationDescribeEndpointStructure {
  /**
   * The ID of the Transit Gateway.
   *
   * @public
   */
  TransitGatewayId?: string | undefined;

  /**
   * The ID of the Transit Gateway attachment.
   *
   * @public
   */
  TransitGatewayAttachmentId?: string | undefined;

  /**
   * The Availability Zone names for the Transit Gateway association.
   *
   * @public
   */
  AvailabilityZones?: string[] | undefined;

  /**
   * The Availability Zone IDs for the Transit Gateway association.
   *
   * @public
   */
  AvailabilityZoneIds?: string[] | undefined;
}

/**
 * Describes a Client VPN endpoint.
 *
 * @public
 */
export interface ClientVpnEndpoint {
  /**
   * The ID of the Client VPN endpoint.
   *
   * @public
   */
  ClientVpnEndpointId?: string | undefined;

  /**
   * A brief description of the endpoint.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The current state of the Client VPN endpoint.
   *
   * @public
   */
  Status?: ClientVpnEndpointStatus | undefined;

  /**
   * The date and time the Client VPN endpoint was created.
   *
   * @public
   */
  CreationTime?: string | undefined;

  /**
   * The date and time the Client VPN endpoint was deleted, if applicable.
   *
   * @public
   */
  DeletionTime?: string | undefined;

  /**
   * The DNS name to be used by clients when connecting to the Client VPN endpoint.
   *
   * @public
   */
  DnsName?: string | undefined;

  /**
   * The IPv4 address range, in CIDR notation, from which client IP addresses are assigned.
   *
   * @public
   */
  ClientCidrBlock?: string | undefined;

  /**
   * Information about the DNS servers to be used for DNS resolution.
   *
   * @public
   */
  DnsServers?: string[] | undefined;

  /**
   * Indicates whether split-tunnel is enabled in the Client VPN endpoint.
   *
   * For information about split-tunnel VPN endpoints, see [Split-Tunnel Client VPN
   * endpoint](https://docs.aws.amazon.com/vpn/latest/clientvpn-admin/split-tunnel-vpn.html) in the *Client VPN Administrator Guide*.
   *
   * @public
   */
  SplitTunnel?: boolean | undefined;

  /**
   * The protocol used by the VPN session.
   *
   * @public
   */
  VpnProtocol?: VpnProtocol | undefined;

  /**
   * The transport protocol used by the Client VPN endpoint.
   *
   * @public
   */
  TransportProtocol?: TransportProtocol | undefined;

  /**
   * The port number for the Client VPN endpoint.
   *
   * @public
   */
  VpnPort?: number | undefined;

  /**
   * Information about the associated target networks. A target network is a subnet in a VPC.
   *
   * @deprecated This property is deprecated. To view the target networks associated with a Client VPN endpoint, call DescribeClientVpnTargetNetworks and inspect the clientVpnTargetNetworks response element.
   * @public
   */
  AssociatedTargetNetworks?: AssociatedTargetNetwork[] | undefined;

  /**
   * The ARN of the server certificate.
   *
   * @public
   */
  ServerCertificateArn?: string | undefined;

  /**
   * Information about the authentication method used by the Client VPN endpoint.
   *
   * @public
   */
  AuthenticationOptions?: ClientVpnAuthentication[] | undefined;

  /**
   * Information about the client connection logging options for the Client VPN endpoint.
   *
   * @public
   */
  ConnectionLogOptions?: ConnectionLogResponseOptions | undefined;

  /**
   * Any tags assigned to the Client VPN endpoint.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * The IDs of the security groups for the target network.
   *
   * @public
   */
  SecurityGroupIds?: string[] | undefined;

  /**
   * The ID of the VPC.
   *
   * @public
   */
  VpcId?: string | undefined;

  /**
   * The URL of the self-service portal.
   *
   * @public
   */
  SelfServicePortalUrl?: string | undefined;

  /**
   * The options for managing connection authorization for new client connections.
   *
   * @public
   */
  ClientConnectOptions?: ClientConnectResponseOptions | undefined;

  /**
   * The maximum VPN session duration time in hours.
   *
   * Valid values: `8 | 10 | 12 | 24`
   *
   * Default value: `24`
   *
   * @public
   */
  SessionTimeoutHours?: number | undefined;

  /**
   * Options for enabling a customizable text banner that will be displayed on Amazon Web Services provided clients when a VPN session is
   * established.
   *
   * @public
   */
  ClientLoginBannerOptions?: ClientLoginBannerResponseOptions | undefined;

  /**
   * Client route enforcement is a feature of the Client VPN service that helps enforce administrator defined routes on devices connected
   * through the VPN. T his feature helps improve your security posture by ensuring that network traffic originating from a connected client
   * is not inadvertently sent outside the VPN tunnel.
   *
   * Client route enforcement works by monitoring the route table of a connected device for routing policy changes to the VPN connection. If
   * the feature detects any VPN routing policy modifications, it will automatically force an update to the route table, reverting it back
   * to the expected route configurations.
   *
   * @public
   */
  ClientRouteEnforcementOptions?: ClientRouteEnforcementResponseOptions | undefined;

  /**
   * Indicates whether the client VPN session is disconnected after the maximum `sessionTimeoutHours` is reached. If `true`, users are
   * prompted to reconnect client VPN. If `false`, client VPN attempts to reconnect automatically. The default value is `true`.
   *
   * @public
   */
  DisconnectOnSessionTimeout?: boolean | undefined;

  /**
   * The IP address type of the Client VPN endpoint. Possible values are `ipv4` for IPv4 addressing only, `ipv6` for IPv6 addressing only,
   * or `dual-stack`for both IPv4 and IPv6 addressing.
   *
   * @public
   */
  EndpointIpAddressType?: EndpointIpAddressType | undefined;

  /**
   * The IP address type of the Client VPN endpoint. Possible values are either `ipv4` for IPv4 addressing only, `ipv6` for IPv6 addressing
   * only, or `dual-stack` for both IPv4 and IPv6 addressing.
   *
   * @public
   */
  TrafficIpAddressType?: TrafficIpAddressType | undefined;

  /**
   * The Transit Gateway configuration for the Client VPN endpoint.
   *
   * @public
   */
  TransitGatewayConfiguration?: TransitGatewayConfigurationDescribeEndpointStructure | undefined;

  /**
   * The device trust providers configured for the Client VPN endpoint, if applicable.
   *
   * @public
   */
  DevicePostureOptions?: DevicePostureResponseOptions | undefined;
}

/**
 * @public
 */
export interface DescribeClientVpnEndpointsResult {
  /**
   * Information about the Client VPN endpoints.
   *
   * @public
   */
  ClientVpnEndpoints?: ClientVpnEndpoint[] | undefined;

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
export interface DescribeClientVpnRoutesRequest {
  /**
   * The ID of the Client VPN endpoint.
   *
   * @public
   */
  ClientVpnEndpointId: string | undefined;

  /**
   * One or more filters. Filter names and values are case-sensitive.
   *
   * - `destination-cidr` - The CIDR of the route destination.
   * - `origin` - How the route was associated with the Client VPN endpoint (`associate` | `add-route`).
   * - `target-subnet` - The ID of the subnet through which traffic is routed.
   *
   * @public
   */
  Filters?: Filter[] | undefined;

  /**
   * The maximum number of results to return for the request in a single page. The remaining results can be seen by sending another request
   * with the nextToken value.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The token to retrieve the next page of results.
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
 * Information about a Client VPN endpoint route.
 *
 * @public
 */
export interface ClientVpnRoute {
  /**
   * The ID of the Client VPN endpoint with which the route is associated.
   *
   * @public
   */
  ClientVpnEndpointId?: string | undefined;

  /**
   * The IPv4 address range, in CIDR notation, of the route destination.
   *
   * @public
   */
  DestinationCidr?: string | undefined;

  /**
   * The ID of the subnet through which traffic is routed.
   *
   * @public
   */
  TargetSubnet?: string | undefined;

  /**
   * The route type.
   *
   * @public
   */
  Type?: string | undefined;

  /**
   * Indicates how the route was associated with the Client VPN endpoint. `associate` indicates that the route was automatically added when
   * the target network was associated with the Client VPN endpoint. `add-route` indicates that the route was manually added using
   * the **CreateClientVpnRoute** action.
   *
   * @public
   */
  Origin?: string | undefined;

  /**
   * The current state of the route.
   *
   * @public
   */
  Status?: ClientVpnRouteStatus | undefined;

  /**
   * A brief description of the route.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The ID of the Transit Gateway attachment, if the route targets a Transit Gateway.
   *
   * @public
   */
  TransitGatewayAttachmentId?: string | undefined;
}

/**
 * @public
 */
export interface DescribeClientVpnRoutesResult {
  /**
   * Information about the Client VPN endpoint routes.
   *
   * @public
   */
  Routes?: ClientVpnRoute[] | undefined;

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
export interface DescribeClientVpnTargetNetworksRequest {
  /**
   * The ID of the Client VPN endpoint.
   *
   * @public
   */
  ClientVpnEndpointId: string | undefined;

  /**
   * The IDs of the target network associations.
   *
   * @public
   */
  AssociationIds?: string[] | undefined;

  /**
   * The maximum number of results to return for the request in a single page. The remaining results can be seen by sending another request
   * with the nextToken value.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The token to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * One or more filters. Filter names and values are case-sensitive.
   *
   * - `association-id` - The ID of the association.
   * - `target-network-id` - The ID of the subnet specified as the target network.
   * - `vpc-id` - The ID of the VPC in which the target network is located.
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
 * Describes a target network associated with a Client VPN endpoint.
 *
 * @public
 */
export interface TargetNetwork {
  /**
   * The ID of the association.
   *
   * @public
   */
  AssociationId?: string | undefined;

  /**
   * The ID of the VPC in which the target network (subnet) is located.
   *
   * @public
   */
  VpcId?: string | undefined;

  /**
   * The ID of the subnet specified as the target network.
   *
   * @public
   */
  TargetNetworkId?: string | undefined;

  /**
   * The ID of the Client VPN endpoint with which the target network is associated.
   *
   * @public
   */
  ClientVpnEndpointId?: string | undefined;

  /**
   * The current state of the target network association.
   *
   * @public
   */
  Status?: AssociationStatus | undefined;

  /**
   * The IDs of the security groups applied to the target network association.
   *
   * @public
   */
  SecurityGroups?: string[] | undefined;

  /**
   * The Availability Zone names for the target network association, if the Client VPN endpoint uses a Transit Gateway.
   *
   * @public
   */
  AvailabilityZones?: string[] | undefined;

  /**
   * The Availability Zone IDs for the target network association, if the Client VPN endpoint uses a Transit Gateway.
   *
   * @public
   */
  AvailabilityZoneIds?: string[] | undefined;
}

/**
 * @public
 */
export interface DescribeClientVpnTargetNetworksResult {
  /**
   * Information about the associated target networks.
   *
   * @public
   */
  ClientVpnTargetNetworks?: TargetNetwork[] | undefined;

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
export interface DescribeCoipPoolsRequest {
  /**
   * The IDs of the address pools.
   *
   * @public
   */
  PoolIds?: string[] | undefined;

  /**
   * One or more filters.
   *
   * - `coip-pool.local-gateway-route-table-id` - The ID of the local gateway route table.
   * - `coip-pool.pool-id` - The ID of the address pool.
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
export interface DescribeCoipPoolsResult {
  /**
   * Information about the address pools.
   *
   * @public
   */
  CoipPools?: CoipPool[] | undefined;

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
export interface DescribeConversionTasksRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The conversion task IDs.
   *
   * @public
   */
  ConversionTaskIds?: string[] | undefined;
}

/**
 * Describes a disk image.
 *
 * @public
 */
export interface DiskImageDescription {
  /**
   * The checksum computed for the disk image.
   *
   * @public
   */
  Checksum?: string | undefined;

  /**
   * The disk image format.
   *
   * @public
   */
  Format?: DiskImageFormat | undefined;

  /**
   * A presigned URL for the import manifest stored in Amazon S3. For information about creating a presigned URL for an Amazon S3 object,
   * read the "Query String Request Authentication Alternative" section of the [Authenticating REST
   * Requests](https://docs.aws.amazon.com/AmazonS3/latest/dev/RESTAuthentication.html) topic in the *Amazon Simple Storage Service
   * Developer Guide*.
   *
   * For information about the import manifest referenced by this API action, see [VM Import
   * Manifest](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/manifest.html).
   *
   * @public
   */
  ImportManifestUrl?: string | undefined;

  /**
   * The size of the disk image, in GiB.
   *
   * @public
   */
  Size?: number | undefined;
}

/**
 * Describes a disk image volume.
 *
 * @public
 */
export interface DiskImageVolumeDescription {
  /**
   * The volume identifier.
   *
   * @public
   */
  Id?: string | undefined;

  /**
   * The size of the volume, in GiB.
   *
   * @public
   */
  Size?: number | undefined;
}

/**
 * Describes an import volume task.
 *
 * @public
 */
export interface ImportInstanceVolumeDetailItem {
  /**
   * The Availability Zone where the resulting instance will reside.
   *
   * @public
   */
  AvailabilityZone?: string | undefined;

  /**
   * The ID of the Availability Zone where the resulting instance will reside.
   *
   * @public
   */
  AvailabilityZoneId?: string | undefined;

  /**
   * The number of bytes converted so far.
   *
   * @public
   */
  BytesConverted?: number | undefined;

  /**
   * A description of the task.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The image.
   *
   * @public
   */
  Image?: DiskImageDescription | undefined;

  /**
   * The status of the import of this particular disk image.
   *
   * @public
   */
  Status?: string | undefined;

  /**
   * The status information or errors related to the disk image.
   *
   * @public
   */
  StatusMessage?: string | undefined;

  /**
   * The volume.
   *
   * @public
   */
  Volume?: DiskImageVolumeDescription | undefined;
}

/**
 * Describes an import instance task.
 *
 * @public
 */
export interface ImportInstanceTaskDetails {
  /**
   * A description of the task.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The ID of the instance.
   *
   * @public
   */
  InstanceId?: string | undefined;

  /**
   * The instance operating system.
   *
   * @public
   */
  Platform?: PlatformValues | undefined;

  /**
   * The volumes.
   *
   * @public
   */
  Volumes?: ImportInstanceVolumeDetailItem[] | undefined;
}

/**
 * Describes an import volume task.
 *
 * @public
 */
export interface ImportVolumeTaskDetails {
  /**
   * The Availability Zone where the resulting volume will reside.
   *
   * @public
   */
  AvailabilityZone?: string | undefined;

  /**
   * The ID of the Availability Zone where the resulting volume will reside.
   *
   * @public
   */
  AvailabilityZoneId?: string | undefined;

  /**
   * The number of bytes converted so far.
   *
   * @public
   */
  BytesConverted?: number | undefined;

  /**
   * The description you provided when starting the import volume task.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The image.
   *
   * @public
   */
  Image?: DiskImageDescription | undefined;

  /**
   * The volume.
   *
   * @public
   */
  Volume?: DiskImageVolumeDescription | undefined;
}

/**
 * Describes a conversion task.
 *
 * @public
 */
export interface ConversionTask {
  /**
   * The ID of the conversion task.
   *
   * @public
   */
  ConversionTaskId?: string | undefined;

  /**
   * The time when the task expires. If the upload isn't complete before the expiration time, we automatically cancel the task.
   *
   * @public
   */
  ExpirationTime?: string | undefined;

  /**
   * If the task is for importing an instance, this contains information about the import instance task.
   *
   * @public
   */
  ImportInstance?: ImportInstanceTaskDetails | undefined;

  /**
   * If the task is for importing a volume, this contains information about the import volume task.
   *
   * @public
   */
  ImportVolume?: ImportVolumeTaskDetails | undefined;

  /**
   * The state of the conversion task.
   *
   * @public
   */
  State?: ConversionTaskState | undefined;

  /**
   * The status message related to the conversion task.
   *
   * @public
   */
  StatusMessage?: string | undefined;

  /**
   * Any tags assigned to the task.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface DescribeConversionTasksResult {
  /**
   * Information about the conversion tasks.
   *
   * @public
   */
  ConversionTasks?: ConversionTask[] | undefined;
}

/**
 * Contains the parameters for DescribeCustomerGateways.
 *
 * @public
 */
export interface DescribeCustomerGatewaysRequest {
  /**
   * One or more customer gateway IDs.
   *
   * Default: Describes all your customer gateways.
   *
   * @public
   */
  CustomerGatewayIds?: string[] | undefined;

  /**
   * One or more filters.
   *
   * - `bgp-asn` - The customer gateway's Border Gateway Protocol (BGP) Autonomous System Number (ASN).
   * - `customer-gateway-id` - The ID of the customer gateway.
   * - `ip-address` - The IP address of the customer gateway device's external interface.
   * - `state` - The state of the customer gateway (`pending` | `available` | `deleting` | `deleted`).
   * - `type` - The type of customer gateway. Currently, the only supported type is `ipsec.1`.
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
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * Contains the output of DescribeCustomerGateways.
 *
 * @public
 */
export interface DescribeCustomerGatewaysResult {
  /**
   * Information about one or more customer gateways.
   *
   * @public
   */
  CustomerGateways?: CustomerGateway[] | undefined;
}

/**
 * @public
 */
export interface DescribeDeclarativePoliciesReportsRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The token returned from a previous paginated request. Pagination continues from the end of the items returned by the previous request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of items to return for this request. To get the next page of items, make another request with the token returned in
   * the output. For more information, see
   * [Pagination](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Query-Requests.html#api-pagination).
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * One or more report IDs.
   *
   * @public
   */
  ReportIds?: string[] | undefined;
}

/**
 * Describes the metadata of the account status report.
 *
 * @public
 */
export interface DeclarativePoliciesReport {
  /**
   * The ID of the report.
   *
   * @public
   */
  ReportId?: string | undefined;

  /**
   * The name of the Amazon S3 bucket where the report is located.
   *
   * @public
   */
  S3Bucket?: string | undefined;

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
  TargetId?: string | undefined;

  /**
   * The time when the report generation started.
   *
   * @public
   */
  StartTime?: Date | undefined;

  /**
   * The time when the report generation ended.
   *
   * @public
   */
  EndTime?: Date | undefined;

  /**
   * The current status of the report.
   *
   * @public
   */
  Status?: ReportState | undefined;

  /**
   * Any tags assigned to the report.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface DescribeDeclarativePoliciesReportsResult {
  /**
   * The token to include in another request to get the next page of items. This value is `null` when there are no more items to return.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The report metadata.
   *
   * @public
   */
  Reports?: DeclarativePoliciesReport[] | undefined;
}

/**
 * @public
 */
export interface DescribeDhcpOptionsRequest {
  /**
   * The IDs of DHCP option sets.
   *
   * @public
   */
  DhcpOptionsIds?: string[] | undefined;

  /**
   * The token returned from a previous paginated request. Pagination continues from the end of the items returned by the previous request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of items to return for this request. To get the next page of items, make another request with the token returned in
   * the output. For more information, see
   * [Pagination](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Query-Requests.html#api-pagination).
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
   * The filters.
   *
   * - `dhcp-options-id` - The ID of a DHCP options set.
   * - `key` - The key for one of the options (for example, `domain-name`).
   * - `value` - The value for one of the options.
   * - `owner-id` - The ID of the Amazon Web Services account that owns the DHCP options set.
   * - `tag` - The key/value combination of a tag assigned to the resource. Use the tag key in the filter name and the tag value as the
   *   filter value. For example, to find all resources that have a tag with the key `Owner` and the value `TeamA`, specify `tag:Owner` for
   *   the filter name and `TeamA` for the filter value.
   * - `tag-key` - The key of a tag assigned to the resource. Use this filter to find all resources assigned a tag with a specific key,
   *   regardless of the tag value.
   *
   * @public
   */
  Filters?: Filter[] | undefined;
}

/**
 * @public
 */
export interface DescribeDhcpOptionsResult {
  /**
   * The token to include in another request to get the next page of items. This value is `null` when there are no more items to return.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * Information about the DHCP options sets.
   *
   * @public
   */
  DhcpOptions?: DhcpOptions[] | undefined;
}

/**
 * @public
 */
export interface DescribeEgressOnlyInternetGatewaysRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The IDs of the egress-only internet gateways.
   *
   * @public
   */
  EgressOnlyInternetGatewayIds?: string[] | undefined;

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
   * The filters.
   *
   * - `tag` - The key/value combination of a tag assigned to the resource. Use the tag key in the filter name and the tag value as the
   *   filter value. For example, to find all resources that have a tag with the key `Owner` and the value `TeamA`, specify `tag:Owner` for
   *   the filter name and `TeamA` for the filter value.
   * - `tag-key` - The key of a tag assigned to the resource. Use this filter to find all resources assigned a tag with a specific key,
   *   regardless of the tag value.
   *
   * @public
   */
  Filters?: Filter[] | undefined;
}

/**
 * @public
 */
export interface DescribeEgressOnlyInternetGatewaysResult {
  /**
   * Information about the egress-only internet gateways.
   *
   * @public
   */
  EgressOnlyInternetGateways?: EgressOnlyInternetGateway[] | undefined;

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
export interface DescribeElasticGpusRequest {
  /**
   * The Elastic Graphics accelerator IDs.
   *
   * @public
   */
  ElasticGpuIds?: string[] | undefined;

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
   * - `availability-zone` - The Availability Zone in which the Elastic Graphics accelerator resides.
   * - `elastic-gpu-health` - The status of the Elastic Graphics accelerator (`OK` | `IMPAIRED`).
   * - `elastic-gpu-state` - The state of the Elastic Graphics accelerator (`ATTACHED`).
   * - `elastic-gpu-type` - The type of Elastic Graphics accelerator; for example, `eg1.medium`.
   * - `instance-id` - The ID of the instance to which the Elastic Graphics accelerator is associated.
   *
   * @public
   */
  Filters?: Filter[] | undefined;

  /**
   * The maximum number of results to return in a single call. To retrieve the remaining results, make another call with the returned
   * `NextToken` value. This value can be between 5 and 1000.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The token to request the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * > **Note:** Amazon Elastic Graphics reached end of life on January 8, 2024.
 *
 * Describes the status of an Elastic Graphics accelerator.
 *
 * @public
 */
export interface ElasticGpuHealth {
  /**
   * The health status.
   *
   * @public
   */
  Status?: ElasticGpuStatus | undefined;
}

/**
 * > **Note:** Amazon Elastic Graphics reached end of life on January 8, 2024.
 *
 * Describes an Elastic Graphics accelerator.
 *
 * @public
 */
export interface ElasticGpus {
  /**
   * The ID of the Elastic Graphics accelerator.
   *
   * @public
   */
  ElasticGpuId?: string | undefined;

  /**
   * The Availability Zone in the which the Elastic Graphics accelerator resides.
   *
   * @public
   */
  AvailabilityZone?: string | undefined;

  /**
   * The type of Elastic Graphics accelerator.
   *
   * @public
   */
  ElasticGpuType?: string | undefined;

  /**
   * The status of the Elastic Graphics accelerator.
   *
   * @public
   */
  ElasticGpuHealth?: ElasticGpuHealth | undefined;

  /**
   * The state of the Elastic Graphics accelerator.
   *
   * @public
   */
  ElasticGpuState?: ElasticGpuState | undefined;

  /**
   * The ID of the instance to which the Elastic Graphics accelerator is attached.
   *
   * @public
   */
  InstanceId?: string | undefined;

  /**
   * The tags assigned to the Elastic Graphics accelerator.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface DescribeElasticGpusResult {
  /**
   * Information about the Elastic Graphics accelerators.
   *
   * @public
   */
  ElasticGpuSet?: ElasticGpus[] | undefined;

  /**
   * The total number of items to return. If the total number of items available is more than the value specified in max-items then a
   * Next-Token will be provided in the output that you can use to resume pagination.
   *
   * @public
   */
  MaxResults?: number | undefined;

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
export interface DescribeExportImageTasksRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * Filter tasks using the `task-state` filter and one of the following values: `active`, `completed`, `deleting`, or `deleted`.
   *
   * @public
   */
  Filters?: Filter[] | undefined;

  /**
   * The IDs of the export image tasks.
   *
   * @public
   */
  ExportImageTaskIds?: string[] | undefined;

  /**
   * The maximum number of results to return in a single call.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * A token that indicates the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Describes the destination for an export image task.
 *
 * @public
 */
export interface ExportTaskS3Location {
  /**
   * The destination Amazon S3 bucket.
   *
   * @public
   */
  S3Bucket?: string | undefined;

  /**
   * The prefix (logical hierarchy) in the bucket.
   *
   * @public
   */
  S3Prefix?: string | undefined;
}

/**
 * Describes an export image task.
 *
 * @public
 */
export interface ExportImageTask {
  /**
   * A description of the image being exported.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The ID of the export image task.
   *
   * @public
   */
  ExportImageTaskId?: string | undefined;

  /**
   * The ID of the image.
   *
   * @public
   */
  ImageId?: string | undefined;

  /**
   * The percent complete of the export image task.
   *
   * @public
   */
  Progress?: string | undefined;

  /**
   * Information about the destination Amazon S3 bucket.
   *
   * @public
   */
  S3ExportLocation?: ExportTaskS3Location | undefined;

  /**
   * The status of the export image task. The possible values are `active`, `completed`, `deleting`, and `deleted`.
   *
   * @public
   */
  Status?: string | undefined;

  /**
   * The status message for the export image task.
   *
   * @public
   */
  StatusMessage?: string | undefined;

  /**
   * Any tags assigned to the export image task.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface DescribeExportImageTasksResult {
  /**
   * Information about the export image tasks.
   *
   * @public
   */
  ExportImageTasks?: ExportImageTask[] | undefined;

  /**
   * The token to use to get the next page of results. This value is `null` when there are no more results to return.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface DescribeExportTasksRequest {
  /**
   * the filters for the export tasks.
   *
   * @public
   */
  Filters?: Filter[] | undefined;

  /**
   * The export task IDs.
   *
   * @public
   */
  ExportTaskIds?: string[] | undefined;
}

/**
 * @public
 */
export interface DescribeExportTasksResult {
  /**
   * Information about the export tasks.
   *
   * @public
   */
  ExportTasks?: ExportTask[] | undefined;
}

/**
 * @public
 */
export interface DescribeFastLaunchImagesRequest {
  /**
   * Specify one or more Windows AMI image IDs for the request.
   *
   * @public
   */
  ImageIds?: string[] | undefined;

  /**
   * Use the following filters to streamline results.
   *
   * - `resource-type` - The resource type for pre-provisioning.
   * - `owner-id` - The owner ID for the pre-provisioning resource.
   * - `state` - The current state of fast launching for the Windows AMI.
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
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * Identifies the launch template that the AMI uses for Windows fast launch.
 *
 * @public
 */
export interface FastLaunchLaunchTemplateSpecificationResponse {
  /**
   * The ID of the launch template that the AMI uses for Windows fast launch.
   *
   * @public
   */
  LaunchTemplateId?: string | undefined;

  /**
   * The name of the launch template that the AMI uses for Windows fast launch.
   *
   * @public
   */
  LaunchTemplateName?: string | undefined;

  /**
   * The version of the launch template that the AMI uses for Windows fast launch.
   *
   * @public
   */
  Version?: string | undefined;
}

/**
 * Configuration settings for creating and managing pre-provisioned snapshots for a Windows fast launch enabled Windows AMI.
 *
 * @public
 */
export interface FastLaunchSnapshotConfigurationResponse {
  /**
   * The number of pre-provisioned snapshots requested to keep on hand for a Windows fast launch enabled AMI.
   *
   * @public
   */
  TargetResourceCount?: number | undefined;
}

/**
 * Describe details about a Windows image with Windows fast launch enabled that meets the requested criteria. Criteria are defined by the
 * `DescribeFastLaunchImages` action filters.
 *
 * @public
 */
export interface DescribeFastLaunchImagesSuccessItem {
  /**
   * The image ID that identifies the Windows fast launch enabled image.
   *
   * @public
   */
  ImageId?: string | undefined;

  /**
   * The resource type that Amazon EC2 uses for pre-provisioning the Windows AMI. Supported values include: `snapshot`.
   *
   * @public
   */
  ResourceType?: FastLaunchResourceType | undefined;

  /**
   * A group of parameters that are used for pre-provisioning the associated Windows AMI using snapshots.
   *
   * @public
   */
  SnapshotConfiguration?: FastLaunchSnapshotConfigurationResponse | undefined;

  /**
   * The launch template that the Windows fast launch enabled AMI uses when it launches Windows instances from pre-provisioned snapshots.
   *
   * @public
   */
  LaunchTemplate?: FastLaunchLaunchTemplateSpecificationResponse | undefined;

  /**
   * The maximum number of instances that Amazon EC2 can launch at the same time to create pre-provisioned snapshots for Windows fast
   * launch.
   *
   * @public
   */
  MaxParallelLaunches?: number | undefined;

  /**
   * The owner ID for the Windows fast launch enabled AMI.
   *
   * @public
   */
  OwnerId?: string | undefined;

  /**
   * The current state of Windows fast launch for the specified Windows AMI.
   *
   * @public
   */
  State?: FastLaunchStateCode | undefined;

  /**
   * The reason that Windows fast launch for the AMI changed to the current state.
   *
   * @public
   */
  StateTransitionReason?: string | undefined;

  /**
   * The time that Windows fast launch for the AMI changed to the current state.
   *
   * @public
   */
  StateTransitionTime?: Date | undefined;
}

/**
 * @public
 */
export interface DescribeFastLaunchImagesResult {
  /**
   * A collection of details about the fast-launch enabled Windows images that meet the requested criteria.
   *
   * @public
   */
  FastLaunchImages?: DescribeFastLaunchImagesSuccessItem[] | undefined;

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
export interface DescribeFastSnapshotRestoresRequest {
  /**
   * The filters. The possible values are:
   *
   * - `availability-zone`: The Availability Zone of the snapshot. For example, `us-east-2a`.
   * - `availability-zone-id`: The ID of the Availability Zone of the snapshot. For example, `use2-az1`.
   * - `owner-id`: The ID of the Amazon Web Services account that enabled fast snapshot restore on the snapshot.
   * - `snapshot-id`: The ID of the snapshot.
   * - `state`: The state of fast snapshot restores for the snapshot (`enabling` | `optimizing` | `enabled` | `disabling` | `disabled`).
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
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * Describes fast snapshot restores for a snapshot.
 *
 * @public
 */
export interface DescribeFastSnapshotRestoreSuccessItem {
  /**
   * The ID of the snapshot.
   *
   * @public
   */
  SnapshotId?: string | undefined;

  /**
   * The Availability Zone.
   *
   * @public
   */
  AvailabilityZone?: string | undefined;

  /**
   * The ID of the Availability Zone.
   *
   * @public
   */
  AvailabilityZoneId?: string | undefined;

  /**
   * The state of fast snapshot restores.
   *
   * @public
   */
  State?: FastSnapshotRestoreStateCode | undefined;

  /**
   * The reason for the state transition. The possible values are as follows:
   *
   * - `Client.UserInitiated` - The state successfully transitioned to `enabling` or `disabling`.
   * - `Client.UserInitiated - Lifecycle state transition` - The state successfully transitioned to `optimizing`, `enabled`, or `disabled`.
   *
   * @public
   */
  StateTransitionReason?: string | undefined;

  /**
   * The ID of the Amazon Web Services account that enabled fast snapshot restores on the snapshot.
   *
   * @public
   */
  OwnerId?: string | undefined;

  /**
   * The Amazon Web Services owner alias that enabled fast snapshot restores on the snapshot. This is intended for future use.
   *
   * @public
   */
  OwnerAlias?: string | undefined;

  /**
   * The time at which fast snapshot restores entered the `enabling` state.
   *
   * @public
   */
  EnablingTime?: Date | undefined;

  /**
   * The time at which fast snapshot restores entered the `optimizing` state.
   *
   * @public
   */
  OptimizingTime?: Date | undefined;

  /**
   * The time at which fast snapshot restores entered the `enabled` state.
   *
   * @public
   */
  EnabledTime?: Date | undefined;

  /**
   * The time at which fast snapshot restores entered the `disabling` state.
   *
   * @public
   */
  DisablingTime?: Date | undefined;

  /**
   * The time at which fast snapshot restores entered the `disabled` state.
   *
   * @public
   */
  DisabledTime?: Date | undefined;
}

/**
 * @public
 */
export interface DescribeFastSnapshotRestoresResult {
  /**
   * Information about the state of fast snapshot restores.
   *
   * @public
   */
  FastSnapshotRestores?: DescribeFastSnapshotRestoreSuccessItem[] | undefined;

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
export interface DescribeFleetHistoryRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The type of events to describe. By default, all events are described.
   *
   * @public
   */
  EventType?: FleetEventType | undefined;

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
   * The ID of the EC2 Fleet.
   *
   * @public
   */
  FleetId: string | undefined;

  /**
   * The start date and time for the events, in UTC format (for example, *YYYY*-*MM*-*DD*T*HH*:*MM*:*SS*Z).
   *
   * @public
   */
  StartTime: Date | undefined;
}

/**
 * Describes an EC2 Fleet or Spot Fleet event.
 *
 * @public
 */
export interface EventInformation {
  /**
   * The description of the event.
   *
   * @public
   */
  EventDescription?: string | undefined;

  /**
   * The event.
   *
   * `error` events:
   *
   * - `iamFleetRoleInvalid` - The EC2 Fleet or Spot Fleet does not have the required permissions either to launch or terminate an instance.
   * - `allLaunchSpecsTemporarilyBlacklisted` - None of the configurations are valid, and several attempts to launch instances have failed.
   *   For more information, see the description of the event.
   * - `spotInstanceCountLimitExceeded` - You've reached the limit on the number of Spot Instances that you can launch.
   * - `spotFleetRequestConfigurationInvalid` - The configuration is not valid. For more information, see the description of the event.
   *
   * `fleetRequestChange` events:
   *
   * - `active` - The EC2 Fleet or Spot Fleet request has been validated and Amazon EC2 is attempting to maintain the target number of
   *   running instances.
   * - `deleted` (EC2 Fleet) / `cancelled` (Spot Fleet) - The EC2 Fleet is deleted or the Spot Fleet request is canceled and has no running
   *   instances. The EC2 Fleet or Spot Fleet will be deleted two days after its instances are terminated.
   * - `deleted_running` (EC2 Fleet) / `cancelled_running` (Spot Fleet) - The EC2 Fleet is deleted or the Spot Fleet request is canceled and
   *   does not launch additional instances. Its existing instances continue to run until they are interrupted or terminated. The request
   *   remains in this state until all instances are interrupted or terminated.
   * - `deleted_terminating` (EC2 Fleet) / `cancelled_terminating` (Spot Fleet) - The EC2 Fleet is deleted or the Spot Fleet request is
   *   canceled and its instances are terminating. The request remains in this state until all instances are terminated.
   * - `expired` - The EC2 Fleet or Spot Fleet request has expired. If the request was created with `TerminateInstancesWithExpiration` set,
   *   a subsequent `terminated` event indicates that the instances are terminated.
   * - `modify_in_progress` - The EC2 Fleet or Spot Fleet request is being modified. The request remains in this state until the
   *   modification is fully processed.
   * - `modify_succeeded` - The EC2 Fleet or Spot Fleet request was modified.
   * - `submitted` - The EC2 Fleet or Spot Fleet request is being evaluated and Amazon EC2 is preparing to launch the target number of
   *   instances.
   * - `progress` - The EC2 Fleet or Spot Fleet request is in the process of being fulfilled.
   *
   * `instanceChange` events:
   *
   * - `launched` - A new instance was launched.
   * - `terminated` - An instance was terminated by the user.
   * - `termination_notified` - An instance termination notification was sent when a Spot Instance was terminated by Amazon EC2 during
   *   scale-down, when the target capacity of the fleet was modified down, for example, from a target capacity of 4 to a target capacity
   *   of 3.
   *
   * `Information` events:
   *
   * - `fleetProgressHalted` - The price in every launch specification is not valid because it is below the Spot price (all the launch
   *   specifications have produced `launchSpecUnusable` events). A launch specification might become valid if the Spot price changes.
   * - `launchSpecTemporarilyBlacklisted` - The configuration is not valid and several attempts to launch instances have failed. For more
   *   information, see the description of the event.
   * - `launchSpecUnusable` - The price specified in a launch specification is not valid because it is below the Spot price for the
   *   requested Spot pools.
   *
   *   Note: Even if a fleet with the `maintain` request type is in the process of being canceled, it may still publish a
   *   `launchSpecUnusable` event. This does not mean that the canceled fleet is attempting to launch a new instance.
   * - `registerWithLoadBalancersFailed` - An attempt to register instances with load balancers failed. For more information, see the
   *   description of the event.
   *
   * @public
   */
  EventSubType?: string | undefined;

  /**
   * The ID of the instance. This information is available only for `instanceChange` events.
   *
   * @public
   */
  InstanceId?: string | undefined;
}

/**
 * Describes an event in the history of an EC2 Fleet.
 *
 * @public
 */
export interface HistoryRecordEntry {
  /**
   * Information about the event.
   *
   * @public
   */
  EventInformation?: EventInformation | undefined;

  /**
   * The event type.
   *
   * @public
   */
  EventType?: FleetEventType | undefined;

  /**
   * The date and time of the event, in UTC format (for example, *YYYY*-*MM*-*DD*T*HH*:*MM*:*SS*Z).
   *
   * @public
   */
  Timestamp?: Date | undefined;
}

/**
 * @public
 */
export interface DescribeFleetHistoryResult {
  /**
   * Information about the events in the history of the EC2 Fleet.
   *
   * @public
   */
  HistoryRecords?: HistoryRecordEntry[] | undefined;

  /**
   * The last date and time for the events, in UTC format (for example, *YYYY*-*MM*-*DD*T*HH*:*MM*:*SS*Z). All records up to this time were
   * retrieved.
   *
   * If `nextToken` indicates that there are more items, this value is not present.
   *
   * @public
   */
  LastEvaluatedTime?: Date | undefined;

  /**
   * The token to include in another request to get the next page of items. This value is `null` when there are no more items to return.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The ID of the EC Fleet.
   *
   * @public
   */
  FleetId?: string | undefined;

  /**
   * The start date and time for the events, in UTC format (for example, *YYYY*-*MM*-*DD*T*HH*:*MM*:*SS*Z).
   *
   * @public
   */
  StartTime?: Date | undefined;
}

/**
 * @public
 */
export interface DescribeFleetInstancesRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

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
   * The ID of the EC2 Fleet.
   *
   * @public
   */
  FleetId: string | undefined;

  /**
   * The filters.
   *
   * - `instance-type` - The instance type.
   *
   * @public
   */
  Filters?: Filter[] | undefined;
}

/**
 * @public
 */
export interface DescribeFleetInstancesResult {
  /**
   * The running instances. This list is refreshed periodically and might be out of date.
   *
   * @public
   */
  ActiveInstances?: ActiveInstance[] | undefined;

  /**
   * The token to include in another request to get the next page of items. This value is `null` when there are no more items to return.
   *
   * @public
   */
  NextToken?: string | undefined;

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
export interface DescribeFleetsRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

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
   * The IDs of the EC2 Fleets.
   *
   * > **Note:** If a fleet is of type `instant`, you must specify the fleet ID, otherwise it does not appear in the response.
   *
   * @public
   */
  FleetIds?: string[] | undefined;

  /**
   * The filters.
   *
   * - `activity-status` - The progress of the EC2 Fleet ( `error` | `pending-fulfillment` | `pending-termination` | `fulfilled`).
   * - `excess-capacity-termination-policy` - Indicates whether to terminate running instances if the target capacity is decreased below the
   *   current EC2 Fleet size (`true` | `false`).
   * - `fleet-state` - The state of the EC2 Fleet (`submitted` | `active` | `deleted` | `failed` | `deleted-running` |
   *   `deleted-terminating` | `modifying`).
   * - `replace-unhealthy-instances` - Indicates whether EC2 Fleet should replace unhealthy instances (`true` | `false`).
   * - `type` - The type of request (`instant` | `request` | `maintain`).
   *
   * @public
   */
  Filters?: Filter[] | undefined;
}

/**
 * Describes the instances that could not be launched by the fleet.
 *
 * @public
 */
export interface DescribeFleetError {
  /**
   * The launch templates and overrides that were used for launching the instances. The values that you specify in the Overrides replace the
   * values in the launch template.
   *
   * @public
   */
  LaunchTemplateAndOverrides?: LaunchTemplateAndOverridesResponse | undefined;

  /**
   * Indicates if the instance that could not be launched was a Spot, On-Demand, Capacity Block for ML, or interruptible Capacity
   * Reservation instance. If you are using `ReservedCapacityOptions` with `on-demand-capacity-reservation` in the `ReservationTypes` list,
   * the value can also be `on-demand-capacity-reservation`.
   *
   * @public
   */
  Lifecycle?: InstanceLifecycle | undefined;

  /**
   * The error code that indicates why the instance could not be launched. For more information about error codes, see [Error
   * codes](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/errors-overview.html).
   *
   * @public
   */
  ErrorCode?: string | undefined;

  /**
   * The error message that describes why the instance could not be launched. For more information about error messages, see [Error
   * codes](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/errors-overview.html).
   *
   * @public
   */
  ErrorMessage?: string | undefined;
}

/**
 * Describes the instances that were launched by the fleet.
 *
 * @public
 */
export interface DescribeFleetsInstances {
  /**
   * The launch templates and overrides that were used for launching the instances. The values that you specify in the Overrides replace the
   * values in the launch template.
   *
   * @public
   */
  LaunchTemplateAndOverrides?: LaunchTemplateAndOverridesResponse | undefined;

  /**
   * Indicates if the instance that was launched is a Spot, On-Demand, Capacity Block for ML, or interruptible Capacity Reservation
   * instance.
   *
   * @public
   */
  Lifecycle?: InstanceLifecycle | undefined;

  /**
   * The IDs of the instances.
   *
   * @public
   */
  InstanceIds?: string[] | undefined;

  /**
   * The instance type.
   *
   * @public
   */
  InstanceType?: _InstanceType | undefined;

  /**
   * The value is `windows` for Windows instances in an EC2 Fleet. Otherwise, the value is blank.
   *
   * @public
   */
  Platform?: PlatformValues | undefined;
}

/**
 * Describes a launch template and overrides.
 *
 * @public
 */
export interface FleetLaunchTemplateConfig {
  /**
   * The launch template.
   *
   * @public
   */
  LaunchTemplateSpecification?: FleetLaunchTemplateSpecification | undefined;

  /**
   * Any parameters that you specify override the same parameters in the launch template.
   *
   * @public
   */
  Overrides?: FleetLaunchTemplateOverrides[] | undefined;
}

/**
 * Describes the strategy for using unused Capacity Reservations for fulfilling On-Demand capacity.
 *
 * > **Note:** This strategy can only be used if the EC2 Fleet is of type `instant`.
 *
 * For more information about Capacity Reservations, see [On-Demand Capacity
 * Reservations](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-capacity-reservations.html) in the *Amazon EC2 User Guide*. For
 * examples of using Capacity Reservations in an EC2 Fleet, see [EC2 Fleet example
 * configurations](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-fleet-examples.html) in the *Amazon EC2 User Guide*.
 *
 * @public
 */
export interface CapacityReservationOptions {
  /**
   * Indicates whether to use unused Capacity Reservations for fulfilling On-Demand capacity.
   *
   * If you specify `use-capacity-reservations-first`, the fleet uses unused Capacity Reservations to fulfill On-Demand capacity up to the
   * target On-Demand capacity. If multiple instance pools have unused Capacity Reservations, the On-Demand allocation strategy
   * (`lowest-price` or `prioritized`) is applied. If the number of unused Capacity Reservations is less than the On-Demand target capacity,
   * the remaining On-Demand target capacity is launched according to the On-Demand allocation strategy (`lowest-price` or `prioritized`).
   *
   * If you do not specify a value, the fleet fulfils the On-Demand capacity according to the chosen On-Demand allocation strategy.
   *
   * @public
   */
  UsageStrategy?: FleetCapacityReservationUsageStrategy | undefined;
}

/**
 * Describes the configuration of On-Demand Instances in an EC2 Fleet.
 *
 * @public
 */
export interface OnDemandOptions {
  /**
   * The strategy that determines the order of the launch template overrides to use in fulfilling On-Demand capacity.
   *
   * `lowest-price` - EC2 Fleet uses price to determine the order, launching the lowest price first.
   *
   * `prioritized` - EC2 Fleet uses the priority that you assigned to each launch template override, launching the highest priority first.
   *
   * Default: `lowest-price`
   *
   * @public
   */
  AllocationStrategy?: FleetOnDemandAllocationStrategy | undefined;

  /**
   * The strategy for using unused Capacity Reservations for fulfilling On-Demand capacity.
   *
   * Supported only for fleets of type `instant`.
   *
   * @public
   */
  CapacityReservationOptions?: CapacityReservationOptions | undefined;

  /**
   * Indicates that the fleet uses a single instance type to launch all On-Demand Instances in the fleet.
   *
   * Supported only for fleets of type `instant`.
   *
   * @public
   */
  SingleInstanceType?: boolean | undefined;

  /**
   * Indicates that the fleet launches all On-Demand Instances into a single Availability Zone.
   *
   * Supported only for fleets of type `instant`.
   *
   * @public
   */
  SingleAvailabilityZone?: boolean | undefined;

  /**
   * The minimum target capacity for On-Demand Instances in the fleet. If this minimum capacity isn't reached, no instances are launched.
   *
   * Constraints: Maximum value of `1000`. Supported only for fleets of type `instant`.
   *
   * At least one of the following must be specified: `SingleAvailabilityZone` | `SingleInstanceType`
   *
   * @public
   */
  MinTargetCapacity?: number | undefined;

  /**
   * The maximum amount per hour for On-Demand Instances that you're willing to pay.
   *
   * > **Note:** If your fleet includes T instances that are configured as `unlimited`, and if their average CPU usage exceeds the baseline
   * > utilization, you will incur a charge for surplus credits. The `maxTotalPrice` does not account for surplus credits, and, if you use
   * > surplus credits, your final cost might be higher than what you specified for `maxTotalPrice`. For more information, see [Surplus
   * > credits can incur
   * > charges](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/burstable-performance-instances-unlimited-mode-concepts.html#unlimited-mode-surplus-credits)
   * > in the *Amazon EC2 User Guide*.
   *
   * @public
   */
  MaxTotalPrice?: string | undefined;
}

/**
 * Describes the fallback behavior for an EC2 Fleet that uses reserved capacity when the reserved capacity is not enough to meet the
 * target capacity. If you don't specify fallback options, EC2 Fleet does not fall back to any other market type after the specified
 * reservation types are exhausted.
 *
 * @public
 */
export interface ReservedCapacityFallbackOptions {
  /**
   * The instance purchasing options to fall back to when the reserved capacity is not enough to meet the target capacity. The only
   * supported value is `on-demand`, which launches On-Demand Instances to fulfill the remaining target capacity.
   *
   * @public
   */
  MarketTypes?: ReservedCapacityFallbackMarketType[] | undefined;
}

/**
 * Defines EC2 Fleet preferences for utilizing reserved capacity when `DefaultTargetCapacityType` is set to `reserved-capacity`. EC2 Fleet
 * can fulfill reserved capacity using On-Demand Capacity Reservations, Capacity Blocks for ML, and interruptible Capacity Reservations.
 *
 * @public
 */
export interface ReservedCapacityOptions {
  /**
   * The strategy that determines the order in which EC2 Fleet launches instances across the reservation types that you specify. The only
   * supported value is `prioritized`, which launches instances in the priority order that you specify in your launch template overrides. If
   * you don't specify an allocation strategy, instances are launched in a random order.
   *
   * @public
   */
  AllocationStrategy?: ReservedCapacityAllocationStrategy | undefined;

  /**
   * The types of Capacity Reservations used for fulfilling the EC2 Fleet request.
   *
   * @public
   */
  ReservationTypes?: FleetReservationType[] | undefined;

  /**
   * The fallback behavior for the EC2 Fleet when there is not enough reserved capacity available to meet the target capacity.
   *
   * @public
   */
  ReservedCapacityFallbackOptions?: ReservedCapacityFallbackOptions | undefined;
}

/**
 * The strategy to use when Amazon EC2 emits a signal that your Spot Instance is at an elevated risk of being interrupted.
 *
 * @public
 */
export interface FleetSpotCapacityRebalance {
  /**
   * The replacement strategy to use. Only available for fleets of type `maintain`.
   *
   * `launch` - EC2 Fleet launches a new replacement Spot Instance when a rebalance notification is emitted for an existing Spot Instance in
   * the fleet. EC2 Fleet does not terminate the instances that receive a rebalance notification. You can terminate the old instances, or
   * you can leave them running. You are charged for all instances while they are running.
   *
   * `launch-before-terminate` - EC2 Fleet launches a new replacement Spot Instance when a rebalance notification is emitted for an existing
   * Spot Instance in the fleet, and then, after a delay that you specify (in `TerminationDelay`), terminates the instances that received a
   * rebalance notification.
   *
   * @public
   */
  ReplacementStrategy?: FleetReplacementStrategy | undefined;

  /**
   * The amount of time (in seconds) that Amazon EC2 waits before terminating the old Spot Instance after launching a new replacement Spot
   * Instance.
   *
   * Required when `ReplacementStrategy` is set to `launch-before-terminate`.
   *
   * Not valid when `ReplacementStrategy` is set to `launch`.
   *
   * Valid values: Minimum value of `120` seconds. Maximum value of `7200` seconds.
   *
   * @public
   */
  TerminationDelay?: number | undefined;
}

/**
 * The strategies for managing your Spot Instances that are at an elevated risk of being interrupted.
 *
 * @public
 */
export interface FleetSpotMaintenanceStrategies {
  /**
   * The strategy to use when Amazon EC2 emits a signal that your Spot Instance is at an elevated risk of being interrupted.
   *
   * @public
   */
  CapacityRebalance?: FleetSpotCapacityRebalance | undefined;
}

/**
 * Describes the configuration of Spot Instances in an EC2 Fleet.
 *
 * @public
 */
export interface SpotOptions {
  /**
   * The strategy that determines how to allocate the target Spot Instance capacity across the Spot Instance pools specified by the EC2
   * Fleet launch configuration. For more information, see [Allocation strategies for Spot
   * Instances](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-fleet-allocation-strategy.html) in the *Amazon EC2 User Guide*.
   *
   * - **price-capacity-optimized (recommended)**
   *
   *   EC2 Fleet identifies the pools with the highest capacity availability for the number of instances that are launching. This means that
   *   we will request Spot Instances from the pools that we believe have the lowest chance of interruption in the near term. EC2 Fleet then
   *   requests Spot Instances from the lowest priced of these pools.
   *
   * - **capacity-optimized**
   *
   *   EC2 Fleet identifies the pools with the highest capacity availability for the number of instances that are launching. This means that
   *   we will request Spot Instances from the pools that we believe have the lowest chance of interruption in the near term. To give
   *   certain instance types a higher chance of launching first, use `capacity-optimized-prioritized`. Set a priority for each instance
   *   type by using the `Priority` parameter for `LaunchTemplateOverrides`. You can assign the same priority to different
   *   `LaunchTemplateOverrides`. EC2 implements the priorities on a best-effort basis, but optimizes for capacity first.
   *   `capacity-optimized-prioritized` is supported only if your EC2 Fleet uses a launch template. Note that if the On-Demand
   *   `AllocationStrategy` is set to `prioritized`, the same priority is applied when fulfilling On-Demand capacity.
   *
   * - **diversified**
   *
   *   EC2 Fleet requests instances from all of the Spot Instance pools that you specify.
   *
   * - **lowest-price (not recommended)**
   *
   *   > **Important:** We don't recommend the `lowest-price` allocation strategy because it has the highest risk of interruption for your
   *   Spot Instances.
   *
   *   EC2 Fleet requests instances from the lowest priced Spot Instance pool that has available capacity. If the lowest priced pool doesn't
   *   have available capacity, the Spot Instances come from the next lowest priced pool that has available capacity. If a pool runs out of
   *   capacity before fulfilling your desired capacity, EC2 Fleet will continue to fulfill your request by drawing from the next lowest
   *   priced pool. To ensure that your desired capacity is met, you might receive Spot Instances from several pools. Because this strategy
   *   only considers instance price and not capacity availability, it might lead to high interruption rates.
   *
   * Default: `lowest-price`
   *
   * @public
   */
  AllocationStrategy?: SpotAllocationStrategy | undefined;

  /**
   * The strategies for managing your workloads on your Spot Instances that will be interrupted. Currently only the capacity rebalance
   * strategy is available.
   *
   * @public
   */
  MaintenanceStrategies?: FleetSpotMaintenanceStrategies | undefined;

  /**
   * The behavior when a Spot Instance is interrupted.
   *
   * Default: `terminate`
   *
   * @public
   */
  InstanceInterruptionBehavior?: SpotInstanceInterruptionBehavior | undefined;

  /**
   * The number of Spot pools across which to allocate your target Spot capacity. Supported only when `AllocationStrategy` is set to
   * `lowest-price`. EC2 Fleet selects the cheapest Spot pools and evenly allocates your target Spot capacity across the number of Spot
   * pools that you specify.
   *
   * Note that EC2 Fleet attempts to draw Spot Instances from the number of pools that you specify on a best effort basis. If a pool runs
   * out of Spot capacity before fulfilling your target capacity, EC2 Fleet will continue to fulfill your request by drawing from the next
   * cheapest pool. To ensure that your target capacity is met, you might receive Spot Instances from more than the number of pools that you
   * specified. Similarly, if most of the pools have no Spot capacity, you might receive your full target capacity from fewer than the
   * number of pools that you specified.
   *
   * @public
   */
  InstancePoolsToUseCount?: number | undefined;

  /**
   * Indicates that the fleet uses a single instance type to launch all Spot Instances in the fleet.
   *
   * Supported only for fleets of type `instant`.
   *
   * @public
   */
  SingleInstanceType?: boolean | undefined;

  /**
   * Indicates that the fleet launches all Spot Instances into a single Availability Zone.
   *
   * Supported only for fleets of type `instant`.
   *
   * @public
   */
  SingleAvailabilityZone?: boolean | undefined;

  /**
   * The minimum target capacity for Spot Instances in the fleet. If this minimum capacity isn't reached, no instances are launched.
   *
   * Constraints: Maximum value of `1000`. Supported only for fleets of type `instant`.
   *
   * At least one of the following must be specified: `SingleAvailabilityZone` | `SingleInstanceType`
   *
   * @public
   */
  MinTargetCapacity?: number | undefined;

  /**
   * The maximum amount per hour for Spot Instances that you're willing to pay. We do not recommend using this parameter because it can lead
   * to increased interruptions. If you do not specify this parameter, you will pay the current Spot price.
   *
   * > **Important:** If you specify a maximum price, your Spot Instances will be interrupted more frequently than if you do not specify
   * > this parameter.
   *
   * > **Note:** If your fleet includes T instances that are configured as `unlimited`, and if their average CPU usage exceeds the baseline
   * > utilization, you will incur a charge for surplus credits. The `maxTotalPrice` does not account for surplus credits, and, if you use
   * > surplus credits, your final cost might be higher than what you specified for `maxTotalPrice`. For more information, see [Surplus
   * > credits can incur
   * > charges](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/burstable-performance-instances-unlimited-mode-concepts.html#unlimited-mode-surplus-credits)
   * > in the *Amazon EC2 User Guide*.
   *
   * @public
   */
  MaxTotalPrice?: string | undefined;
}

/**
 * The number of units to request. You can choose to set the target capacity in terms of instances or a performance characteristic that is
 * important to your application workload, such as vCPUs, memory, or I/O. If the request type is `maintain`, you can specify a target
 * capacity of 0 and add capacity later.
 *
 * You can use the On-Demand Instance `MaxTotalPrice` parameter, the Spot Instance `MaxTotalPrice`, or both to ensure that your fleet cost
 * does not exceed your budget. If you set a maximum price per hour for the On-Demand Instances and Spot Instances in your request, EC2
 * Fleet will launch instances until it reaches the maximum amount that you're willing to pay. When the maximum amount you're willing to
 * pay is reached, the fleet stops launching instances even if it hasn’t met the target capacity. The `MaxTotalPrice` parameters are
 * located in [OnDemandOptions](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_OnDemandOptions.html) and
 * [SpotOptions](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_SpotOptions).
 *
 * @public
 */
export interface TargetCapacitySpecification {
  /**
   * The number of units to request, filled the default target capacity type.
   *
   * @public
   */
  TotalTargetCapacity?: number | undefined;

  /**
   * The number of On-Demand units to request. If you specify a target capacity for Spot units, you cannot specify a target capacity for
   * On-Demand units.
   *
   * @public
   */
  OnDemandTargetCapacity?: number | undefined;

  /**
   * The maximum number of Spot units to launch. If you specify a target capacity for On-Demand units, you cannot specify a target capacity
   * for Spot units.
   *
   * @public
   */
  SpotTargetCapacity?: number | undefined;

  /**
   * The default target capacity type.
   *
   * @public
   */
  DefaultTargetCapacityType?: DefaultTargetCapacityType | undefined;

  /**
   * The unit for the target capacity.
   *
   * @public
   */
  TargetCapacityUnitType?: TargetCapacityUnitType | undefined;
}

/**
 * Describes an EC2 Fleet.
 *
 * @public
 */
export interface FleetData {
  /**
   * The progress of the EC2 Fleet.
   *
   * For fleets of type `instant`, the status is `fulfilled` after all requests are placed, regardless of whether target capacity is met
   * (this is the only possible status for `instant` fleets).
   *
   * For fleets of type `request` or `maintain`, the status is `pending_fulfillment` after all requests are placed, `fulfilled` when the
   * fleet size meets or exceeds target capacity, `pending_termination` while instances are terminating when fleet size is decreased, and
   * `error` if there's an error.
   *
   * @public
   */
  ActivityStatus?: FleetActivityStatus | undefined;

  /**
   * The creation date and time of the EC2 Fleet.
   *
   * @public
   */
  CreateTime?: Date | undefined;

  /**
   * The ID of the EC2 Fleet.
   *
   * @public
   */
  FleetId?: string | undefined;

  /**
   * The state of the EC2 Fleet.
   *
   * @public
   */
  FleetState?: FleetStateCode | undefined;

  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. For more information, see [Ensuring
   * idempotency](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html).
   *
   * Constraints: Maximum 64 ASCII characters
   *
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * Indicates whether running instances should be terminated if the target capacity of the EC2 Fleet is decreased below the current size of
   * the EC2 Fleet.
   *
   * Supported only for fleets of type `maintain`.
   *
   * @public
   */
  ExcessCapacityTerminationPolicy?: FleetExcessCapacityTerminationPolicy | undefined;

  /**
   * The number of units fulfilled by this request compared to the set target capacity.
   *
   * @public
   */
  FulfilledCapacity?: number | undefined;

  /**
   * The number of units fulfilled by this request compared to the set target On-Demand capacity.
   *
   * @public
   */
  FulfilledOnDemandCapacity?: number | undefined;

  /**
   * The launch template and overrides.
   *
   * @public
   */
  LaunchTemplateConfigs?: FleetLaunchTemplateConfig[] | undefined;

  /**
   * The number of units to request. You can choose to set the target capacity in terms of instances or a performance characteristic that is
   * important to your application workload, such as vCPUs, memory, or I/O. If the request type is `maintain`, you can specify a target
   * capacity of 0 and add capacity later.
   *
   * @public
   */
  TargetCapacitySpecification?: TargetCapacitySpecification | undefined;

  /**
   * Indicates whether running instances should be terminated when the EC2 Fleet expires.
   *
   * @public
   */
  TerminateInstancesWithExpiration?: boolean | undefined;

  /**
   * The type of request. Indicates whether the EC2 Fleet only `requests` the target capacity, or also attempts to `maintain` it. If you
   * request a certain target capacity, EC2 Fleet only places the required requests; it does not attempt to replenish instances if capacity
   * is diminished, and it does not submit requests in alternative capacity pools if capacity is unavailable. To maintain a certain target
   * capacity, EC2 Fleet places the required requests to meet this target capacity. It also automatically replenishes any interrupted Spot
   * Instances. Default: `maintain`.
   *
   * @public
   */
  Type?: FleetType | undefined;

  /**
   * The start date and time of the request, in UTC format (for example, *YYYY*-*MM*-*DD*T*HH*:*MM*:*SS*Z). The default is to start
   * fulfilling the request immediately.
   *
   * @public
   */
  ValidFrom?: Date | undefined;

  /**
   * The end date and time of the request, in UTC format (for example, *YYYY*-*MM*-*DD*T*HH*:*MM*:*SS*Z). At this point, no new instance
   * requests are placed or able to fulfill the request. The default end date is 7 days from the current date.
   *
   * @public
   */
  ValidUntil?: Date | undefined;

  /**
   * Indicates whether EC2 Fleet should replace unhealthy Spot Instances. Supported only for fleets of type `maintain`. For more
   * information, see [EC2 Fleet health
   * checks](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/manage-ec2-fleet.html#ec2-fleet-health-checks) in the *Amazon EC2 User
   * Guide*.
   *
   * @public
   */
  ReplaceUnhealthyInstances?: boolean | undefined;

  /**
   * The configuration of Spot Instances in an EC2 Fleet.
   *
   * @public
   */
  SpotOptions?: SpotOptions | undefined;

  /**
   * The allocation strategy of On-Demand Instances in an EC2 Fleet.
   *
   * @public
   */
  OnDemandOptions?: OnDemandOptions | undefined;

  /**
   * Defines EC2 Fleet preferences for utilizing reserved capacity when DefaultTargetCapacityType is set to `reserved-capacity`.
   *
   * @public
   */
  ReservedCapacityOptions?: ReservedCapacityOptions | undefined;

  /**
   * The tags for an EC2 Fleet resource.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * Information about the instances that could not be launched by the fleet. Valid only when **Type** is set to `instant`.
   *
   * @public
   */
  Errors?: DescribeFleetError[] | undefined;

  /**
   * Information about the instances that were launched by the fleet. Valid only when **Type** is set to `instant`.
   *
   * @public
   */
  Instances?: DescribeFleetsInstances[] | undefined;

  /**
   * Reserved.
   *
   * @public
   */
  Context?: string | undefined;
}

/**
 * @public
 */
export interface DescribeFleetsResult {
  /**
   * The token to include in another request to get the next page of items. This value is `null` when there are no more items to return.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * Information about the EC2 Fleets.
   *
   * @public
   */
  Fleets?: FleetData[] | undefined;
}

/**
 * @public
 */
export interface DescribeFlowLogsRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * One or more filters.
   *
   * - `deliver-log-status` - The status of the logs delivery (`SUCCESS` | `FAILED`).
   * - `log-destination-type` - The type of destination for the flow log data (`cloud-watch-logs` | `s3` | `kinesis-data-firehose`).
   * - `flow-log-id` - The ID of the flow log.
   * - `log-group-name` - The name of the log group.
   * - `resource-id` - The ID of the VPC, subnet, or network interface.
   * - `traffic-type` - The type of traffic (`ACCEPT` | `REJECT` | `ALL`).
   * - `tag`:&lt;key&gt; - The key/value combination of a tag assigned to the resource. Use the tag key in the filter name and the tag value
   *   as the filter value. For example, to find all resources that have a tag with the key `Owner` and the value `TeamA`, specify
   *   `tag:Owner` for the filter name and `TeamA` for the filter value.
   * - `tag-key` - The key of a tag assigned to the resource. Use this filter to find all resources assigned a tag with a specific key,
   *   regardless of the tag value.
   *
   * @public
   */
  Filter?: Filter[] | undefined;

  /**
   * One or more flow log IDs.
   *
   * Constraint: Maximum of 1000 flow log IDs.
   *
   * @public
   */
  FlowLogIds?: string[] | undefined;

  /**
   * The maximum number of items to return for this request. To get the next page of items, make another request with the token returned in
   * the output. For more information, see
   * [Pagination](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Query-Requests.html#api-pagination).
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The token to request the next page of items. Pagination continues from the end of the items returned by the previous request.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Describes the destination options for a flow log.
 *
 * @public
 */
export interface DestinationOptionsResponse {
  /**
   * The format for the flow log.
   *
   * @public
   */
  FileFormat?: DestinationFileFormat | undefined;

  /**
   * Indicates whether to use Hive-compatible prefixes for flow logs stored in Amazon S3.
   *
   * @public
   */
  HiveCompatiblePartitions?: boolean | undefined;

  /**
   * Indicates whether to partition the flow log per hour.
   *
   * @public
   */
  PerHourPartition?: boolean | undefined;
}

/**
 * A single resource's tag configuration associated with the Flow Logs Amazon EC2 Tags feature fields in your custom log format.
 *
 * @public
 */
export interface TagFieldSpecificationResponse {
  /**
   * The resource type for the tag keys associated with the Flow Logs Amazon EC2 Tags feature fields in your custom log format.
   *
   * @public
   */
  ResourceType?: TaggableResourceType | undefined;

  /**
   * The tag keys on your tagged resources to be displayed by the Flow Logs Amazon EC2 Tags feature fields in your custom log format.
   *
   * @public
   */
  TagKeys?: string[] | undefined;
}

/**
 * Describes a flow log.
 *
 * @public
 */
export interface FlowLog {
  /**
   * The date and time the flow log was created.
   *
   * @public
   */
  CreationTime?: Date | undefined;

  /**
   * Information about the error that occurred. `Rate limited` indicates that CloudWatch Logs throttling has been applied for one or more
   * network interfaces, or that you've reached the limit on the number of log groups that you can create. `Access error` indicates that the
   * IAM role associated with the flow log does not have sufficient permissions to publish to CloudWatch Logs. `Unknown error` indicates an
   * internal error.
   *
   * @public
   */
  DeliverLogsErrorMessage?: string | undefined;

  /**
   * The ARN of the IAM role allows the service to publish logs to CloudWatch Logs.
   *
   * @public
   */
  DeliverLogsPermissionArn?: string | undefined;

  /**
   * The ARN of the IAM role that allows the service to publish flow logs across accounts.
   *
   * @public
   */
  DeliverCrossAccountRole?: string | undefined;

  /**
   * The status of the logs delivery (`SUCCESS` | `FAILED`).
   *
   * @public
   */
  DeliverLogsStatus?: string | undefined;

  /**
   * The ID of the flow log.
   *
   * @public
   */
  FlowLogId?: string | undefined;

  /**
   * The status of the flow log (`ACTIVE`).
   *
   * @public
   */
  FlowLogStatus?: string | undefined;

  /**
   * The name of the flow log group.
   *
   * @public
   */
  LogGroupName?: string | undefined;

  /**
   * The ID of the resource being monitored.
   *
   * @public
   */
  ResourceId?: string | undefined;

  /**
   * The type of traffic captured for the flow log.
   *
   * @public
   */
  TrafficType?: TrafficType | undefined;

  /**
   * The type of destination for the flow log data.
   *
   * @public
   */
  LogDestinationType?: LogDestinationType | undefined;

  /**
   * The Amazon Resource Name (ARN) of the destination for the flow log data.
   *
   * @public
   */
  LogDestination?: string | undefined;

  /**
   * The format of the flow log record.
   *
   * @public
   */
  LogFormat?: string | undefined;

  /**
   * The tags for the flow log.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * The maximum interval of time, in seconds, during which a flow of packets is captured and aggregated into a flow log record.
   *
   * When a network interface is attached to a [Nitro-based
   * instance](https://docs.aws.amazon.com/ec2/latest/instancetypes/ec2-nitro-instances.html), the aggregation interval is always 60 seconds
   * (1 minute) or less, regardless of the specified value.
   *
   * Valid Values: `60` | `600`
   *
   * @public
   */
  MaxAggregationInterval?: number | undefined;

  /**
   * The destination options.
   *
   * @public
   */
  DestinationOptions?: DestinationOptionsResponse | undefined;

  /**
   * The tag configuration associated with the Flow Logs Amazon EC2 Tags feature fields in your custom log format.
   *
   * @public
   */
  TagFieldSpecifications?: TagFieldSpecificationResponse[] | undefined;
}

/**
 * @public
 */
export interface DescribeFlowLogsResult {
  /**
   * Information about the flow logs.
   *
   * @public
   */
  FlowLogs?: FlowLog[] | undefined;

  /**
   * The token to request the next page of items. This value is `null` when there are no more items to return.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface DescribeFpgaImageAttributeRequest {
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
   * The AFI attribute.
   *
   * @public
   */
  Attribute: FpgaImageAttributeName | undefined;
}

/**
 * Describes a load permission.
 *
 * @public
 */
export interface LoadPermission {
  /**
   * The Amazon Web Services account ID.
   *
   * @public
   */
  UserId?: string | undefined;

  /**
   * The name of the group.
   *
   * @public
   */
  Group?: PermissionGroup | undefined;
}

/**
 * Describes a product code.
 *
 * @public
 */
export interface ProductCode {
  /**
   * The product code.
   *
   * @public
   */
  ProductCodeId?: string | undefined;

  /**
   * The type of product code.
   *
   * @public
   */
  ProductCodeType?: ProductCodeValues | undefined;
}

/**
 * Describes an Amazon FPGA image (AFI) attribute.
 *
 * @public
 */
export interface FpgaImageAttribute {
  /**
   * The ID of the AFI.
   *
   * @public
   */
  FpgaImageId?: string | undefined;

  /**
   * The name of the AFI.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * The description of the AFI.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The load permissions.
   *
   * @public
   */
  LoadPermissions?: LoadPermission[] | undefined;

  /**
   * The product codes.
   *
   * @public
   */
  ProductCodes?: ProductCode[] | undefined;
}

/**
 * @public
 */
export interface DescribeFpgaImageAttributeResult {
  /**
   * Information about the attribute.
   *
   * @public
   */
  FpgaImageAttribute?: FpgaImageAttribute | undefined;
}

/**
 * @public
 */
export interface DescribeFpgaImagesRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The AFI IDs.
   *
   * @public
   */
  FpgaImageIds?: string[] | undefined;

  /**
   * Filters the AFI by owner. Specify an Amazon Web Services account ID, `self` (owner is the sender of the request), or an Amazon Web
   * Services owner alias (valid values are `amazon` | `aws-marketplace`).
   *
   * @public
   */
  Owners?: string[] | undefined;

  /**
   * The filters.
   *
   * - `create-time` - The creation time of the AFI.
   * - `fpga-image-id` - The FPGA image identifier (AFI ID).
   * - `fpga-image-global-id` - The global FPGA image identifier (AGFI ID).
   * - `name` - The name of the AFI.
   * - `owner-id` - The Amazon Web Services account ID of the AFI owner.
   * - `product-code` - The product code.
   * - `shell-version` - The version of the Amazon Web Services Shell that was used to create the bitstream.
   * - `state` - The state of the AFI (`pending` | `failed` | `available` | `unavailable`).
   * - `tag`:&lt;key&gt; - The key/value combination of a tag assigned to the resource. Use the tag key in the filter name and the tag value
   *   as the filter value. For example, to find all resources that have a tag with the key `Owner` and the value `TeamA`, specify
   *   `tag:Owner` for the filter name and `TeamA` for the filter value.
   * - `tag-key` - The key of a tag assigned to the resource. Use this filter to find all resources assigned a tag with a specific key,
   *   regardless of the tag value.
   * - `update-time` - The time of the most recent update.
   *
   * @public
   */
  Filters?: Filter[] | undefined;

  /**
   * The token to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to return in a single call.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * Describes the data that identifies an Amazon FPGA image (AFI) on the PCI bus.
 *
 * @public
 */
export interface PciId {
  /**
   * The ID of the device.
   *
   * @public
   */
  DeviceId?: string | undefined;

  /**
   * The ID of the vendor.
   *
   * @public
   */
  VendorId?: string | undefined;

  /**
   * The ID of the subsystem.
   *
   * @public
   */
  SubsystemId?: string | undefined;

  /**
   * The ID of the vendor for the subsystem.
   *
   * @public
   */
  SubsystemVendorId?: string | undefined;
}

/**
 * Describes the state of the bitstream generation process for an Amazon FPGA image (AFI).
 *
 * @public
 */
export interface FpgaImageState {
  /**
   * The state. The following are the possible values:
   *
   * - `pending` - AFI bitstream generation is in progress.
   * - `available` - The AFI is available for use.
   * - `failed` - AFI bitstream generation failed.
   * - `unavailable` - The AFI is no longer available for use.
   *
   * @public
   */
  Code?: FpgaImageStateCode | undefined;

  /**
   * If the state is `failed`, this is the error message.
   *
   * @public
   */
  Message?: string | undefined;
}

/**
 * Describes an Amazon FPGA image (AFI).
 *
 * @public
 */
export interface FpgaImage {
  /**
   * The FPGA image identifier (AFI ID).
   *
   * @public
   */
  FpgaImageId?: string | undefined;

  /**
   * The global FPGA image identifier (AGFI ID).
   *
   * @public
   */
  FpgaImageGlobalId?: string | undefined;

  /**
   * The name of the AFI.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * The description of the AFI.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The version of the Amazon Web Services Shell that was used to create the bitstream.
   *
   * @public
   */
  ShellVersion?: string | undefined;

  /**
   * Information about the PCI bus.
   *
   * @public
   */
  PciId?: PciId | undefined;

  /**
   * Information about the state of the AFI.
   *
   * @public
   */
  State?: FpgaImageState | undefined;

  /**
   * The date and time the AFI was created.
   *
   * @public
   */
  CreateTime?: Date | undefined;

  /**
   * The time of the most recent update to the AFI.
   *
   * @public
   */
  UpdateTime?: Date | undefined;

  /**
   * The ID of the Amazon Web Services account that owns the AFI.
   *
   * @public
   */
  OwnerId?: string | undefined;

  /**
   * The alias of the AFI owner. Possible values include `self`, `amazon`, and `aws-marketplace`.
   *
   * @public
   */
  OwnerAlias?: string | undefined;

  /**
   * The product codes for the AFI.
   *
   * @public
   */
  ProductCodes?: ProductCode[] | undefined;

  /**
   * Any tags assigned to the AFI.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * Indicates whether the AFI is public.
   *
   * @public
   */
  Public?: boolean | undefined;

  /**
   * Indicates whether data retention support is enabled for the AFI.
   *
   * @public
   */
  DataRetentionSupport?: boolean | undefined;

  /**
   * The instance types supported by the AFI.
   *
   * @public
   */
  InstanceTypes?: string[] | undefined;
}

/**
 * @public
 */
export interface DescribeFpgaImagesResult {
  /**
   * Information about the FPGA images.
   *
   * @public
   */
  FpgaImages?: FpgaImage[] | undefined;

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
export interface DescribeHostReservationOfferingsRequest {
  /**
   * The filters.
   *
   * - `instance-family` - The instance family of the offering (for example, `m4`).
   * - `payment-option` - The payment option (`NoUpfront` | `PartialUpfront` | `AllUpfront`).
   *
   * @public
   */
  Filter?: Filter[] | undefined;

  /**
   * This is the maximum duration of the reservation to purchase, specified in seconds. Reservations are available in one-year and
   * three-year terms. The number of seconds specified must be the number of seconds in a year (365x24x60x60) times one of the supported
   * durations (1 or 3). For example, specify 94608000 for three years.
   *
   * @public
   */
  MaxDuration?: number | undefined;

  /**
   * The maximum number of results to return for the request in a single page. The remaining results can be seen by sending another request
   * with the returned `nextToken` value. This value can be between 5 and 500. If `maxResults` is given a larger value than 500, you receive
   * an error.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * This is the minimum duration of the reservation you'd like to purchase, specified in seconds. Reservations are available in one-year
   * and three-year terms. The number of seconds specified must be the number of seconds in a year (365x24x60x60) times one of the supported
   * durations (1 or 3). For example, specify 31536000 for one year.
   *
   * @public
   */
  MinDuration?: number | undefined;

  /**
   * The token to use to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The ID of the reservation offering.
   *
   * @public
   */
  OfferingId?: string | undefined;
}

/**
 * Details about the Dedicated Host Reservation offering.
 *
 * @public
 */
export interface HostOffering {
  /**
   * The currency of the offering.
   *
   * @public
   */
  CurrencyCode?: CurrencyCodeValues | undefined;

  /**
   * The duration of the offering (in seconds).
   *
   * @public
   */
  Duration?: number | undefined;

  /**
   * The hourly price of the offering.
   *
   * @public
   */
  HourlyPrice?: string | undefined;

  /**
   * The instance family of the offering.
   *
   * @public
   */
  InstanceFamily?: string | undefined;

  /**
   * The ID of the offering.
   *
   * @public
   */
  OfferingId?: string | undefined;

  /**
   * The available payment option.
   *
   * @public
   */
  PaymentOption?: PaymentOption | undefined;

  /**
   * The upfront price of the offering. Does not apply to No Upfront offerings.
   *
   * @public
   */
  UpfrontPrice?: string | undefined;
}

/**
 * @public
 */
export interface DescribeHostReservationOfferingsResult {
  /**
   * The token to use to retrieve the next page of results. This value is `null` when there are no more results to return.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * Information about the offerings.
   *
   * @public
   */
  OfferingSet?: HostOffering[] | undefined;
}

/**
 * @public
 */
export interface DescribeHostReservationsRequest {
  /**
   * The filters.
   *
   * - `instance-family` - The instance family (for example, `m4`).
   * - `payment-option` - The payment option (`NoUpfront` | `PartialUpfront` | `AllUpfront`).
   * - `state` - The state of the reservation (`payment-pending` | `payment-failed` | `active` | `retired`).
   * - `tag:<key>` - The key/value combination of a tag assigned to the resource. Use the tag key in the filter name and the tag value as
   *   the filter value. For example, to find all resources that have a tag with the key `Owner` and the value `TeamA`, specify `tag:Owner`
   *   for the filter name and `TeamA` for the filter value.
   * - `tag-key` - The key of a tag assigned to the resource. Use this filter to find all resources assigned a tag with a specific key,
   *   regardless of the tag value.
   *
   * @public
   */
  Filter?: Filter[] | undefined;

  /**
   * The host reservation IDs.
   *
   * @public
   */
  HostReservationIdSet?: string[] | undefined;

  /**
   * The maximum number of results to return for the request in a single page. The remaining results can be seen by sending another request
   * with the returned `nextToken` value. This value can be between 5 and 500. If `maxResults` is given a larger value than 500, you receive
   * an error.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The token to use to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Details about the Dedicated Host Reservation and associated Dedicated Hosts.
 *
 * @public
 */
export interface HostReservation {
  /**
   * The number of Dedicated Hosts the reservation is associated with.
   *
   * @public
   */
  Count?: number | undefined;

  /**
   * The currency in which the `upfrontPrice` and `hourlyPrice` amounts are specified. At this time, the only supported currency is `USD`.
   *
   * @public
   */
  CurrencyCode?: CurrencyCodeValues | undefined;

  /**
   * The length of the reservation's term, specified in seconds. Can be `31536000 (1 year)` | `94608000 (3 years)`.
   *
   * @public
   */
  Duration?: number | undefined;

  /**
   * The date and time that the reservation ends.
   *
   * @public
   */
  End?: Date | undefined;

  /**
   * The IDs of the Dedicated Hosts associated with the reservation.
   *
   * @public
   */
  HostIdSet?: string[] | undefined;

  /**
   * The ID of the reservation that specifies the associated Dedicated Hosts.
   *
   * @public
   */
  HostReservationId?: string | undefined;

  /**
   * The hourly price of the reservation.
   *
   * @public
   */
  HourlyPrice?: string | undefined;

  /**
   * The instance family of the Dedicated Host Reservation. The instance family on the Dedicated Host must be the same in order for it to
   * benefit from the reservation.
   *
   * @public
   */
  InstanceFamily?: string | undefined;

  /**
   * The ID of the reservation. This remains the same regardless of which Dedicated Hosts are associated with it.
   *
   * @public
   */
  OfferingId?: string | undefined;

  /**
   * The payment option selected for this reservation.
   *
   * @public
   */
  PaymentOption?: PaymentOption | undefined;

  /**
   * The date and time that the reservation started.
   *
   * @public
   */
  Start?: Date | undefined;

  /**
   * The state of the reservation.
   *
   * @public
   */
  State?: ReservationState | undefined;

  /**
   * The upfront price of the reservation.
   *
   * @public
   */
  UpfrontPrice?: string | undefined;

  /**
   * Any tags assigned to the Dedicated Host Reservation.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface DescribeHostReservationsResult {
  /**
   * Details about the reservation's configuration.
   *
   * @public
   */
  HostReservationSet?: HostReservation[] | undefined;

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
export interface DescribeHostsRequest {
  /**
   * The IDs of the Dedicated Hosts. The IDs are used for targeted instance launches.
   *
   * @public
   */
  HostIds?: string[] | undefined;

  /**
   * The token to use to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to return for the request in a single page. The remaining results can be seen by sending another request
   * with the returned `nextToken` value. This value can be between 5 and 500. If `maxResults` is given a larger value than 500, you receive
   * an error.
   *
   * You cannot specify this parameter and the host IDs parameter in the same request.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The filters.
   *
   * - `auto-placement` - Whether auto-placement is enabled or disabled (`on` | `off`).
   * - `availability-zone` - The Availability Zone of the host.
   * - `client-token` - The idempotency token that you provided when you allocated the host.
   * - `host-reservation-id` - The ID of the reservation assigned to this host.
   * - `instance-type` - The instance type size that the Dedicated Host is configured to support.
   * - `state` - The allocation state of the Dedicated Host (`available` | `under-assessment` | `permanent-failure` | `released` |
   *   `released-permanent-failure`).
   * - `tag-key` - The key of a tag assigned to the resource. Use this filter to find all resources assigned a tag with a specific key,
   *   regardless of the tag value.
   *
   * @public
   */
  Filter?: Filter[] | undefined;
}

/**
 * Information about the number of instances that can be launched onto the Dedicated Host.
 *
 * @public
 */
export interface InstanceCapacity {
  /**
   * The number of instances that can be launched onto the Dedicated Host based on the host's available capacity.
   *
   * @public
   */
  AvailableCapacity?: number | undefined;

  /**
   * The instance type supported by the Dedicated Host.
   *
   * @public
   */
  InstanceType?: string | undefined;

  /**
   * The total number of instances that can be launched onto the Dedicated Host if there are no instances running on it.
   *
   * @public
   */
  TotalCapacity?: number | undefined;
}

/**
 * The capacity information for instances that can be launched onto the Dedicated Host.
 *
 * @public
 */
export interface AvailableCapacity {
  /**
   * The number of instances that can be launched onto the Dedicated Host depending on the host's available capacity. For Dedicated Hosts
   * that support multiple instance types, this parameter represents the number of instances for each instance size that is supported on the
   * host.
   *
   * @public
   */
  AvailableInstanceCapacity?: InstanceCapacity[] | undefined;

  /**
   * The number of vCPUs available for launching instances onto the Dedicated Host.
   *
   * @public
   */
  AvailableVCpus?: number | undefined;
}

/**
 * Contains the CPU options for a Dedicated Host, including AMD Secure Encrypted Virtualization-Secure Nested Paging (AMD SEV-SNP)
 * settings.
 *
 * @public
 */
export interface HostCpuOptions {
  /**
   * Specifies whether AMD Secure Encrypted Virtualization-Secure Nested Paging (AMD SEV-SNP) is enabled or disabled for the Dedicated Host.
   * If you don't specify a value, AMD SEV-SNP is `disabled`.
   *
   * @public
   */
  AmdSevSnp?: AmdSevSnp | undefined;
}

/**
 * Describes the properties of a Dedicated Host.
 *
 * @public
 */
export interface HostProperties {
  /**
   * The number of cores on the Dedicated Host.
   *
   * @public
   */
  Cores?: number | undefined;

  /**
   * The instance type supported by the Dedicated Host. For example, `m5.large`. If the host supports multiple instance types,
   * no **instanceType** is returned.
   *
   * @public
   */
  InstanceType?: string | undefined;

  /**
   * The instance family supported by the Dedicated Host. For example, `m5`.
   *
   * @public
   */
  InstanceFamily?: string | undefined;

  /**
   * The number of sockets on the Dedicated Host.
   *
   * @public
   */
  Sockets?: number | undefined;

  /**
   * The total number of vCPUs on the Dedicated Host.
   *
   * @public
   */
  TotalVCpus?: number | undefined;
}

/**
 * Describes an instance running on a Dedicated Host.
 *
 * @public
 */
export interface HostInstance {
  /**
   * The ID of instance that is running on the Dedicated Host.
   *
   * @public
   */
  InstanceId?: string | undefined;

  /**
   * The instance type (for example, `m3.medium`) of the running instance.
   *
   * @public
   */
  InstanceType?: string | undefined;

  /**
   * The ID of the Amazon Web Services account that owns the instance.
   *
   * @public
   */
  OwnerId?: string | undefined;
}

/**
 * Describes the properties of the Dedicated Host.
 *
 * @public
 */
export interface Host {
  /**
   * Whether auto-placement is on or off.
   *
   * @public
   */
  AutoPlacement?: AutoPlacement | undefined;

  /**
   * The Availability Zone of the Dedicated Host.
   *
   * @public
   */
  AvailabilityZone?: string | undefined;

  /**
   * Information about the instances running on the Dedicated Host.
   *
   * @public
   */
  AvailableCapacity?: AvailableCapacity | undefined;

  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. For more information, see [Ensuring
   * Idempotency](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html).
   *
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * The ID of the Dedicated Host.
   *
   * @public
   */
  HostId?: string | undefined;

  /**
   * The hardware specifications of the Dedicated Host.
   *
   * @public
   */
  HostProperties?: HostProperties | undefined;

  /**
   * The reservation ID of the Dedicated Host. This returns a `null` response if the Dedicated Host doesn't have an associated reservation.
   *
   * @public
   */
  HostReservationId?: string | undefined;

  /**
   * The IDs and instance type that are currently running on the Dedicated Host.
   *
   * @public
   */
  Instances?: HostInstance[] | undefined;

  /**
   * The Dedicated Host's state.
   *
   * @public
   */
  State?: AllocationState | undefined;

  /**
   * The time that the Dedicated Host was allocated.
   *
   * @public
   */
  AllocationTime?: Date | undefined;

  /**
   * The time that the Dedicated Host was released.
   *
   * @public
   */
  ReleaseTime?: Date | undefined;

  /**
   * Any tags assigned to the Dedicated Host.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * Indicates whether host recovery is enabled or disabled for the Dedicated Host.
   *
   * @public
   */
  HostRecovery?: HostRecovery | undefined;

  /**
   * Indicates whether the Dedicated Host supports multiple instance types of the same instance family. If the value is `on`, the Dedicated
   * Host supports multiple instance types in the instance family. If the value is `off`, the Dedicated Host supports a single instance type
   * only.
   *
   * @public
   */
  AllowsMultipleInstanceTypes?: AllowsMultipleInstanceTypes | undefined;

  /**
   * The ID of the Amazon Web Services account that owns the Dedicated Host.
   *
   * @public
   */
  OwnerId?: string | undefined;

  /**
   * The ID of the Availability Zone in which the Dedicated Host is allocated.
   *
   * @public
   */
  AvailabilityZoneId?: string | undefined;

  /**
   * Indicates whether the Dedicated Host is in a host resource group. If **memberOfServiceLinkedResourceGroup** is `true`, the host is in a
   * host resource group; otherwise, it is not.
   *
   * @public
   */
  MemberOfServiceLinkedResourceGroup?: boolean | undefined;

  /**
   * The Amazon Resource Name (ARN) of the Amazon Web Services Outpost on which the Dedicated Host is allocated.
   *
   * @public
   */
  OutpostArn?: string | undefined;

  /**
   * Indicates whether host maintenance is enabled or disabled for the Dedicated Host.
   *
   * @public
   */
  HostMaintenance?: HostMaintenance | undefined;

  /**
   * The ID of the Outpost hardware asset on which the Dedicated Host is allocated.
   *
   * @public
   */
  AssetId?: string | undefined;

  /**
   * The CPU options for the Dedicated Host, including AMD Secure Encrypted Virtualization-Secure Nested Paging (AMD SEV-SNP) settings.
   *
   * @public
   */
  CpuOptions?: HostCpuOptions | undefined;
}

/**
 * @public
 */
export interface DescribeHostsResult {
  /**
   * Information about the Dedicated Hosts.
   *
   * @public
   */
  Hosts?: Host[] | undefined;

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
export interface DescribeIamInstanceProfileAssociationsRequest {
  /**
   * The IAM instance profile associations.
   *
   * @public
   */
  AssociationIds?: string[] | undefined;

  /**
   * The filters.
   *
   * - `instance-id` - The ID of the instance.
   * - `state` - The state of the association (`associating` | `associated` | `disassociating`).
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
}

/**
 * @public
 */
export interface DescribeIamInstanceProfileAssociationsResult {
  /**
   * Information about the IAM instance profile associations.
   *
   * @public
   */
  IamInstanceProfileAssociations?: IamInstanceProfileAssociation[] | undefined;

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
export interface DescribeIdentityIdFormatRequest {
  /**
   * The type of resource: `bundle` | `conversion-task` | `customer-gateway` | `dhcp-options` | `elastic-ip-allocation` |
   * `elastic-ip-association` | `export-task` | `flow-log` | `image` | `import-task` | `instance` | `internet-gateway` | `network-acl` |
   * `network-acl-association` | `network-interface` | `network-interface-attachment` | `prefix-list` | `reservation` | `route-table` |
   * `route-table-association` | `security-group` | `snapshot` | `subnet` | `subnet-cidr-block-association` | `volume` | `vpc` |
   * `vpc-cidr-block-association` | `vpc-endpoint` | `vpc-peering-connection` | `vpn-connection` | `vpn-gateway`
   *
   * @public
   */
  Resource?: string | undefined;

  /**
   * The ARN of the principal, which can be an IAM role, IAM user, or the root user.
   *
   * @public
   */
  PrincipalArn: string | undefined;
}

/**
 * @public
 */
export interface DescribeIdentityIdFormatResult {
  /**
   * Information about the ID format for the resources.
   *
   * @public
   */
  Statuses?: IdFormat[] | undefined;
}

/**
 * @public
 */
export interface DescribeIdFormatRequest {
  /**
   * The type of resource: `bundle` | `conversion-task` | `customer-gateway` | `dhcp-options` | `elastic-ip-allocation` |
   * `elastic-ip-association` | `export-task` | `flow-log` | `image` | `import-task` | `instance` | `internet-gateway` | `network-acl` |
   * `network-acl-association` | `network-interface` | `network-interface-attachment` | `prefix-list` | `reservation` | `route-table` |
   * `route-table-association` | `security-group` | `snapshot` | `subnet` | `subnet-cidr-block-association` | `volume` | `vpc` |
   * `vpc-cidr-block-association` | `vpc-endpoint` | `vpc-peering-connection` | `vpn-connection` | `vpn-gateway`
   *
   * @public
   */
  Resource?: string | undefined;
}

/**
 * @public
 */
export interface DescribeIdFormatResult {
  /**
   * Information about the ID format for the resource.
   *
   * @public
   */
  Statuses?: IdFormat[] | undefined;
}

/**
 * Contains the parameters for DescribeImageAttribute.
 *
 * @public
 */
export interface DescribeImageAttributeRequest {
  /**
   * The AMI attribute.
   *
   * **Note**: The `blockDeviceMapping` attribute is deprecated. Using this attribute returns the `Client.AuthFailure` error. To get
   * information about the block device mappings for an AMI, describe the image instead.
   *
   * @public
   */
  Attribute: ImageAttributeName | undefined;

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
 * Describes a launch permission.
 *
 * @public
 */
export interface LaunchPermission {
  /**
   * The Amazon Resource Name (ARN) of an organization.
   *
   * @public
   */
  OrganizationArn?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of an organizational unit (OU).
   *
   * @public
   */
  OrganizationalUnitArn?: string | undefined;

  /**
   * The Amazon Web Services account ID.
   *
   * Constraints: Up to 10 000 account IDs can be specified in a single request.
   *
   * @public
   */
  UserId?: string | undefined;

  /**
   * The name of the group.
   *
   * @public
   */
  Group?: PermissionGroup | undefined;
}

/**
 * Describes an image attribute.
 *
 * @public
 */
export interface ImageAttribute {
  /**
   * A description for the AMI.
   *
   * @public
   */
  Description?: AttributeValue | undefined;

  /**
   * The kernel ID.
   *
   * @public
   */
  KernelId?: AttributeValue | undefined;

  /**
   * The RAM disk ID.
   *
   * @public
   */
  RamdiskId?: AttributeValue | undefined;

  /**
   * Indicates whether enhanced networking with the Intel 82599 Virtual Function interface is enabled.
   *
   * @public
   */
  SriovNetSupport?: AttributeValue | undefined;

  /**
   * The boot mode.
   *
   * @public
   */
  BootMode?: AttributeValue | undefined;

  /**
   * If the image is configured for NitroTPM support, the value is `v2.0`.
   *
   * @public
   */
  TpmSupport?: AttributeValue | undefined;

  /**
   * Base64 representation of the non-volatile UEFI variable store. To retrieve the UEFI data, use the
   * [GetInstanceUefiData](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_GetInstanceUefiData) command. You can inspect and
   * modify the UEFI data by using the [python-uefivars tool](https://github.com/awslabs/python-uefivars) on GitHub. For more information,
   * see [UEFI Secure Boot for Amazon EC2 instances](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/uefi-secure-boot.html) in
   * the *Amazon EC2 User Guide*.
   *
   * @public
   */
  UefiData?: AttributeValue | undefined;

  /**
   * The date and time, in [ISO 8601 date-time format](http://www.iso.org/iso/iso8601), when the AMI was last used to launch an EC2
   * instance. When the AMI is used to launch an instance, there is a 24-hour delay before that usage is reported.
   *
   * > **Note:** `lastLaunchedTime` data is available starting April 2017.
   *
   * @public
   */
  LastLaunchedTime?: AttributeValue | undefined;

  /**
   * If `v2.0`, it indicates that IMDSv2 is specified in the AMI. Instances launched from this AMI will have `HttpTokens` automatically set
   * to `required` so that, by default, the instance requires that IMDSv2 is used when requesting instance metadata. In addition,
   * `HttpPutResponseHopLimit` is set to `2`. For more information, see [Configure the
   * AMI](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-IMDS-new-instances.html#configure-IMDS-new-instances-ami-configuration)
   * in the *Amazon EC2 User Guide*.
   *
   * @public
   */
  ImdsSupport?: AttributeValue | undefined;

  /**
   * Indicates whether deregistration protection is enabled for the AMI.
   *
   * @public
   */
  DeregistrationProtection?: AttributeValue | undefined;

  /**
   * The ID of the AMI.
   *
   * @public
   */
  ImageId?: string | undefined;

  /**
   * The launch permissions.
   *
   * @public
   */
  LaunchPermissions?: LaunchPermission[] | undefined;

  /**
   * The product codes.
   *
   * @public
   */
  ProductCodes?: ProductCode[] | undefined;

  /**
   * The block device mapping entries.
   *
   * @public
   */
  BlockDeviceMappings?: BlockDeviceMapping[] | undefined;
}

/**
 * The options that affect the scope of the response.
 *
 * @public
 */
export interface ResourceTypeOption {
  /**
   * The name of the option.
   *
   * - For `ec2:Instance`:
   *
   *   Specify `state-name` - The current state of the EC2 instance.
   * - For `ec2:LaunchTemplate`:
   *
   *   Specify `version-depth` - The number of launch template versions to check, starting from the most recent version.
   *
   * @public
   */
  OptionName?: ImageReferenceOptionName | undefined;

  /**
   * A value for the specified option.
   *
   * - For `state-name`:
   *
   *   - Valid values: `pending` | `running` | `shutting-down` | `terminated` | `stopping` | `stopped`
   *   - Default: All states
   * - For `version-depth`:
   *
   *   - Valid values: Integers between `1` and `10000`
   *   - Default: `10`
   *
   * @public
   */
  OptionValues?: string[] | undefined;
}

/**
 * A resource type to check for image references. Associated options can also be specified if the resource type is an EC2 instance or
 * launch template.
 *
 * @public
 */
export interface ResourceTypeRequest {
  /**
   * The resource type.
   *
   * @public
   */
  ResourceType?: ImageReferenceResourceType | undefined;

  /**
   * The options that affect the scope of the response. Valid only when `ResourceType` is `ec2:Instance` or `ec2:LaunchTemplate`.
   *
   * @public
   */
  ResourceTypeOptions?: ResourceTypeOption[] | undefined;
}

/**
 * @public
 */
export interface DescribeImageReferencesRequest {
  /**
   * The IDs of the images to check for resource references.
   *
   * @public
   */
  ImageIds: string[] | undefined;

  /**
   * Specifies whether to check all supported Amazon Web Services resource types for image references. When specified, default values are
   * applied for `ResourceTypeOptions`. For the default values, see [How AMI reference checks
   * work](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-ami-references.html#how-ami-references-works) in the *Amazon EC2 User
   * Guide*. If you also specify `ResourceTypes` with `ResourceTypeOptions`, your specified values override the default values.
   *
   * Supported resource types: `ec2:Instance` | `ec2:LaunchTemplate` | `ssm:Parameter` | `imagebuilder:ImageRecipe` |
   * `imagebuilder:ContainerRecipe`
   *
   * Either `IncludeAllResourceTypes` or `ResourceTypes` must be specified.
   *
   * @public
   */
  IncludeAllResourceTypes?: boolean | undefined;

  /**
   * The Amazon Web Services resource types to check for image references.
   *
   * Either `IncludeAllResourceTypes` or `ResourceTypes` must be specified.
   *
   * @public
   */
  ResourceTypes?: ResourceTypeRequest[] | undefined;

  /**
   * The token returned from a previous paginated request. Pagination continues from the end of the items returned by the previous request.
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

  /**
   * The maximum number of items to return for this request. To get the next page of items, make another request with the token returned in
   * the output. For more information, see
   * [Pagination](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Query-Requests.html#api-pagination).
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * A resource that is referencing an image.
 *
 * @public
 */
export interface ImageReference {
  /**
   * The ID of the referenced image.
   *
   * @public
   */
  ImageId?: string | undefined;

  /**
   * The type of resource referencing the image.
   *
   * @public
   */
  ResourceType?: ImageReferenceResourceType | undefined;

  /**
   * The Amazon Resource Name (ARN) of the resource referencing the image.
   *
   * @public
   */
  Arn?: string | undefined;
}

/**
 * @public
 */
export interface DescribeImageReferencesResult {
  /**
   * The token to include in another request to get the next page of items. This value is `null` when there are no more items to return.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The resources that are referencing the specified images.
   *
   * @public
   */
  ImageReferences?: ImageReference[] | undefined;
}

/**
 * @public
 */
export interface DescribeImagesRequest {
  /**
   * Scopes the images by users with explicit launch permissions. Specify an Amazon Web Services account ID, `self` (the sender of the
   * request), or `all` (public AMIs).
   *
   * - If you specify an Amazon Web Services account ID that is not your own, only AMIs shared with that specific Amazon Web Services
   *   account ID are returned. However, AMIs that are shared with the account’s organization or organizational unit (OU) are not returned.
   * - If you specify `self` or your own Amazon Web Services account ID, AMIs shared with your account are returned. In addition, AMIs that
   *   are shared with the organization or OU of which you are member are also returned.
   * - If you specify `all`, all public AMIs are returned.
   *
   * @public
   */
  ExecutableUsers?: string[] | undefined;

  /**
   * The image IDs.
   *
   * Default: Describes all images available to you.
   *
   * @public
   */
  ImageIds?: string[] | undefined;

  /**
   * Scopes the results to images with the specified owners. You can specify a combination of Amazon Web Services account IDs, `self`,
   * `amazon`, `aws-backup-vault`, and `aws-marketplace`. If you omit this parameter, the results include all images for which you have
   * launch permissions, regardless of ownership.
   *
   * @public
   */
  Owners?: string[] | undefined;

  /**
   * Specifies whether to include deprecated AMIs.
   *
   * Default: No deprecated AMIs are included in the response.
   *
   * > **Note:** If you are the AMI owner, all deprecated AMIs appear in the response regardless of what you specify for this parameter.
   *
   * @public
   */
  IncludeDeprecated?: boolean | undefined;

  /**
   * Specifies whether to include disabled AMIs.
   *
   * Default: No disabled AMIs are included in the response.
   *
   * @public
   */
  IncludeDisabled?: boolean | undefined;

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
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The filters.
   *
   * - `architecture` - The image architecture (`i386` | `x86_64` | `arm64` | `x86_64_mac` | `arm64_mac`).
   * - `block-device-mapping.delete-on-termination` - A Boolean value that indicates whether the Amazon EBS volume is deleted on instance
   *   termination.
   * - `block-device-mapping.device-name` - The device name specified in the block device mapping (for example, `/dev/sdh` or `xvdh`).
   * - `block-device-mapping.snapshot-id` - The ID of the snapshot used for the Amazon EBS volume.
   * - `block-device-mapping.volume-size` - The volume size of the Amazon EBS volume, in GiB.
   * - `block-device-mapping.volume-type` - The volume type of the Amazon EBS volume (`io1` | `io2` | `io2a` | `gp2` | `gp3` | `gp3a` |
   *   `sc1`| `st1` | `standard`).
   * - `block-device-mapping.encrypted` - A Boolean that indicates whether the Amazon EBS volume is encrypted.
   * - `boot-mode` – The boot mode of the image (`legacy-bios` | `uefi` | `uefi-preferred`).
   * - `creation-date` - The time when the image was created, in the ISO 8601 format in the UTC time zone (YYYY-MM-DDThh:mm:ss.sssZ), for
   *   example, `2021-09-29T11:04:43.305Z`. You can use a wildcard (`*`), for example, `2021-09-29T*`, which matches an entire day.
   * - `description` - The description of the image (provided during image creation).
   * - `ena-support` - A Boolean that indicates whether enhanced networking with ENA is enabled.
   * - `free-tier-eligible` - A Boolean that indicates whether this image can be used under the Amazon Web Services Free Tier (`true` |
   *   `false`).
   * - `hypervisor` - The hypervisor type (`ovm` | `xen`).
   * - `image-allowed` - A Boolean that indicates whether the image meets the criteria specified for Allowed AMIs.
   * - `image-id` - The ID of the image.
   * - `image-watermark.source-image-creation-time` - The creation date of the source AMI, in the ISO 8601 format in the UTC time zone
   *   (`YYYY-MM-DDTHH:MM:SS.ssssss+HH:MM`). You can use a wildcard (`*`), for example, `2021-09-29T*`, which matches an entire day.
   * - `image-watermark.source-image-id` - The ID of the AMI to which the watermark was originally attached.
   * - `image-watermark.source-image-region` - The Region where the watermark was originally attached.
   * - `image-watermark.watermark-creation-time` - The date and time the watermark was attached to the AMI, in the ISO 8601 format in the
   *   UTC time zone (`YYYY-MM-DDTHH:MM:SS.ssssss+HH:MM`). You can use a wildcard (`*`), for example, `2021-09-29T*`, which matches an
   *   entire day.
   * - `image-watermark.watermark-key` - The watermark identifier, in `accountId:watermarkName` format (for example,
   *   `123456789012:approvedAmi`).
   * - `image-type` - The image type (`machine` | `kernel` | `ramdisk`).
   * - `instance-type-specification.supported-instance-type` – The instance types that are compatible with the AMI, as specified by the AMI
   *   owner. Values can be individual instance types (for example, `t3.micro`) or wildcard patterns that match multiple instance types (for
   *   example, `t3.*`).
   * - `instance-type-specification.unsupported-instance-type` – The instance types that are not compatible with the AMI, as specified by
   *   the AMI owner. Values can be individual instance types (for example, `t3.micro`) or wildcard patterns that match multiple instance
   *   types (for example, `t3.*`).
   * - `is-public` - A Boolean that indicates whether the image is public.
   * - `kernel-id` - The kernel ID.
   * - `manifest-location` - The location of the image manifest.
   * - `name` - The name of the AMI (provided during image creation).
   * - `owner-alias` - The owner alias (`amazon` | `aws-backup-vault` | `aws-marketplace`). The valid aliases are defined in an
   *   Amazon-maintained list. This is not the Amazon Web Services account alias that can be set using the IAM console. We recommend that
   *   you use the **Owner** request parameter instead of this filter.
   * - `owner-id` - The Amazon Web Services account ID of the owner. We recommend that you use the **Owner** request parameter instead of
   *   this filter.
   * - `owner-organization-path` - The organization path of the owning account, in the format of the `aws:PrincipalOrgPaths` condition key
   *   (for example, `o-123/r-xxx/ou-def/ou-abc/`).
   * - `platform` - The platform. The only supported value is `windows`.
   * - `product-code` - The product code.
   * - `product-code.type` - The type of the product code (`marketplace`).
   * - `public-ssm-parameter-name` - The name of a public Systems Manager parameter associated with the AMI. The parameter must be in a
   *   trusted Amazon Web Services namespace under `aws/service/`. Returns all AMIs that have ever been associated with the parameter,
   *   including previous versions.
   * - `ramdisk-id` - The RAM disk ID.
   * - `root-device-name` - The device name of the root device volume (for example, `/dev/sda1`).
   * - `root-device-type` - The type of the root device volume (`ebs` | `instance-store`).
   * - `scan-result.critical-fix-available-since` - The earliest date and time, in the ISO 8601 format in the UTC time zone
   *   (YYYY-MM-DDThh:mm:ss.sssZ), at which Amazon Inspector reported a fix as available for a `critical` severity finding on the AMI.
   * - `scan-result.finding-scan-date` - The date and time, in the ISO 8601 format in the UTC time zone (YYYY-MM-DDThh:mm:ss.sssZ), of the
   *   most recent Amazon Inspector scan of the AMI.
   * - `scan-result.high-fix-available-since` - The earliest date and time, in the ISO 8601 format in the UTC time zone
   *   (YYYY-MM-DDThh:mm:ss.sssZ), at which Amazon Inspector reported a fix as available for a `high` severity finding on the AMI.
   * - `scan-result.highest-finding-severity-label` - The highest severity among the AMI's Amazon Inspector findings, whether or not a fix
   *   is available. The valid values are the following Amazon Inspector severity levels:
   *
   *   - `informational` - CVSS score of 0.
   *   - `low` - CVSS score of 0.1 to 3.9.
   *   - `medium` - CVSS score of 4.0 to 6.9.
   *   - `high` - CVSS score of 7.0 to 8.9.
   *   - `critical` - CVSS score of 9.0 to 10.0.
   * - `scan-result.informational-fix-available-since` - The earliest date and time, in the ISO 8601 format in the UTC time zone
   *   (YYYY-MM-DDThh:mm:ss.sssZ), at which Amazon Inspector reported a fix as available for an `informational` severity finding on the AMI.
   * - `scan-result.low-fix-available-since` - The earliest date and time, in the ISO 8601 format in the UTC time zone
   *   (YYYY-MM-DDThh:mm:ss.sssZ), at which Amazon Inspector reported a fix as available for a `low` severity finding on the AMI.
   * - `scan-result.medium-fix-available-since` - The earliest date and time, in the ISO 8601 format in the UTC time zone
   *   (YYYY-MM-DDThh:mm:ss.sssZ), at which Amazon Inspector reported a fix as available for a `medium` severity finding on the AMI.
   * - `source-image-id` - The ID of the source AMI from which the AMI was created.
   * - `source-image-region` - The Region of the source AMI.
   * - `source-instance-id` - The ID of the instance that the AMI was created from if the AMI was created using CreateImage. This filter is
   *   applicable only if the AMI was created using
   *   [CreateImage](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateImage.html).
   * - `state` - The state of the image (`available` | `pending` | `failed`).
   * - `state-reason-code` - The reason code for the state change.
   * - `state-reason-message` - The message for the state change.
   * - `sriov-net-support` - A value of `simple` indicates that enhanced networking with the Intel 82599 VF interface is enabled.
   * - `tag:<key>` - The key/value combination of a tag assigned to the resource. Use the tag key in the filter name and the tag value as
   *   the filter value. For example, to find all resources that have a tag with the key `Owner` and the value `TeamA`, specify `tag:Owner`
   *   for the filter name and `TeamA` for the filter value.
   * - `tag-key` - The key of a tag assigned to the resource. Use this filter to find all resources assigned a tag with a specific key,
   *   regardless of the tag value.
   * - `virtualization-type` - The virtualization type (`paravirtual` | `hvm`).
   *
   * @public
   */
  Filters?: Filter[] | undefined;
}

/**
 * Describes a watermark attached to an AMI.
 *
 * @public
 */
export interface ImageWatermark {
  /**
   * The watermark identifier, in `accountId:watermarkName` format (for example, `123456789012:approvedAmi`). The `accountId` portion is the
   * Amazon Web Services account ID of the watermark creator. The `watermarkName` portion is customer-provided.
   *
   * @public
   */
  WatermarkKey?: string | undefined;

  /**
   * The Region where the watermark was originally attached.
   *
   * @public
   */
  SourceImageRegion?: string | undefined;

  /**
   * The ID of the AMI to which the watermark was originally attached.
   *
   * @public
   */
  SourceImageId?: string | undefined;

  /**
   * The creation date of the source AMI, in the following format: *YYYY*-*MM*-*DD*T*HH*:*MM*:*SS*.*ssssss*+*HH*:*MM*.
   *
   * @public
   */
  SourceImageCreationTime?: Date | undefined;

  /**
   * The date and time the watermark was attached to the AMI, in the following format: *YYYY*-*MM*-*DD*T*HH*:*MM*:*SS*.*ssssss*+*HH*:*MM*.
   *
   * @public
   */
  WatermarkCreationTime?: Date | undefined;
}

/**
 * An instance type name or wildcard pattern in an instance type specification.
 *
 * @public
 */
export interface InstanceTypeItem {
  /**
   * The instance type or wildcard pattern (for example, `t3.*` or `m5.large`).
   *
   * @public
   */
  InstanceType?: string | undefined;
}

/**
 * Describes the instance type compatibility rules for an AMI, including lists of supported and unsupported instance type patterns.
 *
 * @public
 */
export interface InstanceTypeSpecification {
  /**
   * The instance types that the AMI supports.
   *
   * @public
   */
  SupportedInstanceTypes?: InstanceTypeItem[] | undefined;

  /**
   * The instance types that the AMI does not support.
   *
   * @public
   */
  UnsupportedInstanceTypes?: InstanceTypeItem[] | undefined;
}

/**
 * The organization path of the account that owns an AMI, as it was when the AMI was created.
 *
 * @public
 */
export interface OwnerOrganizationPath {
  /**
   * The organization path, in the format of the `aws:PrincipalOrgPaths` condition key. The path starts with the organization ID and the
   * root ID, followed by the organizational units (OUs) from the root down to the account's parent, for example
   * `o-123/r-xxx/ou-def/ou-abc/`.
   *
   * @public
   */
  Path?: string | undefined;
}

/**
 * The Amazon Inspector scan results for an AMI. This information is present only for AMIs that Amazon Inspector has scanned.
 *
 * When you share an AMI with other accounts, organizations, or organizational units (OUs), or make it public, its scan results are
 * available to the accounts that can use the AMI.
 *
 * The fix-available dates are specific to the AMI. Each date reflects when a fix became available for a finding on that AMI, not when the
 * vendor released the fix. As a result, a date can be later than the vendor's release date, and AMIs with the same vulnerability can have
 * different dates.
 *
 * @public
 */
export interface ScanResults {
  /**
   * The highest severity among the AMI's Amazon Inspector findings, whether or not a fix is available.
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
   * This value is present only if the AMI has at least one finding.
   *
   * @public
   */
  HighestFindingSeverityLabel?: SeverityLabel | undefined;

  /**
   * The date and time, in the ISO 8601 format in the UTC time zone (YYYY-MM-DDThh:mm:ss.sssZ), of the most recent Amazon Inspector scan of
   * the AMI.
   *
   * @public
   */
  FindingScanDate?: Date | undefined;

  /**
   * The earliest date and time, in the ISO 8601 format in the UTC time zone (YYYY-MM-DDThh:mm:ss.sssZ), at which Amazon Inspector reported
   * a fix as available for an `informational` severity finding on the AMI. This value is present only if the AMI has at least one
   * `informational` severity finding with a fix available. Amazon Inspector recomputes this value on each scan.
   *
   * @public
   */
  InformationalFixAvailableSince?: Date | undefined;

  /**
   * The earliest date and time, in the ISO 8601 format in the UTC time zone (YYYY-MM-DDThh:mm:ss.sssZ), at which Amazon Inspector reported
   * a fix as available for a `low` severity finding on the AMI. This value is present only if the AMI has at least one `low` severity
   * finding with a fix available. Amazon Inspector recomputes this value on each scan.
   *
   * @public
   */
  LowFixAvailableSince?: Date | undefined;

  /**
   * The earliest date and time, in the ISO 8601 format in the UTC time zone (YYYY-MM-DDThh:mm:ss.sssZ), at which Amazon Inspector reported
   * a fix as available for a `medium` severity finding on the AMI. This value is present only if the AMI has at least one `medium` severity
   * finding with a fix available. Amazon Inspector recomputes this value on each scan.
   *
   * @public
   */
  MediumFixAvailableSince?: Date | undefined;

  /**
   * The earliest date and time, in the ISO 8601 format in the UTC time zone (YYYY-MM-DDThh:mm:ss.sssZ), at which Amazon Inspector reported
   * a fix as available for a `high` severity finding on the AMI. This value is present only if the AMI has at least one `high` severity
   * finding with a fix available. Amazon Inspector recomputes this value on each scan.
   *
   * @public
   */
  HighFixAvailableSince?: Date | undefined;

  /**
   * The earliest date and time, in the ISO 8601 format in the UTC time zone (YYYY-MM-DDThh:mm:ss.sssZ), at which Amazon Inspector reported
   * a fix as available for a `critical` severity finding on the AMI. This value is present only if the AMI has at least one `critical`
   * severity finding with a fix available. Amazon Inspector recomputes this value on each scan.
   *
   * @public
   */
  CriticalFixAvailableSince?: Date | undefined;
}

/**
 * Describes an image.
 *
 * @public
 */
export interface Image {
  /**
   * The platform details associated with the billing code of the AMI. For more information, see [Understand AMI billing
   * information](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ami-billing-info.html) in the *Amazon EC2 User Guide*.
   *
   * @public
   */
  PlatformDetails?: string | undefined;

  /**
   * The operation of the Amazon EC2 instance and the billing code that is associated with the AMI. `usageOperation` corresponds to the
   * [lineitem/Operation](https://docs.aws.amazon.com/cur/latest/userguide/Lineitem-columns.html#Lineitem-details-O-Operation) column on
   * your Amazon Web Services Cost and Usage Report and in the [Amazon Web Services Price List
   * API](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/price-changes.html). You can view these fields on the **Instances**
   * or **AMIs** pages in the Amazon EC2 console, or in the responses that are returned by the
   * [DescribeImages](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeImages.html) command in the Amazon EC2 API, or the
   * [describe-images](https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-images.html) command in the CLI.
   *
   * @public
   */
  UsageOperation?: string | undefined;

  /**
   * Any block device mapping entries.
   *
   * @public
   */
  BlockDeviceMappings?: BlockDeviceMapping[] | undefined;

  /**
   * The description of the AMI that was provided during image creation.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * Specifies whether enhanced networking with ENA is enabled.
   *
   * @public
   */
  EnaSupport?: boolean | undefined;

  /**
   * The hypervisor type of the image. Only `xen` is supported. `ovm` is not supported.
   *
   * @public
   */
  Hypervisor?: HypervisorType | undefined;

  /**
   * The owner alias (`amazon` | `aws-backup-vault` | `aws-marketplace`).
   *
   * @public
   */
  ImageOwnerAlias?: string | undefined;

  /**
   * The name of the AMI that was provided during image creation.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * The device name of the root device volume (for example, `/dev/sda1`).
   *
   * @public
   */
  RootDeviceName?: string | undefined;

  /**
   * The type of root device used by the AMI. The AMI can use an Amazon EBS volume or an instance store volume.
   *
   * @public
   */
  RootDeviceType?: DeviceType | undefined;

  /**
   * Specifies whether enhanced networking with the Intel 82599 Virtual Function interface is enabled.
   *
   * @public
   */
  SriovNetSupport?: string | undefined;

  /**
   * The reason for the state change.
   *
   * @public
   */
  StateReason?: StateReason | undefined;

  /**
   * Any tags assigned to the image.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * The type of virtualization of the AMI.
   *
   * @public
   */
  VirtualizationType?: VirtualizationType | undefined;

  /**
   * The boot mode of the image. For more information, see [Instance launch behavior with Amazon EC2 boot
   * modes](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ami-boot.html) in the *Amazon EC2 User Guide*.
   *
   * @public
   */
  BootMode?: BootModeValues | undefined;

  /**
   * If the image is configured for NitroTPM support, the value is `v2.0`. For more information, see
   * [NitroTPM](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/nitrotpm.html) in the *Amazon EC2 User Guide*.
   *
   * @public
   */
  TpmSupport?: TpmSupportValues | undefined;

  /**
   * The date and time to deprecate the AMI, in UTC, in the following format: *YYYY*-*MM*-*DD*T*HH*:*MM*:*SS*Z. If you specified a value for
   * seconds, Amazon EC2 rounds the seconds to the nearest minute.
   *
   * @public
   */
  DeprecationTime?: string | undefined;

  /**
   * If `v2.0`, it indicates that IMDSv2 is specified in the AMI. Instances launched from this AMI will have `HttpTokens` automatically set
   * to `required` so that, by default, the instance requires that IMDSv2 is used when requesting instance metadata. In addition,
   * `HttpPutResponseHopLimit` is set to `2`. For more information, see [Configure the
   * AMI](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-IMDS-new-instances.html#configure-IMDS-new-instances-ami-configuration)
   * in the *Amazon EC2 User Guide*.
   *
   * @public
   */
  ImdsSupport?: ImdsSupportValues | undefined;

  /**
   * The ID of the instance that the AMI was created from if the AMI was created using
   * [CreateImage](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateImage.html). This field only appears if the AMI was
   * created using CreateImage.
   *
   * @public
   */
  SourceInstanceId?: string | undefined;

  /**
   * Indicates whether deregistration protection is enabled for the AMI.
   *
   * @public
   */
  DeregistrationProtection?: string | undefined;

  /**
   * The date and time, in [ISO 8601 date-time format](http://www.iso.org/iso/iso8601), when the AMI was last used to launch an EC2
   * instance. When the AMI is used to launch an instance, there is a 24-hour delay before that usage is reported.
   *
   * > **Note:** `lastLaunchedTime` data is available starting April 2017.
   *
   * @public
   */
  LastLaunchedTime?: string | undefined;

  /**
   * If `true`, the AMI satisfies the criteria for Allowed AMIs and can be discovered and used in the account. If `false` and Allowed AMIs
   * is set to `enabled`, the AMI can't be discovered or used in the account. If `false` and Allowed AMIs is set to `audit-mode`, the AMI
   * can be discovered and used in the account.
   *
   * For more information, see [Control the discovery and use of AMIs in Amazon EC2 with Allowed
   * AMIs](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-allowed-amis.html) in *Amazon EC2 User Guide*.
   *
   * @public
   */
  ImageAllowed?: boolean | undefined;

  /**
   * The ID of the source AMI from which the AMI was created.
   *
   * @public
   */
  SourceImageId?: string | undefined;

  /**
   * The Region of the source AMI.
   *
   * @public
   */
  SourceImageRegion?: string | undefined;

  /**
   * Indicates whether the image is eligible for Amazon Web Services Free Tier.
   *
   * - If `true`, the AMI is eligible for Free Tier and can be used to launch instances under the Free Tier limits.
   * - If `false`, the AMI is not eligible for Free Tier.
   *
   * @public
   */
  FreeTierEligible?: boolean | undefined;

  /**
   * The name of the public Systems Manager parameter that resolves to this AMI, under the `aws/service/` namespace.
   *
   * @public
   */
  PublicSsmParameterName?: string | undefined;

  /**
   * The watermarks attached to the AMI.
   *
   * @public
   */
  ImageWatermarks?: ImageWatermark[] | undefined;

  /**
   * The Amazon Inspector scan results for the AMI. This information is present only for AMIs that Amazon Inspector has scanned.
   *
   * When you share an AMI with other accounts, organizations, or organizational units (OUs), or make it public, its scan results are
   * available to the accounts that can use the AMI.
   *
   * @public
   */
  ScanResults?: ScanResults | undefined;

  /**
   * The instance type specification for the AMI, which defines which instance types are compatible with this image.
   *
   * @public
   */
  InstanceTypeSpecification?: InstanceTypeSpecification | undefined;

  /**
   * The organization path of the account that owns the AMI, as it was when the AMI was created, in the format of the
   * `aws:PrincipalOrgPaths` condition key. When present, the list contains one path. Amazon EC2 records the path when the owning account
   * creates the AMI, if the account's organization has image organization path stamping enabled in that Amazon Web Services Region. The
   * path doesn't change if the account later moves to another organizational unit or organization, and Amazon EC2 doesn't add it to AMIs
   * that already exist.
   *
   * For more information, see [Organization path on AMIs](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ami-organization-path.html)
   * in the *Amazon EC2 User Guide*.
   *
   * @public
   */
  OwnerOrganizationPaths?: OwnerOrganizationPath[] | undefined;

  /**
   * The ID of the AMI.
   *
   * @public
   */
  ImageId?: string | undefined;

  /**
   * The location of the AMI.
   *
   * @public
   */
  ImageLocation?: string | undefined;

  /**
   * The current state of the AMI. If the state is `available`, the image is successfully registered and can be used to launch an instance.
   *
   * @public
   */
  State?: ImageState | undefined;

  /**
   * The ID of the Amazon Web Services account that owns the image.
   *
   * @public
   */
  OwnerId?: string | undefined;

  /**
   * The date and time the image was created.
   *
   * @public
   */
  CreationDate?: string | undefined;

  /**
   * Indicates whether the image has public launch permissions. The value is `true` if this image has public launch permissions or `false`
   * if it has only implicit and explicit launch permissions.
   *
   * @public
   */
  Public?: boolean | undefined;

  /**
   * Any product codes associated with the AMI.
   *
   * @public
   */
  ProductCodes?: ProductCode[] | undefined;

  /**
   * The architecture of the image.
   *
   * @public
   */
  Architecture?: ArchitectureValues | undefined;

  /**
   * The type of image.
   *
   * @public
   */
  ImageType?: ImageTypeValues | undefined;

  /**
   * The kernel associated with the image, if any. Only applicable for machine images.
   *
   * @public
   */
  KernelId?: string | undefined;

  /**
   * The RAM disk associated with the image, if any. Only applicable for machine images.
   *
   * @public
   */
  RamdiskId?: string | undefined;

  /**
   * This value is set to `windows` for Windows AMIs; otherwise, it is blank.
   *
   * @public
   */
  Platform?: PlatformValues | undefined;
}

/**
 * @public
 */
export interface DescribeImagesResult {
  /**
   * The token to include in another request to get the next page of items. This value is `null` when there are no more items to return.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * Information about the images.
   *
   * @public
   */
  Images?: Image[] | undefined;
}

/**
 * @public
 */
export interface DescribeImageUsageReportEntriesRequest {
  /**
   * The IDs of the images for filtering the report entries. If specified, only report entries containing these images are returned.
   *
   * @public
   */
  ImageIds?: string[] | undefined;

  /**
   * The IDs of the usage reports.
   *
   * @public
   */
  ReportIds?: string[] | undefined;

  /**
   * The token returned from a previous paginated request. Pagination continues from the end of the items returned by the previous request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The filters.
   *
   * - `account-id` - A 12-digit Amazon Web Services account ID.
   * - `creation-time` - The time when the report was created, in the ISO 8601 format in the UTC time zone (YYYY-MM-DDThh:mm:ss.sssZ), for
   *   example, `2025-11-29T11:04:43.305Z`. You can use a wildcard (`*`), for example, `2025-11-29T*`, which matches an entire day.
   * - `resource-type` - The resource type (`ec2:Instance` | `ec2:LaunchTemplate` | `imagebuilder:ImageRecipe` |
   *   `imagebuilder:ContainerRecipe`).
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

  /**
   * The maximum number of items to return for this request. To get the next page of items, make another request with the token returned in
   * the output. For more information, see
   * [Pagination](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Query-Requests.html#api-pagination).
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * A single entry in an image usage report, detailing how an image is being used by a specific Amazon Web Services account and resource
 * type.
 *
 * @public
 */
export interface ImageUsageReportEntry {
  /**
   * The type of resource (`ec2:Instance` | `ec2:LaunchTemplate` | `imagebuilder:ImageRecipe` | `imagebuilder:ContainerRecipe`).
   *
   * @public
   */
  ResourceType?: string | undefined;

  /**
   * The ID of the report.
   *
   * @public
   */
  ReportId?: string | undefined;

  /**
   * The number of times resources of this type reference this image in the account.
   *
   * @public
   */
  UsageCount?: number | undefined;

  /**
   * The ID of the account that uses the image.
   *
   * @public
   */
  AccountId?: string | undefined;

  /**
   * The ID of the image.
   *
   * @public
   */
  ImageId?: string | undefined;

  /**
   * The date and time the report creation was initiated.
   *
   * @public
   */
  ReportCreationTime?: Date | undefined;
}

/**
 * @public
 */
export interface DescribeImageUsageReportEntriesResult {
  /**
   * The token to include in another request to get the next page of items. This value is `null` when there are no more items to return.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The content of the usage reports.
   *
   * @public
   */
  ImageUsageReportEntries?: ImageUsageReportEntry[] | undefined;
}

/**
 * @public
 */
export interface DescribeImageUsageReportsRequest {
  /**
   * The IDs of the images for filtering the reports. If specified, only reports containing these images are returned.
   *
   * @public
   */
  ImageIds?: string[] | undefined;

  /**
   * The IDs of the image usage reports.
   *
   * @public
   */
  ReportIds?: string[] | undefined;

  /**
   * The token returned from a previous paginated request. Pagination continues from the end of the items returned by the previous request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The filters.
   *
   * - `creation-time` - The time when the report was created, in the ISO 8601 format in the UTC time zone (YYYY-MM-DDThh:mm:ss.sssZ), for
   *   example, `2025-11-29T11:04:43.305Z`. You can use a wildcard (`*`), for example, `2025-11-29T*`, which matches an entire day.
   * - `state` - The state of the report (`available` | `pending` | `error`).
   * - `tag:<key>` - The key/value combination of a tag assigned to the resource. Use the tag key in the filter name and the tag value as
   *   the filter value. For example, to find all resources that have a tag with the key `Owner` and the value `TeamA`, specify `tag:Owner`
   *   for the filter name and `TeamA` for the filter value.
   * - `tag-key` - The key of a tag assigned to the resource. Use this filter to find all resources assigned a tag with a specific key,
   *   regardless of the tag value.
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

  /**
   * The maximum number of items to return for this request. To get the next page of items, make another request with the token returned in
   * the output. For more information, see
   * [Pagination](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Query-Requests.html#api-pagination).
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * The options that affect the scope of the report.
 *
 * @public
 */
export interface ImageUsageResourceTypeOption {
  /**
   * The name of the option.
   *
   * @public
   */
  OptionName?: string | undefined;

  /**
   * The number of launch template versions to check.
   *
   * @public
   */
  OptionValues?: string[] | undefined;
}

/**
 * A resource type to include in the report. Associated options can also be specified if the resource type is a launch template.
 *
 * @public
 */
export interface ImageUsageResourceType {
  /**
   * The resource type.
   *
   * Valid values: `ec2:Instance` | `ec2:LaunchTemplate` | `imagebuilder:ImageRecipe` | `imagebuilder:ContainerRecipe`
   *
   * @public
   */
  ResourceType?: string | undefined;

  /**
   * The options that affect the scope of the report. Valid only when `ResourceType` is `ec2:LaunchTemplate`.
   *
   * @public
   */
  ResourceTypeOptions?: ImageUsageResourceTypeOption[] | undefined;
}

/**
 * The configuration and status of an image usage report.
 *
 * @public
 */
export interface ImageUsageReport {
  /**
   * The ID of the image that was specified when the report was created.
   *
   * @public
   */
  ImageId?: string | undefined;

  /**
   * The ID of the report.
   *
   * @public
   */
  ReportId?: string | undefined;

  /**
   * The resource types that were specified when the report was created.
   *
   * @public
   */
  ResourceTypes?: ImageUsageResourceType[] | undefined;

  /**
   * The IDs of the Amazon Web Services accounts that were specified when the report was created.
   *
   * @public
   */
  AccountIds?: string[] | undefined;

  /**
   * The current state of the report. Possible values:
   *
   * - `available` - The report is available to view.
   * - `pending` - The report is being created and not available to view.
   * - `error` - The report could not be created.
   *
   * @public
   */
  State?: string | undefined;

  /**
   * Provides additional details when the report is in an `error` state.
   *
   * @public
   */
  StateReason?: string | undefined;

  /**
   * The date and time when the report was created.
   *
   * @public
   */
  CreationTime?: Date | undefined;

  /**
   * The date and time when Amazon EC2 will delete the report (30 days after the report was created).
   *
   * @public
   */
  ExpirationTime?: Date | undefined;

  /**
   * Any tags assigned to the report.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface DescribeImageUsageReportsResult {
  /**
   * The token to include in another request to get the next page of items. This value is `null` when there are no more items to return.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The image usage reports.
   *
   * @public
   */
  ImageUsageReports?: ImageUsageReport[] | undefined;
}

/**
 * @public
 */
export interface DescribeImportImageTasksRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * Filter tasks using the `task-state` filter and one of the following values: `active`, `completed`, `deleting`, or `deleted`.
   *
   * @public
   */
  Filters?: Filter[] | undefined;

  /**
   * The IDs of the import image tasks.
   *
   * @public
   */
  ImportTaskIds?: string[] | undefined;

  /**
   * The maximum number of results to return in a single call.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * A token that indicates the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * The response information for license configurations.
 *
 * @public
 */
export interface ImportImageLicenseConfigurationResponse {
  /**
   * The ARN of a license configuration.
   *
   * @public
   */
  LicenseConfigurationArn?: string | undefined;
}

/**
 * Describes the Amazon S3 bucket for the disk image.
 *
 * @public
 */
export interface UserBucketDetails {
  /**
   * The Amazon S3 bucket from which the disk image was created.
   *
   * @public
   */
  S3Bucket?: string | undefined;

  /**
   * The file name of the disk image.
   *
   * @public
   */
  S3Key?: string | undefined;
}

/**
 * Describes the snapshot created from the imported disk.
 *
 * @public
 */
export interface SnapshotDetail {
  /**
   * A description for the snapshot.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The block device mapping for the snapshot.
   *
   * @public
   */
  DeviceName?: string | undefined;

  /**
   * The size of the disk in the snapshot, in GiB.
   *
   * @public
   */
  DiskImageSize?: number | undefined;

  /**
   * The format of the disk image from which the snapshot is created.
   *
   * @public
   */
  Format?: string | undefined;

  /**
   * The percentage of progress for the task.
   *
   * @public
   */
  Progress?: string | undefined;

  /**
   * The snapshot ID of the disk being imported.
   *
   * @public
   */
  SnapshotId?: string | undefined;

  /**
   * A brief status of the snapshot creation.
   *
   * @public
   */
  Status?: string | undefined;

  /**
   * A detailed status message for the snapshot creation.
   *
   * @public
   */
  StatusMessage?: string | undefined;

  /**
   * The URL used to access the disk image.
   *
   * @public
   */
  Url?: string | undefined;

  /**
   * The Amazon S3 bucket for the disk image.
   *
   * @public
   */
  UserBucket?: UserBucketDetails | undefined;
}

/**
 * Describes an import image task.
 *
 * @public
 */
export interface ImportImageTask {
  /**
   * The architecture of the virtual machine.
   *
   * Valid values: `i386` | `x86_64` | `arm64`
   *
   * @public
   */
  Architecture?: string | undefined;

  /**
   * A description of the import task.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * Indicates whether the image is encrypted.
   *
   * @public
   */
  Encrypted?: boolean | undefined;

  /**
   * The target hypervisor for the import task.
   *
   * Valid values: `xen`
   *
   * @public
   */
  Hypervisor?: string | undefined;

  /**
   * The ID of the Amazon Machine Image (AMI) of the imported virtual machine.
   *
   * @public
   */
  ImageId?: string | undefined;

  /**
   * The ID of the import image task.
   *
   * @public
   */
  ImportTaskId?: string | undefined;

  /**
   * The identifier for the KMS key that was used to create the encrypted image.
   *
   * @public
   */
  KmsKeyId?: string | undefined;

  /**
   * The license type of the virtual machine.
   *
   * @public
   */
  LicenseType?: string | undefined;

  /**
   * The description string for the import image task.
   *
   * @public
   */
  Platform?: string | undefined;

  /**
   * The percentage of progress of the import image task.
   *
   * @public
   */
  Progress?: string | undefined;

  /**
   * Information about the snapshots.
   *
   * @public
   */
  SnapshotDetails?: SnapshotDetail[] | undefined;

  /**
   * A brief status for the import image task.
   *
   * @public
   */
  Status?: string | undefined;

  /**
   * A descriptive status message for the import image task.
   *
   * @public
   */
  StatusMessage?: string | undefined;

  /**
   * The tags for the import image task.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * The ARNs of the license configurations that are associated with the import image task.
   *
   * @public
   */
  LicenseSpecifications?: ImportImageLicenseConfigurationResponse[] | undefined;

  /**
   * The usage operation value.
   *
   * @public
   */
  UsageOperation?: string | undefined;

  /**
   * The boot mode of the virtual machine.
   *
   * @public
   */
  BootMode?: BootModeValues | undefined;
}

/**
 * @public
 */
export interface DescribeImportImageTasksResult {
  /**
   * A list of zero or more import image tasks that are currently active or were completed or canceled in the previous 7 days.
   *
   * @public
   */
  ImportImageTasks?: ImportImageTask[] | undefined;

  /**
   * The token to use to get the next page of results. This value is `null` when there are no more results to return.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface DescribeImportSnapshotTasksRequest {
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
   * @public
   */
  Filters?: Filter[] | undefined;

  /**
   * A list of import snapshot task IDs.
   *
   * @public
   */
  ImportTaskIds?: string[] | undefined;

  /**
   * The maximum number of results to return in a single call. To retrieve the remaining results, make another call with the returned
   * `NextToken` value.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * A token that indicates the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Details about the import snapshot task.
 *
 * @public
 */
export interface SnapshotTaskDetail {
  /**
   * The description of the disk image being imported.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The size of the disk in the snapshot, in GiB.
   *
   * @public
   */
  DiskImageSize?: number | undefined;

  /**
   * Indicates whether the snapshot is encrypted.
   *
   * @public
   */
  Encrypted?: boolean | undefined;

  /**
   * The format of the disk image from which the snapshot is created.
   *
   * @public
   */
  Format?: string | undefined;

  /**
   * The identifier for the KMS key that was used to create the encrypted snapshot.
   *
   * @public
   */
  KmsKeyId?: string | undefined;

  /**
   * The percentage of completion for the import snapshot task.
   *
   * @public
   */
  Progress?: string | undefined;

  /**
   * The snapshot ID of the disk being imported.
   *
   * @public
   */
  SnapshotId?: string | undefined;

  /**
   * A brief status for the import snapshot task.
   *
   * @public
   */
  Status?: string | undefined;

  /**
   * A detailed status message for the import snapshot task.
   *
   * @public
   */
  StatusMessage?: string | undefined;

  /**
   * The URL of the disk image from which the snapshot is created.
   *
   * @public
   */
  Url?: string | undefined;

  /**
   * The Amazon S3 bucket for the disk image.
   *
   * @public
   */
  UserBucket?: UserBucketDetails | undefined;
}

/**
 * Describes an import snapshot task.
 *
 * @public
 */
export interface ImportSnapshotTask {
  /**
   * A description of the import snapshot task.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The ID of the import snapshot task.
   *
   * @public
   */
  ImportTaskId?: string | undefined;

  /**
   * Describes an import snapshot task.
   *
   * @public
   */
  SnapshotTaskDetail?: SnapshotTaskDetail | undefined;

  /**
   * The tags for the import snapshot task.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface DescribeImportSnapshotTasksResult {
  /**
   * A list of zero or more import snapshot tasks that are currently active or were completed or canceled in the previous 7 days.
   *
   * @public
   */
  ImportSnapshotTasks?: ImportSnapshotTask[] | undefined;

  /**
   * The token to use to get the next page of results. This value is `null` when there are no more results to return.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface DescribeInstanceAttributeRequest {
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
   * The instance attribute.
   *
   * Note that the `enaSupport` attribute is not supported.
   *
   * @public
   */
  Attribute: InstanceAttributeName | undefined;
}

/**
 * Describes a parameter used to set up an EBS volume in a block device mapping.
 *
 * @public
 */
export interface EbsInstanceBlockDevice {
  /**
   * The time stamp when the attachment initiated.
   *
   * @public
   */
  AttachTime?: Date | undefined;

  /**
   * Indicates whether the volume is deleted on instance termination.
   *
   * @public
   */
  DeleteOnTermination?: boolean | undefined;

  /**
   * The attachment state.
   *
   * @public
   */
  Status?: AttachmentStatus | undefined;

  /**
   * The ID of the EBS volume.
   *
   * @public
   */
  VolumeId?: string | undefined;

  /**
   * The ARN of the Amazon Web Services-managed resource to which the volume is attached.
   *
   * @public
   */
  AssociatedResource?: string | undefined;

  /**
   * The ID of the Amazon Web Services account that owns the volume.
   *
   * This parameter is returned only for volumes that are attached to Amazon Web Services-managed resources.
   *
   * @public
   */
  VolumeOwnerId?: string | undefined;

  /**
   * The service provider that manages the EBS volume.
   *
   * @public
   */
  Operator?: OperatorResponse | undefined;

  /**
   * The index of the EBS card. Some instance types support multiple EBS cards. The default EBS card index is 0.
   *
   * @public
   */
  EbsCardIndex?: number | undefined;

  /**
   * Reserved for future use.
   *
   * @public
   */
  MultiAvailabilityZoneConfiguration?: MultiAvailabilityZoneVolumeConfiguration | undefined;

  /**
   * A read-only value that indicates whether the volume is reporting TRIM support to the operating system for this attachment. Amazon EBS
   * sets this value from the volume's `TrimOnAttach` setting when the volume attaches, and the value doesn't change for the life of the
   * attachment. You can't set `TrimState` directly. To change it, modify `TrimOnAttach`, then detach and reattach the volume. For volumes
   * with Multi-Attach enabled, each attachment has its own `TrimState`. This value isn't returned for unattached volumes.
   *
   * Valid values:
   *
   * - `enabled`: The volume reports TRIM support to the operating system.
   * - `disabled`: The volume does not report TRIM support to the operating system.
   *
   * @public
   */
  TrimState?: TrimState | undefined;
}

/**
 * Describes a block device mapping.
 *
 * @public
 */
export interface InstanceBlockDeviceMapping {
  /**
   * The device name.
   *
   * @public
   */
  DeviceName?: string | undefined;

  /**
   * Parameters used to automatically set up EBS volumes when the instance is launched.
   *
   * @public
   */
  Ebs?: EbsInstanceBlockDevice | undefined;
}

/**
 * Describes a value for a resource attribute that is a Boolean value.
 *
 * @public
 */
export interface AttributeBooleanValue {
  /**
   * The attribute value. The valid values are `true` or `false`.
   *
   * @public
   */
  Value?: boolean | undefined;
}

/**
 * Indicates whether the instance is enabled for Amazon Web Services Nitro Enclaves.
 *
 * @public
 */
export interface EnclaveOptions {
  /**
   * If this parameter is set to `true`, the instance is enabled for Amazon Web Services Nitro Enclaves; otherwise, it is not enabled for
   * Amazon Web Services Nitro Enclaves.
   *
   * @public
   */
  Enabled?: boolean | undefined;
}

/**
 * Describes an instance attribute.
 *
 * @public
 */
export interface InstanceAttribute {
  /**
   * The block device mapping of the instance.
   *
   * @public
   */
  BlockDeviceMappings?: InstanceBlockDeviceMapping[] | undefined;

  /**
   * Indicates whether termination protection is enabled. If the value is `true`, you can't terminate the instance using the Amazon EC2
   * console, command line tools, or API.
   *
   * @public
   */
  DisableApiTermination?: AttributeBooleanValue | undefined;

  /**
   * Indicates whether enhanced networking with ENA is enabled.
   *
   * @public
   */
  EnaSupport?: AttributeBooleanValue | undefined;

  /**
   * Indicates whether the instance is enabled for Amazon Web Services Nitro Enclaves.
   *
   * @public
   */
  EnclaveOptions?: EnclaveOptions | undefined;

  /**
   * Indicates whether the instance is optimized for Amazon EBS I/O.
   *
   * @public
   */
  EbsOptimized?: AttributeBooleanValue | undefined;

  /**
   * The ID of the instance.
   *
   * @public
   */
  InstanceId?: string | undefined;

  /**
   * Indicates whether an instance stops or terminates when you initiate shutdown from the instance (using the operating system command for
   * system shutdown).
   *
   * @public
   */
  InstanceInitiatedShutdownBehavior?: AttributeValue | undefined;

  /**
   * The instance type.
   *
   * @public
   */
  InstanceType?: AttributeValue | undefined;

  /**
   * The kernel ID.
   *
   * @public
   */
  KernelId?: AttributeValue | undefined;

  /**
   * The product codes.
   *
   * @public
   */
  ProductCodes?: ProductCode[] | undefined;

  /**
   * The RAM disk ID.
   *
   * @public
   */
  RamdiskId?: AttributeValue | undefined;

  /**
   * The device name of the root device volume (for example, `/dev/sda1`).
   *
   * @public
   */
  RootDeviceName?: AttributeValue | undefined;

  /**
   * Indicates whether source/destination checks are enabled.
   *
   * @public
   */
  SourceDestCheck?: AttributeBooleanValue | undefined;

  /**
   * Indicates whether enhanced networking with the Intel 82599 Virtual Function interface is enabled.
   *
   * @public
   */
  SriovNetSupport?: AttributeValue | undefined;

  /**
   * The user data.
   *
   * @public
   */
  UserData?: AttributeValue | undefined;

  /**
   * Indicates whether stop protection is enabled for the instance.
   *
   * @public
   */
  DisableApiStop?: AttributeBooleanValue | undefined;

  /**
   * The security groups associated with the instance.
   *
   * @public
   */
  Groups?: GroupIdentifier[] | undefined;
}

/**
 * @public
 */
export interface DescribeInstanceConnectEndpointsRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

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
   * One or more filters.
   *
   * - `instance-connect-endpoint-id` - The ID of the EC2 Instance Connect Endpoint.
   * - `state` - The state of the EC2 Instance Connect Endpoint (`create-in-progress` | `create-complete` | `create-failed` |
   *   `delete-in-progress` | `delete-complete` | `delete-failed`).
   * - `subnet-id` - The ID of the subnet in which the EC2 Instance Connect Endpoint was created.
   * - `tag`:&lt;key&gt; - The key/value combination of a tag assigned to the resource. Use the tag key in the filter name and the tag value
   *   as the filter value. For example, to find all resources that have a tag with the key `Owner` and the value `TeamA`, specify
   *   `tag:Owner` for the filter name and `TeamA` for the filter value.
   * - `tag-key` - The key of a tag assigned to the resource. Use this filter to find all resources assigned a tag with a specific key,
   *   regardless of the tag value.
   * - `tag-value` - The value of a tag assigned to the resource. Use this filter to find all resources that have a tag with a specific
   *   value, regardless of tag key.
   * - `vpc-id` - The ID of the VPC in which the EC2 Instance Connect Endpoint was created.
   *
   * @public
   */
  Filters?: Filter[] | undefined;

  /**
   * One or more EC2 Instance Connect Endpoint IDs.
   *
   * @public
   */
  InstanceConnectEndpointIds?: string[] | undefined;
}

/**
 * @public
 */
export interface DescribeInstanceConnectEndpointsResult {
  /**
   * Information about the EC2 Instance Connect Endpoints.
   *
   * @public
   */
  InstanceConnectEndpoints?: Ec2InstanceConnectEndpoint[] | undefined;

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
export interface DescribeInstanceCreditSpecificationsRequest {
  /**
   * Checks whether you have the required permissions for the operation, without actually making the request, and provides an error
   * response. If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The filters.
   *
   * - `instance-id` - The ID of the instance.
   *
   * @public
   */
  Filters?: Filter[] | undefined;

  /**
   * The instance IDs.
   *
   * Default: Describes all your instances.
   *
   * Constraints: Maximum 1000 explicitly specified instance IDs.
   *
   * @public
   */
  InstanceIds?: string[] | undefined;

  /**
   * The maximum number of items to return for this request. To get the next page of items, make another request with the token returned in
   * the output. For more information, see
   * [Pagination](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Query-Requests.html#api-pagination).
   *
   * You cannot specify this parameter and the instance IDs parameter in the same call.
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
}

/**
 * Describes the credit option for CPU usage of a burstable performance instance.
 *
 * @public
 */
export interface InstanceCreditSpecification {
  /**
   * The ID of the instance.
   *
   * @public
   */
  InstanceId?: string | undefined;

  /**
   * The credit option for CPU usage of the instance.
   *
   * Valid values: `standard` | `unlimited`
   *
   * @public
   */
  CpuCredits?: string | undefined;
}

/**
 * @public
 */
export interface DescribeInstanceCreditSpecificationsResult {
  /**
   * Information about the credit option for CPU usage of an instance.
   *
   * @public
   */
  InstanceCreditSpecifications?: InstanceCreditSpecification[] | undefined;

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
export interface DescribeInstanceEventNotificationAttributesRequest {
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
export interface DescribeInstanceEventNotificationAttributesResult {
  /**
   * Information about the registered tag keys.
   *
   * @public
   */
  InstanceTagAttribute?: InstanceTagNotificationAttribute | undefined;
}

/**
 * Describe instance event windows by InstanceEventWindow.
 *
 * @public
 */
export interface DescribeInstanceEventWindowsRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The IDs of the event windows.
   *
   * @public
   */
  InstanceEventWindowIds?: string[] | undefined;

  /**
   * One or more filters.
   *
   * - `dedicated-host-id` - The event windows associated with the specified Dedicated Host ID.
   * - `event-window-name` - The event windows associated with the specified names.
   * - `instance-id` - The event windows associated with the specified instance ID.
   * - `instance-tag` - The event windows associated with the specified tag and value.
   * - `instance-tag-key` - The event windows associated with the specified tag key, regardless of the value.
   * - `instance-tag-value` - The event windows associated with the specified tag value, regardless of the key.
   * - `tag:<key>` - The key/value combination of a tag assigned to the event window. Use the tag key in the filter name and the tag value
   *   as the filter value. For example, to find all resources that have a tag with the key `Owner` and the value `CMX`, specify `tag:Owner`
   *   for the filter name and `CMX` for the filter value.
   * - `tag-key` - The key of a tag assigned to the event window. Use this filter to find all event windows that have a tag with a specific
   *   key, regardless of the tag value.
   * - `tag-value` - The value of a tag assigned to the event window. Use this filter to find all event windows that have a tag with a
   *   specific value, regardless of the tag key.
   *
   * @public
   */
  Filters?: Filter[] | undefined;

  /**
   * The maximum number of results to return in a single call. To retrieve the remaining results, make another call with the returned
   * `NextToken` value. This value can be between 20 and 500. You cannot specify this parameter and the event window IDs parameter in the
   * same call.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The token to request the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface DescribeInstanceEventWindowsResult {
  /**
   * Information about the event windows.
   *
   * @public
   */
  InstanceEventWindows?: InstanceEventWindow[] | undefined;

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
export interface DescribeInstanceImageMetadataRequest {
  /**
   * The filters.
   *
   * - `availability-zone` - The name of the Availability Zone (for example, `us-west-2a`) or Local Zone (for example, `us-west-2-lax-1b`)
   *   of the instance.
   * - `instance-id` - The ID of the instance.
   * - `image-allowed` - A Boolean that indicates whether the image meets the criteria specified for Allowed AMIs.
   * - `instance-state-name` - The state of the instance (`pending` | `running` | `shutting-down` | `terminated` | `stopping` | `stopped`).
   * - `instance-type` - The type of instance (for example, `t3.micro`).
   * - `launch-time` - The time when the instance was launched, in the ISO 8601 format in the UTC time zone (YYYY-MM-DDThh:mm:ss.sssZ), for
   *   example, `2023-09-29T11:04:43.305Z`. You can use a wildcard (`*`), for example, `2023-09-29T*`, which matches an entire day.
   * - `owner-alias` - The owner alias (`amazon` | `aws-marketplace` | `aws-backup-vault`). The valid aliases are defined in an
   *   Amazon-maintained list. This is not the Amazon Web Services account alias that can be set using the IAM console. We recommend that
   *   you use the `Owner` request parameter instead of this filter.
   * - `owner-id` - The Amazon Web Services account ID of the owner. We recommend that you use the `Owner` request parameter instead of this
   *   filter.
   * - `tag:<key>` - The key/value combination of a tag assigned to the resource. Use the tag key in the filter name and the tag value as
   *   the filter value. For example, to find all resources that have a tag with the key `Owner` and the value `TeamA`, specify `tag:Owner`
   *   for the filter name and `TeamA` for the filter value.
   * - `tag-key` - The key of a tag assigned to the resource. Use this filter to find all resources assigned a tag with a specific key,
   *   regardless of the tag value.
   * - `zone-id` - The ID of the Availability Zone (for example, `usw2-az2`) or Local Zone (for example, `usw2-lax1-az1`) of the instance.
   *
   * @public
   */
  Filters?: Filter[] | undefined;

  /**
   * The instance IDs.
   *
   * If you don't specify an instance ID or filters, the output includes information for all instances.
   *
   * @public
   */
  InstanceIds?: string[] | undefined;

  /**
   * The maximum number of items to return for this request. To get the next page of items, make another request with the token returned in
   * the output. For more information, see
   * [Pagination](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Query-Requests.html#api-pagination).
   *
   * Default: 1000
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
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * Information about the AMI.
 *
 * @public
 */
export interface ImageMetadata {
  /**
   * The ID of the AMI.
   *
   * @public
   */
  ImageId?: string | undefined;

  /**
   * The name of the AMI.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * The ID of the Amazon Web Services account that owns the AMI.
   *
   * @public
   */
  OwnerId?: string | undefined;

  /**
   * The current state of the AMI. If the state is `available`, the AMI is successfully registered and can be used to launch an instance.
   *
   * @public
   */
  State?: ImageState | undefined;

  /**
   * The alias of the AMI owner.
   *
   * Valid values: `amazon` | `aws-backup-vault` | `aws-marketplace`
   *
   * @public
   */
  ImageOwnerAlias?: string | undefined;

  /**
   * The date and time the AMI was created.
   *
   * @public
   */
  CreationDate?: string | undefined;

  /**
   * The deprecation date and time of the AMI, in UTC, in the following format: *YYYY*-*MM*-*DD*T*HH*:*MM*:*SS*Z.
   *
   * @public
   */
  DeprecationTime?: string | undefined;

  /**
   * If `true`, the AMI satisfies the criteria for Allowed AMIs and can be discovered and used in the account. If `false`, the AMI can't be
   * discovered or used in the account.
   *
   * For more information, see [Control the discovery and use of AMIs in Amazon EC2 with Allowed
   * AMIs](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-allowed-amis.html) in *Amazon EC2 User Guide*.
   *
   * @public
   */
  ImageAllowed?: boolean | undefined;

  /**
   * Indicates whether the AMI has public launch permissions. A value of `true` means this AMI has public launch permissions, while `false`
   * means it has only implicit (AMI owner) or explicit (shared with your account) launch permissions.
   *
   * @public
   */
  IsPublic?: boolean | undefined;

  /**
   * The watermarks attached to the AMI.
   *
   * @public
   */
  ImageWatermarks?: ImageWatermark[] | undefined;
}

/**
 * Describes the current state of an instance.
 *
 * @public
 */
export interface InstanceState {
  /**
   * The state of the instance as a 16-bit unsigned integer.
   *
   * The high byte is all of the bits between 2^8 and (2^16)-1, which equals decimal values between 256 and 65,535. These numerical values
   * are used for internal purposes and should be ignored.
   *
   * The low byte is all of the bits between 2^0 and (2^8)-1, which equals decimal values between 0 and 255.
   *
   * The valid values for instance-state-code will all be in the range of the low byte and they are:
   *
   * - `0` : `pending`
   * - `16` : `running`
   * - `32` : `shutting-down`
   * - `48` : `terminated`
   * - `64` : `stopping`
   * - `80` : `stopped`
   *
   * You can ignore the high byte value by zeroing out all of the bits above 2^8 or 256 in decimal.
   *
   * @public
   */
  Code?: number | undefined;

  /**
   * The current state of the instance.
   *
   * @public
   */
  Name?: InstanceStateName | undefined;
}

/**
 * Information about the instance and the AMI used to launch the instance.
 *
 * @public
 */
export interface InstanceImageMetadata {
  /**
   * The ID of the instance.
   *
   * @public
   */
  InstanceId?: string | undefined;

  /**
   * The instance type.
   *
   * @public
   */
  InstanceType?: _InstanceType | undefined;

  /**
   * The time the instance was launched.
   *
   * @public
   */
  LaunchTime?: Date | undefined;

  /**
   * The Availability Zone or Local Zone of the instance.
   *
   * @public
   */
  AvailabilityZone?: string | undefined;

  /**
   * The ID of the Availability Zone or Local Zone of the instance.
   *
   * @public
   */
  ZoneId?: string | undefined;

  /**
   * The current state of the instance.
   *
   * @public
   */
  State?: InstanceState | undefined;

  /**
   * The ID of the Amazon Web Services account that owns the instance.
   *
   * @public
   */
  OwnerId?: string | undefined;

  /**
   * Any tags assigned to the instance.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * Information about the AMI used to launch the instance.
   *
   * @public
   */
  ImageMetadata?: ImageMetadata | undefined;

  /**
   * The entity that manages the instance.
   *
   * @public
   */
  Operator?: OperatorResponse | undefined;
}

/**
 * @public
 */
export interface DescribeInstanceImageMetadataResult {
  /**
   * Information about the instance and the AMI used to launch the instance.
   *
   * @public
   */
  InstanceImageMetadata?: InstanceImageMetadata[] | undefined;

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
export interface DescribeInstancesRequest {
  /**
   * The instance IDs.
   *
   * Default: Describes all your instances.
   *
   * @public
   */
  InstanceIds?: string[] | undefined;

  /**
   * Indicates whether to include managed resources in the output. If this parameter is set to `true`, the output includes resources that
   * are managed by Amazon Web Services services, even if managed resource visibility is set to hidden.
   *
   * @public
   */
  IncludeManagedResources?: boolean | undefined;

  /**
   * Checks whether you have the required permissions for the operation, without actually making the request, and provides an error
   * response. If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The filters.
   *
   * - `affinity` - The affinity setting for an instance running on a Dedicated Host (`default` | `host`).
   * - `architecture` - The instance architecture (`i386` | `x86_64` | `arm64`).
   * - `availability-zone` - The Availability Zone of the instance.
   * - `availability-zone-id` - The ID of the Availability Zone of the instance.
   * - `block-device-mapping.attach-time` - The attach time for an EBS volume mapped to the instance, for example,
   *   `2022-09-15T17:15:20.000Z`.
   * - `block-device-mapping.delete-on-termination` - A Boolean that indicates whether the EBS volume is deleted on instance termination.
   * - `block-device-mapping.device-name` - The device name specified in the block device mapping (for example, `/dev/sdh` or `xvdh`).
   * - `block-device-mapping.status` - The status for the EBS volume (`attaching` | `attached` | `detaching` | `detached`).
   * - `block-device-mapping.volume-id` - The volume ID of the EBS volume.
   * - `boot-mode` - The boot mode that was specified by the AMI (`legacy-bios` | `uefi` | `uefi-preferred`).
   * - `capacity-reservation-id` - The ID of the Capacity Reservation into which the instance was launched.
   * - `capacity-reservation-specification.capacity-reservation-preference` - The instance's Capacity Reservation preference (`open` |
   *   `none`).
   * - `capacity-reservation-specification.capacity-reservation-target.capacity-reservation-id` - The ID of the targeted Capacity
   *   Reservation.
   * - `capacity-reservation-specification.capacity-reservation-target.capacity-reservation-resource-group-arn` - The ARN of the targeted
   *   Capacity Reservation group.
   * - `client-token` - The idempotency token you provided when you launched the instance.
   * - `current-instance-boot-mode` - The boot mode that is used to launch the instance at launch or start (`legacy-bios` | `uefi`).
   * - `dns-name` - The public DNS name of the instance.
   * - `ebs-optimized` - A Boolean that indicates whether the instance is optimized for Amazon EBS I/O.
   * - `ena-support` - A Boolean that indicates whether the instance is enabled for enhanced networking with ENA.
   * - `enclave-options.enabled` - A Boolean that indicates whether the instance is enabled for Amazon Web Services Nitro Enclaves.
   * - `hibernation-options.configured` - A Boolean that indicates whether the instance is enabled for hibernation. A value of `true` means
   *   that the instance is enabled for hibernation.
   * - `host-id` - The ID of the Dedicated Host on which the instance is running, if applicable.
   * - `hypervisor` - The hypervisor type of the instance (`ovm` | `xen`). The value `xen` is used for both Xen and Nitro hypervisors.
   * - `iam-instance-profile.arn` - The instance profile associated with the instance. Specified as an ARN.
   * - `iam-instance-profile.id` - The instance profile associated with the instance. Specified as an ID.
   * - `image-id` - The ID of the image used to launch the instance.
   * - `instance-id` - The ID of the instance.
   * - `instance-lifecycle` - Indicates whether this is a Spot Instance, a Scheduled Instance, or a Capacity Block (`spot` | `scheduled` |
   *   `capacity-block`).
   * - `instance-state-code` - The state of the instance, as a 16-bit unsigned integer. The high byte is used for internal purposes and
   *   should be ignored. The low byte is set based on the state represented. The valid values are: 0 (pending), 16 (running), 32
   *   (shutting-down), 48 (terminated), 64 (stopping), and 80 (stopped).
   * - `instance-state-name` - The state of the instance (`pending` | `running` | `shutting-down` | `terminated` | `stopping` | `stopped`).
   * - `instance-type` - The type of instance (for example, `t2.micro`).
   * - `instance.group-id` - The ID of the security group for the instance.
   * - `instance.group-name` - The name of the security group for the instance.
   * - `ip-address` - The public IPv4 address of the instance.
   * - `ipv6-address` - The IPv6 address of the instance.
   * - `kernel-id` - The kernel ID.
   * - `key-name` - The name of the key pair used when the instance was launched.
   * - `launch-index` - When launching multiple instances, this is the index for the instance in the launch group (for example, 0, 1, 2, and
   *   so on).
   * - `launch-time` - The time when the instance was launched, in the ISO 8601 format in the UTC time zone (YYYY-MM-DDThh:mm:ss.sssZ), for
   *   example, `2021-09-29T11:04:43.305Z`. You can use a wildcard (`*`), for example, `2021-09-29T*`, which matches an entire day.
   * - `maintenance-options.auto-recovery` - The current automatic recovery behavior of the instance (`disabled` | `default`).
   * - `metadata-options.http-endpoint` - The status of access to the HTTP metadata endpoint on your instance (`enabled` | `disabled`)
   * - `metadata-options.http-protocol-ipv4` - Indicates whether the IPv4 endpoint is enabled (`disabled` | `enabled`).
   * - `metadata-options.http-protocol-ipv6` - Indicates whether the IPv6 endpoint is enabled (`disabled` | `enabled`).
   * - `metadata-options.http-put-response-hop-limit` - The HTTP metadata request put response hop limit (integer, possible values `1` to
   *   `64`)
   * - `metadata-options.http-tokens` - The metadata request authorization state (`optional` | `required`)
   * - `metadata-options.instance-metadata-tags` - The status of access to instance tags from the instance metadata (`enabled` | `disabled`)
   * - `metadata-options.state` - The state of the metadata option changes (`pending` | `applied`).
   * - `monitoring-state` - Indicates whether detailed monitoring is enabled (`disabled` | `enabled`).
   * - `network-interface.addresses.association.allocation-id` - The allocation ID.
   * - `network-interface.addresses.association.association-id` - The association ID.
   * - `network-interface.addresses.association.carrier-ip` - The carrier IP address.
   * - `network-interface.addresses.association.customer-owned-ip` - The customer-owned IP address.
   * - `network-interface.addresses.association.ip-owner-id` - The owner ID of the private IPv4 address associated with the network
   *   interface.
   * - `network-interface.addresses.association.public-dns-name` - The public DNS name.
   * - `network-interface.addresses.association.public-ip` - The ID of the association of an Elastic IP address (IPv4) with a network
   *   interface.
   * - `network-interface.addresses.primary` - Specifies whether the IPv4 address of the network interface is the primary private IPv4
   *   address.
   * - `network-interface.addresses.private-dns-name` - The private DNS name.
   * - `network-interface.addresses.private-ip-address` - The private IPv4 address associated with the network interface.
   * - `network-interface.association.allocation-id` - The allocation ID returned when you allocated the Elastic IP address (IPv4) for your
   *   network interface.
   * - `network-interface.association.association-id` - The association ID returned when the network interface was associated with an IPv4
   *   address.
   * - `network-interface.association.carrier-ip` - The customer-owned IP address.
   * - `network-interface.association.customer-owned-ip` - The customer-owned IP address.
   * - `network-interface.association.ip-owner-id` - The owner of the Elastic IP address (IPv4) associated with the network interface.
   * - `network-interface.association.public-dns-name` - The public DNS name.
   * - `network-interface.association.public-ip` - The address of the Elastic IP address (IPv4) bound to the network interface.
   * - `network-interface.attachment.attach-time` - The time that the network interface was attached to an instance.
   * - `network-interface.attachment.attachment-id` - The ID of the interface attachment.
   * - `network-interface.attachment.delete-on-termination` - Specifies whether the attachment is deleted when an instance is terminated.
   * - `network-interface.attachment.device-index` - The device index to which the network interface is attached.
   * - `network-interface.attachment.instance-id` - The ID of the instance to which the network interface is attached.
   * - `network-interface.attachment.instance-owner-id` - The owner ID of the instance to which the network interface is attached.
   * - `network-interface.attachment.network-card-index` - The index of the network card.
   * - `network-interface.attachment.status` - The status of the attachment (`attaching` | `attached` | `detaching` | `detached`).
   * - `network-interface.availability-zone` - The Availability Zone for the network interface.
   * - `network-interface.deny-all-igw-traffic` - A Boolean that indicates whether a network interface with an IPv6 address is unreachable
   *   from the public internet.
   * - `network-interface.description` - The description of the network interface.
   * - `network-interface.group-id` - The ID of a security group associated with the network interface.
   * - `network-interface.group-name` - The name of a security group associated with the network interface.
   * - `network-interface.ipv4-prefixes.ipv4-prefix` - The IPv4 prefixes that are assigned to the network interface.
   * - `network-interface.ipv6-address` - The IPv6 address associated with the network interface.
   * - `network-interface.ipv6-addresses.ipv6-address` - The IPv6 address associated with the network interface.
   * - `network-interface.ipv6-addresses.is-primary-ipv6` - A Boolean that indicates whether this is the primary IPv6 address.
   * - `network-interface.ipv6-native` - A Boolean that indicates whether this is an IPv6 only network interface.
   * - `network-interface.ipv6-prefixes.ipv6-prefix` - The IPv6 prefix assigned to the network interface.
   * - `network-interface.mac-address` - The MAC address of the network interface.
   * - `network-interface.network-interface-id` - The ID of the network interface.
   * - `network-interface.operator.managed` - A Boolean that indicates whether the instance has a managed network interface.
   * - `network-interface.operator.principal` - The principal that manages the network interface. Only valid for instances with managed
   *   network interfaces, where `managed` is `true`.
   * - `network-interface.outpost-arn` - The ARN of the Outpost.
   * - `network-interface.owner-id` - The ID of the owner of the network interface.
   * - `network-interface.private-dns-name` - The private DNS name of the network interface.
   * - `network-interface.private-ip-address` - The private IPv4 address.
   * - `network-interface.public-dns-name` - The public DNS name.
   * - `network-interface.requester-id` - The requester ID for the network interface.
   * - `network-interface.requester-managed` - Indicates whether the network interface is being managed by Amazon Web Services.
   * - `network-interface.status` - The status of the network interface (`available`) | `in-use`).
   * - `network-interface.source-dest-check` - Whether the network interface performs source/destination checking. A value of `true` means
   *   that checking is enabled, and `false` means that checking is disabled. The value must be `false` for the network interface to perform
   *   network address translation (NAT) in your VPC.
   * - `network-interface.subnet-id` - The ID of the subnet for the network interface.
   * - `network-interface.tag-key` - The key of a tag assigned to the network interface.
   * - `network-interface.tag-value` - The value of a tag assigned to the network interface.
   * - `network-interface.vpc-id` - The ID of the VPC for the network interface.
   * - `network-performance-options.bandwidth-weighting` - Where the performance boost is applied, if applicable. Valid values: `default`,
   *   `vpc-1`, `ebs-1`.
   * - `operator.managed` - A Boolean that indicates whether this is a managed instance.
   * - `operator.principal` - The principal that manages the instance. Only valid for managed instances, where `managed` is `true`.
   * - `outpost-arn` - The Amazon Resource Name (ARN) of the Outpost.
   * - `owner-id` - The Amazon Web Services account ID of the instance owner.
   * - `placement-group-name` - The name of the placement group for the instance.
   * - `placement-partition-number` - The partition in which the instance is located.
   * - `platform` - The platform. To list only Windows instances, use `windows`.
   * - `platform-details` - The platform (`Linux/UNIX` | `Red Hat BYOL Linux` | `Red Hat Enterprise Linux` |
   *   `Red Hat Enterprise Linux with HA` | `Red Hat Enterprise Linux with High Availability` |
   *   `Red Hat Enterprise Linux with SQL Server Standard and HA` | `Red Hat Enterprise Linux with SQL Server Enterprise and HA` |
   *   `Red Hat Enterprise Linux with SQL Server Standard` | `Red Hat Enterprise Linux with SQL Server Web` |
   *   `Red Hat Enterprise Linux with SQL Server Enterprise` | `SQL Server Enterprise` | `SQL Server Standard` | `SQL Server Web` |
   *   `SUSE Linux` | `Ubuntu Pro` | `Windows` | `Windows BYOL` | `Windows with SQL Server Enterprise` |
   *   `Windows with SQL Server Standard` | `Windows with SQL Server Web`).
   * - `private-dns-name` - The private IPv4 DNS name of the instance.
   * - `private-dns-name-options.enable-resource-name-dns-a-record` - A Boolean that indicates whether to respond to DNS queries for
   *   instance hostnames with DNS A records.
   * - `private-dns-name-options.enable-resource-name-dns-aaaa-record` - A Boolean that indicates whether to respond to DNS queries for
   *   instance hostnames with DNS AAAA records.
   * - `private-dns-name-options.hostname-type` - The type of hostname (`ip-name` | `resource-name`).
   * - `private-ip-address` - The private IPv4 address of the instance. This can only be used to filter by the primary IP address of the
   *   network interface attached to the instance. To filter by additional IP addresses assigned to the network interface, use the filter
   *   `network-interface.addresses.private-ip-address`.
   * - `product-code` - The product code associated with the AMI used to launch the instance.
   * - `product-code.type` - The type of product code (`devpay` | `marketplace`).
   * - `ramdisk-id` - The RAM disk ID.
   * - `reason` - The reason for the current state of the instance (for example, shows "User Initiated [date]" when you stop or terminate
   *   the instance). Similar to the state-reason-code filter.
   * - `requester-id` - The ID of the entity that launched the instance on your behalf (for example, Amazon Web Services Management Console,
   *   Auto Scaling, and so on).
   * - `reservation-id` - The ID of the instance's reservation. A reservation ID is created any time you launch an instance. A reservation
   *   ID has a one-to-one relationship with an instance launch request, but can be associated with more than one instance if you launch
   *   multiple instances using the same launch request. For example, if you launch one instance, you get one reservation ID. If you launch
   *   ten instances using the same launch request, you also get one reservation ID.
   * - `root-device-name` - The device name of the root device volume (for example, `/dev/sda1`).
   * - `root-device-type` - The type of the root device volume (`ebs` | `instance-store`).
   * - `source-dest-check` - Indicates whether the instance performs source/destination checking. A value of `true` means that checking is
   *   enabled, and `false` means that checking is disabled. The value must be `false` for the instance to perform network address
   *   translation (NAT) in your VPC.
   * - `spot-instance-request-id` - The ID of the Spot Instance request.
   * - `state-reason-code` - The reason code for the state change.
   * - `state-reason-message` - A message that describes the state change.
   * - `subnet-id` - The ID of the subnet for the instance.
   * - `tag:<key>` - The key/value combination of a tag assigned to the resource. Use the tag key in the filter name and the tag value as
   *   the filter value. For example, to find all resources that have a tag with the key `Owner` and the value `TeamA`, specify `tag:Owner`
   *   for the filter name and `TeamA` for the filter value.
   * - `tag-key` - The key of a tag assigned to the resource. Use this filter to find all resources that have a tag with a specific key,
   *   regardless of the tag value.
   * - `tenancy` - The tenancy of an instance (`dedicated` | `default` | `host`).
   * - `tpm-support` - Indicates if the instance is configured for NitroTPM support (`v2.0`).
   * - `usage-operation` - The usage operation value for the instance (`RunInstances` | `RunInstances:00g0` | `RunInstances:0010` |
   *   `RunInstances:1010` | `RunInstances:1014` | `RunInstances:1110` | `RunInstances:0014` | `RunInstances:0210` | `RunInstances:0110` |
   *   `RunInstances:0100` | `RunInstances:0004` | `RunInstances:0200` | `RunInstances:000g` | `RunInstances:0g00` | `RunInstances:0002` |
   *   `RunInstances:0800` | `RunInstances:0102` | `RunInstances:0006` | `RunInstances:0202`).
   * - `usage-operation-update-time` - The time that the usage operation was last updated, for example, `2022-09-15T17:15:20.000Z`.
   * - `virtualization-type` - The virtualization type of the instance (`paravirtual` | `hvm`).
   * - `vpc-id` - The ID of the VPC that the instance is running in.
   *
   * @public
   */
  Filters?: Filter[] | undefined;

  /**
   * The token returned from a previous paginated request. Pagination continues from the end of the items returned by the previous request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of items to return for this request. To get the next page of items, make another request with the token returned in
   * the output. For more information, see
   * [Pagination](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Query-Requests.html#api-pagination).
   *
   * You cannot specify this parameter and the instance IDs parameter in the same request.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * Describes the instance's Capacity Reservation targeting preferences. The action returns the `capacityReservationPreference` response
 * element if the instance is configured to run in On-Demand capacity, or if it is configured in run in any `open` Capacity Reservation
 * that has matching attributes (instance type, platform, Availability Zone). The action returns the `capacityReservationTarget` response
 * element if the instance explicily targets a specific Capacity Reservation or Capacity Reservation group.
 *
 * @public
 */
export interface CapacityReservationSpecificationResponse {
  /**
   * Describes the instance's Capacity Reservation preferences. Possible preferences include:
   *
   * - `open` - The instance can run in any `open` Capacity Reservation that has matching attributes (instance type, platform, Availability
   *   Zone).
   * - `none` - The instance avoids running in a Capacity Reservation even if one is available. The instance runs in On-Demand capacity.
   *
   * @public
   */
  CapacityReservationPreference?: CapacityReservationPreference | undefined;

  /**
   * Information about the targeted Capacity Reservation or Capacity Reservation group.
   *
   * @public
   */
  CapacityReservationTarget?: CapacityReservationTargetResponse | undefined;
}

/**
 * The CPU options for the instance.
 *
 * @public
 */
export interface CpuOptions {
  /**
   * The number of CPU cores for the instance.
   *
   * @public
   */
  CoreCount?: number | undefined;

  /**
   * The number of threads per CPU core.
   *
   * @public
   */
  ThreadsPerCore?: number | undefined;

  /**
   * Indicates whether the instance is enabled for AMD SEV-SNP. For more information, see [AMD
   * SEV-SNP](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/sev-snp.html).
   *
   * @public
   */
  AmdSevSnp?: AmdSevSnpSpecification | undefined;

  /**
   * Indicates whether the instance is enabled for nested virtualization.
   *
   * @public
   */
  NestedVirtualization?: NestedVirtualizationSpecification | undefined;
}

/**
 * > **Note:** Amazon Elastic Graphics reached end of life on January 8, 2024.
 *
 * Describes the association between an instance and an Elastic Graphics accelerator.
 *
 * @public
 */
export interface ElasticGpuAssociation {
  /**
   * The ID of the Elastic Graphics accelerator.
   *
   * @public
   */
  ElasticGpuId?: string | undefined;

  /**
   * The ID of the association.
   *
   * @public
   */
  ElasticGpuAssociationId?: string | undefined;

  /**
   * The state of the association between the instance and the Elastic Graphics accelerator.
   *
   * @public
   */
  ElasticGpuAssociationState?: string | undefined;

  /**
   * The time the Elastic Graphics accelerator was associated with the instance.
   *
   * @public
   */
  ElasticGpuAssociationTime?: string | undefined;
}

/**
 * > **Note:** Amazon Elastic Inference is no longer available.
 *
 * Describes the association between an instance and an elastic inference accelerator.
 *
 * @public
 */
export interface ElasticInferenceAcceleratorAssociation {
  /**
   * The Amazon Resource Name (ARN) of the elastic inference accelerator.
   *
   * @public
   */
  ElasticInferenceAcceleratorArn?: string | undefined;

  /**
   * The ID of the association.
   *
   * @public
   */
  ElasticInferenceAcceleratorAssociationId?: string | undefined;

  /**
   * The state of the elastic inference accelerator.
   *
   * @public
   */
  ElasticInferenceAcceleratorAssociationState?: string | undefined;

  /**
   * The time at which the elastic inference accelerator is associated with an instance.
   *
   * @public
   */
  ElasticInferenceAcceleratorAssociationTime?: Date | undefined;
}

/**
 * Indicates whether your instance is configured for hibernation. This parameter is valid only if the instance meets the [hibernation
 * prerequisites](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/hibernating-prerequisites.html). For more information, see
 * [Hibernate your Amazon EC2 instance](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Hibernate.html) in the *Amazon EC2 User
 * Guide*.
 *
 * @public
 */
export interface HibernationOptions {
  /**
   * If `true`, your instance is enabled for hibernation; otherwise, it is not enabled for hibernation.
   *
   * @public
   */
  Configured?: boolean | undefined;
}

/**
 * Describes a license configuration.
 *
 * @public
 */
export interface LicenseConfiguration {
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
export interface InstanceMaintenanceOptions {
  /**
   * Provides information on the current automatic recovery behavior of your instance.
   *
   * @public
   */
  AutoRecovery?: InstanceAutoRecoveryState | undefined;

  /**
   * Specifies whether to attempt reboot migration during a user-initiated reboot of an instance that has a scheduled `system-reboot` event:
   *
   * - `default` - Amazon EC2 attempts to migrate the instance to new hardware (reboot migration). If successful, the `system-reboot` event
   *   is cleared. If unsuccessful, an in-place reboot occurs and the event remains scheduled.
   * - `disabled` - Amazon EC2 keeps the instance on the same hardware (in-place reboot). The `system-reboot` event remains scheduled.
   *
   * This setting only applies to supported instances that have a scheduled reboot event. For more information, see [Enable or disable
   * reboot migration](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/schedevents_actions_reboot.html#reboot-migration) in the *Amazon
   * EC2 User Guide*.
   *
   * @public
   */
  RebootMigration?: InstanceRebootMigrationState | undefined;
}

/**
 * The metadata options for the instance.
 *
 * @public
 */
export interface InstanceMetadataOptionsResponse {
  /**
   * The state of the metadata option changes.
   *
   * `pending` - The metadata options are being updated and the instance is not ready to process metadata traffic with the new selection.
   *
   * `applied` - The metadata options have been successfully applied on the instance.
   *
   * @public
   */
  State?: InstanceMetadataOptionsState | undefined;

  /**
   * Indicates whether IMDSv2 is required.
   *
   * - `optional` - IMDSv2 is optional, which means that you can use either IMDSv2 or IMDSv1.
   * - `required` - IMDSv2 is required, which means that IMDSv1 is disabled, and you must use IMDSv2.
   *
   * @public
   */
  HttpTokens?: HttpTokensState | undefined;

  /**
   * The maximum number of hops that the metadata token can travel.
   *
   * Possible values: Integers from `1` to `64`
   *
   * @public
   */
  HttpPutResponseHopLimit?: number | undefined;

  /**
   * Indicates whether the HTTP metadata endpoint on your instances is enabled or disabled.
   *
   * If the value is `disabled`, you cannot access your instance metadata.
   *
   * @public
   */
  HttpEndpoint?: InstanceMetadataEndpointState | undefined;

  /**
   * Indicates whether the IPv6 endpoint for the instance metadata service is enabled or disabled.
   *
   * Default: `disabled`
   *
   * @public
   */
  HttpProtocolIpv6?: InstanceMetadataProtocolState | undefined;

  /**
   * Indicates whether access to instance tags from the instance metadata is enabled or disabled. For more information, see [View tags for
   * your EC2 instances using instance metadata](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/work-with-tags-in-IMDS.html).
   *
   * @public
   */
  InstanceMetadataTags?: InstanceMetadataTagsState | undefined;
}

/**
 * Describes the monitoring of an instance.
 *
 * @public
 */
export interface Monitoring {
  /**
   * The IDs of the metric categories that are associated with the instance.
   *
   * @public
   */
  MetricCategoryIds?: string[] | undefined;

  /**
   * Indicates whether detailed monitoring is enabled. Otherwise, basic monitoring is enabled.
   *
   * @public
   */
  State?: MonitoringState | undefined;
}

/**
 * Describes association information for an Elastic IP address (IPv4).
 *
 * @public
 */
export interface InstanceNetworkInterfaceAssociation {
  /**
   * The carrier IP address associated with the network interface.
   *
   * @public
   */
  CarrierIp?: string | undefined;

  /**
   * The customer-owned IP address associated with the network interface.
   *
   * @public
   */
  CustomerOwnedIp?: string | undefined;

  /**
   * The ID of the owner of the Elastic IP address.
   *
   * @public
   */
  IpOwnerId?: string | undefined;

  /**
   * The public DNS name.
   *
   * @public
   */
  PublicDnsName?: string | undefined;

  /**
   * The public IP address or Elastic IP address bound to the network interface.
   *
   * @public
   */
  PublicIp?: string | undefined;
}

/**
 * ENA Express is compatible with both TCP and UDP transport protocols. When it's enabled, TCP traffic automatically uses it. However,
 * some UDP-based applications are designed to handle network packets that are out of order, without a need for retransmission, such as
 * live video broadcasting or other near-real-time applications. For UDP traffic, you can specify whether to use ENA Express, based on
 * your application environment needs.
 *
 * @public
 */
export interface InstanceAttachmentEnaSrdUdpSpecification {
  /**
   * Indicates whether UDP traffic to and from the instance uses ENA Express. To specify this setting, you must first enable ENA Express.
   *
   * @public
   */
  EnaSrdUdpEnabled?: boolean | undefined;
}

/**
 * ENA Express uses Amazon Web Services Scalable Reliable Datagram (SRD) technology to increase the maximum bandwidth used per stream and
 * minimize tail latency of network traffic between EC2 instances. With ENA Express, you can communicate between two EC2 instances in the
 * same subnet within the same account, or in different accounts. Both sending and receiving instances must have ENA Express enabled.
 *
 * To improve the reliability of network packet delivery, ENA Express reorders network packets on the receiving end by default. However,
 * some UDP-based applications are designed to handle network packets that are out of order to reduce the overhead for packet delivery at
 * the network layer. When ENA Express is enabled, you can specify whether UDP network traffic uses it.
 *
 * @public
 */
export interface InstanceAttachmentEnaSrdSpecification {
  /**
   * Indicates whether ENA Express is enabled for the network interface.
   *
   * @public
   */
  EnaSrdEnabled?: boolean | undefined;

  /**
   * Configures ENA Express for UDP network traffic.
   *
   * @public
   */
  EnaSrdUdpSpecification?: InstanceAttachmentEnaSrdUdpSpecification | undefined;
}

/**
 * Describes a network interface attachment.
 *
 * @public
 */
export interface InstanceNetworkInterfaceAttachment {
  /**
   * The time stamp when the attachment initiated.
   *
   * @public
   */
  AttachTime?: Date | undefined;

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

  /**
   * The index of the device on the instance for the network interface attachment.
   *
   * @public
   */
  DeviceIndex?: number | undefined;

  /**
   * The attachment state.
   *
   * @public
   */
  Status?: AttachmentStatus | undefined;

  /**
   * The index of the network card.
   *
   * @public
   */
  NetworkCardIndex?: number | undefined;

  /**
   * Contains the ENA Express settings for the network interface that's attached to the instance.
   *
   * @public
   */
  EnaSrdSpecification?: InstanceAttachmentEnaSrdSpecification | undefined;

  /**
   * The number of ENA queues created with the instance.
   *
   * @public
   */
  EnaQueueCount?: number | undefined;
}

/**
 * A security group connection tracking specification response that enables you to set the idle timeout for connection tracking on an
 * Elastic network interface. For more information, see [Connection tracking
 * timeouts](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/security-group-connection-tracking.html#connection-tracking-timeouts) in
 * the *Amazon EC2 User Guide*.
 *
 * @public
 */
export interface ConnectionTrackingSpecificationResponse {
  /**
   * Timeout (in seconds) for idle TCP connections in an established state. Min: 60 seconds. Max: 432000 seconds (5 days). Default: 350
   * seconds for Nitro v6 instance types (excluding P6e-GB200); 432000 seconds for all other instance types (including P6e-GB200).
   * Recommended: Less than 432000 seconds.
   *
   * @public
   */
  TcpEstablishedTimeout?: number | undefined;

  /**
   * Timeout (in seconds) for idle UDP flows classified as streams which have seen more than one request-response transaction. Min: 60
   * seconds. Max: 180 seconds (3 minutes). Default: 180 seconds.
   *
   * @public
   */
  UdpStreamTimeout?: number | undefined;

  /**
   * Timeout (in seconds) for idle UDP flows that have seen traffic only in a single direction or a single request-response transaction.
   * Min: 30 seconds. Max: 60 seconds. Default: 30 seconds.
   *
   * @public
   */
  UdpTimeout?: number | undefined;
}

/**
 * Information about an IPv4 prefix.
 *
 * @public
 */
export interface InstanceIpv4Prefix {
  /**
   * One or more IPv4 prefixes assigned to the network interface.
   *
   * @public
   */
  Ipv4Prefix?: string | undefined;
}

/**
 * Information about an IPv6 prefix.
 *
 * @public
 */
export interface InstanceIpv6Prefix {
  /**
   * One or more IPv6 prefixes assigned to the network interface.
   *
   * @public
   */
  Ipv6Prefix?: string | undefined;
}

/**
 * Describes a private IPv4 address.
 *
 * @public
 */
export interface InstancePrivateIpAddress {
  /**
   * The association information for an Elastic IP address for the network interface.
   *
   * @public
   */
  Association?: InstanceNetworkInterfaceAssociation | undefined;

  /**
   * Indicates whether this IPv4 address is the primary private IP address of the network interface.
   *
   * @public
   */
  Primary?: boolean | undefined;

  /**
   * The private IPv4 DNS name.
   *
   * @public
   */
  PrivateDnsName?: string | undefined;

  /**
   * The private IPv4 address of the network interface.
   *
   * @public
   */
  PrivateIpAddress?: string | undefined;
}

/**
 * Describes a network interface.
 *
 * @public
 */
export interface InstanceNetworkInterface {
  /**
   * The association information for an Elastic IPv4 associated with the network interface.
   *
   * @public
   */
  Association?: InstanceNetworkInterfaceAssociation | undefined;

  /**
   * The network interface attachment.
   *
   * @public
   */
  Attachment?: InstanceNetworkInterfaceAttachment | undefined;

  /**
   * The description.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The security groups.
   *
   * @public
   */
  Groups?: GroupIdentifier[] | undefined;

  /**
   * The IPv6 addresses associated with the network interface.
   *
   * @public
   */
  Ipv6Addresses?: InstanceIpv6Address[] | undefined;

  /**
   * The MAC address.
   *
   * @public
   */
  MacAddress?: string | undefined;

  /**
   * The ID of the network interface.
   *
   * @public
   */
  NetworkInterfaceId?: string | undefined;

  /**
   * The ID of the Amazon Web Services account that created the network interface.
   *
   * @public
   */
  OwnerId?: string | undefined;

  /**
   * The private DNS name.
   *
   * @public
   */
  PrivateDnsName?: string | undefined;

  /**
   * The IPv4 address of the network interface within the subnet.
   *
   * @public
   */
  PrivateIpAddress?: string | undefined;

  /**
   * The private IPv4 addresses associated with the network interface.
   *
   * @public
   */
  PrivateIpAddresses?: InstancePrivateIpAddress[] | undefined;

  /**
   * Indicates whether source/destination checking is enabled.
   *
   * @public
   */
  SourceDestCheck?: boolean | undefined;

  /**
   * The status of the network interface.
   *
   * @public
   */
  Status?: NetworkInterfaceStatus | undefined;

  /**
   * The ID of the subnet.
   *
   * @public
   */
  SubnetId?: string | undefined;

  /**
   * The ID of the VPC.
   *
   * @public
   */
  VpcId?: string | undefined;

  /**
   * The type of network interface.
   *
   * Valid values: `interface` | `efa` | `efa-only` | `evs` | `trunk`
   *
   * @public
   */
  InterfaceType?: string | undefined;

  /**
   * The IPv4 delegated prefixes that are assigned to the network interface.
   *
   * @public
   */
  Ipv4Prefixes?: InstanceIpv4Prefix[] | undefined;

  /**
   * The IPv6 delegated prefixes that are assigned to the network interface.
   *
   * @public
   */
  Ipv6Prefixes?: InstanceIpv6Prefix[] | undefined;

  /**
   * A security group connection tracking configuration that enables you to set the timeout for connection tracking on an Elastic network
   * interface. For more information, see [Connection tracking
   * timeouts](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/security-group-connection-tracking.html#connection-tracking-timeouts) in
   * the *Amazon EC2 User Guide*.
   *
   * @public
   */
  ConnectionTrackingConfiguration?: ConnectionTrackingSpecificationResponse | undefined;

  /**
   * The service provider that manages the network interface.
   *
   * @public
   */
  Operator?: OperatorResponse | undefined;
}

/**
 * With network performance options, you can adjust your bandwidth preferences to meet the needs of the workload that runs on your
 * instance.
 *
 * @public
 */
export interface InstanceNetworkPerformanceOptions {
  /**
   * When you configure network bandwidth weighting, you can boost your baseline bandwidth for either networking or EBS by up to 25%. The
   * total available baseline bandwidth for your instance remains the same. The default option uses the standard bandwidth configuration for
   * your instance type.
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
export interface PrivateDnsNameOptionsResponse {
  /**
   * The type of hostname to assign to an instance.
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
 * Describes the attachment of a secondary interface to an instance.
 *
 * @public
 */
export interface InstanceSecondaryInterfaceAttachment {
  /**
   * The timestamp when the attachment was created.
   *
   * @public
   */
  AttachTime?: Date | undefined;

  /**
   * The ID of the attachment.
   *
   * @public
   */
  AttachmentId?: string | undefined;

  /**
   * Indicates whether the secondary interface is deleted when the instance is terminated.
   *
   * The only supported value for this field is `true`.
   *
   * @public
   */
  DeleteOnTermination?: boolean | undefined;

  /**
   * The device index of the secondary interface.
   *
   * @public
   */
  DeviceIndex?: number | undefined;

  /**
   * The attachment state.
   *
   * @public
   */
  Status?: AttachmentStatus | undefined;

  /**
   * The index of the network card.
   *
   * @public
   */
  NetworkCardIndex?: number | undefined;

  /**
   * The number of ENA queues for the secondary interface. This value is returned only for secondary interfaces in `virtual-edge` secondary
   * networks.
   *
   * @public
   */
  EnaQueueCount?: number | undefined;
}

/**
 * Describes an IPv6 address assigned to a secondary interface.
 *
 * @public
 */
export interface InstanceSecondaryInterfaceIpv6Address {
  /**
   * The IPv6 address.
   *
   * @public
   */
  Ipv6Address?: string | undefined;
}

/**
 * Describes a private IPv4 address for a secondary interface.
 *
 * @public
 */
export interface InstanceSecondaryInterfacePrivateIpAddress {
  /**
   * The private IPv4 address.
   *
   * @public
   */
  PrivateIpAddress?: string | undefined;
}

/**
 * Describes a secondary interface attached to an instance.
 *
 * @public
 */
export interface InstanceSecondaryInterface {
  /**
   * The attachment information for the secondary interface.
   *
   * @public
   */
  Attachment?: InstanceSecondaryInterfaceAttachment | undefined;

  /**
   * The MAC address of the secondary interface.
   *
   * @public
   */
  MacAddress?: string | undefined;

  /**
   * The ID of the secondary interface.
   *
   * @public
   */
  SecondaryInterfaceId?: string | undefined;

  /**
   * The Amazon Web Services account ID of the owner of the secondary interface.
   *
   * @public
   */
  OwnerId?: string | undefined;

  /**
   * The private IPv4 addresses associated with the secondary interface.
   *
   * @public
   */
  PrivateIpAddresses?: InstanceSecondaryInterfacePrivateIpAddress[] | undefined;

  /**
   * Indicates whether source/destination checking is enabled.
   *
   * @public
   */
  SourceDestCheck?: boolean | undefined;

  /**
   * The status of the secondary interface.
   *
   * @public
   */
  Status?: SecondaryInterfaceStatus | undefined;

  /**
   * The ID of the secondary subnet.
   *
   * @public
   */
  SecondarySubnetId?: string | undefined;

  /**
   * The ID of the secondary network.
   *
   * @public
   */
  SecondaryNetworkId?: string | undefined;

  /**
   * The type of secondary interface.
   *
   * @public
   */
  InterfaceType?: SecondaryInterfaceType | undefined;

  /**
   * The IPv6 addresses associated with the secondary interface. This value is returned only for secondary interfaces in `virtual-edge`
   * secondary networks. A secondary interface in an IPv6 secondary subnet has only IPv6 addresses.
   *
   * @public
   */
  Ipv6Addresses?: InstanceSecondaryInterfaceIpv6Address[] | undefined;

  /**
   * The VLAN mode of the secondary interface. This value is returned only for secondary interfaces in `virtual-edge` secondary networks.
   *
   * @public
   */
  VlanMode?: SecondaryInterfaceVlanMode | undefined;
}

/**
 * Describes an instance.
 *
 * @public
 */
export interface Instance {
  /**
   * The architecture of the image.
   *
   * @public
   */
  Architecture?: ArchitectureValues | undefined;

  /**
   * Any block device mapping entries for the instance.
   *
   * @public
   */
  BlockDeviceMappings?: InstanceBlockDeviceMapping[] | undefined;

  /**
   * The idempotency token you provided when you launched the instance, if applicable.
   *
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * Indicates whether the instance is optimized for Amazon EBS I/O. This optimization provides dedicated throughput to Amazon EBS and an
   * optimized configuration stack to provide optimal I/O performance. This optimization isn't available with all instance types. Additional
   * usage charges apply when using an EBS Optimized instance.
   *
   * @public
   */
  EbsOptimized?: boolean | undefined;

  /**
   * Specifies whether enhanced networking with ENA is enabled.
   *
   * @public
   */
  EnaSupport?: boolean | undefined;

  /**
   * The hypervisor type of the instance. The value `xen` is used for both Xen and Nitro hypervisors.
   *
   * @public
   */
  Hypervisor?: HypervisorType | undefined;

  /**
   * The IAM instance profile associated with the instance, if applicable.
   *
   * @public
   */
  IamInstanceProfile?: IamInstanceProfile | undefined;

  /**
   * Indicates whether this is a Spot Instance or a Scheduled Instance.
   *
   * @public
   */
  InstanceLifecycle?: InstanceLifecycleType | undefined;

  /**
   * Deprecated.
   *
   * > **Note:** Amazon Elastic Graphics reached end of life on January 8, 2024.
   *
   * @public
   */
  ElasticGpuAssociations?: ElasticGpuAssociation[] | undefined;

  /**
   * Deprecated
   *
   * > **Note:** Amazon Elastic Inference is no longer available.
   *
   * @public
   */
  ElasticInferenceAcceleratorAssociations?: ElasticInferenceAcceleratorAssociation[] | undefined;

  /**
   * The network interfaces for the instance.
   *
   * @public
   */
  NetworkInterfaces?: InstanceNetworkInterface[] | undefined;

  /**
   * The Amazon Resource Name (ARN) of the Outpost.
   *
   * @public
   */
  OutpostArn?: string | undefined;

  /**
   * The device name of the root device volume (for example, `/dev/sda1`).
   *
   * @public
   */
  RootDeviceName?: string | undefined;

  /**
   * The root device type used by the AMI. The AMI can use an EBS volume or an instance store volume.
   *
   * @public
   */
  RootDeviceType?: DeviceType | undefined;

  /**
   * The security groups for the instance.
   *
   * @public
   */
  SecurityGroups?: GroupIdentifier[] | undefined;

  /**
   * Indicates whether source/destination checking is enabled.
   *
   * @public
   */
  SourceDestCheck?: boolean | undefined;

  /**
   * If the request is a Spot Instance request, the ID of the request.
   *
   * @public
   */
  SpotInstanceRequestId?: string | undefined;

  /**
   * Specifies whether enhanced networking with the Intel 82599 Virtual Function interface is enabled.
   *
   * @public
   */
  SriovNetSupport?: string | undefined;

  /**
   * The reason for the most recent state transition.
   *
   * @public
   */
  StateReason?: StateReason | undefined;

  /**
   * Any tags assigned to the instance.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * The virtualization type of the instance.
   *
   * @public
   */
  VirtualizationType?: VirtualizationType | undefined;

  /**
   * The CPU options for the instance.
   *
   * @public
   */
  CpuOptions?: CpuOptions | undefined;

  /**
   * The ID of the Capacity Block.
   *
   * > **Note:** For P5 instances, a Capacity Block ID refers to a group of instances. For Trn2u instances, a capacity block ID refers to an
   * > EC2 UltraServer.
   *
   * @public
   */
  CapacityBlockId?: string | undefined;

  /**
   * The ID of the Capacity Reservation.
   *
   * @public
   */
  CapacityReservationId?: string | undefined;

  /**
   * Information about the Capacity Reservation targeting option.
   *
   * @public
   */
  CapacityReservationSpecification?: CapacityReservationSpecificationResponse | undefined;

  /**
   * Indicates whether the instance is enabled for hibernation.
   *
   * @public
   */
  HibernationOptions?: HibernationOptions | undefined;

  /**
   * The license configurations for the instance.
   *
   * @public
   */
  Licenses?: LicenseConfiguration[] | undefined;

  /**
   * The metadata options for the instance.
   *
   * @public
   */
  MetadataOptions?: InstanceMetadataOptionsResponse | undefined;

  /**
   * Indicates whether the instance is enabled for Amazon Web Services Nitro Enclaves.
   *
   * @public
   */
  EnclaveOptions?: EnclaveOptions | undefined;

  /**
   * The boot mode that was specified by the AMI. If the value is `uefi-preferred`, the AMI supports both UEFI and Legacy BIOS. The
   * `currentInstanceBootMode` parameter is the boot mode that is used to boot the instance at launch or start.
   *
   * > **Note:** The operating system contained in the AMI must be configured to support the specified boot mode.
   *
   * For more information, see [Boot modes](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ami-boot.html) in the *Amazon EC2 User
   * Guide*.
   *
   * @public
   */
  BootMode?: BootModeValues | undefined;

  /**
   * The platform details value for the instance. For more information, see [AMI billing information
   * fields](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/billing-info-fields.html) in the *Amazon EC2 User Guide*.
   *
   * @public
   */
  PlatformDetails?: string | undefined;

  /**
   * The usage operation value for the instance. For more information, see [AMI billing information
   * fields](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/billing-info-fields.html) in the *Amazon EC2 User Guide*.
   *
   * @public
   */
  UsageOperation?: string | undefined;

  /**
   * The time that the usage operation was last updated.
   *
   * @public
   */
  UsageOperationUpdateTime?: Date | undefined;

  /**
   * The options for the instance hostname.
   *
   * @public
   */
  PrivateDnsNameOptions?: PrivateDnsNameOptionsResponse | undefined;

  /**
   * The IPv6 address assigned to the instance.
   *
   * @public
   */
  Ipv6Address?: string | undefined;

  /**
   * If the instance is configured for NitroTPM support, the value is `v2.0`. For more information, see
   * [NitroTPM](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/nitrotpm.html) in the *Amazon EC2 User Guide*.
   *
   * @public
   */
  TpmSupport?: string | undefined;

  /**
   * Provides information on the recovery and maintenance options of your instance.
   *
   * @public
   */
  MaintenanceOptions?: InstanceMaintenanceOptions | undefined;

  /**
   * The boot mode that is used to boot the instance at launch or start. For more information, see [Boot
   * modes](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ami-boot.html) in the *Amazon EC2 User Guide*.
   *
   * @public
   */
  CurrentInstanceBootMode?: InstanceBootModeValues | undefined;

  /**
   * Contains settings for the network performance options for your instance.
   *
   * @public
   */
  NetworkPerformanceOptions?: InstanceNetworkPerformanceOptions | undefined;

  /**
   * The service provider that manages the instance.
   *
   * @public
   */
  Operator?: OperatorResponse | undefined;

  /**
   * The secondary interfaces for the instance.
   *
   * @public
   */
  SecondaryInterfaces?: InstanceSecondaryInterface[] | undefined;

  /**
   * The ID of the instance.
   *
   * @public
   */
  InstanceId?: string | undefined;

  /**
   * The ID of the AMI used to launch the instance.
   *
   * @public
   */
  ImageId?: string | undefined;

  /**
   * The current state of the instance.
   *
   * @public
   */
  State?: InstanceState | undefined;

  /**
   * [IPv4 only] The private DNS hostname name assigned to the instance. This DNS hostname can only be used inside the Amazon EC2 network.
   * This name is not available until the instance enters the `running` state.
   *
   * The Amazon-provided DNS server resolves Amazon-provided private DNS hostnames if you've enabled DNS resolution and DNS hostnames in
   * your VPC. If you are not using the Amazon-provided DNS server in your VPC, your custom domain name servers must resolve the hostname as
   * appropriate.
   *
   * @public
   */
  PrivateDnsName?: string | undefined;

  /**
   * The public DNS name assigned to the instance. This name is not available until the instance enters the `running` state. This name is
   * only available if you've enabled DNS hostnames for your VPC. The format of this name depends on the [public hostname
   * type](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/hostname-types.html#public-hostnames).
   *
   * @public
   */
  PublicDnsName?: string | undefined;

  /**
   * The reason for the most recent state transition. This might be an empty string.
   *
   * @public
   */
  StateTransitionReason?: string | undefined;

  /**
   * The name of the key pair, if this instance was launched with an associated key pair.
   *
   * @public
   */
  KeyName?: string | undefined;

  /**
   * The AMI launch index, which can be used to find this instance in the launch group.
   *
   * @public
   */
  AmiLaunchIndex?: number | undefined;

  /**
   * The product codes attached to this instance, if applicable.
   *
   * @public
   */
  ProductCodes?: ProductCode[] | undefined;

  /**
   * The instance type.
   *
   * @public
   */
  InstanceType?: _InstanceType | undefined;

  /**
   * The time that the instance was last launched. To determine the time that instance was first launched, see the attachment time for the
   * primary network interface.
   *
   * @public
   */
  LaunchTime?: Date | undefined;

  /**
   * The location where the instance launched, if applicable.
   *
   * @public
   */
  Placement?: Placement | undefined;

  /**
   * The kernel associated with this instance, if applicable.
   *
   * @public
   */
  KernelId?: string | undefined;

  /**
   * The RAM disk associated with this instance, if applicable.
   *
   * @public
   */
  RamdiskId?: string | undefined;

  /**
   * The platform. This value is `windows` for Windows instances; otherwise, it is empty.
   *
   * @public
   */
  Platform?: PlatformValues | undefined;

  /**
   * The monitoring for the instance.
   *
   * @public
   */
  Monitoring?: Monitoring | undefined;

  /**
   * The ID of the subnet in which the instance is running.
   *
   * @public
   */
  SubnetId?: string | undefined;

  /**
   * The ID of the VPC in which the instance is running.
   *
   * @public
   */
  VpcId?: string | undefined;

  /**
   * The private IPv4 address assigned to the instance.
   *
   * @public
   */
  PrivateIpAddress?: string | undefined;

  /**
   * The public IPv4 address, or the Carrier IP address assigned to the instance, if applicable.
   *
   * A Carrier IP address only applies to an instance launched in a subnet associated with a Wavelength Zone.
   *
   * @public
   */
  PublicIpAddress?: string | undefined;
}

/**
 * Describes a launch request for one or more instances, and includes owner, requester, and security group information that applies to all
 * instances in the launch request.
 *
 * @public
 */
export interface Reservation {
  /**
   * The ID of the reservation.
   *
   * @public
   */
  ReservationId?: string | undefined;

  /**
   * The ID of the Amazon Web Services account that owns the reservation.
   *
   * @public
   */
  OwnerId?: string | undefined;

  /**
   * The ID of the requester that launched the instances on your behalf (for example, Amazon Web Services Management Console or Auto
   * Scaling).
   *
   * @public
   */
  RequesterId?: string | undefined;

  /**
   * Not supported.
   *
   * @public
   */
  Groups?: GroupIdentifier[] | undefined;

  /**
   * The instances.
   *
   * @public
   */
  Instances?: Instance[] | undefined;
}

/**
 * @public
 */
export interface DescribeInstancesResult {
  /**
   * The token to include in another request to get the next page of items. This value is `null` when there are no more items to return.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * Information about the reservations.
   *
   * @public
   */
  Reservations?: Reservation[] | undefined;
}

/**
 * @public
 */
export interface DescribeInstanceSqlHaHistoryStatesRequest {
  /**
   * The IDs of the SQL Server High Availability instances to describe. If omitted, the API returns historical states for all SQL Server
   * High Availability instances.
   *
   * @public
   */
  InstanceIds?: string[] | undefined;

  /**
   * The start data and time of the period for which to get the historical SQL Server High Availability states. If omitted, the API returns
   * all available historical states.
   *
   * Timezone: UTC
   *
   * Format: `YYYY-MM-DDThh:mm:ss.sssZ`
   *
   * @public
   */
  StartTime?: Date | undefined;

  /**
   * The end data and time of the period for which to get historical SQL Server High Availability states. If omitted, the API returns
   * historical states up to the current date and time.
   *
   * Timezone: UTC
   *
   * Format: `YYYY-MM-DDThh:mm:ss.sssZ`
   *
   * @public
   */
  EndTime?: Date | undefined;

  /**
   * The token to use to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to return for the request in a single page. The remaining results can be seen by sending another request
   * with the returned `nextToken` value.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * One or more filters to apply to the results. Supported filters include:
   *
   * - `tag:<key>` - The tag key and value pair assigned to the instance. For example, to find all instances tagged with `Owner:TeamA`,
   *   specify `tag:Owner` for the filter name and `TeamA` for the filter value.
   * - `tag-key` - The tag key assigned to the instance.
   * - `haStatus` - The SQL Server High Availability status of the SQL Server High Availability instance (`processing` | `active` |
   *   `standby` | `invalid`).
   * - `sqlServerLicenseUsage` - The license type for the SQL Server license (`full` | `waived`).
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
 * Describes an Amazon EC2 instance that is enabled for SQL Server High Availability standby detection monitoring.
 *
 * @public
 */
export interface RegisteredInstance {
  /**
   * The ID of the SQL Server High Availability instance.
   *
   * @public
   */
  InstanceId?: string | undefined;

  /**
   * The license type for the SQL Server license. Valid values include:
   *
   * - `full` - The SQL Server High Availability instance is using a full SQL Server license.
   * - `waived` - The SQL Server High Availability instance is waived from the SQL Server license.
   *
   * @public
   */
  SqlServerLicenseUsage?: SqlServerLicenseUsage | undefined;

  /**
   * The SQL Server High Availability status of the instance. Valid values are:
   *
   * - `processing` - The SQL Server High Availability status for the SQL Server High Availability instance is being updated.
   * - `active` - The SQL Server High Availability instance is an active node in an SQL Server High Availability cluster.
   * - `standby` - The SQL Server High Availability instance is a standby failover node in an SQL Server High Availability cluster.
   * - `invalid` - An error occurred due to misconfigured permissions, or unable to dertemine SQL Server High Availability status for the
   *   SQL Server High Availability instance.
   *
   * @public
   */
  HaStatus?: HaStatus | undefined;

  /**
   * A brief description of the SQL Server High Availability status. If the instance is in the `invalid` High Availability status, this
   * parameter includes the error message.
   *
   * @public
   */
  ProcessingStatus?: string | undefined;

  /**
   * The date and time when the instance's SQL Server High Availability status was last updated, in the ISO 8601 format in the UTC time zone
   * (`YYYY-MM-DDThh:mm:ss.sssZ`).
   *
   * @public
   */
  LastUpdatedTime?: Date | undefined;

  /**
   * The ARN of the Secrets Manager secret containing the SQL Server access credentials for the SQL Server High Availability instance. If
   * not specified, deafult local user credentials will be used by the Amazon Web Services Systems Manager agent.
   *
   * @public
   */
  SqlServerCredentials?: string | undefined;

  /**
   * The tags assigned to the SQL Server High Availability instance.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface DescribeInstanceSqlHaHistoryStatesResult {
  /**
   * Information about the historical SQL Server High Availability states of the SQL Server High Availability instances.
   *
   * @public
   */
  Instances?: RegisteredInstance[] | undefined;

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
export interface DescribeInstanceSqlHaStatesRequest {
  /**
   * The IDs of the SQL Server High Availability instances to describe. If omitted, the API returns SQL Server High Availability states for
   * all SQL Server High Availability instances.
   *
   * @public
   */
  InstanceIds?: string[] | undefined;

  /**
   * The token to use to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to return for the request in a single page. The remaining results can be seen by sending another request
   * with the returned `nextToken` value.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * One or more filters to apply to the results. Supported filters include:
   *
   * - `tag:<key>` - The tag key and value pair assigned to the instance. For example, to find all instances tagged with `Owner:TeamA`,
   *   specify `tag:Owner` for the filter name and `TeamA` for the filter value.
   * - `tag-key` - The tag key assigned to the instance.
   * - `haStatus` - The SQL Server High Availability status of the SQL Server High Availability instance (`processing` | `active` |
   *   `standby` | `invalid`).
   * - `sqlServerLicenseUsage` - The license type for the SQL Server license (`full` | `waived`).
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
 * @public
 */
export interface DescribeInstanceSqlHaStatesResult {
  /**
   * Information about the SQL Server High Availability instances.
   *
   * @public
   */
  Instances?: RegisteredInstance[] | undefined;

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
export interface DescribeInstanceStatusRequest {
  /**
   * The instance IDs.
   *
   * Default: Describes all your instances.
   *
   * Constraints: Maximum 100 explicitly specified instance IDs.
   *
   * @public
   */
  InstanceIds?: string[] | undefined;

  /**
   * The maximum number of items to return for this request. To get the next page of items, make another request with the token returned in
   * the output. For more information, see
   * [Pagination](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Query-Requests.html#api-pagination).
   *
   * You cannot specify this parameter and the instance IDs parameter in the same request.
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
   * Indicates whether to include managed resources in the output. If this parameter is set to `true`, the output includes resources that
   * are managed by Amazon Web Services services, even if managed resource visibility is set to hidden.
   *
   * @public
   */
  IncludeManagedResources?: boolean | undefined;

  /**
   * Checks whether you have the required permissions for the operation, without actually making the request, and provides an error
   * response. If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The filters.
   *
   * - `availability-zone` - The Availability Zone of the instance.
   * - `availability-zone-id` - The ID of the Availability Zone of the instance.
   * - `event.code` - The code for the scheduled event (`instance-reboot` | `system-reboot` | `system-maintenance` | `instance-retirement` |
   *   `instance-stop`).
   * - `event.description` - A description of the event.
   * - `event.instance-event-id` - The ID of the event whose date and time you are modifying.
   * - `event.not-after` - The latest end time for the scheduled event (for example, `2014-09-15T17:15:20.000Z`).
   * - `event.not-before` - The earliest start time for the scheduled event (for example, `2014-09-15T17:15:20.000Z`).
   * - `event.not-before-deadline` - The deadline for starting the event (for example, `2014-09-15T17:15:20.000Z`).
   * - `instance-state-code` - The code for the instance state, as a 16-bit unsigned integer. The high byte is used for internal purposes
   *   and should be ignored. The low byte is set based on the state represented. The valid values are 0 (pending), 16 (running), 32
   *   (shutting-down), 48 (terminated), 64 (stopping), and 80 (stopped).
   * - `instance-state-name` - The state of the instance (`pending` | `running` | `shutting-down` | `terminated` | `stopping` | `stopped`).
   * - `instance-status.reachability` - Filters on instance status where the name is `reachability` (`passed` | `failed` | `initializing` |
   *   `insufficient-data`).
   * - `instance-status.status` - The status of the instance (`ok` | `impaired` | `initializing` | `insufficient-data` | `not-applicable`).
   * - `operator.managed` - A Boolean that indicates whether this is a managed instance.
   * - `operator.principal` - The principal that manages the instance. Only valid for managed instances, where `managed` is `true`.
   * - `system-status.reachability` - Filters on system status where the name is `reachability` (`passed` | `failed` | `initializing` |
   *   `insufficient-data`).
   * - `system-status.status` - The system status of the instance (`ok` | `impaired` | `initializing` | `insufficient-data` |
   *   `not-applicable`).
   * - `attached-ebs-status.status` - The status of the attached EBS volume for the instance (`ok` | `impaired` | `initializing` |
   *   `insufficient-data` | `not-applicable`).
   * - `application-status.status` - The application status of the instance (`ok` | `impaired` | `initializing` | `insufficient-data` |
   *   `not-applicable`).
   * - `performance-status.status` - The performance status of the instance (`ok` | `impaired` | `initializing` | `insufficient-data` |
   *   `not-applicable`).
   * - `performance-status.impaired-since` - The date and time when the performance status became impaired (for example,
   *   `2014-09-15T17:15:20.000Z`).
   * - `performance-status.remediation` - The recommended action to remediate the impaired instance, if one is available (for example,
   *   `reboot`).
   *
   * @public
   */
  Filters?: Filter[] | undefined;

  /**
   * When `true`, includes the health status for all instances. When `false`, includes the health status for running instances only.
   *
   * Default: `false`
   *
   * @public
   */
  IncludeAllInstances?: boolean | undefined;
}

/**
 * Provides a summary of the application-level health status for an instance.
 *
 * @public
 */
export interface ApplicationStatusSummary {
  /**
   * The current status.
   *
   * @public
   */
  Status?: SummaryStatus | undefined;

  /**
   * The date and time when the application status became impaired.
   *
   * @public
   */
  ImpairedSince?: Date | undefined;
}

/**
 * Describes the attached EBS status check for an instance.
 *
 * @public
 */
export interface EbsStatusDetails {
  /**
   * The date and time when the attached EBS status check failed.
   *
   * @public
   */
  ImpairedSince?: Date | undefined;

  /**
   * The name of the attached EBS status check.
   *
   * @public
   */
  Name?: StatusName | undefined;

  /**
   * The result of the attached EBS status check.
   *
   * @public
   */
  Status?: StatusType | undefined;
}

/**
 * Provides a summary of the attached EBS volume status for an instance.
 *
 * @public
 */
export interface EbsStatusSummary {
  /**
   * Details about the attached EBS status check for an instance.
   *
   * @public
   */
  Details?: EbsStatusDetails[] | undefined;

  /**
   * The current status.
   *
   * @public
   */
  Status?: SummaryStatus | undefined;
}

/**
 * Describes a scheduled event for an instance.
 *
 * @public
 */
export interface InstanceStatusEvent {
  /**
   * The ID of the event.
   *
   * @public
   */
  InstanceEventId?: string | undefined;

  /**
   * The event code.
   *
   * @public
   */
  Code?: EventCode | undefined;

  /**
   * A description of the event.
   *
   * After a scheduled event is completed, it can still be described for up to a week. If the event has been completed, this description
   * starts with the following text: [Completed].
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The latest scheduled end time for the event.
   *
   * @public
   */
  NotAfter?: Date | undefined;

  /**
   * The earliest scheduled start time for the event.
   *
   * @public
   */
  NotBefore?: Date | undefined;

  /**
   * The deadline for starting the event.
   *
   * @public
   */
  NotBeforeDeadline?: Date | undefined;
}

/**
 * Describes the instance status.
 *
 * @public
 */
export interface InstanceStatusDetails {
  /**
   * The time when a status check failed. For an instance that was launched and impaired, this is the time when the instance was launched.
   *
   * @public
   */
  ImpairedSince?: Date | undefined;

  /**
   * The type of instance status.
   *
   * @public
   */
  Name?: StatusName | undefined;

  /**
   * The status.
   *
   * @public
   */
  Status?: StatusType | undefined;
}

/**
 * Describes the status of an instance.
 *
 * @public
 */
export interface InstanceStatusSummary {
  /**
   * The system instance health or application instance health.
   *
   * @public
   */
  Details?: InstanceStatusDetails[] | undefined;

  /**
   * The status.
   *
   * @public
   */
  Status?: SummaryStatus | undefined;
}

/**
 * Provides a summary of the performance status check results for an instance.
 *
 * @public
 */
export interface PerformanceStatusSummary {
  /**
   * The current status.
   *
   * @public
   */
  Status?: SummaryStatus | undefined;

  /**
   * The date and time when the performance status became impaired.
   *
   * @public
   */
  ImpairedSince?: Date | undefined;

  /**
   * The recommended action to remediate the impaired instance, if one is available. This value is returned only when the instance is
   * impaired.
   *
   * @public
   */
  Remediation?: string | undefined;
}

/**
 * Describes the status of an instance, including system status, instance status, attached EBS status, application status, and performance
 * status.
 *
 * @public
 */
export interface InstanceStatus {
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
   * The Amazon Resource Name (ARN) of the Outpost.
   *
   * @public
   */
  OutpostArn?: string | undefined;

  /**
   * The service provider that manages the instance.
   *
   * @public
   */
  Operator?: OperatorResponse | undefined;

  /**
   * Any scheduled events associated with the instance.
   *
   * @public
   */
  Events?: InstanceStatusEvent[] | undefined;

  /**
   * The ID of the instance.
   *
   * @public
   */
  InstanceId?: string | undefined;

  /**
   * The intended state of the instance. DescribeInstanceStatus requires that an instance be in the `running` state.
   *
   * @public
   */
  InstanceState?: InstanceState | undefined;

  /**
   * Reports impaired functionality that stems from issues internal to the instance, such as impaired reachability.
   *
   * @public
   */
  InstanceStatus?: InstanceStatusSummary | undefined;

  /**
   * Reports impaired functionality that stems from issues related to the systems that support an instance, such as hardware failures and
   * network connectivity problems.
   *
   * @public
   */
  SystemStatus?: InstanceStatusSummary | undefined;

  /**
   * Reports impaired functionality that stems from an attached Amazon EBS volume that is unreachable and unable to complete I/O operations.
   *
   * @public
   */
  AttachedEbsStatus?: EbsStatusSummary | undefined;

  /**
   * Reports the application-level health status for the instance.
   *
   * @public
   */
  ApplicationStatus?: ApplicationStatusSummary | undefined;

  /**
   * Reports the performance-related health status for the instance. This information is returned only when performance status checks are
   * enabled for the instance.
   *
   * @public
   */
  PerformanceStatus?: PerformanceStatusSummary | undefined;
}

/**
 * @public
 */
export interface DescribeInstanceStatusResult {
  /**
   * Information about the status of the instances.
   *
   * @public
   */
  InstanceStatuses?: InstanceStatus[] | undefined;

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
export interface DescribeInstanceTopologyRequest {
  /**
   * Checks whether you have the required permissions for the operation, without actually making the request, and provides an error
   * response. If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The token returned from a previous paginated request. Pagination continues from the end of the items returned by the previous request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of items to return for this request. To get the next page of items, make another request with the token returned in
   * the output. For more information, see
   * [Pagination](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Query-Requests.html#api-pagination).
   *
   * You can't specify this parameter and the instance IDs parameter in the same request.
   *
   * Default: `20`
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The instance IDs.
   *
   * Default: Describes all your instances.
   *
   * Constraints: Maximum 100 explicitly specified instance IDs.
   *
   * @public
   */
  InstanceIds?: string[] | undefined;

  /**
   * The name of the placement group that each instance is in.
   *
   * Constraints: Maximum 100 explicitly specified placement group names.
   *
   * @public
   */
  GroupNames?: string[] | undefined;

  /**
   * The filters.
   *
   * - `availability-zone` - The name of the Availability Zone (for example, `us-west-2a`) or Local Zone (for example, `us-west-2-lax-1b`)
   *   that the instance is in.
   * - `instance-type` - The instance type (for example, `p4d.24xlarge`) or instance family (for example, `p4d*`). You can use the `*`
   *   wildcard to match zero or more characters, or the `?` wildcard to match zero or one character.
   * - `zone-id` - The ID of the Availability Zone (for example, `usw2-az2`) or Local Zone (for example, `usw2-lax1-az1`) that the instance
   *   is in.
   *
   * @public
   */
  Filters?: Filter[] | undefined;
}

/**
 * Information about the instance topology.
 *
 * @public
 */
export interface InstanceTopology {
  /**
   * The instance ID.
   *
   * @public
   */
  InstanceId?: string | undefined;

  /**
   * The instance type.
   *
   * @public
   */
  InstanceType?: string | undefined;

  /**
   * The name of the placement group that the instance is in.
   *
   * @public
   */
  GroupName?: string | undefined;

  /**
   * The network nodes. The nodes are hashed based on your account. Instances from different accounts running under the same server will
   * return a different hashed list of strings.
   *
   * The value is `null` or empty if:
   *
   * - The instance type is not supported.
   * - The instance is in a state other than `running`.
   *
   * @public
   */
  NetworkNodes?: string[] | undefined;

  /**
   * The name of the Availability Zone or Local Zone that the instance is in.
   *
   * @public
   */
  AvailabilityZone?: string | undefined;

  /**
   * The ID of the Availability Zone or Local Zone that the instance is in.
   *
   * @public
   */
  ZoneId?: string | undefined;

  /**
   * The ID of the Capacity Block. This parameter is only supported for UltraServer instances and identifies instances within the
   * UltraServer domain.
   *
   * @public
   */
  CapacityBlockId?: string | undefined;
}

/**
 * @public
 */
export interface DescribeInstanceTopologyResult {
  /**
   * Information about the topology of each instance.
   *
   * @public
   */
  Instances?: InstanceTopology[] | undefined;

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
export interface DescribeInstanceTypeOfferingsRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The location type.
   *
   * - `availability-zone` - The Availability Zone. When you specify a location filter, it must be an Availability Zone for the current
   *   Region.
   * - `availability-zone-id` - The AZ ID. When you specify a location filter, it must be an AZ ID for the current Region.
   * - `outpost` - The Outpost ARN. When you specify a location filter, it must be an Outpost ARN for the current Region.
   * - `region` - The current Region. If you specify a location filter, it must match the current Region.
   *
   * @public
   */
  LocationType?: LocationType | undefined;

  /**
   * One or more filters. Filter names and values are case-sensitive.
   *
   * - `instance-type` - The instance type. For a list of possible values, see
   *   [Instance](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_Instance.html).
   * - `location` - The location. For a list of possible identifiers, see [Regions and
   *   Zones](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-regions-availability-zones.html).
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
}

/**
 * The instance types offered.
 *
 * @public
 */
export interface InstanceTypeOffering {
  /**
   * The instance type. For more information, see [Instance types](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html)
   * in the *Amazon EC2 User Guide*.
   *
   * @public
   */
  InstanceType?: _InstanceType | undefined;

  /**
   * The location type.
   *
   * @public
   */
  LocationType?: LocationType | undefined;

  /**
   * The identifier for the location. This depends on the location type. For example, if the location type is `region`, the location is the
   * Region code (for example, `us-east-2`.)
   *
   * @public
   */
  Location?: string | undefined;
}

/**
 * @public
 */
export interface DescribeInstanceTypeOfferingsResult {
  /**
   * The instance types offered in the location.
   *
   * @public
   */
  InstanceTypeOfferings?: InstanceTypeOffering[] | undefined;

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
export interface DescribeInstanceTypesRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The instance types.
   *
   * @public
   */
  InstanceTypes?: _InstanceType[] | undefined;

  /**
   * One or more filters. Filter names and values are case-sensitive.
   *
   * - `auto-recovery-supported` - Indicates whether Amazon CloudWatch action based recovery is supported (`true` | `false`).
   * - `bare-metal` - Indicates whether it is a bare metal instance type (`true` | `false`).
   * - `burstable-performance-supported` - Indicates whether the instance type is a burstable performance T instance type (`true` |
   *   `false`).
   * - `current-generation` - Indicates whether this instance type is the latest generation instance type of an instance family (`true` |
   *   `false`).
   * - `dedicated-hosts-supported` - Indicates whether the instance type supports Dedicated Hosts. (`true` | `false`)
   * - `ebs-info.attachment-limit-type` - The type of Amazon EBS volume attachment limit (`shared` | `dedicated`).
   * - `ebs-info.maximum-ebs-attachments` - The maximum number of Amazon EBS volumes that can be attached to the instance type.
   * - `ebs-info.ebs-optimized-info.baseline-bandwidth-in-mbps` - The baseline bandwidth performance for an EBS-optimized instance type, in
   *   Mbps.
   * - `ebs-info.ebs-optimized-info.baseline-iops` - The baseline input/output storage operations per second for an EBS-optimized instance
   *   type.
   * - `ebs-info.ebs-optimized-info.baseline-throughput-in-mbps` - The baseline throughput performance for an EBS-optimized instance type,
   *   in MB/s.
   * - `ebs-info.ebs-optimized-info.maximum-bandwidth-in-mbps` - The maximum bandwidth performance for an EBS-optimized instance type, in
   *   Mbps.
   * - `ebs-info.ebs-optimized-info.maximum-iops` - The maximum input/output storage operations per second for an EBS-optimized instance
   *   type.
   * - `ebs-info.ebs-optimized-info.maximum-throughput-in-mbps` - The maximum throughput performance for an EBS-optimized instance type, in
   *   MB/s.
   * - `ebs-info.ebs-optimized-support` - Indicates whether the instance type is EBS-optimized (`supported` | `unsupported` | `default`).
   * - `ebs-info.encryption-support` - Indicates whether EBS encryption is supported (`supported` | `unsupported`).
   * - `ebs-info.nvme-support` - Indicates whether non-volatile memory express (NVMe) is supported for EBS volumes (`required` |
   *   `supported` | `unsupported`).
   * - `free-tier-eligible` - A Boolean that indicates whether this instance type can be used under the Amazon Web Services Free Tier
   *   (`true` | `false`).
   * - `hibernation-supported` - Indicates whether On-Demand hibernation is supported (`true` | `false`).
   * - `hypervisor` - The hypervisor (`nitro` | `xen`).
   * - `instance-storage-info.disk.count` - The number of local disks.
   * - `instance-storage-info.disk.size-in-gb` - The storage size of each instance storage disk, in GB.
   * - `instance-storage-info.disk.type` - The storage technology for the local instance storage disks (`hdd` | `ssd`).
   * - `instance-storage-info.encryption-support` - Indicates whether data is encrypted at rest (`required` | `supported` | `unsupported`).
   * - `instance-storage-info.nvme-support` - Indicates whether non-volatile memory express (NVMe) is supported for instance store
   *   (`required` | `supported` | `unsupported`).
   * - `instance-storage-info.total-size-in-gb` - The total amount of storage available from all local instance storage, in GB.
   * - `instance-storage-supported` - Indicates whether the instance type has local instance storage (`true` | `false`).
   * - `instance-type` - The instance type (for example `c5.2xlarge` or c5*).
   * - `memory-info.size-in-mib` - The memory size.
   * - `network-info.bandwidth-weightings` - For instances that support bandwidth weighting to boost performance (`default`, `vpc-1`,
   *   `ebs-1`).
   * - `network-info.efa-info.maximum-efa-interfaces` - The maximum number of Elastic Fabric Adapters (EFAs) per instance.
   * - `network-info.efa-supported` - Indicates whether the instance type supports Elastic Fabric Adapter (EFA) (`true` | `false`).
   * - `network-info.ena-support` - Indicates whether Elastic Network Adapter (ENA) is supported or required (`required` | `supported` |
   *   `unsupported`).
   * - `network-info.flexible-ena-queues-support` - Indicates whether an instance supports flexible ENA queues (`supported` |
   *   `unsupported`).
   * - `network-info.encryption-in-transit-supported` - Indicates whether the instance type automatically encrypts in-transit traffic
   *   between instances (`true` | `false`).
   * - `network-info.ipv4-addresses-per-interface` - The maximum number of private IPv4 addresses per network interface.
   * - `network-info.ipv6-addresses-per-interface` - The maximum number of private IPv6 addresses per network interface.
   * - `network-info.ipv6-supported` - Indicates whether the instance type supports IPv6 (`true` | `false`).
   * - `network-info.maximum-network-cards` - The maximum number of network cards per instance.
   * - `network-info.maximum-network-interfaces` - The maximum number of network interfaces per instance.
   * - `network-info.network-performance` - The network performance (for example, "25 Gigabit").
   * - `nitro-enclaves-support` - Indicates whether Nitro Enclaves is supported (`supported` | `unsupported`).
   * - `nitro-tpm-support` - Indicates whether NitroTPM is supported (`supported` | `unsupported`).
   * - `nitro-tpm-info.supported-versions` - The supported NitroTPM version (`2.0`).
   * - `processor-info.supported-architecture` - The CPU architecture (`arm64` | `i386` | `x86_64`).
   * - `processor-info.sustained-clock-speed-in-ghz` - The CPU clock speed, in GHz.
   * - `processor-info.supported-features` - The supported CPU features (`amd-sev-snp`).
   * - `reboot-migration-support` - Indicates whether enabling reboot migration is supported (`supported` | `unsupported`).
   * - `supported-boot-mode` - The boot mode (`legacy-bios` | `uefi`).
   * - `supported-root-device-type` - The root device type (`ebs` | `instance-store`).
   * - `supported-usage-class` - The usage class (`on-demand` | `spot` | `capacity-block`).
   * - `supported-virtualization-type` - The virtualization type (`hvm` | `paravirtual`).
   * - `vcpu-info.default-cores` - The default number of cores for the instance type.
   * - `vcpu-info.default-threads-per-core` - The default number of threads per core for the instance type.
   * - `vcpu-info.default-vcpus` - The default number of vCPUs for the instance type.
   * - `vcpu-info.valid-cores` - The number of cores that can be configured for the instance type.
   * - `vcpu-info.valid-threads-per-core` - The number of threads per core that can be configured for the instance type. For example, "1" or
   *   "1,2".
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
   * If `true`, the response includes instance types that are not supported in the current Region, in addition to the supported types.
   * Default: `false`.
   *
   * @public
   */
  IncludeUnsupportedInRegion?: boolean | undefined;
}

/**
 * Describes the performance characteristics of an EBS card on the instance type.
 *
 * @public
 */
export interface EbsCardInfo {
  /**
   * The index of the EBS card.
   *
   * @public
   */
  EbsCardIndex?: number | undefined;

  /**
   * The baseline bandwidth performance for the EBS card, in Mbps.
   *
   * @public
   */
  BaselineBandwidthInMbps?: number | undefined;

  /**
   * The baseline throughput performance for the EBS card, in MBps.
   *
   * @public
   */
  BaselineThroughputInMBps?: number | undefined;

  /**
   * The baseline IOPS performance for the EBS card.
   *
   * @public
   */
  BaselineIops?: number | undefined;

  /**
   * The maximum bandwidth performance for the EBS card, in Mbps.
   *
   * @public
   */
  MaximumBandwidthInMbps?: number | undefined;

  /**
   * The maximum throughput performance for the EBS card, in MBps.
   *
   * @public
   */
  MaximumThroughputInMBps?: number | undefined;

  /**
   * The maximum IOPS performance for the EBS card.
   *
   * @public
   */
  MaximumIops?: number | undefined;
}

/**
 * Describes the optimized EBS performance for supported instance types.
 *
 * @public
 */
export interface EbsOptimizedInfo {
  /**
   * The baseline bandwidth performance for an EBS-optimized instance type, in Mbps.
   *
   * @public
   */
  BaselineBandwidthInMbps?: number | undefined;

  /**
   * The baseline throughput performance for an EBS-optimized instance type, in MB/s.
   *
   * @public
   */
  BaselineThroughputInMBps?: number | undefined;

  /**
   * The baseline input/output storage operations per seconds for an EBS-optimized instance type.
   *
   * @public
   */
  BaselineIops?: number | undefined;

  /**
   * The maximum bandwidth performance for an EBS-optimized instance type, in Mbps.
   *
   * @public
   */
  MaximumBandwidthInMbps?: number | undefined;

  /**
   * The maximum throughput performance for an EBS-optimized instance type, in MB/s.
   *
   * @public
   */
  MaximumThroughputInMBps?: number | undefined;

  /**
   * The maximum input/output storage operations per second for an EBS-optimized instance type.
   *
   * @public
   */
  MaximumIops?: number | undefined;
}

/**
 * Describes the Amazon EBS features supported by the instance type.
 *
 * @public
 */
export interface EbsInfo {
  /**
   * Indicates whether the instance type is Amazon EBS-optimized. For more information, see [Amazon EBS-optimized
   * instances](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSOptimized.html) in *Amazon EC2 User Guide*.
   *
   * @public
   */
  EbsOptimizedSupport?: EbsOptimizedSupport | undefined;

  /**
   * Indicates whether Amazon EBS encryption is supported.
   *
   * @public
   */
  EncryptionSupport?: EbsEncryptionSupport | undefined;

  /**
   * Describes the optimized EBS performance for the instance type.
   *
   * @public
   */
  EbsOptimizedInfo?: EbsOptimizedInfo | undefined;

  /**
   * Indicates whether non-volatile memory express (NVMe) is supported.
   *
   * @public
   */
  NvmeSupport?: EbsNvmeSupport | undefined;

  /**
   * Indicates the maximum number of Amazon EBS volumes that can be attached to the instance type. For more information, see [Amazon EBS
   * volume limits for Amazon EC2 instances](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/volume_limits.html) in the *Amazon EC2 User
   * Guide*.
   *
   * @public
   */
  MaximumEbsAttachments?: number | undefined;

  /**
   * Indicates whether the instance type features a shared or dedicated Amazon EBS volume attachment limit. For more information, see
   * [Amazon EBS volume limits for Amazon EC2 instances](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/volume_limits.html) in
   * the *Amazon EC2 User Guide*.
   *
   * @public
   */
  AttachmentLimitType?: AttachmentLimitType | undefined;

  /**
   * Indicates the number of EBS cards supported by the instance type.
   *
   * @public
   */
  MaximumEbsCards?: number | undefined;

  /**
   * Describes the EBS cards available for the instance type.
   *
   * @public
   */
  EbsCards?: EbsCardInfo[] | undefined;
}

/**
 * Describes the memory for the FPGA accelerator for the instance type.
 *
 * @public
 */
export interface FpgaDeviceMemoryInfo {
  /**
   * The size of the memory available to the FPGA accelerator, in MiB.
   *
   * @public
   */
  SizeInMiB?: number | undefined;
}

/**
 * Describes the FPGA accelerator for the instance type.
 *
 * @public
 */
export interface FpgaDeviceInfo {
  /**
   * The name of the FPGA accelerator.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * The manufacturer of the FPGA accelerator.
   *
   * @public
   */
  Manufacturer?: string | undefined;

  /**
   * The count of FPGA accelerators for the instance type.
   *
   * @public
   */
  Count?: number | undefined;

  /**
   * Describes the memory for the FPGA accelerator for the instance type.
   *
   * @public
   */
  MemoryInfo?: FpgaDeviceMemoryInfo | undefined;
}

/**
 * Describes the FPGAs for the instance type.
 *
 * @public
 */
export interface FpgaInfo {
  /**
   * Describes the FPGAs for the instance type.
   *
   * @public
   */
  Fpgas?: FpgaDeviceInfo[] | undefined;

  /**
   * The total memory of all FPGA accelerators for the instance type.
   *
   * @public
   */
  TotalFpgaMemoryInMiB?: number | undefined;
}

/**
 * Describes the memory available to the GPU accelerator.
 *
 * @public
 */
export interface GpuDeviceMemoryInfo {
  /**
   * The size of the memory available to the GPU accelerator, in MiB.
   *
   * @public
   */
  SizeInMiB?: number | undefined;
}

/**
 * Describes the GPU accelerators for the instance type.
 *
 * @public
 */
export interface GpuDeviceInfo {
  /**
   * The name of the GPU accelerator.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * The manufacturer of the GPU accelerator.
   *
   * @public
   */
  Manufacturer?: string | undefined;

  /**
   * The number of GPUs for the instance type.
   *
   * @public
   */
  Count?: number | undefined;

  /**
   * Total number of GPU devices of this type.
   *
   * @public
   */
  LogicalGpuCount?: number | undefined;

  /**
   * The size of each GPU as a fraction of a full GPU, between 0 (excluded) and 1 (included).
   *
   * @public
   */
  GpuPartitionSize?: number | undefined;

  /**
   * A list of workload types this GPU supports.
   *
   * @public
   */
  Workloads?: string[] | undefined;

  /**
   * Describes the memory available to the GPU accelerator.
   *
   * @public
   */
  MemoryInfo?: GpuDeviceMemoryInfo | undefined;
}

/**
 * Describes the GPU accelerators for the instance type.
 *
 * @public
 */
export interface GpuInfo {
  /**
   * Describes the GPU accelerators for the instance type.
   *
   * @public
   */
  Gpus?: GpuDeviceInfo[] | undefined;

  /**
   * The total size of the memory for the GPU accelerators for the instance type, in MiB.
   *
   * @public
   */
  TotalGpuMemoryInMiB?: number | undefined;
}

/**
 * > **Note:** Amazon Elastic Inference is no longer available.
 *
 * Describes the memory available to the inference accelerator.
 *
 * @public
 */
export interface InferenceDeviceMemoryInfo {
  /**
   * The size of the memory available to the inference accelerator, in MiB.
   *
   * @public
   */
  SizeInMiB?: number | undefined;
}

/**
 * > **Note:** Amazon Elastic Inference is no longer available.
 *
 * Describes the Inference accelerators for the instance type.
 *
 * @public
 */
export interface InferenceDeviceInfo {
  /**
   * The number of Inference accelerators for the instance type.
   *
   * @public
   */
  Count?: number | undefined;

  /**
   * The name of the Inference accelerator.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * The manufacturer of the Inference accelerator.
   *
   * @public
   */
  Manufacturer?: string | undefined;

  /**
   * Describes the memory available to the inference accelerator.
   *
   * @public
   */
  MemoryInfo?: InferenceDeviceMemoryInfo | undefined;
}

/**
 * > **Note:** Amazon Elastic Inference is no longer available.
 *
 * Describes the Inference accelerators for the instance type.
 *
 * @public
 */
export interface InferenceAcceleratorInfo {
  /**
   * Describes the Inference accelerators for the instance type.
   *
   * @public
   */
  Accelerators?: InferenceDeviceInfo[] | undefined;

  /**
   * The total size of the memory for the inference accelerators for the instance type, in MiB.
   *
   * @public
   */
  TotalInferenceMemoryInMiB?: number | undefined;
}

/**
 * Describes a disk.
 *
 * @public
 */
export interface DiskInfo {
  /**
   * The size of the disk in GB.
   *
   * @public
   */
  SizeInGB?: number | undefined;

  /**
   * The number of disks with this configuration.
   *
   * @public
   */
  Count?: number | undefined;

  /**
   * The type of disk.
   *
   * @public
   */
  Type?: DiskType | undefined;
}

/**
 * Describes the instance store features that are supported by the instance type.
 *
 * @public
 */
export interface InstanceStorageInfo {
  /**
   * The total size of the disks, in GB.
   *
   * @public
   */
  TotalSizeInGB?: number | undefined;

  /**
   * Describes the disks that are available for the instance type.
   *
   * @public
   */
  Disks?: DiskInfo[] | undefined;

  /**
   * Indicates whether non-volatile memory express (NVMe) is supported.
   *
   * @public
   */
  NvmeSupport?: EphemeralNvmeSupport | undefined;

  /**
   * Indicates whether data is encrypted at rest.
   *
   * @public
   */
  EncryptionSupport?: InstanceStorageEncryptionSupport | undefined;
}

/**
 * Describes the memory available to the media accelerator.
 *
 * @public
 */
export interface MediaDeviceMemoryInfo {
  /**
   * The size of the memory available to each media accelerator, in MiB.
   *
   * @public
   */
  SizeInMiB?: number | undefined;
}

/**
 * Describes the media accelerators for the instance type.
 *
 * @public
 */
export interface MediaDeviceInfo {
  /**
   * The number of media accelerators for the instance type.
   *
   * @public
   */
  Count?: number | undefined;

  /**
   * The name of the media accelerator.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * The manufacturer of the media accelerator.
   *
   * @public
   */
  Manufacturer?: string | undefined;

  /**
   * Describes the memory available to the media accelerator.
   *
   * @public
   */
  MemoryInfo?: MediaDeviceMemoryInfo | undefined;
}

/**
 * Describes the media accelerators for the instance type.
 *
 * @public
 */
export interface MediaAcceleratorInfo {
  /**
   * Describes the media accelerators for the instance type.
   *
   * @public
   */
  Accelerators?: MediaDeviceInfo[] | undefined;

  /**
   * The total size of the memory for the media accelerators for the instance type, in MiB.
   *
   * @public
   */
  TotalMediaMemoryInMiB?: number | undefined;
}

/**
 * Describes the memory for the instance type.
 *
 * @public
 */
export interface MemoryInfo {
  /**
   * The size of the memory, in MiB.
   *
   * @public
   */
  SizeInMiB?: number | undefined;
}

/**
 * Indicates default conntrack information for the instance type. For more information, see [Connection tracking
 * timeouts](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/security-group-connection-tracking.html#connection-tracking-timeouts) in
 * the Amazon EC2 User Guide.
 *
 * @public
 */
export interface DefaultConnectionTrackingConfiguration {
  /**
   * Default timeout (in seconds) for idle TCP connections in an established state.
   *
   * @public
   */
  DefaultTcpEstablishedTimeout?: number | undefined;

  /**
   * Default timeout (in seconds) for idle UDP flows that have seen traffic only in a single direction or a single request-response
   * transaction.
   *
   * @public
   */
  DefaultUdpTimeout?: number | undefined;

  /**
   * Default timeout (in seconds) for idle UDP flows classified as streams which have seen more than one request-response transaction.
   *
   * @public
   */
  DefaultUdpStreamTimeout?: number | undefined;
}

/**
 * Describes the Elastic Fabric Adapters for the instance type.
 *
 * @public
 */
export interface EfaInfo {
  /**
   * The maximum number of Elastic Fabric Adapters for the instance type.
   *
   * @public
   */
  MaximumEfaInterfaces?: number | undefined;
}

/**
 * Describes the network card support of the instance type.
 *
 * @public
 */
export interface NetworkCardInfo {
  /**
   * The index of the network card.
   *
   * @public
   */
  NetworkCardIndex?: number | undefined;

  /**
   * The network performance of the network card.
   *
   * @public
   */
  NetworkPerformance?: string | undefined;

  /**
   * The maximum number of network interfaces for the network card.
   *
   * @public
   */
  MaximumNetworkInterfaces?: number | undefined;

  /**
   * The number of additional network interfaces that can be attached to an instance when using flexible Elastic Network Adapter (ENA)
   * queues. This number is in addition to the base number specified by `maximumNetworkInterfaces`.
   *
   * @public
   */
  AdditionalFlexibleNetworkInterfaces?: number | undefined;

  /**
   * The baseline network performance of the network card, in Gbps.
   *
   * @public
   */
  BaselineBandwidthInGbps?: number | undefined;

  /**
   * The peak (burst) network performance of the network card, in Gbps.
   *
   * @public
   */
  PeakBandwidthInGbps?: number | undefined;

  /**
   * The default number of the ENA queues for each interface.
   *
   * @public
   */
  DefaultEnaQueueCountPerInterface?: number | undefined;

  /**
   * The maximum number of the ENA queues.
   *
   * @public
   */
  MaximumEnaQueueCount?: number | undefined;

  /**
   * The maximum number of the ENA queues for each interface.
   *
   * @public
   */
  MaximumEnaQueueCountPerInterface?: number | undefined;

  /**
   * The supported interface types for the network card.
   *
   * @public
   */
  InterfaceTypes?: NetworkCardInterfaceType[] | undefined;
}

/**
 * Describes the networking features of the instance type.
 *
 * @public
 */
export interface NetworkInfo {
  /**
   * The network performance.
   *
   * @public
   */
  NetworkPerformance?: string | undefined;

  /**
   * The maximum number of network interfaces for the instance type.
   *
   * @public
   */
  MaximumNetworkInterfaces?: number | undefined;

  /**
   * The maximum number of physical network cards that can be allocated to the instance.
   *
   * @public
   */
  MaximumNetworkCards?: number | undefined;

  /**
   * The index of the default network card, starting at 0.
   *
   * @public
   */
  DefaultNetworkCardIndex?: number | undefined;

  /**
   * Describes the network cards for the instance type.
   *
   * @public
   */
  NetworkCards?: NetworkCardInfo[] | undefined;

  /**
   * The maximum number of IPv4 addresses per network interface.
   *
   * @public
   */
  Ipv4AddressesPerInterface?: number | undefined;

  /**
   * The maximum number of IPv6 addresses per network interface.
   *
   * @public
   */
  Ipv6AddressesPerInterface?: number | undefined;

  /**
   * Indicates whether IPv6 is supported.
   *
   * @public
   */
  Ipv6Supported?: boolean | undefined;

  /**
   * Indicates whether Elastic Network Adapter (ENA) is supported.
   *
   * @public
   */
  EnaSupport?: EnaSupport | undefined;

  /**
   * Indicates whether Elastic Fabric Adapter (EFA) is supported.
   *
   * @public
   */
  EfaSupported?: boolean | undefined;

  /**
   * Describes the Elastic Fabric Adapters for the instance type.
   *
   * @public
   */
  EfaInfo?: EfaInfo | undefined;

  /**
   * Indicates whether the instance type automatically encrypts in-transit traffic between instances.
   *
   * @public
   */
  EncryptionInTransitSupported?: boolean | undefined;

  /**
   * Indicates whether the instance type supports ENA Express. ENA Express uses Amazon Web Services Scalable Reliable Datagram (SRD)
   * technology to increase the maximum bandwidth used per stream and minimize tail latency of network traffic between EC2 instances.
   *
   * @public
   */
  EnaSrdSupported?: boolean | undefined;

  /**
   * A list of valid settings for configurable bandwidth weighting for the instance type, if supported.
   *
   * @public
   */
  BandwidthWeightings?: BandwidthWeightingType[] | undefined;

  /**
   * Indicates whether changing the number of ENA queues is supported.
   *
   * @public
   */
  FlexibleEnaQueuesSupport?: FlexibleEnaQueuesSupport | undefined;

  /**
   * Indicates conntrack information for the instance type
   *
   * @public
   */
  ConnectionTrackingConfiguration?: DefaultConnectionTrackingConfiguration | undefined;

  /**
   * Indicates whether secondary interface attachments from secondary network are supported.
   *
   * @public
   */
  SecondaryNetworkSupported?: boolean | undefined;

  /**
   * The maximum number of secondary interfaces for the instance type.
   *
   * @public
   */
  MaximumSecondaryNetworkInterfaces?: number | undefined;

  /**
   * The maximum number of IPv4 addresses per secondary interface.
   *
   * @public
   */
  Ipv4AddressesPerSecondaryInterface?: number | undefined;
}

/**
 * Describes the cores available to the neuron accelerator.
 *
 * @public
 */
export interface NeuronDeviceCoreInfo {
  /**
   * The number of cores available to the neuron accelerator.
   *
   * @public
   */
  Count?: number | undefined;

  /**
   * The version of the neuron accelerator.
   *
   * @public
   */
  Version?: number | undefined;
}

/**
 * Describes the memory available to the neuron accelerator.
 *
 * @public
 */
export interface NeuronDeviceMemoryInfo {
  /**
   * The size of the memory available to the neuron accelerator, in MiB.
   *
   * @public
   */
  SizeInMiB?: number | undefined;
}

/**
 * Describes the neuron accelerators for the instance type.
 *
 * @public
 */
export interface NeuronDeviceInfo {
  /**
   * The number of neuron accelerators for the instance type.
   *
   * @public
   */
  Count?: number | undefined;

  /**
   * The name of the neuron accelerator.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * Describes the cores available to each neuron accelerator.
   *
   * @public
   */
  CoreInfo?: NeuronDeviceCoreInfo | undefined;

  /**
   * Describes the memory available to each neuron accelerator.
   *
   * @public
   */
  MemoryInfo?: NeuronDeviceMemoryInfo | undefined;
}

/**
 * Describes the neuron accelerators for the instance type.
 *
 * @public
 */
export interface NeuronInfo {
  /**
   * Describes the neuron accelerators for the instance type.
   *
   * @public
   */
  NeuronDevices?: NeuronDeviceInfo[] | undefined;

  /**
   * The total size of the memory for the neuron accelerators for the instance type, in MiB.
   *
   * @public
   */
  TotalNeuronDeviceMemoryInMiB?: number | undefined;
}

/**
 * Describes the supported NitroTPM versions for the instance type.
 *
 * @public
 */
export interface NitroTpmInfo {
  /**
   * Indicates the supported NitroTPM versions.
   *
   * @public
   */
  SupportedVersions?: string[] | undefined;
}

/**
 * Describes the placement group support of the instance type.
 *
 * @public
 */
export interface PlacementGroupInfo {
  /**
   * The supported placement group types.
   *
   * @public
   */
  SupportedStrategies?: PlacementGroupStrategy[] | undefined;
}

/**
 * Describes the processor used by the instance type.
 *
 * @public
 */
export interface ProcessorInfo {
  /**
   * The architectures supported by the instance type.
   *
   * @public
   */
  SupportedArchitectures?: ArchitectureType[] | undefined;

  /**
   * The speed of the processor, in GHz.
   *
   * @public
   */
  SustainedClockSpeedInGhz?: number | undefined;

  /**
   * Indicates whether the instance type supports AMD SEV-SNP. If the request returns `amd-sev-snp`, AMD SEV-SNP is supported. Otherwise, it
   * is not supported. For more information, see [AMD SEV-SNP](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/sev-snp.html).
   *
   * @public
   */
  SupportedFeatures?: SupportedAdditionalProcessorFeature[] | undefined;

  /**
   * The manufacturer of the processor.
   *
   * @public
   */
  Manufacturer?: string | undefined;
}

/**
 * Describes the vCPU configurations for the instance type.
 *
 * @public
 */
export interface VCpuInfo {
  /**
   * The default number of vCPUs for the instance type.
   *
   * @public
   */
  DefaultVCpus?: number | undefined;

  /**
   * The default number of cores for the instance type.
   *
   * @public
   */
  DefaultCores?: number | undefined;

  /**
   * The default number of threads per core for the instance type.
   *
   * @public
   */
  DefaultThreadsPerCore?: number | undefined;

  /**
   * The valid number of cores that can be configured for the instance type.
   *
   * @public
   */
  ValidCores?: number[] | undefined;

  /**
   * The valid number of threads per core that can be configured for the instance type.
   *
   * @public
   */
  ValidThreadsPerCore?: number[] | undefined;
}

/**
 * Describes the instance type.
 *
 * @public
 */
export interface InstanceTypeInfo {
  /**
   * The instance type. For more information, see [Instance types](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html)
   * in the *Amazon EC2 User Guide*.
   *
   * @public
   */
  InstanceType?: _InstanceType | undefined;

  /**
   * Indicates whether the instance type is current generation.
   *
   * @public
   */
  CurrentGeneration?: boolean | undefined;

  /**
   * Indicates whether the instance type is eligible for the free tier.
   *
   * @public
   */
  FreeTierEligible?: boolean | undefined;

  /**
   * Indicates whether the instance type is offered for spot, On-Demand, or Capacity Blocks.
   *
   * @public
   */
  SupportedUsageClasses?: UsageClassType[] | undefined;

  /**
   * The supported root device types.
   *
   * @public
   */
  SupportedRootDeviceTypes?: RootDeviceType[] | undefined;

  /**
   * The supported virtualization types.
   *
   * @public
   */
  SupportedVirtualizationTypes?: VirtualizationType[] | undefined;

  /**
   * Indicates whether the instance is a bare metal instance type.
   *
   * @public
   */
  BareMetal?: boolean | undefined;

  /**
   * The hypervisor for the instance type.
   *
   * @public
   */
  Hypervisor?: InstanceTypeHypervisor | undefined;

  /**
   * Describes the processor.
   *
   * @public
   */
  ProcessorInfo?: ProcessorInfo | undefined;

  /**
   * Describes the vCPU configurations for the instance type.
   *
   * @public
   */
  VCpuInfo?: VCpuInfo | undefined;

  /**
   * Describes the memory for the instance type.
   *
   * @public
   */
  MemoryInfo?: MemoryInfo | undefined;

  /**
   * Indicates whether instance storage is supported.
   *
   * @public
   */
  InstanceStorageSupported?: boolean | undefined;

  /**
   * Describes the instance storage for the instance type.
   *
   * @public
   */
  InstanceStorageInfo?: InstanceStorageInfo | undefined;

  /**
   * Describes the Amazon EBS settings for the instance type.
   *
   * @public
   */
  EbsInfo?: EbsInfo | undefined;

  /**
   * Describes the network settings for the instance type.
   *
   * @public
   */
  NetworkInfo?: NetworkInfo | undefined;

  /**
   * Describes the GPU accelerator settings for the instance type.
   *
   * @public
   */
  GpuInfo?: GpuInfo | undefined;

  /**
   * Describes the FPGA accelerator settings for the instance type.
   *
   * @public
   */
  FpgaInfo?: FpgaInfo | undefined;

  /**
   * Describes the placement group settings for the instance type.
   *
   * @public
   */
  PlacementGroupInfo?: PlacementGroupInfo | undefined;

  /**
   * Describes the Inference accelerator settings for the instance type.
   *
   * @public
   */
  InferenceAcceleratorInfo?: InferenceAcceleratorInfo | undefined;

  /**
   * Indicates whether On-Demand hibernation is supported.
   *
   * @public
   */
  HibernationSupported?: boolean | undefined;

  /**
   * Indicates whether the instance type is a burstable performance T instance type. For more information, see [Burstable performance
   * instances](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/burstable-performance-instances.html).
   *
   * @public
   */
  BurstablePerformanceSupported?: boolean | undefined;

  /**
   * Indicates whether Dedicated Hosts are supported on the instance type.
   *
   * @public
   */
  DedicatedHostsSupported?: boolean | undefined;

  /**
   * Indicates whether Amazon CloudWatch action based recovery is supported.
   *
   * @public
   */
  AutoRecoverySupported?: boolean | undefined;

  /**
   * The supported boot modes. For more information, see [Boot modes](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ami-boot.html) in
   * the *Amazon EC2 User Guide*.
   *
   * @public
   */
  SupportedBootModes?: BootModeType[] | undefined;

  /**
   * Indicates whether Nitro Enclaves is supported.
   *
   * @public
   */
  NitroEnclavesSupport?: NitroEnclavesSupport | undefined;

  /**
   * Indicates whether NitroTPM is supported.
   *
   * @public
   */
  NitroTpmSupport?: NitroTpmSupport | undefined;

  /**
   * Describes the supported NitroTPM versions for the instance type.
   *
   * @public
   */
  NitroTpmInfo?: NitroTpmInfo | undefined;

  /**
   * Describes the media accelerator settings for the instance type.
   *
   * @public
   */
  MediaAcceleratorInfo?: MediaAcceleratorInfo | undefined;

  /**
   * Describes the Neuron accelerator settings for the instance type.
   *
   * @public
   */
  NeuronInfo?: NeuronInfo | undefined;

  /**
   * Indicates whether a local Precision Time Protocol (PTP) hardware clock (PHC) is supported.
   *
   * @public
   */
  PhcSupport?: PhcSupport | undefined;

  /**
   * Indicates whether reboot migration during a user-initiated reboot is supported for instances that have a scheduled `system-reboot`
   * event. For more information, see [Enable or disable reboot
   * migration](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/schedevents_actions_reboot.html#reboot-migration) in the *Amazon EC2
   * User Guide*.
   *
   * @public
   */
  RebootMigrationSupport?: RebootMigrationSupport | undefined;

  /**
   * Indicates whether the instance type is supported in the current Region.
   *
   * @public
   */
  SupportedInRegion?: boolean | undefined;
}

/**
 * @public
 */
export interface DescribeInstanceTypesResult {
  /**
   * The instance type.
   *
   * @public
   */
  InstanceTypes?: InstanceTypeInfo[] | undefined;

  /**
   * The token to include in another request to get the next page of items. This value is `null` when there are no more items to return.
   *
   * @public
   */
  NextToken?: string | undefined;
}
