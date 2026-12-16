// smithy-typescript generated code
import type {
  CapacityManagerStatus,
  InterruptibleCapacityReservationAllocationStatus,
  InterruptionType,
  ZeroSizePreference,
} from "./enums";
import type { ByoipCidr, IpPermission, NatGatewayAddress } from "./models_0";
import type { ClientVpnConnectionStatus } from "./models_4";
import type { CapacityManagerMonitoredTagKey } from "./models_6";
import type { InstanceMonitoring, InstanceStateChange } from "./models_8";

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

/**
 * @public
 */
export interface TerminateInstancesRequest {
  /**
   * The IDs of the instances.
   *
   * Constraints: Up to 1000 instance IDs. We recommend breaking up this request into smaller batches.
   *
   * @public
   */
  InstanceIds: string[] | undefined;

  /**
   * Forces the instances to terminate. The instance will first attempt a graceful shutdown, which includes flushing file system caches and
   * metadata. If the graceful shutdown fails to complete within the timeout period, the instance shuts down forcibly without flushing the
   * file system caches and metadata.
   *
   * @public
   */
  Force?: boolean | undefined;

  /**
   * Specifies whether to bypass the graceful OS shutdown process when the instance is terminated.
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
}

/**
 * @public
 */
export interface TerminateInstancesResult {
  /**
   * Information about the terminated instances.
   *
   * @public
   */
  TerminatingInstances?: InstanceStateChange[] | undefined;
}

/**
 * @public
 */
export interface UnassignIpv6AddressesRequest {
  /**
   * The IPv6 prefixes to unassign from the network interface.
   *
   * @public
   */
  Ipv6Prefixes?: string[] | undefined;

  /**
   * The ID of the network interface.
   *
   * @public
   */
  NetworkInterfaceId: string | undefined;

  /**
   * The IPv6 addresses to unassign from the network interface.
   *
   * @public
   */
  Ipv6Addresses?: string[] | undefined;
}

/**
 * @public
 */
export interface UnassignIpv6AddressesResult {
  /**
   * The ID of the network interface.
   *
   * @public
   */
  NetworkInterfaceId?: string | undefined;

  /**
   * The IPv6 addresses that have been unassigned from the network interface.
   *
   * @public
   */
  UnassignedIpv6Addresses?: string[] | undefined;

  /**
   * The IPv6 prefixes that have been unassigned from the network interface.
   *
   * @public
   */
  UnassignedIpv6Prefixes?: string[] | undefined;
}

/**
 * Contains the parameters for UnassignPrivateIpAddresses.
 *
 * @public
 */
export interface UnassignPrivateIpAddressesRequest {
  /**
   * The IPv4 prefixes to unassign from the network interface.
   *
   * @public
   */
  Ipv4Prefixes?: string[] | undefined;

  /**
   * The ID of the network interface.
   *
   * @public
   */
  NetworkInterfaceId: string | undefined;

  /**
   * The secondary private IP addresses to unassign from the network interface. You can specify this option multiple times to unassign more
   * than one IP address.
   *
   * @public
   */
  PrivateIpAddresses?: string[] | undefined;
}

/**
 * @public
 */
export interface UnassignPrivateNatGatewayAddressRequest {
  /**
   * The ID of the NAT gateway.
   *
   * @public
   */
  NatGatewayId: string | undefined;

  /**
   * The private IPv4 addresses you want to unassign.
   *
   * @public
   */
  PrivateIpAddresses: string[] | undefined;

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
export interface UnassignPrivateNatGatewayAddressResult {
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
export interface UnlockSnapshotRequest {
  /**
   * The ID of the snapshot to unlock.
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
export interface UnlockSnapshotResult {
  /**
   * The ID of the snapshot.
   *
   * @public
   */
  SnapshotId?: string | undefined;
}

/**
 * @public
 */
export interface UnmonitorInstancesRequest {
  /**
   * The IDs of the instances.
   *
   * @public
   */
  InstanceIds: string[] | undefined;

  /**
   * The IDs of the metric categories to remove from the instances. If you specify metric categories, only those metric categories are
   * removed and detailed monitoring remains enabled. If you don't specify metric categories, detailed monitoring and all metric categories
   * are turned off.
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
 * @public
 */
export interface UnmonitorInstancesResult {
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
export interface UpdateCapacityManagerMonitoredTagKeysRequest {
  /**
   * The tag keys to activate for monitoring. Once activated, these tag keys will be included as dimensions in capacity metric data.
   *
   * @public
   */
  ActivateTagKeys?: string[] | undefined;

  /**
   * The tag keys to deactivate. Deactivated tag keys will no longer be included as dimensions in capacity metric data.
   *
   * @public
   */
  DeactivateTagKeys?: string[] | undefined;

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
export interface UpdateCapacityManagerMonitoredTagKeysResult {
  /**
   * The list of tag keys affected by the update, including their current status and metadata.
   *
   * @public
   */
  CapacityManagerTagKeys?: CapacityManagerMonitoredTagKey[] | undefined;
}

/**
 * @public
 */
export interface UpdateCapacityManagerOrganizationsAccessRequest {
  /**
   * Specifies whether to enable or disable cross-account access for Amazon Web Services Organizations. When enabled, Capacity Manager
   * aggregates data from all accounts in your organization.
   *
   * @public
   */
  OrganizationsAccess: boolean | undefined;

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
export interface UpdateCapacityManagerOrganizationsAccessResult {
  /**
   * The current status of Capacity Manager after the update operation.
   *
   * @public
   */
  CapacityManagerStatus?: CapacityManagerStatus | undefined;

  /**
   * The updated Organizations access setting indicating whether cross-account data aggregation is enabled.
   *
   * @public
   */
  OrganizationsAccess?: boolean | undefined;
}

/**
 * @public
 */
export interface UpdateInterruptibleCapacityReservationAllocationRequest {
  /**
   * The ID of the source Capacity Reservation containing the interruptible allocation to modify.
   *
   * @public
   */
  CapacityReservationId: string | undefined;

  /**
   * The new number of instances to allocate. Enter a higher number to add more capacity to share, or a lower number to reclaim capacity to
   * your source Capacity Reservation.
   *
   * @public
   */
  TargetInstanceCount?: number | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * Specifies the updated behavior for the interruptible Capacity Reservation when you reduce its allocation to zero instances. Specify
   * `retain` to keep the interruptible Capacity Reservation active at zero capacity so that you can allocate instances to it again later.
   * Specify `default` to cancel the interruptible Capacity Reservation and return the capacity to your source Capacity Reservation.
   *
   * @public
   */
  ZeroSizePreference?: ZeroSizePreference | undefined;
}

/**
 * @public
 */
export interface UpdateInterruptibleCapacityReservationAllocationResult {
  /**
   * The ID of the interruptible Capacity Reservation that was modified.
   *
   * @public
   */
  InterruptibleCapacityReservationId?: string | undefined;

  /**
   * The ID of the source Capacity Reservation to which capacity was reclaimed or from which capacity was allocated.
   *
   * @public
   */
  SourceCapacityReservationId?: string | undefined;

  /**
   * The current number of instances allocated to the interruptible reservation.
   *
   * @public
   */
  InstanceCount?: number | undefined;

  /**
   * The requested number of instances for the interruptible Capacity Reservation.
   *
   * @public
   */
  TargetInstanceCount?: number | undefined;

  /**
   * The current status of the allocation (updating during reclamation, active when complete).
   *
   * @public
   */
  Status?: InterruptibleCapacityReservationAllocationStatus | undefined;

  /**
   * The interruption type for the interruptible reservation.
   *
   * @public
   */
  InterruptionType?: InterruptionType | undefined;
}

/**
 * Describes the description of a security group rule.
 *
 * You can use this when you want to update the security group rule description for either an inbound or outbound rule.
 *
 * @public
 */
export interface SecurityGroupRuleDescription {
  /**
   * The ID of the security group rule.
   *
   * @public
   */
  SecurityGroupRuleId?: string | undefined;

  /**
   * The description of the security group rule.
   *
   * @public
   */
  Description?: string | undefined;
}

/**
 * @public
 */
export interface UpdateSecurityGroupRuleDescriptionsEgressRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the security group. You must specify either the security group ID or the security group name in the request. For security
   * groups in a nondefault VPC, you must specify the security group ID.
   *
   * @public
   */
  GroupId?: string | undefined;

  /**
   * [Default VPC] The name of the security group. You must specify either the security group ID or the security group name.
   *
   * @public
   */
  GroupName?: string | undefined;

  /**
   * The IP permissions for the security group rule. You must specify either the IP permissions or the description.
   *
   * @public
   */
  IpPermissions?: IpPermission[] | undefined;

  /**
   * The description for the egress security group rules. You must specify either the description or the IP permissions.
   *
   * @public
   */
  SecurityGroupRuleDescriptions?: SecurityGroupRuleDescription[] | undefined;
}

/**
 * @public
 */
export interface UpdateSecurityGroupRuleDescriptionsEgressResult {
  /**
   * Returns `true` if the request succeeds; otherwise, returns an error.
   *
   * @public
   */
  Return?: boolean | undefined;
}

/**
 * @public
 */
export interface UpdateSecurityGroupRuleDescriptionsIngressRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the security group. You must specify either the security group ID or the security group name in the request. For security
   * groups in a nondefault VPC, you must specify the security group ID.
   *
   * @public
   */
  GroupId?: string | undefined;

  /**
   * [Default VPC] The name of the security group. You must specify either the security group ID or the security group name. For security
   * groups in a nondefault VPC, you must specify the security group ID.
   *
   * @public
   */
  GroupName?: string | undefined;

  /**
   * The IP permissions for the security group rule. You must specify either IP permissions or a description.
   *
   * @public
   */
  IpPermissions?: IpPermission[] | undefined;

  /**
   * The description for the ingress security group rules. You must specify either a description or IP permissions.
   *
   * @public
   */
  SecurityGroupRuleDescriptions?: SecurityGroupRuleDescription[] | undefined;
}

/**
 * @public
 */
export interface UpdateSecurityGroupRuleDescriptionsIngressResult {
  /**
   * Returns `true` if the request succeeds; otherwise, returns an error.
   *
   * @public
   */
  Return?: boolean | undefined;
}

/**
 * @public
 */
export interface ValidateSecurityGroupQuotasForInterfaceRequest {
  /**
   * The IDs of the security groups to validate for association with a single network interface. You must specify at least one ID, and each
   * ID must be unique. The number of IDs cannot exceed the maximum number of security groups allowed per network interface.
   *
   * @public
   */
  SecurityGroupIds: string[] | undefined;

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
export interface ValidateSecurityGroupQuotasForInterfaceResult {
  /**
   * Specifies whether the specified security groups can be associated with a single network interface without exceeding the quotas. If
   * associating the security groups would exceed a quota, the operation returns an error.
   *
   * @public
   */
  Valid?: boolean | undefined;
}

/**
 * @public
 */
export interface WithdrawByoipCidrRequest {
  /**
   * The address range, in CIDR notation.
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
export interface WithdrawByoipCidrResult {
  /**
   * Information about the address pool.
   *
   * @public
   */
  ByoipCidr?: ByoipCidr | undefined;
}
