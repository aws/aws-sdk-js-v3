// smithy-typescript generated code
import type {
  AllowedImagesSettingsDisabledState,
  AllowedImagesSettingsEnabledState,
  ArchitectureType,
  AwsOrganizationsFeature,
  AwsOrganizationsFeatureStateValue,
  CapacityManagerMonitoredTagKeyStatus,
  CapacityManagerStatus,
  CapacityReservationState,
  CapacityTenancy,
  CapacityUnit,
  ClientCertificateRevocationListStatusCode,
  ClientVpnAuthorizationPolicyShadowMode,
  ClientVpnAuthorizationPolicyStatus,
  Comparison,
  DeviceTrustProviderType,
  DiskImageFormat,
  DnsNameState,
  FailoverReadiness,
  FastLaunchResourceType,
  FastLaunchStateCode,
  FastSnapshotRestoreStateCode,
  FilterByDimension,
  GroupBy,
  ImageBlockPublicAccessDisabledState,
  ImageBlockPublicAccessEnabledState,
  IngestionStatus,
  InitializationType,
  InternetGatewayBlockMode,
  IpAddressType,
  ManagedBy,
  Metric,
  MetricType,
  PayerResponsibility,
  PeriodType,
  ReplicationDataState,
  ReservationEndDateType,
  ReservationState,
  ReservationType,
  RouteServerPropagationState,
  SecurityGroupVpcAssociationState,
  ServiceConnectivityType,
  SeverityLabel,
  SnapshotBlockPublicAccessState,
  State,
  StatisticType,
  SupportabilityMarketType,
  SupportabilityScore,
  TransitGatewayAttachmentResourceType,
  TransitGatewayPropagationState,
  TrimOnAttach,
  UnlimitedSupportedInstanceFamily,
  UserTrustProviderType,
  VirtualizationType,
  VolumeModificationState,
  VolumeStatusInfoStatus,
  VolumeStatusName,
  VolumeType,
  VpcAttributeName,
  VpcBlockPublicAccessExclusionsAllowed,
  VpcBlockPublicAccessState,
} from "./enums";
import type {
  ActiveVpnTunnelStatus,
  AddressTransfer,
  AllowedPrincipal,
  AsnAssociation,
  AssociationStatus,
  CustomTagKeyValueRequestPair,
  FlexCostAllocationOperationFailure,
  IamInstanceProfileAssociation,
  InstanceEventWindow,
  InterruptibleCapacityAllocation,
  InterruptionInfo,
  IpamResourceDiscoveryAssociation,
  MultiAvailabilityZoneVolumeConfiguration,
  NatGatewayAddress,
  OperatorResponse,
  RouteServerAssociation,
  SubnetIpv6CidrBlockAssociation,
  SuccessfulAssociationResponseObject,
  Tag,
  TagSpecification,
  TransitGatewayAssociation,
  TransitGatewayMulticastDomainAssociations,
  TransitGatewayPolicyTableAssociation,
  UnsuccessfulAssociationResponseObject,
  VerifiedAccessInstance,
  VerifiedAccessTrustProvider,
  Volume,
  VpcCidrBlockAssociation,
  VpcIpv6CidrBlockAssociation,
  VpcPeeringConnection,
} from "./models_0";
import type {
  InstanceRequirementsRequest,
  IpamInternetRegistryAssociation,
  Vpc,
  VpcEncryptionControl,
} from "./models_1";
import type {
  ConnectionNotification,
  DnsEntry,
  PayerResponsibilityEntry,
  ServiceConfiguration,
  ServiceTypeDetail,
  VpcBlockPublicAccessExclusion,
  VpcEndpoint,
  VpnConcentrator,
} from "./models_2";
import type { Filter, VpnConnection, VpnGateway } from "./models_3";
import type {
  AttributeBooleanValue,
  ExportTaskS3Location,
  FastLaunchLaunchTemplateSpecificationResponse,
  FastLaunchSnapshotConfigurationResponse,
  RegisteredInstance,
} from "./models_4";

/**
 * @public
 */
export interface DescribeVolumesRequest {
  /**
   * The volume IDs. If not specified, then all volumes are included in the response.
   *
   * @public
   */
  VolumeIds?: string[] | undefined;

  /**
   * Indicates whether to include managed resources in the output. If this parameter is set to `true`, the output includes resources that
   * are managed by Amazon Web Services services, even if managed resource visibility is set to hidden.
   *
   * @public
   */
  IncludeManagedResources?: boolean | undefined;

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
   * - `attachment.attach-time` - The time stamp when the attachment initiated.
   * - `attachment.delete-on-termination` - Whether the volume is deleted on instance termination.
   * - `attachment.device` - The device name specified in the block device mapping (for example, `/dev/sda1`).
   * - `attachment.instance-id` - The ID of the instance the volume is attached to.
   * - `attachment.status` - The attachment state (`attaching` | `attached` | `detaching`).
   * - `availability-zone` - The Availability Zone in which the volume was created.
   * - `availability-zone-id` - The ID of the Availability Zone in which the volume was created.
   * - `create-time` - The time stamp when the volume was created.
   * - `encrypted` - Indicates whether the volume is encrypted (`true` | `false`)
   * - `fast-restored` - Indicates whether the volume was created from a snapshot that is enabled for fast snapshot restore (`true` |
   *   `false`).
   * - `multi-attach-enabled` - Indicates whether the volume is enabled for Multi-Attach (`true` | `false`)
   * - `operator.managed` - A Boolean that indicates whether this is a managed volume.
   * - `operator.principal` - The principal that manages the volume. Only valid for managed volumes, where `managed` is `true`.
   * - `size` - The size of the volume, in GiB.
   * - `snapshot-id` - The snapshot from which the volume was created.
   * - `status` - The state of the volume (`creating` | `available` | `in-use` | `deleting` | `deleted` | `error`).
   * - `tag`:&lt;key&gt; - The key/value combination of a tag assigned to the resource. Use the tag key in the filter name and the tag value
   *   as the filter value. For example, to find all resources that have a tag with the key `Owner` and the value `TeamA`, specify
   *   `tag:Owner` for the filter name and `TeamA` for the filter value.
   * - `tag-key` - The key of a tag assigned to the resource. Use this filter to find all resources assigned a tag with a specific key,
   *   regardless of the tag value.
   * - `volume-id` - The volume ID.
   * - `volume-type` - The Amazon EBS volume type (`gp2` | `gp3` | `gp3a` | `io1` | `io2` | `io2a` | `st1` | `sc1`| `standard`)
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
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * @public
 */
export interface DescribeVolumesResult {
  /**
   * The token to include in another request to get the next page of items. This value is `null` when there are no more items to return.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * Information about the volumes.
   *
   * @public
   */
  Volumes?: Volume[] | undefined;
}

/**
 * @public
 */
export interface DescribeVolumesModificationsRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The IDs of the volumes.
   *
   * @public
   */
  VolumeIds?: string[] | undefined;

  /**
   * The filters.
   *
   * - `modification-state` - The current modification state (modifying | optimizing | completed | failed).
   * - `original-iops` - The original IOPS rate of the volume.
   * - `original-size` - The original size of the volume, in GiB.
   * - `original-volume-type` - The original volume type of the volume (standard | io1 | io2 | io2a | gp2 | gp3 | gp3a | sc1 | st1).
   * - `originalMultiAttachEnabled` - Indicates whether Multi-Attach support was enabled (true | false).
   * - `start-time` - The modification start time.
   * - `target-iops` - The target IOPS rate of the volume.
   * - `target-size` - The target size of the volume, in GiB.
   * - `target-volume-type` - The target volume type of the volume (standard | io1 | io2 | io2a | gp2 | gp3 | gp3a | sc1 | st1).
   * - `targetMultiAttachEnabled` - Indicates whether Multi-Attach support is to be enabled (true | false).
   * - `volume-id` - The ID of the volume.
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
   * The maximum number of results (up to a limit of 500) to be returned in a paginated request. For more information, see
   * [Pagination](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Query-Requests.html#api-pagination).
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * Indicates whether to include managed resources in the output. If this parameter is set to `true`, the output includes resources that
   * are managed by Amazon Web Services services, even if managed resource visibility is set to hidden.
   *
   * @public
   */
  IncludeManagedResources?: boolean | undefined;
}

/**
 * Describes the modification status of an EBS volume.
 *
 * @public
 */
export interface VolumeModification {
  /**
   * The ID of the volume.
   *
   * @public
   */
  VolumeId?: string | undefined;

  /**
   * The current modification state.
   *
   * @public
   */
  ModificationState?: VolumeModificationState | undefined;

  /**
   * A status message about the modification progress or failure.
   *
   * @public
   */
  StatusMessage?: string | undefined;

  /**
   * The target size of the volume, in GiB.
   *
   * @public
   */
  TargetSize?: number | undefined;

  /**
   * The target IOPS rate of the volume.
   *
   * @public
   */
  TargetIops?: number | undefined;

  /**
   * The target EBS volume type of the volume.
   *
   * @public
   */
  TargetVolumeType?: VolumeType | undefined;

  /**
   * The target throughput of the volume, in MiB/s.
   *
   * @public
   */
  TargetThroughput?: number | undefined;

  /**
   * The target setting for Amazon EBS Multi-Attach.
   *
   * @public
   */
  TargetMultiAttachEnabled?: boolean | undefined;

  /**
   * The original size of the volume, in GiB.
   *
   * @public
   */
  OriginalSize?: number | undefined;

  /**
   * The original IOPS rate of the volume.
   *
   * @public
   */
  OriginalIops?: number | undefined;

  /**
   * The original EBS volume type of the volume.
   *
   * @public
   */
  OriginalVolumeType?: VolumeType | undefined;

  /**
   * The original throughput of the volume, in MiB/s.
   *
   * @public
   */
  OriginalThroughput?: number | undefined;

  /**
   * The original setting for Amazon EBS Multi-Attach.
   *
   * @public
   */
  OriginalMultiAttachEnabled?: boolean | undefined;

  /**
   * The modification progress, from 0 to 100 percent complete.
   *
   * @public
   */
  Progress?: number | undefined;

  /**
   * The modification start time.
   *
   * @public
   */
  StartTime?: Date | undefined;

  /**
   * The modification completion or failure time.
   *
   * @public
   */
  EndTime?: Date | undefined;

  /**
   * The service provider that manages the resource.
   *
   * @public
   */
  Operator?: OperatorResponse | undefined;

  /**
   * The Multi-Availability Zone configuration of the volume before the modification.
   *
   * @public
   */
  OriginalMultiAvailabilityZoneConfiguration?: MultiAvailabilityZoneVolumeConfiguration | undefined;

  /**
   * The Multi-Availability Zone configuration that the volume is being modified to.
   *
   * @public
   */
  TargetMultiAvailabilityZoneConfiguration?: MultiAvailabilityZoneVolumeConfiguration | undefined;

  /**
   * The `TrimOnAttach` setting that the volume is being modified to.
   *
   * @public
   */
  TargetTrimOnAttach?: TrimOnAttach | undefined;

  /**
   * The `TrimOnAttach` setting of the volume before the modification.
   *
   * @public
   */
  OriginalTrimOnAttach?: TrimOnAttach | undefined;
}

/**
 * @public
 */
export interface DescribeVolumesModificationsResult {
  /**
   * The token to include in another request to get the next page of items. This value is `null` when there are no more items to return.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * Information about the volume modifications.
   *
   * @public
   */
  VolumesModifications?: VolumeModification[] | undefined;
}

/**
 * @public
 */
export interface DescribeVolumeStatusRequest {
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
   * The IDs of the volumes.
   *
   * Default: Describes all your volumes.
   *
   * @public
   */
  VolumeIds?: string[] | undefined;

  /**
   * Indicates whether to include managed resources in the output. If this parameter is set to `true`, the output includes resources that
   * are managed by Amazon Web Services services, even if managed resource visibility is set to hidden.
   *
   * @public
   */
  IncludeManagedResources?: boolean | undefined;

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
   * - `action.code` - The action code for the event (for example, `enable-volume-io`).
   * - `action.description` - A description of the action.
   * - `action.event-id` - The event ID associated with the action.
   * - `attachment-status.instance-id` - The ID of the instance that the volume is attached to.
   * - `attachment-status.io-performance` - The I/O performance status of the volume's attachment to the instance.
   * - `availability-zone` - The Availability Zone of the instance.
   * - `event.description` - A description of the event.
   * - `event.event-id` - The event ID.
   * - `event.event-type` - The event type (for `io-enabled`: `passed` | `failed`; for `io-performance`: `io-performance:degraded` |
   *   `io-performance:severely-degraded` | `io-performance:stalled`).
   * - `event.not-after` - The latest end time for the event.
   * - `event.not-before` - The earliest start time for the event.
   * - `volume-status.details-name` - The cause for `volume-status.status` (`io-enabled` | `io-performance`).
   * - `volume-status.details-status` - The status of `volume-status.details-name` (for `io-enabled`: `passed` | `failed`; for
   *   `io-performance`: `normal` | `degraded` | `severely-degraded` | `stalled`).
   * - `volume-status.status` - The status of the volume (`ok` | `impaired` | `warning` | `insufficient-data`).
   *
   * @public
   */
  Filters?: Filter[] | undefined;
}

/**
 * Describes a volume status operation code.
 *
 * @public
 */
export interface VolumeStatusAction {
  /**
   * The code identifying the operation, for example, `enable-volume-io`.
   *
   * @public
   */
  Code?: string | undefined;

  /**
   * A description of the operation.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The ID of the event associated with this operation.
   *
   * @public
   */
  EventId?: string | undefined;

  /**
   * The event type associated with this operation.
   *
   * @public
   */
  EventType?: string | undefined;
}

/**
 * Information about the instances to which the volume is attached.
 *
 * @public
 */
export interface VolumeStatusAttachmentStatus {
  /**
   * The maximum IOPS supported by the attached instance.
   *
   * @public
   */
  IoPerformance?: string | undefined;

  /**
   * The ID of the attached instance.
   *
   * @public
   */
  InstanceId?: string | undefined;
}

/**
 * Describes a volume status event.
 *
 * @public
 */
export interface VolumeStatusEvent {
  /**
   * A description of the event.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The ID of this event.
   *
   * @public
   */
  EventId?: string | undefined;

  /**
   * The type of this event.
   *
   * @public
   */
  EventType?: string | undefined;

  /**
   * The latest end time of the event.
   *
   * @public
   */
  NotAfter?: Date | undefined;

  /**
   * The earliest start time of the event.
   *
   * @public
   */
  NotBefore?: Date | undefined;

  /**
   * The ID of the instance associated with the event.
   *
   * @public
   */
  InstanceId?: string | undefined;
}

/**
 * Information about the volume initialization. For more information, see [Initialize Amazon EBS
 * volumes](https://docs.aws.amazon.com/ebs/latest/userguide/initalize-volume.html).
 *
 * @public
 */
export interface InitializationStatusDetails {
  /**
   * The method used for volume initialization. Possible values include:
   *
   * - `default` - Volume initialized using the default volume initialization rate or fast snapshot restore.
   * - `provisioned-rate` - Volume initialized using an Amazon EBS Provisioned Rate for Volume Initialization.
   * - `volume-copy` - Volume copy initialized at the rate for volume copies.
   *
   * @public
   */
  InitializationType?: InitializationType | undefined;

  /**
   * The current volume initialization progress as a percentage (0-100). Returns `100` when volume initialization has completed.
   *
   * @public
   */
  Progress?: number | undefined;

  /**
   * The estimated remaining time, in seconds, for volume initialization to complete. Returns `0` when volume initialization has completed.
   *
   * Only available for volumes created with Amazon EBS Provisioned Rate for Volume Initialization.
   *
   * @public
   */
  EstimatedTimeToCompleteInSeconds?: number | undefined;
}

/**
 * The status information related to a Multi-Availability Zone volume.
 *
 * @public
 */
export interface MultiAvailabilityZoneStatusDetails {
  /**
   * The state of data replication between the active and standby replicas of the volume.
   *
   * Valid values:
   *
   * - `in-sync`: The standby replica maintains the same data as the active replica.
   * - `catching-up`: Replication has resumed and is catching up on data that was written to the active replica while the volume was
   *   out-of-sync.
   * - `out-of-sync`: Replication has stopped and the volume was out-of-sync.
   * - `insufficient-data`: There is not enough data to determine the replication data state.
   *
   * @public
   */
  ReplicationDataState?: ReplicationDataState | undefined;

  /**
   * The readiness of the volume to fail over to its standby Availability Zone. Failover readiness reflects both the health of the standby
   * Availability Zone infrastructure and the data replication state. This value is based on the most recent metric view and might not
   * reflect the real-time state. If you need to fail over, call `FailoverVolumes`, which performs a real-time readiness check.
   *
   * Valid values:
   *
   * - `ready`: The volume can fail over to its standby Availability Zone.
   * - `not-ready`: The volume cannot fail over at this time.
   * - `insufficient-data`: There is not enough data to determine failover readiness.
   *
   * @public
   */
  FailoverReadiness?: FailoverReadiness | undefined;

  /**
   * When `replicationDataState` is `catching-up`, the data that was written to the active replica while the volume was out-of-sync is being
   * replicated to the standby replica. This value is the percentage of that data that has been replicated, from 0 to 100.
   *
   * @public
   */
  CatchupProgress?: number | undefined;

  /**
   * When `replicationDataState` is `catching-up`, the total number of bytes that were written to the active replica while the volume was
   * out-of-sync and must be replicated to the standby replica. This value does not change during the catch-up. Use `catchupProgress` to
   * monitor how much has been replicated.
   *
   * @public
   */
  CatchupTotalBytes?: number | undefined;
}

/**
 * Describes a volume status.
 *
 * @public
 */
export interface VolumeStatusDetails {
  /**
   * The name of the volume status.
   *
   * - `io-enabled` - Indicates the volume I/O status. For more information, see [Amazon EBS volume status
   *   checks](https://docs.aws.amazon.com/ebs/latest/userguide/monitoring-volume-checks.html).
   * - `io-performance` - Indicates the volume performance status. For more information, see [Amazon EBS volume status
   *   checks](https://docs.aws.amazon.com/ebs/latest/userguide/monitoring-volume-checks.html).
   * - `initialization-state` - Indicates the status of the volume initialization process. For more information, see [Initialize Amazon EBS
   *   volumes](https://docs.aws.amazon.com/ebs/latest/userguide/initalize-volume.html).
   *
   * @public
   */
  Name?: VolumeStatusName | undefined;

  /**
   * The intended status of the volume status.
   *
   * @public
   */
  Status?: string | undefined;
}

/**
 * Describes the status of a volume.
 *
 * @public
 */
export interface VolumeStatusInfo {
  /**
   * The details of the volume status.
   *
   * @public
   */
  Details?: VolumeStatusDetails[] | undefined;

  /**
   * The status of the volume.
   *
   * @public
   */
  Status?: VolumeStatusInfoStatus | undefined;
}

/**
 * Describes the volume status.
 *
 * @public
 */
export interface VolumeStatusItem {
  /**
   * The details of the operation.
   *
   * @public
   */
  Actions?: VolumeStatusAction[] | undefined;

  /**
   * The Availability Zone of the volume.
   *
   * @public
   */
  AvailabilityZone?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the Outpost.
   *
   * @public
   */
  OutpostArn?: string | undefined;

  /**
   * A list of events associated with the volume.
   *
   * @public
   */
  Events?: VolumeStatusEvent[] | undefined;

  /**
   * The volume ID.
   *
   * @public
   */
  VolumeId?: string | undefined;

  /**
   * The volume status.
   *
   * @public
   */
  VolumeStatus?: VolumeStatusInfo | undefined;

  /**
   * Information about the instances to which the volume is attached.
   *
   * @public
   */
  AttachmentStatuses?: VolumeStatusAttachmentStatus[] | undefined;

  /**
   * Information about the volume initialization. It can take up to 5 minutes for the volume initialization information to be updated.
   *
   * Only available for volumes created from snapshots. Not available for empty volumes created without a snapshot.
   *
   * For more information, see [Initialize Amazon EBS volumes](https://docs.aws.amazon.com/ebs/latest/userguide/initalize-volume.html).
   *
   * @public
   */
  InitializationStatusDetails?: InitializationStatusDetails | undefined;

  /**
   * The ID of the Availability Zone.
   *
   * @public
   */
  AvailabilityZoneId?: string | undefined;

  /**
   * The service provider that manages the resource.
   *
   * @public
   */
  Operator?: OperatorResponse | undefined;

  /**
   * The status information related to the Multi-Availability Zone volume. Returned only for Multi-Availability Zone volumes.
   *
   * @public
   */
  MultiAvailabilityZoneStatusDetails?: MultiAvailabilityZoneStatusDetails | undefined;
}

/**
 * @public
 */
export interface DescribeVolumeStatusResult {
  /**
   * The token to include in another request to get the next page of items. This value is `null` when there are no more items to return.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * Information about the status of the volumes.
   *
   * @public
   */
  VolumeStatuses?: VolumeStatusItem[] | undefined;
}

/**
 * @public
 */
export interface DescribeVpcAttributeRequest {
  /**
   * The VPC attribute.
   *
   * @public
   */
  Attribute: VpcAttributeName | undefined;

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
export interface DescribeVpcAttributeResult {
  /**
   * Indicates whether the instances launched in the VPC get DNS hostnames. If this attribute is `true`, instances in the VPC get DNS
   * hostnames; otherwise, they do not.
   *
   * @public
   */
  EnableDnsHostnames?: AttributeBooleanValue | undefined;

  /**
   * Indicates whether DNS resolution is enabled for the VPC. If this attribute is `true`, the Amazon DNS server resolves DNS hostnames for
   * your instances to their corresponding IP addresses; otherwise, it does not.
   *
   * @public
   */
  EnableDnsSupport?: AttributeBooleanValue | undefined;

  /**
   * Indicates whether Network Address Usage metrics are enabled for your VPC.
   *
   * @public
   */
  EnableNetworkAddressUsageMetrics?: AttributeBooleanValue | undefined;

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
export interface DescribeVpcBlockPublicAccessExclusionsRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * Filters for the request:
   *
   * - `resource-arn` - The Amazon Resource Name (ARN) of a exclusion.
   * - `internet-gateway-exclusion-mode` - The mode of a VPC BPA exclusion. Possible values: `allow-bidirectional | allow-egress`.
   * - `state` - The state of VPC BPA. Possible values:
   *   `create-in-progress | create-complete | update-in-progress | update-complete | delete-in-progress | deleted-complete | disable-in-progress | disable-complete`
   * - `tag` - The key/value combination of a tag assigned to the resource. Use the tag key in the filter name and the tag value as the
   *   filter value. For example, to find all resources that have a tag with the key `Owner` and the value `TeamA`, specify `tag:Owner` for
   *   the filter name and `TeamA` for the filter value.
   * - `tag-key` - The key of a tag assigned to the resource. Use this filter to find all resources assigned a tag with a specific key,
   *   regardless of the tag value.
   * - `tag-value`: The value of a tag assigned to the resource. Use this filter to find all resources assigned a tag with a specific value,
   *   regardless of the tag key.
   *
   * @public
   */
  Filters?: Filter[] | undefined;

  /**
   * IDs of exclusions.
   *
   * @public
   */
  ExclusionIds?: string[] | undefined;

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
}

/**
 * @public
 */
export interface DescribeVpcBlockPublicAccessExclusionsResult {
  /**
   * Details related to the exclusions.
   *
   * @public
   */
  VpcBlockPublicAccessExclusions?: VpcBlockPublicAccessExclusion[] | undefined;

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
export interface DescribeVpcBlockPublicAccessOptionsRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * VPC Block Public Access (BPA) enables you to block resources in VPCs and subnets that you own in a Region from reaching or being
 * reached from the internet through internet gateways and egress-only internet gateways. To learn more about VPC BPA, see [Block public
 * access to VPCs and subnets](https://docs.aws.amazon.com/vpc/latest/userguide/security-vpc-bpa.html) in the *Amazon VPC User Guide*.
 *
 * @public
 */
export interface VpcBlockPublicAccessOptions {
  /**
   * An Amazon Web Services account ID.
   *
   * @public
   */
  AwsAccountId?: string | undefined;

  /**
   * An Amazon Web Services Region.
   *
   * @public
   */
  AwsRegion?: string | undefined;

  /**
   * The current state of VPC BPA.
   *
   * @public
   */
  State?: VpcBlockPublicAccessState | undefined;

  /**
   * The current mode of VPC BPA.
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
  InternetGatewayBlockMode?: InternetGatewayBlockMode | undefined;

  /**
   * The reason for the current state.
   *
   * @public
   */
  Reason?: string | undefined;

  /**
   * The last time the VPC BPA mode was updated.
   *
   * @public
   */
  LastUpdateTimestamp?: Date | undefined;

  /**
   * The entity that manages the state of VPC BPA. Possible values include:
   *
   * - `account` - The state is managed by the account.
   * - `declarative-policy` - The state is managed by a declarative policy and can't be modified by the account.
   *
   * @public
   */
  ManagedBy?: ManagedBy | undefined;

  /**
   * Determines if exclusions are allowed. If you have [enabled VPC BPA at the Organization
   * level](https://docs.aws.amazon.com/vpc/latest/userguide/security-vpc-bpa.html#security-vpc-bpa-exclusions-orgs), exclusions may be
   * `not-allowed`. Otherwise, they are `allowed`.
   *
   * @public
   */
  ExclusionsAllowed?: VpcBlockPublicAccessExclusionsAllowed | undefined;
}

/**
 * @public
 */
export interface DescribeVpcBlockPublicAccessOptionsResult {
  /**
   * Details related to the options.
   *
   * @public
   */
  VpcBlockPublicAccessOptions?: VpcBlockPublicAccessOptions | undefined;
}

/**
 * @public
 */
export interface DescribeVpcClassicLinkRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The VPCs for which you want to describe the ClassicLink status.
   *
   * @public
   */
  VpcIds?: string[] | undefined;

  /**
   * The filters.
   *
   * - `is-classic-link-enabled` - Whether the VPC is enabled for ClassicLink (`true` | `false`).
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
 * > **Note:** Deprecated.
 *
 * Describes whether a VPC is enabled for ClassicLink.
 *
 * @public
 */
export interface VpcClassicLink {
  /**
   * Indicates whether the VPC is enabled for ClassicLink.
   *
   * @public
   */
  ClassicLinkEnabled?: boolean | undefined;

  /**
   * Any tags assigned to the VPC.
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
export interface DescribeVpcClassicLinkResult {
  /**
   * The ClassicLink status of the VPCs.
   *
   * @public
   */
  Vpcs?: VpcClassicLink[] | undefined;
}

/**
 * @public
 */
export interface DescribeVpcClassicLinkDnsSupportRequest {
  /**
   * The IDs of the VPCs.
   *
   * @public
   */
  VpcIds?: string[] | undefined;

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
 * > **Note:** Deprecated.
 *
 * Describes the ClassicLink DNS support status of a VPC.
 *
 * @public
 */
export interface ClassicLinkDnsSupport {
  /**
   * Indicates whether ClassicLink DNS support is enabled for the VPC.
   *
   * @public
   */
  ClassicLinkDnsSupported?: boolean | undefined;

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
export interface DescribeVpcClassicLinkDnsSupportResult {
  /**
   * The token to include in another request to get the next page of items. This value is `null` when there are no more items to return.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * Information about the ClassicLink DNS support status of the VPCs.
   *
   * @public
   */
  Vpcs?: ClassicLinkDnsSupport[] | undefined;
}

/**
 * @public
 */
export interface DescribeVpcEncryptionControlsRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The filters to apply to the request.
   *
   * @public
   */
  Filters?: Filter[] | undefined;

  /**
   * The IDs of the VPC Encryption Control configurations to describe.
   *
   * @public
   */
  VpcEncryptionControlIds?: string[] | undefined;

  /**
   * The IDs of the VPCs to describe encryption control configurations for.
   *
   * @public
   */
  VpcIds?: string[] | undefined;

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
}

/**
 * @public
 */
export interface DescribeVpcEncryptionControlsResult {
  /**
   * Information about the VPC Encryption Control configurations.
   *
   * @public
   */
  VpcEncryptionControls?: VpcEncryptionControl[] | undefined;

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
export interface DescribeVpcEndpointAssociationsRequest {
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
  VpcEndpointIds?: string[] | undefined;

  /**
   * The filters.
   *
   * - `vpc-endpoint-id` - The ID of the VPC endpoint.
   * - `associated-resource-accessibility` - The association state. When the state is `accessible`, it returns `AVAILABLE`. When the state
   *   is `inaccessible`, it returns `PENDING` or `FAILED`.
   * - `association-id` - The ID of the VPC endpoint association.
   * - `associated-resource-id` - The ID of the associated resource configuration.
   * - `service-network-arn` - The Amazon Resource Name (ARN) of the associated service network. Only VPC endpoints of type service network
   *   will be returned.
   * - `resource-configuration-group-arn` - The Amazon Resource Name (ARN) of the resource configuration of type GROUP.
   *
   * @public
   */
  Filters?: Filter[] | undefined;

  /**
   * The maximum page size.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The pagination token.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Describes the VPC resources, VPC endpoint services, Lattice services, or service networks associated with the VPC endpoint.
 *
 * @public
 */
export interface VpcEndpointAssociation {
  /**
   * The ID of the VPC endpoint association.
   *
   * @public
   */
  Id?: string | undefined;

  /**
   * The ID of the VPC endpoint.
   *
   * @public
   */
  VpcEndpointId?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the service network.
   *
   * @public
   */
  ServiceNetworkArn?: string | undefined;

  /**
   * The name of the service network.
   *
   * @public
   */
  ServiceNetworkName?: string | undefined;

  /**
   * The connectivity status of the resources associated to a VPC endpoint. The resource is accessible if the associated resource
   * configuration is `AVAILABLE`, otherwise the resource is inaccessible.
   *
   * @public
   */
  AssociatedResourceAccessibility?: string | undefined;

  /**
   * A message related to why an VPC endpoint association failed.
   *
   * @public
   */
  FailureReason?: string | undefined;

  /**
   * An error code related to why an VPC endpoint association failed.
   *
   * @public
   */
  FailureCode?: string | undefined;

  /**
   * The DNS entry of the VPC endpoint association.
   *
   * @public
   */
  DnsEntry?: DnsEntry | undefined;

  /**
   * The private DNS entry of the VPC endpoint association.
   *
   * @public
   */
  PrivateDnsEntry?: DnsEntry | undefined;

  /**
   * The Amazon Resource Name (ARN) of the associated resource.
   *
   * @public
   */
  AssociatedResourceArn?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the resource configuration group.
   *
   * @public
   */
  ResourceConfigurationGroupArn?: string | undefined;

  /**
   * The tags to apply to the VPC endpoint association.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface DescribeVpcEndpointAssociationsResult {
  /**
   * Details of the endpoint associations.
   *
   * @public
   */
  VpcEndpointAssociations?: VpcEndpointAssociation[] | undefined;

  /**
   * The pagination token.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface DescribeVpcEndpointConnectionNotificationsRequest {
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
  ConnectionNotificationId?: string | undefined;

  /**
   * The filters.
   *
   * - `connection-notification-arn` - The ARN of the SNS topic for the notification.
   * - `connection-notification-id` - The ID of the notification.
   * - `connection-notification-state` - The state of the notification (`Enabled` | `Disabled`).
   * - `connection-notification-type` - The type of notification (`Topic`).
   * - `service-id` - The ID of the endpoint service.
   * - `vpc-endpoint-id` - The ID of the VPC endpoint.
   *
   * @public
   */
  Filters?: Filter[] | undefined;

  /**
   * The maximum number of results to return in a single call. To retrieve the remaining results, make another request with the returned
   * `NextToken` value.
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
export interface DescribeVpcEndpointConnectionNotificationsResult {
  /**
   * The notifications.
   *
   * @public
   */
  ConnectionNotificationSet?: ConnectionNotification[] | undefined;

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
export interface DescribeVpcEndpointConnectionsRequest {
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
   * - `ip-address-type` - The IP address type (`ipv4` | `ipv6`).
   * - `service-id` - The ID of the service.
   * - `transit-gateway-attachment-id` - The ID of the transit gateway attachment.
   * - `vpc-endpoint-owner` - The ID of the Amazon Web Services account ID that owns the endpoint.
   * - `vpc-endpoint-region` - The Region of the endpoint or `cross-region` to find endpoints for other Regions.
   * - `vpc-endpoint-state` - The state of the endpoint (`pendingAcceptance` | `pending` | `available` | `deleting` | `deleted` |
   *   `rejected` | `failed`).
   * - `vpc-endpoint-id` - The ID of the endpoint.
   *
   * @public
   */
  Filters?: Filter[] | undefined;

  /**
   * The maximum number of results to return for the request in a single page. The remaining results of the initial request can be seen by
   * sending another request with the returned `NextToken` value. This value can be between 5 and 1,000; if `MaxResults` is given a value
   * larger than 1,000, only 1,000 results are returned.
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
}

/**
 * Describes a VPC endpoint connection to a service.
 *
 * @public
 */
export interface VpcEndpointConnection {
  /**
   * The ID of the service to which the endpoint is connected.
   *
   * @public
   */
  ServiceId?: string | undefined;

  /**
   * The ID of the VPC endpoint.
   *
   * @public
   */
  VpcEndpointId?: string | undefined;

  /**
   * The ID of the Amazon Web Services account that owns the VPC endpoint.
   *
   * @public
   */
  VpcEndpointOwner?: string | undefined;

  /**
   * The state of the VPC endpoint.
   *
   * @public
   */
  VpcEndpointState?: State | undefined;

  /**
   * The date and time that the VPC endpoint was created.
   *
   * @public
   */
  CreationTimestamp?: Date | undefined;

  /**
   * The DNS entries for the VPC endpoint.
   *
   * @public
   */
  DnsEntries?: DnsEntry[] | undefined;

  /**
   * The Amazon Resource Names (ARNs) of the network load balancers for the service.
   *
   * @public
   */
  NetworkLoadBalancerArns?: string[] | undefined;

  /**
   * The Amazon Resource Names (ARNs) of the Gateway Load Balancers for the service.
   *
   * @public
   */
  GatewayLoadBalancerArns?: string[] | undefined;

  /**
   * The IP address type for the endpoint.
   *
   * @public
   */
  IpAddressType?: IpAddressType | undefined;

  /**
   * The ID of the VPC endpoint connection.
   *
   * @public
   */
  VpcEndpointConnectionId?: string | undefined;

  /**
   * The tags.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * The Region of the endpoint.
   *
   * @public
   */
  VpcEndpointRegion?: string | undefined;

  /**
   * The payer responsibility settings for the endpoint.
   *
   * @public
   */
  PayerResponsibilities?: PayerResponsibilityEntry[] | undefined;

  /**
   * The ID of the transit gateway attachment, if the connection is for a transit gateway attachment.
   *
   * @public
   */
  TransitGatewayAttachmentId?: string | undefined;

  /**
   * The ID of the Amazon Web Services account that owns the transit gateway attachment, if the connection is for a transit gateway
   * attachment.
   *
   * @public
   */
  TransitGatewayAttachmentOwner?: string | undefined;
}

/**
 * @public
 */
export interface DescribeVpcEndpointConnectionsResult {
  /**
   * Information about the VPC endpoint connections.
   *
   * @public
   */
  VpcEndpointConnections?: VpcEndpointConnection[] | undefined;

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
export interface DescribeVpcEndpointsRequest {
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
  VpcEndpointIds?: string[] | undefined;

  /**
   * The filters.
   *
   * - `ip-address-type` - The IP address type (`ipv4` | `ipv6`).
   * - `service-name` - The name of the service.
   * - `service-region` - The Region of the service.
   * - `tag`:&lt;key&gt; - The key/value combination of a tag assigned to the resource. Use the tag key in the filter name and the tag value
   *   as the filter value. For example, to find all resources that have a tag with the key `Owner` and the value `TeamA`, specify
   *   `tag:Owner` for the filter name and `TeamA` for the filter value.
   * - `tag-key` - The key of a tag assigned to the resource. Use this filter to find all resources assigned a tag with a specific key,
   *   regardless of the tag value.
   * - `vpc-id` - The ID of the VPC in which the endpoint resides.
   * - `vpc-endpoint-id` - The ID of the endpoint.
   * - `vpc-endpoint-state` - The state of the endpoint (`pendingAcceptance` | `pending` | `available` | `deleting` | `deleted` |
   *   `rejected` | `failed`).
   * - `vpc-endpoint-type` - The type of VPC endpoint (`Interface` | `Gateway` | `GatewayLoadBalancer` | `Resource` | `ServiceNetwork` |
   *   `Tunnel`).
   *
   * @public
   */
  Filters?: Filter[] | undefined;

  /**
   * The maximum number of items to return for this request. The request returns a token that you can specify in a subsequent call to get
   * the next set of results.
   *
   * Constraint: If the value is greater than 1,000, we return only 1,000 items.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The token for the next set of items to return. (You received this token from a prior call.)
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface DescribeVpcEndpointsResult {
  /**
   * Information about the VPC endpoints.
   *
   * @public
   */
  VpcEndpoints?: VpcEndpoint[] | undefined;

  /**
   * The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface DescribeVpcEndpointServiceConfigurationsRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The IDs of the endpoint services.
   *
   * @public
   */
  ServiceIds?: string[] | undefined;

  /**
   * The filters.
   *
   * - `service-name` - The name of the service.
   * - `service-id` - The ID of the service.
   * - `service-state` - The state of the service (`Pending` | `Available` | `Deleting` | `Deleted` | `Failed`).
   * - `supported-ip-address-types` - The IP address type (`ipv4` | `ipv6`).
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
   * The maximum number of results to return for the request in a single page. The remaining results of the initial request can be seen by
   * sending another request with the returned `NextToken` value. This value can be between 5 and 1,000; if `MaxResults` is given a value
   * larger than 1,000, only 1,000 results are returned.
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
}

/**
 * @public
 */
export interface DescribeVpcEndpointServiceConfigurationsResult {
  /**
   * Information about the services.
   *
   * @public
   */
  ServiceConfigurations?: ServiceConfiguration[] | undefined;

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
export interface DescribeVpcEndpointServicePermissionsRequest {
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
   * The filters.
   *
   * - `permission-type` - The permission type (`vpc-endpoint` | `transit-gateway-attachment`).
   * - `principal` - The ARN of the principal.
   * - `principal-type` - The principal type (`All` | `Service` | `OrganizationUnit` | `Account` | `User` | `Role`).
   *
   * @public
   */
  Filters?: Filter[] | undefined;

  /**
   * The maximum number of results to return for the request in a single page. The remaining results of the initial request can be seen by
   * sending another request with the returned `NextToken` value. This value can be between 5 and 1,000; if `MaxResults` is given a value
   * larger than 1,000, only 1,000 results are returned.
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
}

/**
 * @public
 */
export interface DescribeVpcEndpointServicePermissionsResult {
  /**
   * Information about the allowed principals.
   *
   * @public
   */
  AllowedPrincipals?: AllowedPrincipal[] | undefined;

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
export interface DescribeVpcEndpointServicesRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The service names.
   *
   * @public
   */
  ServiceNames?: string[] | undefined;

  /**
   * The filters.
   *
   * - `owner` - The ID or alias of the Amazon Web Services account that owns the service.
   * - `service-name` - The name of the service.
   * - `service-region` - The Region of the service.
   * - `service-type` - The type of service (`Interface` | `Gateway` | `GatewayLoadBalancer`).
   * - `supported-ip-address-types` - The IP address type (`ipv4` | `ipv6`).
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
   * The maximum number of items to return for this request. The request returns a token that you can specify in a subsequent call to get
   * the next set of results.
   *
   * Constraint: If the value is greater than 1,000, we return only 1,000 items.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The token for the next set of items to return. (You received this token from a prior call.)
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The service Regions.
   *
   * @public
   */
  ServiceRegions?: string[] | undefined;
}

/**
 * Information about the Private DNS name for interface endpoints.
 *
 * @public
 */
export interface PrivateDnsDetails {
  /**
   * The private DNS name assigned to the VPC endpoint service.
   *
   * @public
   */
  PrivateDnsName?: string | undefined;
}

/**
 * Describes a VPC endpoint service.
 *
 * @public
 */
export interface ServiceDetail {
  /**
   * The name of the service.
   *
   * @public
   */
  ServiceName?: string | undefined;

  /**
   * The ID of the endpoint service.
   *
   * @public
   */
  ServiceId?: string | undefined;

  /**
   * The type of service.
   *
   * @public
   */
  ServiceType?: ServiceTypeDetail[] | undefined;

  /**
   * The Region where the service is hosted.
   *
   * @public
   */
  ServiceRegion?: string | undefined;

  /**
   * The IDs of the Availability Zones in which the service is available.
   *
   * Either `AvailabilityZone` or `AvailabilityZoneId` can be specified, but not both
   *
   * @public
   */
  AvailabilityZoneIds?: string[] | undefined;

  /**
   * The Availability Zones in which the service is available.
   *
   * Either `AvailabilityZone` or `AvailabilityZoneId` can be specified, but not both
   *
   * @public
   */
  AvailabilityZones?: string[] | undefined;

  /**
   * The Amazon Web Services account ID of the service owner.
   *
   * @public
   */
  Owner?: string | undefined;

  /**
   * The DNS names for the service.
   *
   * @public
   */
  BaseEndpointDnsNames?: string[] | undefined;

  /**
   * The private DNS name for the service.
   *
   * @public
   */
  PrivateDnsName?: string | undefined;

  /**
   * The private DNS names assigned to the VPC endpoint service.
   *
   * @public
   */
  PrivateDnsNames?: PrivateDnsDetails[] | undefined;

  /**
   * Indicates whether the service supports endpoint policies.
   *
   * @public
   */
  VpcEndpointPolicySupported?: boolean | undefined;

  /**
   * Indicates whether VPC endpoint connection requests to the service must be accepted by the service owner.
   *
   * @public
   */
  AcceptanceRequired?: boolean | undefined;

  /**
   * Indicates whether the service manages its VPC endpoints. Management of the service VPC endpoints using the VPC endpoint API is
   * restricted.
   *
   * @public
   */
  ManagesVpcEndpoints?: boolean | undefined;

  /**
   * The payer responsibility.
   *
   * @public
   */
  PayerResponsibility?: PayerResponsibility | undefined;

  /**
   * The tags assigned to the service.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * The verification state of the VPC endpoint service.
   *
   * Consumers of the endpoint service cannot use the private name when the state is not `verified`.
   *
   * @public
   */
  PrivateDnsNameVerificationState?: DnsNameState | undefined;

  /**
   * The supported IP address types.
   *
   * @public
   */
  SupportedIpAddressTypes?: ServiceConnectivityType[] | undefined;
}

/**
 * @public
 */
export interface DescribeVpcEndpointServicesResult {
  /**
   * The supported services.
   *
   * @public
   */
  ServiceNames?: string[] | undefined;

  /**
   * Information about the service.
   *
   * @public
   */
  ServiceDetails?: ServiceDetail[] | undefined;

  /**
   * The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface DescribeVpcPeeringConnectionsRequest {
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
   * The IDs of the VPC peering connections.
   *
   * Default: Describes all your VPC peering connections.
   *
   * @public
   */
  VpcPeeringConnectionIds?: string[] | undefined;

  /**
   * The filters.
   *
   * - `accepter-vpc-info.cidr-block` - The IPv4 CIDR block of the accepter VPC.
   * - `accepter-vpc-info.owner-id` - The ID of the Amazon Web Services account that owns the accepter VPC.
   * - `accepter-vpc-info.vpc-id` - The ID of the accepter VPC.
   * - `expiration-time` - The expiration date and time for the VPC peering connection.
   * - `requester-vpc-info.cidr-block` - The IPv4 CIDR block of the requester's VPC.
   * - `requester-vpc-info.owner-id` - The ID of the Amazon Web Services account that owns the requester VPC.
   * - `requester-vpc-info.vpc-id` - The ID of the requester VPC.
   * - `status-code` - The status of the VPC peering connection (`pending-acceptance` | `failed` | `expired` | `provisioning` | `active` |
   *   `deleting` | `deleted` | `rejected`).
   * - `status-message` - A message that provides more information about the status of the VPC peering connection, if applicable.
   * - `tag` - The key/value combination of a tag assigned to the resource. Use the tag key in the filter name and the tag value as the
   *   filter value. For example, to find all resources that have a tag with the key `Owner` and the value `TeamA`, specify `tag:Owner` for
   *   the filter name and `TeamA` for the filter value.
   * - `tag-key` - The key of a tag assigned to the resource. Use this filter to find all resources assigned a tag with a specific key,
   *   regardless of the tag value.
   * - `vpc-peering-connection-id` - The ID of the VPC peering connection.
   *
   * @public
   */
  Filters?: Filter[] | undefined;
}

/**
 * @public
 */
export interface DescribeVpcPeeringConnectionsResult {
  /**
   * Information about the VPC peering connections.
   *
   * @public
   */
  VpcPeeringConnections?: VpcPeeringConnection[] | undefined;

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
export interface DescribeVpcsRequest {
  /**
   * The filters.
   *
   * - `cidr` - The primary IPv4 CIDR block of the VPC. The CIDR block you specify must exactly match the VPC's CIDR block for information
   *   to be returned for the VPC. Must contain the slash followed by one or two digits (for example, `/28`).
   * - `cidr-block-association.cidr-block` - An IPv4 CIDR block associated with the VPC.
   * - `cidr-block-association.association-id` - The association ID for an IPv4 CIDR block associated with the VPC.
   * - `cidr-block-association.state` - The state of an IPv4 CIDR block associated with the VPC.
   * - `dhcp-options-id` - The ID of a set of DHCP options.
   * - `ipv6-cidr-block-association.ipv6-cidr-block` - An IPv6 CIDR block associated with the VPC.
   * - `ipv6-cidr-block-association.ipv6-pool` - The ID of the IPv6 address pool from which the IPv6 CIDR block is allocated.
   * - `ipv6-cidr-block-association.association-id` - The association ID for an IPv6 CIDR block associated with the VPC.
   * - `ipv6-cidr-block-association.state` - The state of an IPv6 CIDR block associated with the VPC.
   * - `is-default` - Indicates whether the VPC is the default VPC.
   * - `owner-id` - The ID of the Amazon Web Services account that owns the VPC.
   * - `state` - The state of the VPC (`pending` | `available`).
   * - `tag` - The key/value combination of a tag assigned to the resource. Use the tag key in the filter name and the tag value as the
   *   filter value. For example, to find all resources that have a tag with the key `Owner` and the value `TeamA`, specify `tag:Owner` for
   *   the filter name and `TeamA` for the filter value.
   * - `tag-key` - The key of a tag assigned to the resource. Use this filter to find all resources assigned a tag with a specific key,
   *   regardless of the tag value.
   * - `vpc-id` - The ID of the VPC.
   *
   * @public
   */
  Filters?: Filter[] | undefined;

  /**
   * The IDs of the VPCs.
   *
   * @public
   */
  VpcIds?: string[] | undefined;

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
}

/**
 * @public
 */
export interface DescribeVpcsResult {
  /**
   * The token to include in another request to get the next page of items. This value is `null` when there are no more items to return.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * Information about the VPCs.
   *
   * @public
   */
  Vpcs?: Vpc[] | undefined;
}

/**
 * @public
 */
export interface DescribeVpnConcentratorsRequest {
  /**
   * One or more VPN concentrator IDs.
   *
   * @public
   */
  VpnConcentratorIds?: string[] | undefined;

  /**
   * One or more filters to limit the results.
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
export interface DescribeVpnConcentratorsResult {
  /**
   * Information about the VPN concentrators.
   *
   * @public
   */
  VpnConcentrators?: VpnConcentrator[] | undefined;

  /**
   * The token to use to retrieve the next page of results. This value is `null` when there are no more results to return.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Contains the parameters for DescribeVpnConnections.
 *
 * @public
 */
export interface DescribeVpnConnectionsRequest {
  /**
   * One or more filters.
   *
   * - `customer-gateway-configuration` - The configuration information for the customer gateway.
   * - `customer-gateway-id` - The ID of a customer gateway associated with the VPN connection.
   * - `state` - The state of the VPN connection (`pending` | `available` | `deleting` | `deleted`).
   * - `option.static-routes-only` - Indicates whether the connection has static routes only. Used for devices that do not support Border
   *   Gateway Protocol (BGP).
   * - `route.destination-cidr-block` - The destination CIDR block. This corresponds to the subnet used in a customer data center.
   * - `bgp-asn` - The BGP Autonomous System Number (ASN) associated with a BGP device.
   * - `tag`:&lt;key&gt; - The key/value combination of a tag assigned to the resource. Use the tag key in the filter name and the tag value
   *   as the filter value. For example, to find all resources that have a tag with the key `Owner` and the value `TeamA`, specify
   *   `tag:Owner` for the filter name and `TeamA` for the filter value.
   * - `tag-key` - The key of a tag assigned to the resource. Use this filter to find all resources assigned a tag with a specific key,
   *   regardless of the tag value.
   * - `type` - The type of VPN connection. Currently the only supported type is `ipsec.1`.
   * - `vpn-connection-id` - The ID of the VPN connection.
   * - `vpn-gateway-id` - The ID of a virtual private gateway associated with the VPN connection.
   * - `transit-gateway-id` - The ID of a transit gateway associated with the VPN connection.
   *
   * @public
   */
  Filters?: Filter[] | undefined;

  /**
   * One or more VPN connection IDs.
   *
   * Default: Describes your VPN connections.
   *
   * @public
   */
  VpnConnectionIds?: string[] | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * Contains the output of DescribeVpnConnections.
 *
 * @public
 */
export interface DescribeVpnConnectionsResult {
  /**
   * Information about one or more VPN connections.
   *
   * @public
   */
  VpnConnections?: VpnConnection[] | undefined;
}

/**
 * Contains the parameters for DescribeVpnGateways.
 *
 * @public
 */
export interface DescribeVpnGatewaysRequest {
  /**
   * One or more filters.
   *
   * - `amazon-side-asn` - The Autonomous System Number (ASN) for the Amazon side of the gateway.
   * - `attachment.state` - The current state of the attachment between the gateway and the VPC (`attaching` | `attached` | `detaching` |
   *   `detached`).
   * - `attachment.vpc-id` - The ID of an attached VPC.
   * - `availability-zone` - The Availability Zone for the virtual private gateway (if applicable).
   * - `state` - The state of the virtual private gateway (`pending` | `available` | `deleting` | `deleted`).
   * - `tag`:&lt;key&gt; - The key/value combination of a tag assigned to the resource. Use the tag key in the filter name and the tag value
   *   as the filter value. For example, to find all resources that have a tag with the key `Owner` and the value `TeamA`, specify
   *   `tag:Owner` for the filter name and `TeamA` for the filter value.
   * - `tag-key` - The key of a tag assigned to the resource. Use this filter to find all resources assigned a tag with a specific key,
   *   regardless of the tag value.
   * - `type` - The type of virtual private gateway. Currently the only supported type is `ipsec.1`.
   * - `vpn-gateway-id` - The ID of the virtual private gateway.
   *
   * @public
   */
  Filters?: Filter[] | undefined;

  /**
   * One or more virtual private gateway IDs.
   *
   * Default: Describes all your virtual private gateways.
   *
   * @public
   */
  VpnGatewayIds?: string[] | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * Contains the output of DescribeVpnGateways.
 *
 * @public
 */
export interface DescribeVpnGatewaysResult {
  /**
   * Information about one or more virtual private gateways.
   *
   * @public
   */
  VpnGateways?: VpnGateway[] | undefined;
}

/**
 * @public
 */
export interface DetachClassicLinkVpcRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the instance to unlink from the VPC.
   *
   * @public
   */
  InstanceId: string | undefined;

  /**
   * The ID of the VPC to which the instance is linked.
   *
   * @public
   */
  VpcId: string | undefined;
}

/**
 * @public
 */
export interface DetachClassicLinkVpcResult {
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
export interface DetachImageWatermarkRequest {
  /**
   * The ID of the AMI.
   *
   * @public
   */
  ImageId: string | undefined;

  /**
   * The watermark key to remove, in `accountId:watermarkName` format (for example, `123456789012:approvedAmi`).
   *
   * @public
   */
  WatermarkKey: string | undefined;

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
export interface DetachImageWatermarkResult {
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
export interface DetachInternetGatewayRequest {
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

  /**
   * The ID of the VPC.
   *
   * @public
   */
  VpcId: string | undefined;
}

/**
 * Contains the parameters for DetachNetworkInterface.
 *
 * @public
 */
export interface DetachNetworkInterfaceRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the attachment.
   *
   * @public
   */
  AttachmentId: string | undefined;

  /**
   * Specifies whether to force a detachment.
   *
   * > **Note:**
   * >
   * > - Use the `Force` parameter only as a last resort to detach a network interface from a failed instance.
   * > - If you use the `Force` parameter to detach a network interface, you might not be able to attach a different network interface to
   * >   the same index on the instance without first stopping and starting the instance.
   * > - If you force the detachment of a network interface, the [instance
   * >   metadata](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-metadata.html) might not get updated. This means that
   * >   the attributes associated with the detached network interface might still be visible. The instance metadata will get updated when
   * >   you stop and start the instance.
   *
   * @public
   */
  Force?: boolean | undefined;
}

/**
 * @public
 */
export interface DetachVerifiedAccessTrustProviderRequest {
  /**
   * The ID of the Verified Access instance.
   *
   * @public
   */
  VerifiedAccessInstanceId: string | undefined;

  /**
   * The ID of the Verified Access trust provider.
   *
   * @public
   */
  VerifiedAccessTrustProviderId: string | undefined;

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
export interface DetachVerifiedAccessTrustProviderResult {
  /**
   * Details about the Verified Access trust provider.
   *
   * @public
   */
  VerifiedAccessTrustProvider?: VerifiedAccessTrustProvider | undefined;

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
export interface DetachVolumeRequest {
  /**
   * The device name.
   *
   * @public
   */
  Device?: string | undefined;

  /**
   * Forces detachment if the previous detachment attempt did not occur cleanly (for example, logging into an instance, unmounting the
   * volume, and detaching normally). This option can lead to data loss or a corrupted file system. Use this option only as a last resort to
   * detach a volume from a failed instance. The instance won't have an opportunity to flush file system caches or file system metadata. If
   * you use this option, you must perform file system check and repair procedures.
   *
   * @public
   */
  Force?: boolean | undefined;

  /**
   * The ID of the instance. If you are detaching a Multi-Attach enabled volume, you must specify an instance ID.
   *
   * @public
   */
  InstanceId?: string | undefined;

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
 * Contains the parameters for DetachVpnGateway.
 *
 * @public
 */
export interface DetachVpnGatewayRequest {
  /**
   * The ID of the VPC.
   *
   * @public
   */
  VpcId: string | undefined;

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
export interface DisableAddressTransferRequest {
  /**
   * The allocation ID of an Elastic IP address.
   *
   * @public
   */
  AllocationId: string | undefined;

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
export interface DisableAddressTransferResult {
  /**
   * An Elastic IP address transfer.
   *
   * @public
   */
  AddressTransfer?: AddressTransfer | undefined;
}

/**
 * @public
 */
export interface DisableAllowedImagesSettingsRequest {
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
export interface DisableAllowedImagesSettingsResult {
  /**
   * Returns `disabled` if the request succeeds; otherwise, it returns an error.
   *
   * @public
   */
  AllowedImagesSettingsState?: AllowedImagesSettingsDisabledState | undefined;
}

/**
 * @public
 */
export interface DisableApplicationStatusCheckSuppressionRequest {
  /**
   * The IDs of the instances for which to disable application status check suppression.
   *
   * @public
   */
  InstanceIds?: string[] | undefined;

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
 * Describes a successful application status check suppression.
 *
 * @public
 */
export interface SuccessfulSuppressionResponseObject {
  /**
   * The ID of the instance.
   *
   * @public
   */
  InstanceId?: string | undefined;

  /**
   * The date and time when suppression started.
   *
   * @public
   */
  SuppressAt?: Date | undefined;

  /**
   * The date and time when suppression ends and health checks resume.
   *
   * @public
   */
  ResumeAt?: Date | undefined;
}

/**
 * Describes an unsuccessful application status check suppression.
 *
 * @public
 */
export interface UnsuccessfulSuppressionResponseObject {
  /**
   * The ID of the instance.
   *
   * @public
   */
  InstanceId?: string | undefined;

  /**
   * The date and time when suppression was attempted.
   *
   * @public
   */
  SuppressAt?: Date | undefined;

  /**
   * The date and time when health checks would have resumed.
   *
   * @public
   */
  ResumeAt?: Date | undefined;

  /**
   * The reason the suppression failed.
   *
   * @public
   */
  Reason?: string | undefined;
}

/**
 * @public
 */
export interface DisableApplicationStatusCheckSuppressionResult {
  /**
   * The instances for which suppression was successfully disabled.
   *
   * @public
   */
  SuccessfulResults?: SuccessfulSuppressionResponseObject[] | undefined;

  /**
   * The instances for which suppression failed to be disabled.
   *
   * @public
   */
  UnsuccessfulResults?: UnsuccessfulSuppressionResponseObject[] | undefined;
}

/**
 * @public
 */
export interface DisableAwsNetworkPerformanceMetricSubscriptionRequest {
  /**
   * The source Region or Availability Zone that the metric subscription is disabled for. For example, `us-east-1`.
   *
   * @public
   */
  Source?: string | undefined;

  /**
   * The target Region or Availability Zone that the metric subscription is disabled for. For example, `eu-north-1`.
   *
   * @public
   */
  Destination?: string | undefined;

  /**
   * The metric used for the disabled subscription.
   *
   * @public
   */
  Metric?: MetricType | undefined;

  /**
   * The statistic used for the disabled subscription.
   *
   * @public
   */
  Statistic?: StatisticType | undefined;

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
export interface DisableAwsNetworkPerformanceMetricSubscriptionResult {
  /**
   * Indicates whether the unsubscribe action was successful.
   *
   * @public
   */
  Output?: boolean | undefined;
}

/**
 * @public
 */
export interface DisableAwsOrganizationsFeatureRequest {
  /**
   * The feature to disable, for example `image-organization-path-stamping`.
   *
   * @public
   */
  Feature: AwsOrganizationsFeature | undefined;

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
export interface DisableAwsOrganizationsFeatureResult {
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
export interface DisableAwsOrganizationsManagementRequest {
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
export interface DisableAwsOrganizationsManagementResult {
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
export interface DisableCapacityManagerRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   *
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface DisableCapacityManagerResult {
  /**
   * The current status of Capacity Manager after the disable operation.
   *
   * @public
   */
  CapacityManagerStatus?: CapacityManagerStatus | undefined;

  /**
   * Indicates whether Organizations access is enabled. This will be `false` after disabling Capacity Manager.
   *
   * @public
   */
  OrganizationsAccess?: boolean | undefined;
}

/**
 * @public
 */
export interface DisableEbsEncryptionByDefaultRequest {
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
export interface DisableEbsEncryptionByDefaultResult {
  /**
   * The updated status of encryption by default.
   *
   * @public
   */
  EbsEncryptionByDefault?: boolean | undefined;
}

/**
 * @public
 */
export interface DisableFastLaunchRequest {
  /**
   * Specify the ID of the image for which to disable Windows fast launch.
   *
   * @public
   */
  ImageId: string | undefined;

  /**
   * Forces the image settings to turn off Windows fast launch for your Windows AMI. This parameter overrides any errors that are
   * encountered while cleaning up resources in your account.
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
 * @public
 */
export interface DisableFastLaunchResult {
  /**
   * The ID of the image for which Windows fast launch was disabled.
   *
   * @public
   */
  ImageId?: string | undefined;

  /**
   * The pre-provisioning resource type that must be cleaned after turning off Windows fast launch for the Windows AMI. Supported values
   * include: `snapshot`.
   *
   * @public
   */
  ResourceType?: FastLaunchResourceType | undefined;

  /**
   * Parameters that were used for Windows fast launch for the Windows AMI before Windows fast launch was disabled. This informs the
   * clean-up process.
   *
   * @public
   */
  SnapshotConfiguration?: FastLaunchSnapshotConfigurationResponse | undefined;

  /**
   * The launch template that was used to launch Windows instances from pre-provisioned snapshots.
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
   * The owner of the Windows AMI for which Windows fast launch was disabled.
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
   * The reason that the state changed for Windows fast launch for the Windows AMI.
   *
   * @public
   */
  StateTransitionReason?: string | undefined;

  /**
   * The time that the state changed for Windows fast launch for the Windows AMI.
   *
   * @public
   */
  StateTransitionTime?: Date | undefined;
}

/**
 * @public
 */
export interface DisableFastSnapshotRestoresRequest {
  /**
   * One or more Availability Zones. For example, `us-east-2a`.
   *
   * Either `AvailabilityZone` or `AvailabilityZoneId` must be specified in the request, but not both.
   *
   * @public
   */
  AvailabilityZones?: string[] | undefined;

  /**
   * One or more Availability Zone IDs. For example, `use2-az1`.
   *
   * Either `AvailabilityZone` or `AvailabilityZoneId` must be specified in the request, but not both.
   *
   * @public
   */
  AvailabilityZoneIds?: string[] | undefined;

  /**
   * The IDs of one or more snapshots. For example, `snap-1234567890abcdef0`.
   *
   * @public
   */
  SourceSnapshotIds: string[] | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * Describes fast snapshot restores that were successfully disabled.
 *
 * @public
 */
export interface DisableFastSnapshotRestoreSuccessItem {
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
   * The state of fast snapshot restores for the snapshot.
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
 * Describes an error that occurred when disabling fast snapshot restores.
 *
 * @public
 */
export interface DisableFastSnapshotRestoreStateError {
  /**
   * The error code.
   *
   * @public
   */
  Code?: string | undefined;

  /**
   * The error message.
   *
   * @public
   */
  Message?: string | undefined;
}

/**
 * Contains information about an error that occurred when disabling fast snapshot restores.
 *
 * @public
 */
export interface DisableFastSnapshotRestoreStateErrorItem {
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
   * The error.
   *
   * @public
   */
  Error?: DisableFastSnapshotRestoreStateError | undefined;
}

/**
 * Contains information about the errors that occurred when disabling fast snapshot restores.
 *
 * @public
 */
export interface DisableFastSnapshotRestoreErrorItem {
  /**
   * The ID of the snapshot.
   *
   * @public
   */
  SnapshotId?: string | undefined;

  /**
   * The errors.
   *
   * @public
   */
  FastSnapshotRestoreStateErrors?: DisableFastSnapshotRestoreStateErrorItem[] | undefined;
}

/**
 * @public
 */
export interface DisableFastSnapshotRestoresResult {
  /**
   * Information about the snapshots for which fast snapshot restores were successfully disabled.
   *
   * @public
   */
  Successful?: DisableFastSnapshotRestoreSuccessItem[] | undefined;

  /**
   * Information about the snapshots for which fast snapshot restores could not be disabled.
   *
   * @public
   */
  Unsuccessful?: DisableFastSnapshotRestoreErrorItem[] | undefined;
}

/**
 * @public
 */
export interface DisableImageRequest {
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
export interface DisableImageResult {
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
export interface DisableImageBlockPublicAccessRequest {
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
export interface DisableImageBlockPublicAccessResult {
  /**
   * Returns `unblocked` if the request succeeds; otherwise, it returns an error.
   *
   * @public
   */
  ImageBlockPublicAccessState?: ImageBlockPublicAccessDisabledState | undefined;
}

/**
 * @public
 */
export interface DisableImageDeprecationRequest {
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
export interface DisableImageDeprecationResult {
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
export interface DisableImageDeregistrationProtectionRequest {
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
export interface DisableImageDeregistrationProtectionResult {
  /**
   * Returns `true` if the request succeeds; otherwise, it returns an error.
   *
   * @public
   */
  Return?: string | undefined;
}

/**
 * @public
 */
export interface DisableInstanceSqlHaStandbyDetectionsRequest {
  /**
   * The IDs of the instances to disable from SQL Server High Availability standby detection monitoring.
   *
   * @public
   */
  InstanceIds: string[] | undefined;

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
export interface DisableInstanceSqlHaStandbyDetectionsResult {
  /**
   * Information about the instances that were disabled from SQL Server High Availability standby detection monitoring.
   *
   * @public
   */
  Instances?: RegisteredInstance[] | undefined;
}

/**
 * @public
 */
export interface DisableIpamOrganizationAdminAccountRequest {
  /**
   * A check for whether you have the required permissions for the action without actually making the request and provides an error
   * response. If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The Organizations member account ID that you want to disable as IPAM account.
   *
   * @public
   */
  DelegatedAdminAccountId: string | undefined;
}

/**
 * @public
 */
export interface DisableIpamOrganizationAdminAccountResult {
  /**
   * The result of disabling the IPAM account.
   *
   * @public
   */
  Success?: boolean | undefined;
}

/**
 * @public
 */
export interface DisableIpamPolicyRequest {
  /**
   * A check for whether you have the required permissions for the action without actually making the request and provides an error
   * response. If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the IPAM policy to disable.
   *
   * @public
   */
  IpamPolicyId: string | undefined;

  /**
   * The ID of the Amazon Web Services Organizations target for which to disable the IPAM policy. This parameter is required only when IPAM
   * is integrated with Amazon Web Services Organizations. When IPAM is not integrated with Amazon Web Services Organizations, omit this
   * parameter and the policy will be disabled for the current account.
   *
   * A target can be an individual Amazon Web Services account or an entity within an Amazon Web Services Organization to which an IPAM
   * policy can be applied.
   *
   * @public
   */
  OrganizationTargetId?: string | undefined;
}

/**
 * @public
 */
export interface DisableIpamPolicyResult {
  /**
   * Returns true if the IPAM policy was successfully disabled.
   *
   * @public
   */
  Return?: boolean | undefined;
}

/**
 * @public
 */
export interface DisableRouteServerPropagationRequest {
  /**
   * The ID of the route server for which to disable propagation.
   *
   * @public
   */
  RouteServerId: string | undefined;

  /**
   * The ID of the route table for which to disable route server propagation.
   *
   * @public
   */
  RouteTableId: string | undefined;

  /**
   * A check for whether you have the required permissions for the action without actually making the request and provides an error
   * response. If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * Describes the route propagation configuration between a route server and a route table.
 *
 * When enabled, route server propagation installs the routes in the FIB on the route table you've specified. Route server supports IPv4
 * and IPv6 route propagation.
 *
 * @public
 */
export interface RouteServerPropagation {
  /**
   * The ID of the route server configured for route propagation.
   *
   * @public
   */
  RouteServerId?: string | undefined;

  /**
   * The ID of the route table configured for route server propagation.
   *
   * @public
   */
  RouteTableId?: string | undefined;

  /**
   * The current state of route propagation.
   *
   * @public
   */
  State?: RouteServerPropagationState | undefined;
}

/**
 * @public
 */
export interface DisableRouteServerPropagationResult {
  /**
   * Information about the disabled route server propagation.
   *
   * @public
   */
  RouteServerPropagation?: RouteServerPropagation | undefined;
}

/**
 * @public
 */
export interface DisableSerialConsoleAccessRequest {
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
export interface DisableSerialConsoleAccessResult {
  /**
   * If `true`, access to the EC2 serial console of all instances is enabled for your account. If `false`, access to the EC2 serial console
   * of all instances is disabled for your account.
   *
   * @public
   */
  SerialConsoleAccessEnabled?: boolean | undefined;
}

/**
 * @public
 */
export interface DisableSnapshotBlockPublicAccessRequest {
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
export interface DisableSnapshotBlockPublicAccessResult {
  /**
   * Returns `unblocked` if the request succeeds.
   *
   * @public
   */
  State?: SnapshotBlockPublicAccessState | undefined;
}

/**
 * @public
 */
export interface DisableTransitGatewayRouteTablePropagationRequest {
  /**
   * The ID of the propagation route table.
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
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the route table announcement.
   *
   * @public
   */
  TransitGatewayRouteTableAnnouncementId?: string | undefined;
}

/**
 * Describes route propagation.
 *
 * @public
 */
export interface TransitGatewayPropagation {
  /**
   * The ID of the attachment.
   *
   * @public
   */
  TransitGatewayAttachmentId?: string | undefined;

  /**
   * The ID of the resource.
   *
   * @public
   */
  ResourceId?: string | undefined;

  /**
   * The resource type. Note that the `tgw-peering` resource type has been deprecated.
   *
   * @public
   */
  ResourceType?: TransitGatewayAttachmentResourceType | undefined;

  /**
   * The ID of the transit gateway route table.
   *
   * @public
   */
  TransitGatewayRouteTableId?: string | undefined;

  /**
   * The state.
   *
   * @public
   */
  State?: TransitGatewayPropagationState | undefined;

  /**
   * The ID of the transit gateway route table announcement.
   *
   * @public
   */
  TransitGatewayRouteTableAnnouncementId?: string | undefined;
}

/**
 * @public
 */
export interface DisableTransitGatewayRouteTablePropagationResult {
  /**
   * Information about route propagation.
   *
   * @public
   */
  Propagation?: TransitGatewayPropagation | undefined;
}

/**
 * Contains the parameters for DisableVgwRoutePropagation.
 *
 * @public
 */
export interface DisableVgwRoutePropagationRequest {
  /**
   * The ID of the virtual private gateway.
   *
   * @public
   */
  GatewayId: string | undefined;

  /**
   * The ID of the route table.
   *
   * @public
   */
  RouteTableId: string | undefined;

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
export interface DisableVpcClassicLinkRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the VPC.
   *
   * @public
   */
  VpcId: string | undefined;
}

/**
 * @public
 */
export interface DisableVpcClassicLinkResult {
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
export interface DisableVpcClassicLinkDnsSupportRequest {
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
export interface DisableVpcClassicLinkDnsSupportResult {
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
export interface DisassociateAddressRequest {
  /**
   * The association ID. This parameter is required.
   *
   * @public
   */
  AssociationId?: string | undefined;

  /**
   * Deprecated.
   *
   * @public
   */
  PublicIp?: string | undefined;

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
export interface DisassociateApplicationStatusCheckRequest {
  /**
   * The ID of the application status check to disassociate.
   *
   * @public
   */
  ApplicationStatusCheckId: string | undefined;

  /**
   * The [tags](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_Tags.html) to disassociate from the application status check.
   * Specify the same key-value pairs that were used during association.
   *
   * @public
   */
  TargetTagAssociations?: CustomTagKeyValueRequestPair[] | undefined;

  /**
   * The IDs of the instances to disassociate from the application status check.
   *
   * @public
   */
  InstanceIds?: string[] | undefined;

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
export interface DisassociateApplicationStatusCheckResult {
  /**
   * The associations that were successfully removed.
   *
   * @public
   */
  SuccessfulResults?: SuccessfulAssociationResponseObject[] | undefined;

  /**
   * The associations that failed to be removed.
   *
   * @public
   */
  UnsuccessfulResults?: UnsuccessfulAssociationResponseObject[] | undefined;
}

/**
 * @public
 */
export interface DisassociateCapacityReservationBillingOwnerRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the Capacity Reservation.
   *
   * @public
   */
  CapacityReservationId: string | undefined;

  /**
   * The ID of the consumer account to which the request was sent.
   *
   * @public
   */
  UnusedReservationBillingOwnerId: string | undefined;
}

/**
 * @public
 */
export interface DisassociateCapacityReservationBillingOwnerResult {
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
export interface DisassociateClientVpnTargetNetworkRequest {
  /**
   * The ID of the Client VPN endpoint from which to disassociate the target network.
   *
   * @public
   */
  ClientVpnEndpointId: string | undefined;

  /**
   * The ID of the target network association.
   *
   * @public
   */
  AssociationId: string | undefined;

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
export interface DisassociateClientVpnTargetNetworkResult {
  /**
   * The ID of the target network association.
   *
   * @public
   */
  AssociationId?: string | undefined;

  /**
   * The current state of the target network association.
   *
   * @public
   */
  Status?: AssociationStatus | undefined;
}

/**
 * @public
 */
export interface DisassociateEnclaveCertificateIamRoleRequest {
  /**
   * The ARN of the ACM certificate from which to disassociate the IAM role.
   *
   * @public
   */
  CertificateArn: string | undefined;

  /**
   * The ARN of the IAM role to disassociate.
   *
   * @public
   */
  RoleArn: string | undefined;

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
export interface DisassociateEnclaveCertificateIamRoleResult {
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
export interface DisassociateIamInstanceProfileRequest {
  /**
   * The ID of the IAM instance profile association.
   *
   * @public
   */
  AssociationId: string | undefined;
}

/**
 * @public
 */
export interface DisassociateIamInstanceProfileResult {
  /**
   * Information about the IAM instance profile association.
   *
   * @public
   */
  IamInstanceProfileAssociation?: IamInstanceProfileAssociation | undefined;
}

/**
 * The targets to disassociate from the specified event window.
 *
 * @public
 */
export interface InstanceEventWindowDisassociationRequest {
  /**
   * The IDs of the instances to disassociate from the event window.
   *
   * @public
   */
  InstanceIds?: string[] | undefined;

  /**
   * The instance tags to disassociate from the event window. Any instances associated with the tags will be disassociated from the event
   * window.
   *
   * @public
   */
  InstanceTags?: Tag[] | undefined;

  /**
   * The IDs of the Dedicated Hosts to disassociate from the event window.
   *
   * @public
   */
  DedicatedHostIds?: string[] | undefined;
}

/**
 * @public
 */
export interface DisassociateInstanceEventWindowRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the event window.
   *
   * @public
   */
  InstanceEventWindowId: string | undefined;

  /**
   * One or more targets to disassociate from the specified event window.
   *
   * @public
   */
  AssociationTarget: InstanceEventWindowDisassociationRequest | undefined;
}

/**
 * @public
 */
export interface DisassociateInstanceEventWindowResult {
  /**
   * Information about the event window.
   *
   * @public
   */
  InstanceEventWindow?: InstanceEventWindow | undefined;
}

/**
 * @public
 */
export interface DisassociateIpamByoasnRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * A public 2-byte or 4-byte ASN.
   *
   * @public
   */
  Asn: string | undefined;

  /**
   * A BYOIP CIDR.
   *
   * @public
   */
  Cidr: string | undefined;
}

/**
 * @public
 */
export interface DisassociateIpamByoasnResult {
  /**
   * An ASN and BYOIP CIDR association.
   *
   * @public
   */
  AsnAssociation?: AsnAssociation | undefined;
}

/**
 * @public
 */
export interface DisassociateIpamResourceDiscoveryRequest {
  /**
   * A check for whether you have the required permissions for the action without actually making the request and provides an error
   * response. If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * A resource discovery association ID.
   *
   * @public
   */
  IpamResourceDiscoveryAssociationId: string | undefined;
}

/**
 * @public
 */
export interface DisassociateIpamResourceDiscoveryResult {
  /**
   * A resource discovery association.
   *
   * @public
   */
  IpamResourceDiscoveryAssociation?: IpamResourceDiscoveryAssociation | undefined;
}

/**
 * @public
 */
export interface DisassociateKmsKeyIdRequest {
  /**
   * The ID of the Amazon EBS snapshot.
   *
   * @public
   */
  SnapshotId?: string | undefined;

  /**
   * The ID, alias, or ARN of the associated KMS key to remove from the snapshot.
   *
   * @public
   */
  KmsKeyId: string | undefined;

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
export interface DisassociateKmsKeyIdResult {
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
export interface DisassociateNatGatewayAddressRequest {
  /**
   * The ID of the NAT gateway.
   *
   * @public
   */
  NatGatewayId: string | undefined;

  /**
   * The association IDs of EIPs that have been associated with the NAT gateway.
   *
   * @public
   */
  AssociationIds: string[] | undefined;

  /**
   * The maximum amount of time to wait (in seconds) before forcibly releasing the IP addresses if connections are still in progress.
   * Default value is 350 seconds.
   *
   * @public
   */
  MaxDrainDurationSeconds?: number | undefined;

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
export interface DisassociateNatGatewayAddressResult {
  /**
   * The ID of the NAT gateway.
   *
   * @public
   */
  NatGatewayId?: string | undefined;

  /**
   * Information about the NAT gateway IP addresses.
   *
   * @public
   */
  NatGatewayAddresses?: NatGatewayAddress[] | undefined;
}

/**
 * @public
 */
export interface DisassociateNetworkingFlexCostAllocationPolicyRequest {
  /**
   * The IDs of the policy associations to remove. You can specify up to 100 association IDs. This parameter is required.
   *
   * @public
   */
  FcaPolicyAssociationIds: string[] | undefined;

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
export interface DisassociateNetworkingFlexCostAllocationPolicyResult {
  /**
   * The IDs of the policy associations that were removed.
   *
   * @public
   */
  FcaPolicyDisassociations?: string[] | undefined;

  /**
   * Information about the policy associations that could not be removed.
   *
   * @public
   */
  FcaPolicyDisassociationFailures?: FlexCostAllocationOperationFailure[] | undefined;
}

/**
 * @public
 */
export interface DisassociateRouteServerRequest {
  /**
   * The ID of the route server to disassociate.
   *
   * @public
   */
  RouteServerId: string | undefined;

  /**
   * The ID of the VPC to disassociate from the route server.
   *
   * @public
   */
  VpcId: string | undefined;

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
export interface DisassociateRouteServerResult {
  /**
   * Information about the disassociated route server.
   *
   * @public
   */
  RouteServerAssociation?: RouteServerAssociation | undefined;
}

/**
 * @public
 */
export interface DisassociateRouteTableRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The association ID representing the current association between the route table and subnet or gateway.
   *
   * @public
   */
  AssociationId: string | undefined;
}

/**
 * @public
 */
export interface DisassociateSecurityGroupVpcRequest {
  /**
   * A security group ID.
   *
   * @public
   */
  GroupId: string | undefined;

  /**
   * A VPC ID.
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
export interface DisassociateSecurityGroupVpcResult {
  /**
   * The state of the disassociation.
   *
   * @public
   */
  State?: SecurityGroupVpcAssociationState | undefined;
}

/**
 * @public
 */
export interface DisassociateSubnetCidrBlockRequest {
  /**
   * The association ID for the CIDR block.
   *
   * @public
   */
  AssociationId: string | undefined;
}

/**
 * @public
 */
export interface DisassociateSubnetCidrBlockResult {
  /**
   * Information about the IPv6 CIDR block association.
   *
   * @public
   */
  Ipv6CidrBlockAssociation?: SubnetIpv6CidrBlockAssociation | undefined;

  /**
   * The ID of the subnet.
   *
   * @public
   */
  SubnetId?: string | undefined;
}

/**
 * @public
 */
export interface DisassociateTransitGatewayMulticastDomainRequest {
  /**
   * The ID of the transit gateway multicast domain.
   *
   * @public
   */
  TransitGatewayMulticastDomainId: string | undefined;

  /**
   * The ID of the attachment.
   *
   * @public
   */
  TransitGatewayAttachmentId: string | undefined;

  /**
   * The IDs of the subnets;
   *
   * @public
   */
  SubnetIds: string[] | undefined;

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
export interface DisassociateTransitGatewayMulticastDomainResult {
  /**
   * Information about the association.
   *
   * @public
   */
  Associations?: TransitGatewayMulticastDomainAssociations | undefined;
}

/**
 * @public
 */
export interface DisassociateTransitGatewayPolicyTableRequest {
  /**
   * The ID of the disassociated policy table.
   *
   * @public
   */
  TransitGatewayPolicyTableId: string | undefined;

  /**
   * The ID of the transit gateway attachment to disassociate from the policy table.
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
export interface DisassociateTransitGatewayPolicyTableResult {
  /**
   * Returns details about the transit gateway policy table disassociation.
   *
   * @public
   */
  Association?: TransitGatewayPolicyTableAssociation | undefined;
}

/**
 * @public
 */
export interface DisassociateTransitGatewayRouteTableRequest {
  /**
   * The ID of the transit gateway route table.
   *
   * @public
   */
  TransitGatewayRouteTableId: string | undefined;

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
export interface DisassociateTransitGatewayRouteTableResult {
  /**
   * Information about the association.
   *
   * @public
   */
  Association?: TransitGatewayAssociation | undefined;
}

/**
 * @public
 */
export interface DisassociateTrunkInterfaceRequest {
  /**
   * The ID of the association
   *
   * @public
   */
  AssociationId: string | undefined;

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
export interface DisassociateTrunkInterfaceResult {
  /**
   * Is `true` if the request succeeds and an error otherwise.
   *
   * @public
   */
  Return?: boolean | undefined;

  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. For more information, see [Ensuring
   * idempotency](https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html).
   *
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface DisassociateVpcCidrBlockRequest {
  /**
   * The association ID for the CIDR block.
   *
   * @public
   */
  AssociationId: string | undefined;
}

/**
 * @public
 */
export interface DisassociateVpcCidrBlockResult {
  /**
   * Information about the IPv6 CIDR block association.
   *
   * @public
   */
  Ipv6CidrBlockAssociation?: VpcIpv6CidrBlockAssociation | undefined;

  /**
   * Information about the IPv4 CIDR block association.
   *
   * @public
   */
  CidrBlockAssociation?: VpcCidrBlockAssociation | undefined;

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
export interface EnableAddressTransferRequest {
  /**
   * The allocation ID of an Elastic IP address.
   *
   * @public
   */
  AllocationId: string | undefined;

  /**
   * The ID of the account that you want to transfer the Elastic IP address to.
   *
   * @public
   */
  TransferAccountId: string | undefined;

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
export interface EnableAddressTransferResult {
  /**
   * An Elastic IP address transfer.
   *
   * @public
   */
  AddressTransfer?: AddressTransfer | undefined;
}

/**
 * @public
 */
export interface EnableAllowedImagesSettingsRequest {
  /**
   * Specify `enabled` to apply the image criteria specified by the Allowed AMIs settings. Specify `audit-mode` so that you can check which
   * AMIs will be allowed or not allowed by the image criteria.
   *
   * @public
   */
  AllowedImagesSettingsState: AllowedImagesSettingsEnabledState | undefined;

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
export interface EnableAllowedImagesSettingsResult {
  /**
   * Returns `enabled` or `audit-mode` if the request succeeds; otherwise, it returns an error.
   *
   * @public
   */
  AllowedImagesSettingsState?: AllowedImagesSettingsEnabledState | undefined;
}

/**
 * @public
 */
export interface EnableApplicationStatusCheckSuppressionRequest {
  /**
   * The IDs of the instances for which to suppress application status checks.
   *
   * @public
   */
  InstanceIds?: string[] | undefined;

  /**
   * The duration, in seconds, for which to suppress application status checks. If omitted, the application status check is suppressed
   * indefinitely until you call `DisableApplicationStatusCheckSuppression`.
   *
   * @public
   */
  DurationSeconds?: number | undefined;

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
export interface EnableApplicationStatusCheckSuppressionResult {
  /**
   * The instances for which suppression was successfully enabled.
   *
   * @public
   */
  SuccessfulResults?: SuccessfulSuppressionResponseObject[] | undefined;

  /**
   * The instances for which suppression failed to be enabled.
   *
   * @public
   */
  UnsuccessfulResults?: UnsuccessfulSuppressionResponseObject[] | undefined;
}

/**
 * @public
 */
export interface EnableAwsNetworkPerformanceMetricSubscriptionRequest {
  /**
   * The source Region (like `us-east-1`) or Availability Zone ID (like `use1-az1`) that the metric subscription is enabled for. If you use
   * Availability Zone IDs, the Source and Destination Availability Zones must be in the same Region.
   *
   * @public
   */
  Source?: string | undefined;

  /**
   * The target Region (like `us-east-2`) or Availability Zone ID (like `use2-az2`) that the metric subscription is enabled for. If you use
   * Availability Zone IDs, the Source and Destination Availability Zones must be in the same Region.
   *
   * @public
   */
  Destination?: string | undefined;

  /**
   * The metric used for the enabled subscription.
   *
   * @public
   */
  Metric?: MetricType | undefined;

  /**
   * The statistic used for the enabled subscription.
   *
   * @public
   */
  Statistic?: StatisticType | undefined;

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
export interface EnableAwsNetworkPerformanceMetricSubscriptionResult {
  /**
   * Indicates whether the subscribe action was successful.
   *
   * @public
   */
  Output?: boolean | undefined;
}

/**
 * @public
 */
export interface EnableAwsOrganizationsFeatureRequest {
  /**
   * The feature to enable, for example `image-organization-path-stamping`.
   *
   * @public
   */
  Feature: AwsOrganizationsFeature | undefined;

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
export interface EnableAwsOrganizationsFeatureResult {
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
export interface EnableAwsOrganizationsManagementRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The features to enable in the specified Amazon Web Services Region when you turn on the integration. Features that you pass here need
   * no further enablement in that Region. To enable a feature later in the same Region, use
   * [EnableAwsOrganizationsFeature](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_EnableAwsOrganizationsFeature.html).
   *
   * @public
   */
  Features?: AwsOrganizationsFeature[] | undefined;
}

/**
 * @public
 */
export interface EnableAwsOrganizationsManagementResult {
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
export interface EnableCapacityManagerRequest {
  /**
   * Specifies whether to enable cross-account access for Amazon Web Services Organizations. When enabled, Capacity Manager can aggregate
   * data from all accounts in your organization. Default is false.
   *
   * @public
   */
  OrganizationsAccess?: boolean | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   *
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface EnableCapacityManagerResult {
  /**
   * The current status of Capacity Manager after the enable operation.
   *
   * @public
   */
  CapacityManagerStatus?: CapacityManagerStatus | undefined;

  /**
   * Indicates whether Organizations access is enabled for cross-account data aggregation.
   *
   * @public
   */
  OrganizationsAccess?: boolean | undefined;
}

/**
 * @public
 */
export interface EnableEbsEncryptionByDefaultRequest {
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
export interface EnableEbsEncryptionByDefaultResult {
  /**
   * The updated status of encryption by default.
   *
   * @public
   */
  EbsEncryptionByDefault?: boolean | undefined;
}

/**
 * Request to create a launch template for a Windows fast launch enabled AMI.
 *
 * > **Note:** Note - You can specify either the `LaunchTemplateName` or the `LaunchTemplateId`, but not both.
 *
 * @public
 */
export interface FastLaunchLaunchTemplateSpecificationRequest {
  /**
   * Specify the ID of the launch template that the AMI should use for Windows fast launch.
   *
   * @public
   */
  LaunchTemplateId?: string | undefined;

  /**
   * Specify the name of the launch template that the AMI should use for Windows fast launch.
   *
   * @public
   */
  LaunchTemplateName?: string | undefined;

  /**
   * Specify the version of the launch template that the AMI should use for Windows fast launch.
   *
   * @public
   */
  Version: string | undefined;
}

/**
 * Configuration settings for creating and managing pre-provisioned snapshots for a Windows fast launch enabled AMI.
 *
 * @public
 */
export interface FastLaunchSnapshotConfigurationRequest {
  /**
   * The number of pre-provisioned snapshots to keep on hand for a Windows fast launch enabled AMI.
   *
   * @public
   */
  TargetResourceCount?: number | undefined;
}

/**
 * @public
 */
export interface EnableFastLaunchRequest {
  /**
   * Specify the ID of the image for which to enable Windows fast launch.
   *
   * @public
   */
  ImageId: string | undefined;

  /**
   * The type of resource to use for pre-provisioning the AMI for Windows fast launch. Supported values include: `snapshot`, which is the
   * default value.
   *
   * @public
   */
  ResourceType?: string | undefined;

  /**
   * Configuration settings for creating and managing the snapshots that are used for pre-provisioning the AMI for Windows fast launch. The
   * associated `ResourceType` must be `snapshot`.
   *
   * @public
   */
  SnapshotConfiguration?: FastLaunchSnapshotConfigurationRequest | undefined;

  /**
   * The launch template to use when launching Windows instances from pre-provisioned snapshots. Launch template parameters can include
   * either the name or ID of the launch template, but not both.
   *
   * @public
   */
  LaunchTemplate?: FastLaunchLaunchTemplateSpecificationRequest | undefined;

  /**
   * The maximum number of instances that Amazon EC2 can launch at the same time to create pre-provisioned snapshots for Windows fast
   * launch. Value must be `6` or greater.
   *
   * @public
   */
  MaxParallelLaunches?: number | undefined;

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
export interface EnableFastLaunchResult {
  /**
   * The image ID that identifies the AMI for which Windows fast launch was enabled.
   *
   * @public
   */
  ImageId?: string | undefined;

  /**
   * The type of resource that was defined for pre-provisioning the AMI for Windows fast launch.
   *
   * @public
   */
  ResourceType?: FastLaunchResourceType | undefined;

  /**
   * Settings to create and manage the pre-provisioned snapshots that Amazon EC2 uses for faster launches from the Windows AMI. This
   * property is returned when the associated `resourceType` is `snapshot`.
   *
   * @public
   */
  SnapshotConfiguration?: FastLaunchSnapshotConfigurationResponse | undefined;

  /**
   * The launch template that is used when launching Windows instances from pre-provisioned snapshots.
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
   * The owner ID for the AMI for which Windows fast launch was enabled.
   *
   * @public
   */
  OwnerId?: string | undefined;

  /**
   * The current state of Windows fast launch for the specified AMI.
   *
   * @public
   */
  State?: FastLaunchStateCode | undefined;

  /**
   * The reason that the state changed for Windows fast launch for the AMI.
   *
   * @public
   */
  StateTransitionReason?: string | undefined;

  /**
   * The time that the state changed for Windows fast launch for the AMI.
   *
   * @public
   */
  StateTransitionTime?: Date | undefined;
}

/**
 * @public
 */
export interface EnableFastSnapshotRestoresRequest {
  /**
   * One or more Availability Zones. For example, `us-east-2a`.
   *
   * Either `AvailabilityZone` or `AvailabilityZoneId` must be specified in the request, but not both.
   *
   * @public
   */
  AvailabilityZones?: string[] | undefined;

  /**
   * One or more Availability Zone IDs. For example, `use2-az1`.
   *
   * Either `AvailabilityZone` or `AvailabilityZoneId` must be specified in the request, but not both.
   *
   * @public
   */
  AvailabilityZoneIds?: string[] | undefined;

  /**
   * The IDs of one or more snapshots. For example, `snap-1234567890abcdef0`. You can specify a snapshot that was shared with you from
   * another Amazon Web Services account.
   *
   * @public
   */
  SourceSnapshotIds: string[] | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * Describes fast snapshot restores that were successfully enabled.
 *
 * @public
 */
export interface EnableFastSnapshotRestoreSuccessItem {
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
 * Describes an error that occurred when enabling fast snapshot restores.
 *
 * @public
 */
export interface EnableFastSnapshotRestoreStateError {
  /**
   * The error code.
   *
   * @public
   */
  Code?: string | undefined;

  /**
   * The error message.
   *
   * @public
   */
  Message?: string | undefined;
}

/**
 * Contains information about an error that occurred when enabling fast snapshot restores.
 *
 * @public
 */
export interface EnableFastSnapshotRestoreStateErrorItem {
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
   * The error.
   *
   * @public
   */
  Error?: EnableFastSnapshotRestoreStateError | undefined;
}

/**
 * Contains information about the errors that occurred when enabling fast snapshot restores.
 *
 * @public
 */
export interface EnableFastSnapshotRestoreErrorItem {
  /**
   * The ID of the snapshot.
   *
   * @public
   */
  SnapshotId?: string | undefined;

  /**
   * The errors.
   *
   * @public
   */
  FastSnapshotRestoreStateErrors?: EnableFastSnapshotRestoreStateErrorItem[] | undefined;
}

/**
 * @public
 */
export interface EnableFastSnapshotRestoresResult {
  /**
   * Information about the snapshots for which fast snapshot restores were successfully enabled.
   *
   * @public
   */
  Successful?: EnableFastSnapshotRestoreSuccessItem[] | undefined;

  /**
   * Information about the snapshots for which fast snapshot restores could not be enabled.
   *
   * @public
   */
  Unsuccessful?: EnableFastSnapshotRestoreErrorItem[] | undefined;
}

/**
 * @public
 */
export interface EnableImageRequest {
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
export interface EnableImageResult {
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
export interface EnableImageBlockPublicAccessRequest {
  /**
   * Specify `block-new-sharing` to enable block public access for AMIs at the account level in the specified Region. This will block any
   * attempt to publicly share your AMIs in the specified Region.
   *
   * @public
   */
  ImageBlockPublicAccessState: ImageBlockPublicAccessEnabledState | undefined;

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
export interface EnableImageBlockPublicAccessResult {
  /**
   * Returns `block-new-sharing` if the request succeeds; otherwise, it returns an error.
   *
   * @public
   */
  ImageBlockPublicAccessState?: ImageBlockPublicAccessEnabledState | undefined;
}

/**
 * @public
 */
export interface EnableImageDeprecationRequest {
  /**
   * The ID of the AMI.
   *
   * @public
   */
  ImageId: string | undefined;

  /**
   * The date and time to deprecate the AMI, in UTC, in the following format: *YYYY*-*MM*-*DD*T*HH*:*MM*:*SS*Z. If you specify a value for
   * seconds, Amazon EC2 rounds the seconds to the nearest minute.
   *
   * You can’t specify a date in the past. The upper limit for `DeprecateAt` is 10 years from now, except for public AMIs, where the upper
   * limit is 2 years from the creation date.
   *
   * @public
   */
  DeprecateAt: Date | undefined;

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
export interface EnableImageDeprecationResult {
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
export interface EnableImageDeregistrationProtectionRequest {
  /**
   * The ID of the AMI.
   *
   * @public
   */
  ImageId: string | undefined;

  /**
   * If `true`, enforces deregistration protection for 24 hours after deregistration protection is disabled.
   *
   * @public
   */
  WithCooldown?: boolean | undefined;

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
export interface EnableImageDeregistrationProtectionResult {
  /**
   * Returns `true` if the request succeeds; otherwise, it returns an error.
   *
   * @public
   */
  Return?: string | undefined;
}

/**
 * @public
 */
export interface EnableInstanceSqlHaStandbyDetectionsRequest {
  /**
   * The IDs of the instances to enable for SQL Server High Availability standby detection monitoring.
   *
   * @public
   */
  InstanceIds: string[] | undefined;

  /**
   * The ARN of the Secrets Manager secret containing the SQL Server access credentials. The specified secret must contain valid SQL Server
   * credentials for the specified instances. If not specified, deafult local user credentials will be used by the Amazon Web Services
   * Systems Manager agent. To enable instances with different credentials, you must make separate requests.
   *
   * @public
   */
  SqlServerCredentials?: string | undefined;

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
export interface EnableInstanceSqlHaStandbyDetectionsResult {
  /**
   * Information about the instances that were enabled for SQL Server High Availability standby detection monitoring.
   *
   * @public
   */
  Instances?: RegisteredInstance[] | undefined;
}

/**
 * @public
 */
export interface EnableIpamInternetRegistryAssociationRequest {
  /**
   * Checks whether you have the required permissions for the operation, without actually making the request, and provides an error
   * response. If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the IPAM internet registry association to enable.
   *
   * @public
   */
  IpamInternetRegistryAssociationId: string | undefined;

  /**
   * The RPKI version to use from the Parent Response XML.
   *
   * @public
   */
  RpkiVersion: string | undefined;

  /**
   * The RPKI service URI for the publication point from the Parent Response XML.
   *
   * @public
   */
  ServiceUri: string | undefined;

  /**
   * The child handle for the BPKI certificate hierarchy from the Parent Response XML.
   *
   * @public
   */
  ChildHandle: string | undefined;

  /**
   * The parent handle for the BPKI certificate hierarchy from the Parent Response XML.
   *
   * @public
   */
  ParentHandle: string | undefined;

  /**
   * The parent BPKI Trust Anchor certificate in PEM format from the Parent Response XML.
   *
   * @public
   */
  ParentBpkiTa: string | undefined;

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
export interface EnableIpamInternetRegistryAssociationResult {
  /**
   * Information about the enabled internet registry association.
   *
   * @public
   */
  IpamInternetRegistryAssociation?: IpamInternetRegistryAssociation | undefined;
}

/**
 * @public
 */
export interface EnableIpamOrganizationAdminAccountRequest {
  /**
   * A check for whether you have the required permissions for the action without actually making the request and provides an error
   * response. If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The Organizations member account ID that you want to enable as the IPAM account.
   *
   * @public
   */
  DelegatedAdminAccountId: string | undefined;
}

/**
 * @public
 */
export interface EnableIpamOrganizationAdminAccountResult {
  /**
   * The result of enabling the IPAM account.
   *
   * @public
   */
  Success?: boolean | undefined;
}

/**
 * @public
 */
export interface EnableIpamPolicyRequest {
  /**
   * A check for whether you have the required permissions for the action without actually making the request and provides an error
   * response. If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the IPAM policy to enable.
   *
   * @public
   */
  IpamPolicyId: string | undefined;

  /**
   * A target can be an individual Amazon Web Services account or an entity within an Amazon Web Services Organization to which an IPAM
   * policy can be applied.
   *
   * The ID of the Amazon Web Services Organizations target for which to enable the IPAM policy. This parameter is required only when IPAM
   * is integrated with Amazon Web Services Organizations. When IPAM is not integrated with Amazon Web Services Organizations, omit this
   * parameter and the policy will apply to the current account.
   *
   * @public
   */
  OrganizationTargetId?: string | undefined;
}

/**
 * @public
 */
export interface EnableIpamPolicyResult {
  /**
   * The ID of the IPAM policy that was enabled.
   *
   * @public
   */
  IpamPolicyId?: string | undefined;
}

/**
 * @public
 */
export interface EnableReachabilityAnalyzerOrganizationSharingRequest {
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
export interface EnableReachabilityAnalyzerOrganizationSharingResult {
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
export interface EnableRouteServerPropagationRequest {
  /**
   * The ID of the route server for which to enable propagation.
   *
   * @public
   */
  RouteServerId: string | undefined;

  /**
   * The ID of the route table to which route server will propagate routes.
   *
   * @public
   */
  RouteTableId: string | undefined;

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
export interface EnableRouteServerPropagationResult {
  /**
   * Information about the enabled route server propagation.
   *
   * @public
   */
  RouteServerPropagation?: RouteServerPropagation | undefined;
}

/**
 * @public
 */
export interface EnableSerialConsoleAccessRequest {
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
export interface EnableSerialConsoleAccessResult {
  /**
   * If `true`, access to the EC2 serial console of all instances is enabled for your account. If `false`, access to the EC2 serial console
   * of all instances is disabled for your account.
   *
   * @public
   */
  SerialConsoleAccessEnabled?: boolean | undefined;
}

/**
 * @public
 */
export interface EnableSnapshotBlockPublicAccessRequest {
  /**
   * The mode in which to enable block public access for snapshots for the Region. Specify one of the following values:
   *
   * - `block-all-sharing` - Prevents all public sharing of snapshots in the Region. Users in the account will no longer be able to request
   *   new public sharing. Additionally, snapshots that are already publicly shared are treated as private and they are no longer publicly
   *   available.
   * - `block-new-sharing` - Prevents only new public sharing of snapshots in the Region. Users in the account will no longer be able to
   *   request new public sharing. However, snapshots that are already publicly shared, remain publicly available.
   *
   * `unblocked` is not a valid value for **EnableSnapshotBlockPublicAccess**.
   *
   * @public
   */
  State: SnapshotBlockPublicAccessState | undefined;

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
export interface EnableSnapshotBlockPublicAccessResult {
  /**
   * The state of block public access for snapshots for the account and Region. Returns either `block-all-sharing` or `block-new-sharing` if
   * the request succeeds.
   *
   * @public
   */
  State?: SnapshotBlockPublicAccessState | undefined;
}

/**
 * @public
 */
export interface EnableTransitGatewayRouteTablePropagationRequest {
  /**
   * The ID of the propagation route table.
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
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the transit gateway route table announcement.
   *
   * @public
   */
  TransitGatewayRouteTableAnnouncementId?: string | undefined;
}

/**
 * @public
 */
export interface EnableTransitGatewayRouteTablePropagationResult {
  /**
   * Information about route propagation.
   *
   * @public
   */
  Propagation?: TransitGatewayPropagation | undefined;
}

/**
 * Contains the parameters for EnableVgwRoutePropagation.
 *
 * @public
 */
export interface EnableVgwRoutePropagationRequest {
  /**
   * The ID of the virtual private gateway that is attached to a VPC. The virtual private gateway must be attached to the same VPC that the
   * routing tables are associated with.
   *
   * @public
   */
  GatewayId: string | undefined;

  /**
   * The ID of the route table. The routing table must be associated with the same VPC that the virtual private gateway is attached to.
   *
   * @public
   */
  RouteTableId: string | undefined;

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
export interface EnableVolumeIORequest {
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
}

/**
 * @public
 */
export interface EnableVpcClassicLinkRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the VPC.
   *
   * @public
   */
  VpcId: string | undefined;
}

/**
 * @public
 */
export interface EnableVpcClassicLinkResult {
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
export interface EnableVpcClassicLinkDnsSupportRequest {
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
export interface EnableVpcClassicLinkDnsSupportResult {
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
export interface ExportClientVpnClientCertificateRevocationListRequest {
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
 * Describes the state of a client certificate revocation list.
 *
 * @public
 */
export interface ClientCertificateRevocationListStatus {
  /**
   * The state of the client certificate revocation list.
   *
   * @public
   */
  Code?: ClientCertificateRevocationListStatusCode | undefined;

  /**
   * A message about the status of the client certificate revocation list, if applicable.
   *
   * @public
   */
  Message?: string | undefined;
}

/**
 * @public
 */
export interface ExportClientVpnClientCertificateRevocationListResult {
  /**
   * Information about the client certificate revocation list.
   *
   * @public
   */
  CertificateRevocationList?: string | undefined;

  /**
   * The current state of the client certificate revocation list.
   *
   * @public
   */
  Status?: ClientCertificateRevocationListStatus | undefined;
}

/**
 * @public
 */
export interface ExportClientVpnClientConfigurationRequest {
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
export interface ExportClientVpnClientConfigurationResult {
  /**
   * The contents of the Client VPN endpoint configuration file.
   *
   * @public
   */
  ClientConfiguration?: string | undefined;
}

/**
 * Describes the destination for an export image task.
 *
 * @public
 */
export interface ExportTaskS3LocationRequest {
  /**
   * The destination Amazon S3 bucket.
   *
   * @public
   */
  S3Bucket: string | undefined;

  /**
   * The prefix (logical hierarchy) in the bucket.
   *
   * @public
   */
  S3Prefix?: string | undefined;
}

/**
 * @public
 */
export interface ExportImageRequest {
  /**
   * Token to enable idempotency for export image requests.
   *
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * A description of the image being exported. The maximum length is 255 characters.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The disk image format.
   *
   * @public
   */
  DiskImageFormat: DiskImageFormat | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the image.
   *
   * @public
   */
  ImageId: string | undefined;

  /**
   * The Amazon S3 bucket for the destination image. The destination bucket must exist.
   *
   * @public
   */
  S3ExportLocation: ExportTaskS3LocationRequest | undefined;

  /**
   * The name of the role that grants VM Import/Export permission to export images to your Amazon S3 bucket. If this parameter is not
   * specified, the default role is named 'vmimport'.
   *
   * @public
   */
  RoleName?: string | undefined;

  /**
   * The tags to apply to the export image task during creation.
   *
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;
}

/**
 * @public
 */
export interface ExportImageResult {
  /**
   * A description of the image being exported.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The disk image format for the exported image.
   *
   * @public
   */
  DiskImageFormat?: DiskImageFormat | undefined;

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
   * The name of the role that grants VM Import/Export permission to export images to your Amazon S3 bucket.
   *
   * @public
   */
  RoleName?: string | undefined;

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
export interface ExportTransitGatewayRoutesRequest {
  /**
   * The ID of the route table.
   *
   * @public
   */
  TransitGatewayRouteTableId: string | undefined;

  /**
   * One or more filters. The possible values are:
   *
   * - `attachment.transit-gateway-attachment-id` - The id of the transit gateway attachment.
   * - `attachment.resource-id` - The resource id of the transit gateway attachment.
   * - `route-search.exact-match` - The exact match of the specified filter.
   * - `route-search.longest-prefix-match` - The longest prefix that matches the route.
   * - `route-search.subnet-of-match` - The routes with a subnet that match the specified CIDR filter.
   * - `route-search.supernet-of-match` - The routes with a CIDR that encompass the CIDR filter. For example, if you have 10.0.1.0/29
   *   and 10.0.1.0/31 routes in your route table and you specify supernet-of-match as 10.0.1.0/30, then the result returns 10.0.1.0/29.
   * - `state` - The state of the route (`active` | `blackhole`).
   * - `transit-gateway-route-destination-cidr-block` - The CIDR range.
   * - `type` - The type of route (`propagated` | `static`).
   *
   * @public
   */
  Filters?: Filter[] | undefined;

  /**
   * The name of the S3 bucket.
   *
   * @public
   */
  S3Bucket: string | undefined;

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
export interface ExportTransitGatewayRoutesResult {
  /**
   * The URL of the exported file in Amazon S3. For example, s3://*bucket_name*\/VPCTransitGateway/TransitGatewayRouteTables/*file_name*.
   *
   * @public
   */
  S3Location?: string | undefined;
}

/**
 * @public
 */
export interface ExportVerifiedAccessInstanceClientConfigurationRequest {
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
}

/**
 * Describes a route.
 *
 * @public
 */
export interface VerifiedAccessInstanceOpenVpnClientConfigurationRoute {
  /**
   * The CIDR block.
   *
   * @public
   */
  Cidr?: string | undefined;
}

/**
 * Describes a set of routes.
 *
 * @public
 */
export interface VerifiedAccessInstanceOpenVpnClientConfiguration {
  /**
   * The base64-encoded Open VPN client configuration.
   *
   * @public
   */
  Config?: string | undefined;

  /**
   * The routes.
   *
   * @public
   */
  Routes?: VerifiedAccessInstanceOpenVpnClientConfigurationRoute[] | undefined;
}

/**
 * Describes the trust provider.
 *
 * @public
 */
export interface VerifiedAccessInstanceUserTrustProviderClientConfiguration {
  /**
   * The trust provider type.
   *
   * @public
   */
  Type?: UserTrustProviderType | undefined;

  /**
   * The set of user claims to be requested from the IdP.
   *
   * @public
   */
  Scopes?: string | undefined;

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
   * The public signing key endpoint.
   *
   * @public
   */
  PublicSigningKeyEndpoint?: string | undefined;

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
   * Indicates whether Proof of Key Code Exchange (PKCE) is enabled.
   *
   * @public
   */
  PkceEnabled?: boolean | undefined;
}

/**
 * @public
 */
export interface ExportVerifiedAccessInstanceClientConfigurationResult {
  /**
   * The version.
   *
   * @public
   */
  Version?: string | undefined;

  /**
   * The ID of the Verified Access instance.
   *
   * @public
   */
  VerifiedAccessInstanceId?: string | undefined;

  /**
   * The Region.
   *
   * @public
   */
  Region?: string | undefined;

  /**
   * The device trust providers.
   *
   * @public
   */
  DeviceTrustProviders?: DeviceTrustProviderType[] | undefined;

  /**
   * The user identity trust provider.
   *
   * @public
   */
  UserTrustProvider?: VerifiedAccessInstanceUserTrustProviderClientConfiguration | undefined;

  /**
   * The Open VPN configuration.
   *
   * @public
   */
  OpenVpnConfigurations?: VerifiedAccessInstanceOpenVpnClientConfiguration[] | undefined;
}

/**
 * @public
 */
export interface FailoverVolumesRequest {
  /**
   * The ID of the Multi-AZ volume to fail over. The Multi-AZ volume's active replica must be in the Availability Zone specified by
   * `SourceActiveAvailabilityZone` or `SourceActiveAvailabilityZoneId`.
   *
   * Either `VolumeId` or `InstanceId` must be specified, but not both.
   *
   * @public
   */
  VolumeId?: string | undefined;

  /**
   * The ID of the instance. The instance must be in the Availability Zone specified by `SourceActiveAvailabilityZone` or
   * `SourceActiveAvailabilityZoneId`. EBS fails over all Multi-AZ volumes that are attached to the instance and have their active replica
   * in the specified Availability Zone.
   *
   * Either `VolumeId` or `InstanceId` must be specified, but not both.
   *
   * @public
   */
  InstanceId?: string | undefined;

  /**
   * The name of the Availability Zone that the volume's active replica is in, or that the instance is in. For example, `us-east-1a`.
   *
   * Either `SourceActiveAvailabilityZone` or `SourceActiveAvailabilityZoneId` must be specified, but not both.
   *
   * @public
   */
  SourceActiveAvailabilityZone?: string | undefined;

  /**
   * The ID of the Availability Zone that the volume's active replica is in, or that the instance is in. For example, `use1-az1`.
   *
   * Either `SourceActiveAvailabilityZone` or `SourceActiveAvailabilityZoneId` must be specified, but not both.
   *
   * @public
   */
  SourceActiveAvailabilityZoneId?: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * Describes an Availability Zone by both its name and ID.
 *
 * @public
 */
export interface FailoverAvailabilityZone {
  /**
   * The name of the Availability Zone.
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
}

/**
 * Describes a single volume that was failed over, including its active and standby Availability Zones before and after the failover.
 *
 * @public
 */
export interface VolumeFailoverInfo {
  /**
   * The ID of the volume.
   *
   * @public
   */
  VolumeId?: string | undefined;

  /**
   * The name of the Availability Zone that was active before the failover.
   *
   * @public
   */
  SourceActiveAvailabilityZone?: string | undefined;

  /**
   * The ID of the Availability Zone that was active before the failover.
   *
   * @public
   */
  SourceActiveAvailabilityZoneId?: string | undefined;

  /**
   * The Availability Zone that was standby before the failover. Each entry includes the Availability Zone name and ID.
   *
   * @public
   */
  SourceStandbyAvailabilityZones?: FailoverAvailabilityZone[] | undefined;

  /**
   * The name of the Availability Zone that will become active after the failover.
   *
   * @public
   */
  TargetActiveAvailabilityZone?: string | undefined;

  /**
   * The ID of the Availability Zone that will become active after the failover.
   *
   * @public
   */
  TargetActiveAvailabilityZoneId?: string | undefined;

  /**
   * The Availability Zone that will become standby after the failover. Each entry includes the Availability Zone name and ID.
   *
   * @public
   */
  TargetStandbyAvailabilityZones?: FailoverAvailabilityZone[] | undefined;
}

/**
 * @public
 */
export interface FailoverVolumesResult {
  /**
   * The failover details for each volume that was failed over, including its volume ID and the Availability Zones that it failed over from
   * and to.
   *
   * @public
   */
  VolumeFailovers?: VolumeFailoverInfo[] | undefined;
}

/**
 * @public
 */
export interface GetActiveVpnTunnelStatusRequest {
  /**
   * The ID of the VPN connection for which to retrieve the active tunnel status.
   *
   * @public
   */
  VpnConnectionId: string | undefined;

  /**
   * The external IP address of the VPN tunnel for which to retrieve the active status.
   *
   * @public
   */
  VpnTunnelOutsideIpAddress: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface GetActiveVpnTunnelStatusResult {
  /**
   * Information about the current security configuration of the VPN tunnel.
   *
   * @public
   */
  ActiveVpnTunnelStatus?: ActiveVpnTunnelStatus | undefined;
}

/**
 * @public
 */
export interface GetAllowedImagesSettingsRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * The maximum age for allowed images.
 *
 * @public
 */
export interface CreationDateCondition {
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
export interface DeprecationTimeCondition {
  /**
   * The maximum number of days that have elapsed since the image was deprecated. When set to `0`, no deprecated images are allowed.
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
export interface ImageWatermarkFilterResponse {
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
export interface ScanResultCondition {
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
 * For more information, see [How Allowed AMIs
 * works](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-allowed-amis.html#how-allowed-amis-works) in the *Amazon EC2 User
 * Guide*.
 *
 * @public
 */
export interface ImageCriterion {
  /**
   * The image providers whose images are allowed.
   *
   * Possible values:
   *
   * - `amazon`: Allow AMIs created by Amazon or verified providers.
   * - `aws-marketplace`: Allow AMIs created by verified providers in the Amazon Web Services Marketplace.
   * - `aws-backup-vault`: Allow AMIs created by Amazon Web Services Backup.
   * - 12-digit account ID: Allow AMIs created by this account. One or more account IDs can be specified.
   * - Organization path: Allow AMIs whose owning account is in the specified organization or organizational unit (OU). Use the format of
   *   the `aws:PrincipalOrgPaths` condition key, for example `o-123/*` for an organization or `o-123/r-xxx/ou-def/` for an OU. An AMI
   *   matches only if it has an organization path. For more information, see [Allow AMIs by organization
   *   path](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ami-organization-path.html#ami-organization-path-allowed-amis) in
   *   the *Amazon EC2 User Guide*.
   * - `none`: Allow AMIs created by your own account only.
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
  DeprecationTimeCondition?: DeprecationTimeCondition | undefined;

  /**
   * The maximum age for allowed images.
   *
   * @public
   */
  CreationDateCondition?: CreationDateCondition | undefined;

  /**
   * The watermark criteria that an AMI must match to be allowed. An AMI is allowed if it carries at least one watermark that satisfies an
   * ImageWatermarkFilter. A watermark satisfies a filter when all specified fields in the ImageWatermarkFilter match the corresponding
   * values on the watermark of the AMI.
   *
   * Maximum: 50 values
   *
   * @public
   */
  ImageWatermarks?: ImageWatermarkFilterResponse[] | undefined;

  /**
   * The Amazon Inspector scan-result criteria that an AMI must meet to be allowed. The criteria can limit the highest finding severity, the
   * number of days since Amazon Inspector last scanned the AMI, and the number of days since Amazon Inspector reported a fix as available.
   *
   * @public
   */
  ScanResultCondition?: ScanResultCondition | undefined;
}

/**
 * @public
 */
export interface GetAllowedImagesSettingsResult {
  /**
   * The current state of the Allowed AMIs setting at the account level in the specified Amazon Web Services Region.
   *
   * Possible values:
   *
   * - `disabled`: All AMIs are allowed.
   * - `audit-mode`: All AMIs are allowed, but the `ImageAllowed` field is set to `true` if the AMI would be allowed with the current list
   *   of criteria if allowed AMIs was enabled.
   * - `enabled`: Only AMIs matching the image criteria are discoverable and available for use.
   *
   * @public
   */
  State?: string | undefined;

  /**
   * The list of criteria for images that are discoverable and usable in the account in the specified Amazon Web Services Region.
   *
   * @public
   */
  ImageCriteria?: ImageCriterion[] | undefined;

  /**
   * The entity that manages the Allowed AMIs settings. Possible values include:
   *
   * - `account` - The Allowed AMIs settings is managed by the account.
   * - `declarative-policy` - The Allowed AMIs settings is managed by a declarative policy and can't be modified by the account.
   *
   * @public
   */
  ManagedBy?: ManagedBy | undefined;
}

/**
 * @public
 */
export interface GetAssociatedEnclaveCertificateIamRolesRequest {
  /**
   * The ARN of the ACM certificate for which to view the associated IAM roles, encryption keys, and Amazon S3 object information.
   *
   * @public
   */
  CertificateArn: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * Information about the associated IAM roles.
 *
 * @public
 */
export interface AssociatedRole {
  /**
   * The ARN of the associated IAM role.
   *
   * @public
   */
  AssociatedRoleArn?: string | undefined;

  /**
   * The name of the Amazon S3 bucket in which the Amazon S3 object is stored.
   *
   * @public
   */
  CertificateS3BucketName?: string | undefined;

  /**
   * The key of the Amazon S3 object where the certificate, certificate chain, and encrypted private key bundle are stored. The object key
   * is formatted as follows: `role_arn`/`certificate_arn`.
   *
   * @public
   */
  CertificateS3ObjectKey?: string | undefined;

  /**
   * The ID of the KMS key used to encrypt the private key.
   *
   * @public
   */
  EncryptionKmsKeyId?: string | undefined;
}

/**
 * @public
 */
export interface GetAssociatedEnclaveCertificateIamRolesResult {
  /**
   * Information about the associated IAM roles.
   *
   * @public
   */
  AssociatedRoles?: AssociatedRole[] | undefined;
}

/**
 * @public
 */
export interface GetAssociatedIpv6PoolCidrsRequest {
  /**
   * The ID of the IPv6 address pool.
   *
   * @public
   */
  PoolId: string | undefined;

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
 * Describes an IPv6 CIDR block association.
 *
 * @public
 */
export interface Ipv6CidrAssociation {
  /**
   * The IPv6 CIDR block.
   *
   * @public
   */
  Ipv6Cidr?: string | undefined;

  /**
   * The resource that's associated with the IPv6 CIDR block.
   *
   * @public
   */
  AssociatedResource?: string | undefined;
}

/**
 * @public
 */
export interface GetAssociatedIpv6PoolCidrsResult {
  /**
   * Information about the IPv6 CIDR block associations.
   *
   * @public
   */
  Ipv6CidrAssociations?: Ipv6CidrAssociation[] | undefined;

  /**
   * The token to use to retrieve the next page of results. This value is `null` when there are no more results to return.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * A query used for retrieving network health data.
 *
 * @public
 */
export interface DataQuery {
  /**
   * A user-defined ID associated with a data query that's returned in the `dataResponse` identifying the query. For example, if you set the
   * Id to `MyQuery01`in the query, the `dataResponse` identifies the query as `MyQuery01`.
   *
   * @public
   */
  Id?: string | undefined;

  /**
   * The Region or Availability Zone that's the source for the data query. For example, `us-east-1`.
   *
   * @public
   */
  Source?: string | undefined;

  /**
   * The Region or Availability Zone that's the target for the data query. For example, `eu-north-1`.
   *
   * @public
   */
  Destination?: string | undefined;

  /**
   * The metric used for the network performance request.
   *
   * @public
   */
  Metric?: MetricType | undefined;

  /**
   * The metric data aggregation period, `p50`, between the specified `startDate` and `endDate`. For example, a metric of `five_minutes` is
   * the median of all the data points gathered within those five minutes. `p50` is the only supported metric.
   *
   * @public
   */
  Statistic?: StatisticType | undefined;

  /**
   * The aggregation period used for the data query.
   *
   * @public
   */
  Period?: PeriodType | undefined;
}

/**
 * @public
 */
export interface GetAwsNetworkPerformanceDataRequest {
  /**
   * A list of network performance data queries.
   *
   * @public
   */
  DataQueries?: DataQuery[] | undefined;

  /**
   * The starting time for the performance data request. The starting time must be formatted as `yyyy-mm-ddThh:mm:ss`. For example,
   * `2022-06-10T12:00:00.000Z`.
   *
   * @public
   */
  StartTime?: Date | undefined;

  /**
   * The ending time for the performance data request. The end time must be formatted as `yyyy-mm-ddThh:mm:ss`. For example,
   * `2022-06-12T12:00:00.000Z`.
   *
   * @public
   */
  EndTime?: Date | undefined;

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
 * Indicates whether the network was healthy or degraded at a particular point. The value is aggregated from the `startDate` to the
 * `endDate`. Currently only `five_minutes` is supported.
 *
 * @public
 */
export interface MetricPoint {
  /**
   * The start date for the metric point. The starting date for the metric point. The starting time must be formatted as
   * `yyyy-mm-ddThh:mm:ss`. For example, `2022-06-10T12:00:00.000Z`.
   *
   * @public
   */
  StartDate?: Date | undefined;

  /**
   * The end date for the metric point. The ending time must be formatted as `yyyy-mm-ddThh:mm:ss`. For example, `2022-06-12T12:00:00.000Z`.
   *
   * @public
   */
  EndDate?: Date | undefined;

  Value?: number | undefined;
  /**
   * The status of the metric point.
   *
   * @public
   */
  Status?: string | undefined;
}

/**
 * The response to a `DataQuery`.
 *
 * @public
 */
export interface DataResponse {
  /**
   * The ID passed in the `DataQuery`.
   *
   * @public
   */
  Id?: string | undefined;

  /**
   * The Region or Availability Zone that's the source for the data query. For example, `us-east-1`.
   *
   * @public
   */
  Source?: string | undefined;

  /**
   * The Region or Availability Zone that's the destination for the data query. For example, `eu-west-1`.
   *
   * @public
   */
  Destination?: string | undefined;

  /**
   * The metric used for the network performance request.
   *
   * @public
   */
  Metric?: MetricType | undefined;

  /**
   * The statistic used for the network performance request.
   *
   * @public
   */
  Statistic?: StatisticType | undefined;

  /**
   * The period used for the network performance request.
   *
   * @public
   */
  Period?: PeriodType | undefined;

  /**
   * A list of `MetricPoint` objects.
   *
   * @public
   */
  MetricPoints?: MetricPoint[] | undefined;
}

/**
 * @public
 */
export interface GetAwsNetworkPerformanceDataResult {
  /**
   * The list of data responses.
   *
   * @public
   */
  DataResponses?: DataResponse[] | undefined;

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
export interface GetAwsOrganizationsFeatureStateRequest {
  /**
   * The feature to check, for example `image-organization-path-stamping`.
   *
   * @public
   */
  Feature: AwsOrganizationsFeature | undefined;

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
export interface GetAwsOrganizationsFeatureStateResult {
  /**
   * The feature whose state is returned.
   *
   * @public
   */
  Feature?: AwsOrganizationsFeature | undefined;

  /**
   * The state of the feature in the specified Amazon Web Services Region.
   *
   * @public
   */
  State?: AwsOrganizationsFeatureStateValue | undefined;
}

/**
 * @public
 */
export interface GetCapacityManagerAttributesRequest {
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
export interface GetCapacityManagerAttributesResult {
  /**
   * The current status of Capacity Manager.
   *
   * @public
   */
  CapacityManagerStatus?: CapacityManagerStatus | undefined;

  /**
   * Indicates whether Organizations access is enabled for cross-account data aggregation.
   *
   * @public
   */
  OrganizationsAccess?: boolean | undefined;

  /**
   * The number of active data export configurations for this account. This count includes all data exports regardless of their current
   * delivery status.
   *
   * @public
   */
  DataExportCount?: number | undefined;

  /**
   * The current data ingestion status. Initial ingestion may take several hours after enabling Capacity Manager.
   *
   * @public
   */
  IngestionStatus?: IngestionStatus | undefined;

  /**
   * A descriptive message providing additional details about the current ingestion status. This may include error information if ingestion
   * has failed or progress details during initial setup.
   *
   * @public
   */
  IngestionStatusMessage?: string | undefined;

  /**
   * The timestamp of the earliest data point available in Capacity Manager, in milliseconds since epoch. This indicates how far back
   * historical data is available for queries.
   *
   * @public
   */
  EarliestDatapointTimestamp?: Date | undefined;

  /**
   * The timestamp of the most recent data point ingested by Capacity Manager, in milliseconds since epoch. This indicates how current your
   * capacity data is.
   *
   * @public
   */
  LatestDatapointTimestamp?: Date | undefined;
}

/**
 * Specifies a condition for filtering capacity data based on dimension values. Used to create precise filters for metric queries and
 * dimension lookups.
 *
 * @public
 */
export interface DimensionCondition {
  /**
   * The name of the dimension to filter by.
   *
   * @public
   */
  Dimension?: FilterByDimension | undefined;

  /**
   * The comparison operator to use for the filter.
   *
   * @public
   */
  Comparison?: Comparison | undefined;

  /**
   * The list of values to match against the specified dimension. For 'equals' comparison, only the first value is used. For 'in'
   * comparison, any matching value will satisfy the condition.
   *
   * @public
   */
  Values?: string[] | undefined;
}

/**
 * Represents a filter condition for Capacity Manager queries. Contains dimension-based filtering criteria used to narrow down metric data
 * and dimension results.
 *
 * @public
 */
export interface CapacityManagerCondition {
  /**
   * The dimension-based condition that specifies how to filter the data based on dimension values.
   *
   * @public
   */
  DimensionCondition?: DimensionCondition | undefined;
}

/**
 * @public
 */
export interface GetCapacityManagerMetricDataRequest {
  /**
   * The names of the metrics to retrieve. Maximum of 10 metrics per request.
   *
   * @public
   */
  MetricNames: Metric[] | undefined;

  /**
   * The start time for the metric data query, in ISO 8601 format. The time range (end time - start time) must be a multiple of the
   * specified period.
   *
   * @public
   */
  StartTime: Date | undefined;

  /**
   * The end time for the metric data query, in ISO 8601 format. If the end time is beyond the latest ingested data, it will be
   * automatically adjusted to the latest available data point.
   *
   * @public
   */
  EndTime: Date | undefined;

  /**
   * The granularity, in seconds, of the returned data points.
   *
   * @public
   */
  Period: number | undefined;

  /**
   * The dimensions by which to group the metric data. This determines how the data is aggregated and returned.
   *
   * @public
   */
  GroupBy?: GroupBy[] | undefined;

  /**
   * Conditions to filter the metric data. Each filter specifies a dimension, comparison operator ('equals', 'in'), and values to match
   * against.
   *
   * @public
   */
  FilterBy?: CapacityManagerCondition[] | undefined;

  /**
   * The maximum number of data points to return. Valid range is 1 to 100,000. Use with NextToken for pagination of large result sets.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The token for the next page of results. Use this value in a subsequent call to retrieve additional data points.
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
 * A key-value pair representing a tag associated with a capacity resource in Capacity Manager.
 *
 * @public
 */
export interface CapacityManagerTagDimension {
  /**
   * The tag key.
   *
   * @public
   */
  Key?: string | undefined;

  /**
   * The tag value.
   *
   * @public
   */
  Value?: string | undefined;
}

/**
 * Represents dimension values for capacity metrics, including resource identifiers, geographic information, and reservation details used
 * for grouping and filtering capacity data.
 *
 * @public
 */
export interface CapacityManagerDimension {
  /**
   * The Amazon Web Services Region where the capacity resource is located.
   *
   * @public
   */
  ResourceRegion?: string | undefined;

  /**
   * The unique identifier of the Availability Zone where the capacity resource is located.
   *
   * @public
   */
  AvailabilityZoneId?: string | undefined;

  /**
   * The Amazon Web Services account ID that owns the capacity resource.
   *
   * @public
   */
  AccountId?: string | undefined;

  /**
   * The name of the Amazon Web Services account that owns the capacity resource. This dimension is only available when Organizations access
   * is enabled for Capacity Manager.
   *
   * @public
   */
  AccountName?: string | undefined;

  /**
   * The EC2 instance family of the capacity resource.
   *
   * @public
   */
  InstanceFamily?: string | undefined;

  /**
   * The specific EC2 instance type of the capacity resource.
   *
   * @public
   */
  InstanceType?: string | undefined;

  /**
   * The platform or operating system of the instance.
   *
   * @public
   */
  InstancePlatform?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the capacity reservation. This provides a unique identifier that can be used across Amazon Web
   * Services services to reference the specific reservation.
   *
   * @public
   */
  ReservationArn?: string | undefined;

  /**
   * The unique identifier of the capacity reservation.
   *
   * @public
   */
  ReservationId?: string | undefined;

  /**
   * The type of capacity reservation.
   *
   * @public
   */
  ReservationType?: ReservationType | undefined;

  /**
   * The timestamp when the capacity reservation was originally created, in milliseconds since epoch. This differs from the start timestamp
   * as reservations can be created before they become active.
   *
   * @public
   */
  ReservationCreateTimestamp?: Date | undefined;

  /**
   * The timestamp when the capacity reservation becomes active and available for use, in milliseconds since epoch. This is when the
   * reservation begins providing capacity.
   *
   * @public
   */
  ReservationStartTimestamp?: Date | undefined;

  /**
   * The timestamp when the capacity reservation expires and is no longer available, in milliseconds since epoch. After this time, the
   * reservation will not provide any capacity.
   *
   * @public
   */
  ReservationEndTimestamp?: Date | undefined;

  /**
   * The type of end date for the capacity reservation. This indicates whether the reservation has a fixed end date, is open-ended, or
   * follows a specific termination pattern.
   *
   * @public
   */
  ReservationEndDateType?: ReservationEndDateType | undefined;

  /**
   * The tenancy of the EC2 instances associated with this capacity dimension. Valid values are 'default' for shared tenancy, 'dedicated'
   * for dedicated instances, or 'host' for dedicated hosts.
   *
   * @public
   */
  Tenancy?: CapacityTenancy | undefined;

  /**
   * The current state of the capacity reservation.
   *
   * @public
   */
  ReservationState?: ReservationState | undefined;

  /**
   * The instance matching criteria for the capacity reservation, determining how instances are matched to the reservation.
   *
   * @public
   */
  ReservationInstanceMatchCriteria?: string | undefined;

  /**
   * The Amazon Web Services account ID that is financially responsible for unused capacity reservation costs.
   *
   * @public
   */
  ReservationUnusedFinancialOwner?: string | undefined;

  /**
   * The tags associated with the capacity resource, represented as key-value pairs. Only tags that have been activated for monitoring via
   * `UpdateCapacityManagerMonitoredTagKeys` are included.
   *
   * @public
   */
  Tags?: CapacityManagerTagDimension[] | undefined;
}

/**
 * Represents a single metric value with its associated statistic, such as the sum or average of unused capacity hours.
 *
 * @public
 */
export interface MetricValue {
  /**
   * The name of the metric.
   *
   * @public
   */
  Metric?: Metric | undefined;

  /**
   * The numerical value of the metric for the specified statistic and time period.
   *
   * @public
   */
  Value?: number | undefined;
}

/**
 * Contains a single data point from a capacity metrics query, including the dimension values, timestamp, and metric values for that
 * specific combination.
 *
 * @public
 */
export interface MetricDataResult {
  /**
   * The dimension values that identify this specific data point, such as account ID, region, and instance family.
   *
   * @public
   */
  Dimension?: CapacityManagerDimension | undefined;

  /**
   * The timestamp for this data point, indicating when the capacity usage occurred.
   *
   * @public
   */
  Timestamp?: Date | undefined;

  /**
   * The metric values and statistics for this data point, containing the actual capacity usage numbers.
   *
   * @public
   */
  MetricValues?: MetricValue[] | undefined;
}

/**
 * @public
 */
export interface GetCapacityManagerMetricDataResult {
  /**
   * The metric data points returned by the query. Each result contains dimension values, timestamp, and metric values with their associated
   * statistics.
   *
   * @public
   */
  MetricDataResults?: MetricDataResult[] | undefined;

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
export interface GetCapacityManagerMetricDimensionsRequest {
  /**
   * The dimensions to group by when retrieving available dimension values. This determines which dimension combinations are returned.
   * Required parameter.
   *
   * @public
   */
  GroupBy: GroupBy[] | undefined;

  /**
   * Conditions to filter which dimension values are returned. Each filter specifies a dimension, comparison operator, and values to match
   * against.
   *
   * @public
   */
  FilterBy?: CapacityManagerCondition[] | undefined;

  /**
   * The start time for the dimension query, in ISO 8601 format. Only dimensions with data in this time range will be returned.
   *
   * @public
   */
  StartTime: Date | undefined;

  /**
   * The end time for the dimension query, in ISO 8601 format. Only dimensions with data in this time range will be returned.
   *
   * @public
   */
  EndTime: Date | undefined;

  /**
   * The metric names to use as an additional filter when retrieving dimensions. Only dimensions that have data for these metrics will be
   * returned. Required parameter with maximum size of 1 for v1.
   *
   * @public
   */
  MetricNames: Metric[] | undefined;

  /**
   * The maximum number of dimension combinations to return. Valid range is 1 to 1000. Use with NextToken for pagination.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The token for the next page of results. Use this value in a subsequent call to retrieve additional dimension values.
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
export interface GetCapacityManagerMetricDimensionsResult {
  /**
   * The available dimension combinations that have data within the specified time range and filters.
   *
   * @public
   */
  MetricDimensionResults?: CapacityManagerDimension[] | undefined;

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
export interface GetCapacityManagerMonitoredTagKeysRequest {
  /**
   * The maximum number of results to return in a single call. To retrieve the remaining results, make another call with the returned
   * `NextToken` value. If not specified, up to 1000 results are returned.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The token for the next page of results. Use the value returned from a previous call to retrieve additional results.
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
 * Describes a tag key that is being monitored by Capacity Manager, including its activation status and the earliest available data point.
 *
 * @public
 */
export interface CapacityManagerMonitoredTagKey {
  /**
   * The tag key being monitored.
   *
   * @public
   */
  TagKey?: string | undefined;

  /**
   * The current status of the monitored tag key. Valid values are `activating`, `activated`, `deactivating`, and `suspended`.
   *
   * @public
   */
  Status?: CapacityManagerMonitoredTagKeyStatus | undefined;

  /**
   * A message providing additional details about the current status of the monitored tag key.
   *
   * @public
   */
  StatusMessage?: string | undefined;

  /**
   * Indicates whether this tag key is provided by Capacity Manager by default, rather than being user-activated.
   *
   * @public
   */
  CapacityManagerProvided?: boolean | undefined;

  /**
   * The earliest timestamp from which tag data is available for queries, in UTC ISO 8601 format.
   *
   * @public
   */
  EarliestDatapointTimestamp?: Date | undefined;
}

/**
 * @public
 */
export interface GetCapacityManagerMonitoredTagKeysResult {
  /**
   * The list of tag keys being monitored by Capacity Manager, including their current status and metadata.
   *
   * @public
   */
  CapacityManagerTagKeys?: CapacityManagerMonitoredTagKey[] | undefined;

  /**
   * The token to use to retrieve the next page of results. This value is null when there are no more results to return.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * The architecture type, virtualization type, and other attributes for the instance types. When you specify instance attributes, Amazon
 * EC2 will identify instance types with those attributes.
 *
 * If you specify `InstanceRequirementsWithMetadataRequest`, you can't specify `InstanceTypes`.
 *
 * @public
 */
export interface InstanceRequirementsWithMetadataRequest {
  /**
   * The architecture type.
   *
   * @public
   */
  ArchitectureTypes?: ArchitectureType[] | undefined;

  /**
   * The virtualization type.
   *
   * @public
   */
  VirtualizationTypes?: VirtualizationType[] | undefined;

  /**
   * The attributes for the instance types. When you specify instance attributes, Amazon EC2 will identify instance types with those
   * attributes.
   *
   * @public
   */
  InstanceRequirements?: InstanceRequirementsRequest | undefined;
}

/**
 * @public
 */
export interface GetCapacityManagerSupportabilityScoresRequest {
  /**
   * The capacity market to score.
   *
   * @public
   */
  MarketType: SupportabilityMarketType | undefined;

  /**
   * The amount of capacity that you need, in the unit that you specify for `CapacityUnit`. Each score is relative to this amount.
   *
   * @public
   */
  CapacityAmount: number | undefined;

  /**
   * The unit for `CapacityAmount`.
   *
   * @public
   */
  CapacityUnit: CapacityUnit | undefined;

  /**
   * The IDs of the Availability Zones to score, such as `use1-az1`. You can specify Availability Zones in different Regions. You can
   * specify up to 10 Availability Zones.
   *
   * @public
   */
  CapacityAvailabilityZoneIds: string[] | undefined;

  /**
   * The instance types to score. You can specify up to 50 instance types.
   *
   * Specify either `InstanceTypes` or `InstanceRequirementsWithMetadata`, but not both.
   *
   * @public
   */
  InstanceTypes?: string[] | undefined;

  /**
   * The attributes that the instance types must have, such as vCPU and memory ranges. Capacity Manager resolves the attributes into
   * matching instance types and scores each one.
   *
   * Specify either `InstanceTypes` or `InstanceRequirementsWithMetadata`, but not both.
   *
   * @public
   */
  InstanceRequirementsWithMetadata?: InstanceRequirementsWithMetadataRequest | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * The supportability score for a single instance type and Availability Zone combination.
 *
 * @public
 */
export interface CapacityManagerSupportabilityScore {
  /**
   * The instance type.
   *
   * @public
   */
  InstanceType?: string | undefined;

  /**
   * The ID of the Availability Zone.
   *
   * @public
   */
  AvailabilityZoneId?: string | undefined;

  /**
   * How well the combination can support the requested capacity right now. `high` means that the combination holds several times the
   * requested amount. `medium` means that it can cover the request with little to spare. `low` means that it holds less than the requested
   * amount.
   *
   * @public
   */
  Score?: SupportabilityScore | undefined;
}

/**
 * @public
 */
export interface GetCapacityManagerSupportabilityScoresResult {
  /**
   * The score for all instance type and Availability Zone combinations in the request together. A `high` aggregate score with lower
   * individual scores means that no single combination can support the full request, but the combinations together can.
   *
   * @public
   */
  AggregateScore?: SupportabilityScore | undefined;

  /**
   * The score for each instance type and Availability Zone combination in the request.
   *
   * @public
   */
  CapacityManagerSupportabilityScores?: CapacityManagerSupportabilityScore[] | undefined;
}

/**
 * @public
 */
export interface GetCapacityReservationUsageRequest {
  /**
   * The ID of the Capacity Reservation.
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

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * Information about the Capacity Reservation usage.
 *
 * @public
 */
export interface InstanceUsage {
  /**
   * The ID of the Amazon Web Services account that is making use of the Capacity Reservation.
   *
   * @public
   */
  AccountId?: string | undefined;

  /**
   * The number of instances the Amazon Web Services account currently has in the Capacity Reservation.
   *
   * @public
   */
  UsedInstanceCount?: number | undefined;
}

/**
 * @public
 */
export interface GetCapacityReservationUsageResult {
  /**
   * The token to use to retrieve the next page of results. This value is `null` when there are no more results to return.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The ID of the Capacity Reservation.
   *
   * @public
   */
  CapacityReservationId?: string | undefined;

  /**
   * The type of instance for which the Capacity Reservation reserves capacity.
   *
   * @public
   */
  InstanceType?: string | undefined;

  /**
   * The number of instances for which the Capacity Reservation reserves capacity.
   *
   * @public
   */
  TotalInstanceCount?: number | undefined;

  /**
   * The remaining capacity. Indicates the number of instances that can be launched in the Capacity Reservation.
   *
   * @public
   */
  AvailableInstanceCount?: number | undefined;

  /**
   * The current state of the Capacity Reservation. A Capacity Reservation can be in one of the following states:
   *
   * - `active` - The capacity is available for use.
   * - `expired` - The Capacity Reservation expired automatically at the date and time specified in your reservation request. The reserved
   *   capacity is no longer available for your use.
   * - `cancelled` - The Capacity Reservation was canceled. The reserved capacity is no longer available for your use.
   * - `pending` - The Capacity Reservation request was successful but the capacity provisioning is still pending.
   * - `failed` - The Capacity Reservation request has failed. A request can fail due to request parameters that are not valid, capacity
   *   constraints, or instance limit constraints. You can view a failed request for 60 minutes.
   * - `scheduled` - (*Future-dated Capacity Reservations*) The future-dated Capacity Reservation request was approved and the Capacity
   *   Reservation is scheduled for delivery on the requested start date.
   * - `payment-pending` - (*Capacity Blocks*) The upfront payment has not been processed yet.
   * - `payment-failed` - (*Capacity Blocks*) The upfront payment was not processed in the 12-hour time frame. Your Capacity Block was
   *   released.
   * - `assessing` - (*Future-dated Capacity Reservations*) Amazon EC2 is assessing your request for a future-dated Capacity Reservation.
   * - `delayed` - (*Future-dated Capacity Reservations*) Amazon EC2 encountered a delay in provisioning the requested future-dated Capacity
   *   Reservation. Amazon EC2 is unable to deliver the requested capacity by the requested start date and time.
   * - `unsupported` - (*Future-dated Capacity Reservations*) Amazon EC2 can't support the future-dated Capacity Reservation request due to
   *   capacity constraints. You can view unsupported requests for 30 days. The Capacity Reservation will not be delivered.
   * - `cancelling` - (*Future-dated Capacity Reservations*) The Capacity Reservation is being cancelled. Capacity has been released but
   *   charges continue for the commitment wind-down period. The reservation transitions to `cancelled` when the wind-down completes.
   *
   * @public
   */
  State?: CapacityReservationState | undefined;

  /**
   * Information about the Capacity Reservation usage.
   *
   * @public
   */
  InstanceUsages?: InstanceUsage[] | undefined;

  /**
   * Indicates whether the Capacity Reservation is interruptible, meaning instances may be terminated when the owner reclaims capacity.
   *
   * @public
   */
  Interruptible?: boolean | undefined;

  /**
   * Information about the capacity allocated to the interruptible Capacity Reservation, including instance counts and allocation status.
   *
   * @public
   */
  InterruptibleCapacityAllocation?: InterruptibleCapacityAllocation | undefined;

  /**
   * Details about the interruption configuration and source reservation for interruptible Capacity Reservations.
   *
   * @public
   */
  InterruptionInfo?: InterruptionInfo | undefined;
}

/**
 * @public
 */
export interface GetClientVpnEndpointAuthorizationPolicyRequest {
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
export interface GetClientVpnEndpointAuthorizationPolicyResult {
  /**
   * The ID of the Client VPN endpoint.
   *
   * @public
   */
  ClientVpnEndpointId?: string | undefined;

  /**
   * The authorization policy document, written in the Cedar policy language.
   *
   * @public
   */
  PolicyDocument?: string | undefined;

  /**
   * A brief description of the authorization policy.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * Specifies whether the authorization policy is evaluated in shadow mode. Possible values include:
   *
   * - `enabled` - The authorization policy is evaluated and the results are logged, but access is not enforced.
   * - `disabled` - The authorization policy is enforced.
   *
   * @public
   */
  ShadowMode?: ClientVpnAuthorizationPolicyShadowMode | undefined;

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
export interface GetCoipPoolUsageRequest {
  /**
   * The ID of the address pool.
   *
   * @public
   */
  PoolId: string | undefined;

  /**
   * One or more filters.
   *
   * - `coip-address-usage.allocation-id` - The allocation ID of the address.
   * - `coip-address-usage.aws-account-id` - The ID of the Amazon Web Services account that is using the customer-owned IP address.
   * - `coip-address-usage.aws-service` - The Amazon Web Services service that is using the customer-owned IP address.
   * - `coip-address-usage.co-ip` - The customer-owned IP address.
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
 * Describes address usage for a customer-owned address pool.
 *
 * @public
 */
export interface CoipAddressUsage {
  /**
   * The allocation ID of the address.
   *
   * @public
   */
  AllocationId?: string | undefined;

  /**
   * The Amazon Web Services account ID.
   *
   * @public
   */
  AwsAccountId?: string | undefined;

  /**
   * The Amazon Web Services service.
   *
   * @public
   */
  AwsService?: string | undefined;

  /**
   * The customer-owned IP address.
   *
   * @public
   */
  CoIp?: string | undefined;
}

/**
 * @public
 */
export interface GetCoipPoolUsageResult {
  /**
   * The ID of the customer-owned address pool.
   *
   * @public
   */
  CoipPoolId?: string | undefined;

  /**
   * Information about the address usage.
   *
   * @public
   */
  CoipAddressUsages?: CoipAddressUsage[] | undefined;

  /**
   * The ID of the local gateway route table.
   *
   * @public
   */
  LocalGatewayRouteTableId?: string | undefined;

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
export interface GetConsoleOutputRequest {
  /**
   * The ID of the instance.
   *
   * @public
   */
  InstanceId: string | undefined;

  /**
   * When enabled, retrieves the latest console output for the instance.
   *
   * Default: disabled (`false`)
   *
   * @public
   */
  Latest?: boolean | undefined;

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
export interface GetConsoleOutputResult {
  /**
   * The ID of the instance.
   *
   * @public
   */
  InstanceId?: string | undefined;

  /**
   * The time at which the output was last updated.
   *
   * @public
   */
  Timestamp?: Date | undefined;

  /**
   * The console output, base64-encoded. If you are using a command line tool, the tool decodes the output for you.
   *
   * @public
   */
  Output?: string | undefined;
}

/**
 * @public
 */
export interface GetConsoleScreenshotRequest {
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
   * When set to `true`, acts as keystroke input and wakes up an instance that's in standby or "sleep" mode.
   *
   * @public
   */
  WakeUp?: boolean | undefined;
}

/**
 * @public
 */
export interface GetConsoleScreenshotResult {
  /**
   * The data that comprises the image.
   *
   * @public
   */
  ImageData?: string | undefined;

  /**
   * The ID of the instance.
   *
   * @public
   */
  InstanceId?: string | undefined;
}

/**
 * @public
 */
export interface GetDeclarativePoliciesReportSummaryRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the report.
   *
   * @public
   */
  ReportId: string | undefined;
}

/**
 * A summary report for the attribute for a Region.
 *
 * @public
 */
export interface RegionalSummary {
  /**
   * The Amazon Web Services Region.
   *
   * @public
   */
  RegionName?: string | undefined;

  /**
   * The number of accounts in the Region with the same configuration value for the attribute that is most frequently observed.
   *
   * @public
   */
  NumberOfMatchedAccounts?: number | undefined;

  /**
   * The number of accounts in the Region with a configuration value different from the most frequently observed value for the attribute.
   *
   * @public
   */
  NumberOfUnmatchedAccounts?: number | undefined;
}

/**
 * A summary report for the attribute across all Regions.
 *
 * @public
 */
export interface AttributeSummary {
  /**
   * The name of the attribute.
   *
   * @public
   */
  AttributeName?: string | undefined;

  /**
   * The configuration value that is most frequently observed for the attribute.
   *
   * @public
   */
  MostFrequentValue?: string | undefined;

  /**
   * The number of accounts with the same configuration value for the attribute that is most frequently observed.
   *
   * @public
   */
  NumberOfMatchedAccounts?: number | undefined;

  /**
   * The number of accounts with a configuration value different from the most frequently observed value for the attribute.
   *
   * @public
   */
  NumberOfUnmatchedAccounts?: number | undefined;

  /**
   * The summary report for each Region for the attribute.
   *
   * @public
   */
  RegionalSummaries?: RegionalSummary[] | undefined;
}

/**
 * @public
 */
export interface GetDeclarativePoliciesReportSummaryResult {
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
   * The total number of accounts associated with the specified `targetId`.
   *
   * @public
   */
  NumberOfAccounts?: number | undefined;

  /**
   * The number of accounts where attributes could not be retrieved in any Region.
   *
   * @public
   */
  NumberOfFailedAccounts?: number | undefined;

  /**
   * The attributes described in the report.
   *
   * @public
   */
  AttributeSummaries?: AttributeSummary[] | undefined;
}

/**
 * @public
 */
export interface GetDefaultCreditSpecificationRequest {
  /**
   * Checks whether you have the required permissions for the operation, without actually making the request, and provides an error
   * response. If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The instance family.
   *
   * @public
   */
  InstanceFamily: UnlimitedSupportedInstanceFamily | undefined;
}

/**
 * Describes the default credit option for CPU usage of a burstable performance instance family.
 *
 * @public
 */
export interface InstanceFamilyCreditSpecification {
  /**
   * The instance family.
   *
   * @public
   */
  InstanceFamily?: UnlimitedSupportedInstanceFamily | undefined;

  /**
   * The default credit option for CPU usage of the instance family. Valid values are `standard` and `unlimited`.
   *
   * @public
   */
  CpuCredits?: string | undefined;
}
