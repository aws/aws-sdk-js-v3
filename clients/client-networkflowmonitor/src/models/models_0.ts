// smithy-typescript generated code
import type {
  DestinationCategory,
  FilterOperator,
  MetricUnit,
  MonitorLocalResourceType,
  MonitorMetric,
  MonitorRemoteResourceType,
  MonitorStatus,
  OrgMembershipStatus,
  PerformanceMonitorQueryType,
  PerformanceMonitorTargetType,
  PerformanceMonitorType,
  QueryStatus,
  ScopeCoverageStatus,
  ScopeStatus,
  TargetType,
  WorkloadInsightsMetric,
} from "./enums";

/**
 * An account that you can add to the monitoring scope for a monitor, so that Network Flow Monitor can resolve the network paths for
 * traffic to and from resources in the account.
 *
 * @public
 */
export interface AccountToAdd {
  /**
   * The ID of the account that you can add to the monitoring scope.
   *
   * @public
   */
  accountId: string | undefined;

  /**
   * The Amazon Web Services Region of the traffic that Network Flow Monitor identified for the account.
   *
   * @public
   */
  region: string | undefined;

  /**
   * Whether the account is a member of the same organization as the account that owns the monitor. The membership status can be one of the
   * following
   *
   * - `IN_ORG`: The account is a member of the same organization.
   * - `NOT_IN_ORG`: The account isn't a member of the same organization.
   * - `UNKNOWN`: Network Flow Monitor can't determine the organization membership of the account.
   *
   * @public
   */
  membership: OrgMembershipStatus | undefined;
}

/**
 * The geographic location of the client for a network flow.
 *
 * @public
 */
export interface ClientLocation {
  /**
   * The city where the client is located.
   *
   * @public
   */
  city?: string | undefined;

  /**
   * The subdivision, such as a state or province, where the client is located.
   *
   * @public
   */
  subdivision?: string | undefined;

  /**
   * The country where the client is located.
   *
   * @public
   */
  country?: string | undefined;
}

/**
 * The network that an address in a network flow belongs to.
 *
 * @public
 */
export interface Network {
  /**
   * The name of the autonomous system that the network belongs to.
   *
   * @public
   */
  asName?: string | undefined;

  /**
   * The autonomous system number (ASN) of the autonomous system that the network belongs to.
   *
   * @public
   */
  asNumber?: number | undefined;
}

/**
 * Additional information about a network flow, such as the network that the remote address belongs to and the location of the client.
 *
 * @public
 */
export interface AdditionalFlowInfo {
  /**
   * The network that the remote address of the network flow belongs to.
   *
   * @public
   */
  network?: Network | undefined;

  /**
   * The location of the client for the network flow.
   *
   * @public
   */
  clientLocation?: ClientLocation | undefined;
}

/**
 * A local resource is the host where the agent is installed. Local resources can be a a subnet, a VPC, an Availability Zone, an EKS
 * cluster or an Amazon Web Services Region.
 *
 * @public
 */
export interface MonitorLocalResource {
  /**
   * The type of the local resource. Valid values are `AWS::EC2::VPC` `AWS::AvailabilityZone`, `AWS::EC2::Subnet`, `AWS::EKS::Cluster`, or
   * `AWS::Region`.
   *
   * @public
   */
  type: MonitorLocalResourceType | undefined;

  /**
   * The identifier of the local resource. The values you can specify are the following:
   *
   * - For a VPC, subnet or EKS cluster, this identifier is the VPC Amazon Resource Name (ARN), subnet ARN or cluster ARN.
   * - For an Availability Zone, this identifier is the AZ name, for example, us-west-2b.
   * - For a Region, this identifier is the Region name, for example, us-west-2.
   *
   * @public
   */
  identifier: string | undefined;
}

/**
 * A remote resource is the other endpoint in a network flow. That is, one endpoint is the local resource and the other is the remote
 * resource. The values you can specify are the following:
 *
 * - For a VPC or subnet, this identifier is the VPC Amazon Resource Name (ARN) or subnet ARN.
 * - For a service, this identifier is one of the following strings: `S3` or `DynamoDB`.
 * - For an Availability Zone, this identifier is the AZ name, for example, us-west-2b.
 * - For a Region, this identifier is the Region name, for example, us-west-2.
 *
 * When a remote resource is an Amazon Web Services Region, Network Flow Monitor provides network performance measurements up to the edge
 * of the Region that you specify.
 *
 * @public
 */
export interface MonitorRemoteResource {
  /**
   * The type of the remote resource. Valid values are `AWS::EC2::VPC` `AWS::AvailabilityZone`, `AWS::EC2::Subnet`, `AWS::AWSService`, or
   * `AWS::Region`.
   *
   * @public
   */
  type: MonitorRemoteResourceType | undefined;

  /**
   * The identifier of the remote resource. For a VPC or subnet, this identifier is the VPC Amazon Resource Name (ARN) or subnet ARN. For an
   * Availability Zone, this identifier is the AZ name, for example, us-west-2b. For an Amazon Web Services Region , this identifier is the
   * Region name, for example, us-west-2.
   *
   * @public
   */
  identifier: string | undefined;
}

/**
 * @public
 */
export interface CreateMonitorInput {
  /**
   * The name of the monitor.
   *
   * @public
   */
  monitorName: string | undefined;

  /**
   * The local resources to monitor. A local resource in a workload is the location of the host, or hosts, where the Network Flow Monitor
   * agent is installed. For example, if a workload consists of an interaction between a web service and a backend database (for example,
   * Amazon Dynamo DB), the subnet with the EC2 instance that hosts the web service, which also runs the agent, is the local resource.
   *
   * Be aware that all local resources must belong to the current Region.
   *
   * @public
   */
  localResources: MonitorLocalResource[] | undefined;

  /**
   * The remote resources to monitor. A remote resource is the other endpoint in the bi-directional flow of a workload, with a local
   * resource. For example, Amazon Dynamo DB can be a remote resource.
   *
   * When you specify remote resources, be aware that specific combinations of resources are allowed and others are not, including the
   * following constraints:
   *
   * - All remote resources that you specify must all belong to a single Region.
   * - If you specify Amazon Web Services services as remote resources, any other remote resources that you specify must be in the current
   *   Region.
   * - When you specify a remote resource for another Region, you can only specify the `Region` resource type. You cannot specify a subnet,
   *   VPC, or Availability Zone in another Region.
   * - If you leave the `RemoteResources` parameter empty, the monitor will include all network flows that terminate in the current Region.
   *
   * @public
   */
  remoteResources?: MonitorRemoteResource[] | undefined;

  /**
   * The Amazon Resource Name (ARN) of the scope for the monitor.
   *
   * @public
   */
  scopeArn: string | undefined;

  /**
   * A unique, case-sensitive string of up to 64 ASCII characters that you specify to make an idempotent API request. Don't reuse the same
   * client token for other API requests.
   *
   * @public
   */
  clientToken?: string | undefined;

  /**
   * The tags for a monitor. You can add a maximum of 200 tags.
   *
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface CreateMonitorOutput {
  /**
   * The Amazon Resource Name (ARN) of the monitor.
   *
   * @public
   */
  monitorArn: string | undefined;

  /**
   * The name of the monitor.
   *
   * @public
   */
  monitorName: string | undefined;

  /**
   * The status of a monitor. The status can be one of the following
   *
   * - `PENDING`: The monitor is in the process of being created.
   * - `ACTIVE`: The monitor is active.
   * - `INACTIVE`: The monitor is inactive.
   * - `ERROR`: Monitor creation failed due to an error.
   * - `DELETING`: The monitor is in the process of being deleted.
   *
   * @public
   */
  monitorStatus: MonitorStatus | undefined;

  /**
   * The local resources to monitor. A local resource in a workload is the location of hosts where the Network Flow Monitor agent is
   * installed.
   *
   * @public
   */
  localResources: MonitorLocalResource[] | undefined;

  /**
   * The remote resources to monitor. A remote resource is the other endpoint specified for the network flow of a workload, with a local
   * resource. For example, Amazon Dynamo DB can be a remote resource.
   *
   * @public
   */
  remoteResources: MonitorRemoteResource[] | undefined;

  /**
   * The date and time when the monitor was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The last date and time that the monitor was modified.
   *
   * @public
   */
  modifiedAt: Date | undefined;

  /**
   * The tags for a monitor.
   *
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * A resource that a performance monitor tracks network performance for.
 *
 * @public
 */
export interface PerformanceMonitorTarget {
  /**
   * The type of the resource that you want Network Flow Monitor to track network performance for. Specify `AWS::EC2::VPC`.
   *
   * @public
   */
  type: PerformanceMonitorTargetType | undefined;

  /**
   * The Amazon Resource Name (ARN) of the resource that you want Network Flow Monitor to track network performance for.
   *
   * @public
   */
  identifier: string | undefined;
}

/**
 * @public
 */
export interface CreatePerformanceMonitorInput {
  /**
   * The name of the performance monitor.
   *
   * @public
   */
  monitorName: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the scope for the performance monitor.
   *
   * @public
   */
  scopeArn?: string | undefined;

  /**
   * The resources to monitor. Each target identifies a resource, currently a VPC, for which you can track network performance. For a VPC,
   * specify the VPC ARN.
   *
   * @public
   */
  targets: PerformanceMonitorTarget[] | undefined;

  /**
   * A unique, case-sensitive string of up to 64 ASCII characters that you specify to make an idempotent API request. If the token matches a
   * previous request, the service ignores the request without returning an error. Don't reuse the same client token for other API requests.
   *
   * @public
   */
  clientToken?: string | undefined;

  /**
   * The tags for a performance monitor. You can add a maximum of 200 tags.
   *
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface CreatePerformanceMonitorOutput {
  /**
   * The Amazon Resource Name (ARN) of the performance monitor.
   *
   * @public
   */
  monitorArn: string | undefined;

  /**
   * The name of the performance monitor.
   *
   * @public
   */
  monitorName: string | undefined;

  /**
   * The status of a performance monitor. The status can be one of the following
   *
   * - `PENDING`: The performance monitor is in the process of being created.
   * - `ACTIVE`: The performance monitor is active.
   * - `INACTIVE`: The performance monitor is inactive.
   * - `ERROR`: The performance monitor can't be created or updated.
   * - `DELETING`: The performance monitor is in the process of being deleted.
   *
   * @public
   */
  monitorStatus: MonitorStatus | undefined;

  /**
   * The type of resource that you monitor determines the type of the performance monitor.
   *
   * @public
   */
  monitorType: PerformanceMonitorType | undefined;

  /**
   * The resources that the performance monitor tracks network performance for.
   *
   * @public
   */
  targets: PerformanceMonitorTarget[] | undefined;

  /**
   * The date and time when the performance monitor was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The date and time when the performance monitor was last modified.
   *
   * @public
   */
  modifiedAt: Date | undefined;

  /**
   * The tags for a performance monitor.
   *
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * A target ID is an internally-generated identifier for a target. A target allows you to identify all the resources in a Network Flow
 * Monitor scope. Currently, a target is always an Amazon Web Services account.
 *
 * @public
 */
export type TargetId =
  | TargetId.AccountIdMember
  | TargetId.$UnknownMember;

/**
 * @public
 */
export namespace TargetId {
  /**
   * The identifier for the account for a target.
   *
   * @public
   */
  export interface AccountIdMember {
    accountId: string;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    accountId?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    accountId: (value: string) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * A target identifier is a pair of identifying information for a scope that is included in a target. A target identifier is made up of a
 * target ID and a target type. Currently the target ID is always an account ID and the target type is always ACCOUNT.
 *
 * @public
 */
export interface TargetIdentifier {
  /**
   * The identifier for a target, which is currently always an account ID .
   *
   * @public
   */
  targetId: TargetId | undefined;

  /**
   * The type of a target. A target type is currently always `ACCOUNT`.
   *
   * @public
   */
  targetType: TargetType | undefined;
}

/**
 * A target resource in a scope. The resource is identified by a Region and an account, defined by a target identifier. A target
 * identifier is made up of a target ID (currently always an account ID) and a target type (currently always `ACCOUNT`).
 *
 * @public
 */
export interface TargetResource {
  /**
   * A target identifier is a pair of identifying information for a scope. A target identifier is made up of a targetID (currently always an
   * account ID) and a targetType (currently always an account).
   *
   * @public
   */
  targetIdentifier: TargetIdentifier | undefined;

  /**
   * The Amazon Web Services Region for the scope.
   *
   * @public
   */
  region: string | undefined;
}

/**
 * @public
 */
export interface CreateScopeInput {
  /**
   * The targets to define the scope to be monitored. A target is an array of targetResources, which are currently Region-account pairs,
   * defined by targetResource constructs.
   *
   * @public
   */
  targets: TargetResource[] | undefined;

  /**
   * A unique, case-sensitive string of up to 64 ASCII characters that you specify to make an idempotent API request. Don't reuse the same
   * client token for other API requests.
   *
   * @public
   */
  clientToken?: string | undefined;

  /**
   * The tags for a scope. You can add a maximum of 200 tags.
   *
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface CreateScopeOutput {
  /**
   * The identifier for the scope that includes the resources you want to get metrics for. A scope ID is an internally-generated identifier
   * that includes all the resources for a specific root account.
   *
   * @public
   */
  scopeId: string | undefined;

  /**
   * The status for a scope. The status can be one of the following: `SUCCEEDED`, `IN_PROGRESS`, `FAILED`, `DEACTIVATING`, or `DEACTIVATED`.
   *
   * A status of `DEACTIVATING` means that you've requested a scope to be deactivated and Network Flow Monitor is in the process of
   * deactivating the scope. A status of `DEACTIVATED` means that the deactivating process is complete.
   *
   * @public
   */
  status: ScopeStatus | undefined;

  /**
   * The Amazon Resource Name (ARN) of the scope.
   *
   * @public
   */
  scopeArn: string | undefined;

  /**
   * The tags for a scope.
   *
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface DeleteMonitorInput {
  /**
   * The name of the monitor to delete.
   *
   * @public
   */
  monitorName: string | undefined;
}

/**
 * @public
 */
export interface DeleteMonitorOutput {}

/**
 * @public
 */
export interface DeletePerformanceMonitorInput {
  /**
   * The name of the performance monitor.
   *
   * @public
   */
  monitorName: string | undefined;
}

/**
 * @public
 */
export interface DeletePerformanceMonitorOutput {}

/**
 * @public
 */
export interface DeleteScopeInput {
  /**
   * The identifier for the scope that includes the resources you want to get data results for. A scope ID is an internally-generated
   * identifier that includes all the resources for a specific root account.
   *
   * @public
   */
  scopeId: string | undefined;
}

/**
 * @public
 */
export interface DeleteScopeOutput {}

/**
 * A filter for a query, to return a subset of the results.
 *
 * @public
 */
export interface FilterParameter {
  /**
   * The name of the field that you want to filter on. The fields that you can specify depend on the type of query.
   *
   * @public
   */
  field: string | undefined;

  /**
   * The operator to use to compare the field with the values that you specify. The operator can be one of the following
   *
   * - `EQUALS`: The field matches a single value.
   * - `NOT_EQUALS`: The field doesn't match a single value.
   * - `IN`: The field matches any one of several values.
   * - `CONTAINS`: The field contains a value.
   *
   * @public
   */
  operator: FilterOperator | undefined;

  /**
   * The values to compare the field with.
   *
   * @public
   */
  values: string[] | undefined;
}

/**
 * @public
 */
export interface GetMonitorInput {
  /**
   * The name of the monitor.
   *
   * @public
   */
  monitorName: string | undefined;
}

/**
 * @public
 */
export interface GetMonitorOutput {
  /**
   * The Amazon Resource Name (ARN) of the monitor.
   *
   * @public
   */
  monitorArn: string | undefined;

  /**
   * The name of the monitor.
   *
   * @public
   */
  monitorName: string | undefined;

  /**
   * The status of a monitor. The status can be one of the following
   *
   * - `PENDING`: The monitor is in the process of being created.
   * - `ACTIVE`: The monitor is active.
   * - `INACTIVE`: The monitor is inactive.
   * - `ERROR`: Monitor creation failed due to an error.
   * - `DELETING`: The monitor is in the process of being deleted.
   *
   * @public
   */
  monitorStatus: MonitorStatus | undefined;

  /**
   * The local resources to monitor. A local resource in a workload is the location of the hosts where the Network Flow Monitor agent is
   * installed.
   *
   * @public
   */
  localResources: MonitorLocalResource[] | undefined;

  /**
   * The remote resources to monitor. A remote resource is the other endpoint specified for the network flow of a workload, with a local
   * resource. For example, Amazon Dynamo DB can be a remote resource.
   *
   * @public
   */
  remoteResources: MonitorRemoteResource[] | undefined;

  /**
   * The date and time when the monitor was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The date and time when the monitor was last modified.
   *
   * @public
   */
  modifiedAt: Date | undefined;

  /**
   * The tags for a monitor.
   *
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface GetMonitorScopeSuggestionsInput {
  /**
   * The Amazon Resource Name (ARN) of the monitor that you want to return scope suggestions for.
   *
   * @public
   */
  monitorArn: string | undefined;

  /**
   * The number of query results that you want to return with this call.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The token for the next set of results. You receive this token from a previous call.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface GetMonitorScopeSuggestionsOutput {
  /**
   * The coverage status of the monitoring scope for the monitor. The status can be one of the following
   *
   * - `COMPLETE`: The scope includes every account that sends traffic to, or receives traffic from, resources in the monitor.
   * - `INCOMPLETE`: There are accounts that you can add to the scope.
   * - `PENDING`: Network Flow Monitor is determining the coverage of the scope.
   * - `STALE`: The coverage of the scope was last determined too long ago to be current.
   *
   * @public
   */
  status: ScopeCoverageStatus | undefined;

  /**
   * The accounts that you can add to the monitoring scope, so that Network Flow Monitor can resolve the network paths for traffic to and
   * from resources in those accounts.
   *
   * @public
   */
  accountsToAdd: AccountToAdd[] | undefined;

  /**
   * The token for the next set of results. You receive this token from a previous call.
   *
   * @public
   */
  nextToken?: string | undefined;

  /**
   * The date and time when Network Flow Monitor last determined the coverage of the monitoring scope.
   *
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface GetPerformanceMonitorInput {
  /**
   * The name of the performance monitor.
   *
   * @public
   */
  monitorName: string | undefined;
}

/**
 * @public
 */
export interface GetPerformanceMonitorOutput {
  /**
   * The Amazon Resource Name (ARN) of the performance monitor.
   *
   * @public
   */
  monitorArn: string | undefined;

  /**
   * The name of the performance monitor.
   *
   * @public
   */
  monitorName: string | undefined;

  /**
   * The status of a performance monitor. The status can be one of the following
   *
   * - `PENDING`: The performance monitor is in the process of being created.
   * - `ACTIVE`: The performance monitor is active.
   * - `INACTIVE`: The performance monitor is inactive.
   * - `ERROR`: The performance monitor can't be created or updated.
   * - `DELETING`: The performance monitor is in the process of being deleted.
   *
   * @public
   */
  monitorStatus: MonitorStatus | undefined;

  /**
   * The type of resource that you monitor determines the type of the performance monitor.
   *
   * @public
   */
  monitorType: PerformanceMonitorType | undefined;

  /**
   * The resources that the performance monitor tracks network performance for.
   *
   * @public
   */
  targets: PerformanceMonitorTarget[] | undefined;

  /**
   * The date and time when the performance monitor was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The date and time when the performance monitor was last modified.
   *
   * @public
   */
  modifiedAt: Date | undefined;

  /**
   * The tags for a performance monitor.
   *
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface GetQueryResultsMonitorTopContributorsInput {
  /**
   * The name of the monitor.
   *
   * @public
   */
  monitorName: string | undefined;

  /**
   * The identifier for the query. A query ID is an internally-generated identifier for a specific query returned from an API call to create
   * a query.
   *
   * @public
   */
  queryId: string | undefined;

  /**
   * The token for the next set of results. You receive this token from a previous call.
   *
   * @public
   */
  nextToken?: string | undefined;

  /**
   * The number of query results that you want to return with this call.
   *
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * Meta data about Kubernetes resources.
 *
 * @public
 */
export interface KubernetesMetadata {
  /**
   * The service name for a local resource.
   *
   * @public
   */
  localServiceName?: string | undefined;

  /**
   * The name of the pod for a local resource.
   *
   * @public
   */
  localPodName?: string | undefined;

  /**
   * The namespace of the pod for a local resource.
   *
   * @public
   */
  localPodNamespace?: string | undefined;

  /**
   * The service name for a remote resource.
   *
   * @public
   */
  remoteServiceName?: string | undefined;

  /**
   * The name of the pod for a remote resource.
   *
   * @public
   */
  remotePodName?: string | undefined;

  /**
   * The namespace of the pod for a remote resource.
   *
   * @public
   */
  remotePodNamespace?: string | undefined;
}

/**
 * A section of the network that a network flow has traveled through.
 *
 * @public
 */
export interface TraversedComponent {
  /**
   * The identifier for the traversed component.
   *
   * @public
   */
  componentId?: string | undefined;

  /**
   * The type of component that was traversed.
   *
   * @public
   */
  componentType?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of a traversed component.
   *
   * @public
   */
  componentArn?: string | undefined;

  /**
   * The service name for the traversed component.
   *
   * @public
   */
  serviceName?: string | undefined;
}

/**
 * A set of information for a top contributor network flow in a monitor. In a monitor, Network Flow Monitor returns information about the
 * network flows for top contributors for each metric. Top contributors are network flows with the top values for each metric type.
 *
 * @public
 */
export interface MonitorTopContributorsRow {
  /**
   * The IP address of the local resource for a top contributor network flow.
   *
   * @public
   */
  localIp?: string | undefined;

  /**
   * The secure network address translation (SNAT) IP address for a top contributor network flow.
   *
   * @public
   */
  snatIp?: string | undefined;

  /**
   * The instance identifier for the local resource for a top contributor network flow.
   *
   * @public
   */
  localInstanceId?: string | undefined;

  /**
   * The VPC ID for a top contributor network flow for the local resource.
   *
   * @public
   */
  localVpcId?: string | undefined;

  /**
   * The Amazon Web Services Region for the local resource for a top contributor network flow.
   *
   * @public
   */
  localRegion?: string | undefined;

  /**
   * The Availability Zone for the local resource for a top contributor network flow.
   *
   * @public
   */
  localAz?: string | undefined;

  /**
   * The subnet ID for the local resource for a top contributor network flow.
   *
   * @public
   */
  localSubnetId?: string | undefined;

  /**
   * The target port.
   *
   * @public
   */
  targetPort?: number | undefined;

  /**
   * The destination category for a top contributors row. Destination categories can be one of the following:
   *
   * - `INTRA_AZ`: Top contributor network flows within a single Availability Zone
   * - `INTER_AZ`: Top contributor network flows between Availability Zones
   * - `INTER_REGION`: Top contributor network flows between Regions (to the edge of another Region)
   * - `INTER_VPC`: Top contributor network flows between VPCs
   * - `AWS_SERVICES`: Top contributor network flows to or from Amazon Web Services services
   * - `UNCLASSIFIED`: Top contributor network flows that do not have a bucket classification
   *
   * @public
   */
  destinationCategory?: DestinationCategory | undefined;

  /**
   * The VPC ID for a top contributor network flow for the remote resource.
   *
   * @public
   */
  remoteVpcId?: string | undefined;

  /**
   * The Amazon Web Services Region for the remote resource for a top contributor network flow.
   *
   * @public
   */
  remoteRegion?: string | undefined;

  /**
   * The Availability Zone for the remote resource for a top contributor network flow.
   *
   * @public
   */
  remoteAz?: string | undefined;

  /**
   * The subnet ID for the remote resource for a top contributor network flow.
   *
   * @public
   */
  remoteSubnetId?: string | undefined;

  /**
   * The instance identifier for the remote resource for a top contributor network flow.
   *
   * @public
   */
  remoteInstanceId?: string | undefined;

  /**
   * The IP address of the remote resource for a top contributor network flow.
   *
   * @public
   */
  remoteIp?: string | undefined;

  /**
   * The destination network address translation (DNAT) IP address for a top contributor network flow.
   *
   * @public
   */
  dnatIp?: string | undefined;

  /**
   * The value of the metric for a top contributor network flow.
   *
   * @public
   */
  value?: number | undefined;

  /**
   * The constructs traversed by a network flow.
   *
   * @public
   */
  traversedConstructs?: TraversedComponent[] | undefined;

  /**
   * Meta data about Kubernetes resources.
   *
   * @public
   */
  kubernetesMetadata?: KubernetesMetadata | undefined;

  /**
   * The Amazon Resource Name (ARN) of a local resource.
   *
   * @public
   */
  localInstanceArn?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of a local subnet.
   *
   * @public
   */
  localSubnetArn?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of a local VPC.
   *
   * @public
   */
  localVpcArn?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of a remote resource.
   *
   * @public
   */
  remoteInstanceArn?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of a remote subnet.
   *
   * @public
   */
  remoteSubnetArn?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of a remote VPC.
   *
   * @public
   */
  remoteVpcArn?: string | undefined;

  /**
   * Additional information about the network flow, such as the network that the remote address belongs to and the location of the client.
   *
   * @public
   */
  additionalFlowInfo?: AdditionalFlowInfo | undefined;
}

/**
 * @public
 */
export interface GetQueryResultsMonitorTopContributorsOutput {
  /**
   * The units for a metric returned by the query.
   *
   * @public
   */
  unit?: MetricUnit | undefined;

  /**
   * The top contributor network flows overall for a specific metric type, for example, the number of retransmissions.
   *
   * @public
   */
  topContributors?: MonitorTopContributorsRow[] | undefined;

  /**
   * The token for the next set of results. You receive this token from a previous call.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface GetQueryResultsPerformanceMonitorInput {
  /**
   * The name of the performance monitor.
   *
   * @public
   */
  monitorName: string | undefined;

  /**
   * The identifier for the query. A query ID is an internally-generated identifier for a specific query returned from an API call to start
   * a query.
   *
   * @public
   */
  queryId: string | undefined;

  /**
   * The token for the next set of results. You receive this token from a previous call.
   *
   * @public
   */
  nextToken?: string | undefined;

  /**
   * The number of query results that you want to return with this call.
   *
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * A column that a query returns, with its name and data type.
 *
 * @public
 */
export interface QueryField {
  /**
   * The name of the column.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The data type of the values in the column.
   *
   * @public
   */
  type: string | undefined;
}

/**
 * @public
 */
export interface GetQueryResultsPerformanceMonitorOutput {
  /**
   * The columns that the query returns, in the order that the values for each row appear in `data`.
   *
   * @public
   */
  fields: QueryField[] | undefined;

  /**
   * The results of the query. Each row contains the values for the columns that `fields` describes, in the same order.
   *
   * @public
   */
  data: (string | null)[][] | undefined;

  /**
   * The token for the next set of results. You receive this token from a previous call.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface GetQueryResultsWorkloadInsightsTopContributorsInput {
  /**
   * The identifier for the scope that includes the resources you want to get data results for. A scope ID is an internally-generated
   * identifier that includes all the resources for a specific root account.
   *
   * @public
   */
  scopeId: string | undefined;

  /**
   * The identifier for the query. A query ID is an internally-generated identifier for a specific query returned from an API call to create
   * a query.
   *
   * @public
   */
  queryId: string | undefined;

  /**
   * The token for the next set of results. You receive this token from a previous call.
   *
   * @public
   */
  nextToken?: string | undefined;

  /**
   * The number of query results that you want to return with this call.
   *
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * A row for a top contributor for a scope.
 *
 * @public
 */
export interface WorkloadInsightsTopContributorsRow {
  /**
   * The account ID for a specific row of data.
   *
   * @public
   */
  accountId?: string | undefined;

  /**
   * The subnet identifier for the local resource.
   *
   * @public
   */
  localSubnetId?: string | undefined;

  /**
   * The identifier for the Availability Zone where the local resource is located.
   *
   * @public
   */
  localAz?: string | undefined;

  /**
   * The identifier for the VPC for the local resource.
   *
   * @public
   */
  localVpcId?: string | undefined;

  /**
   * The Amazon Web Services Region where the local resource is located.
   *
   * @public
   */
  localRegion?: string | undefined;

  /**
   * The identifier of a remote resource. For a VPC or subnet, this identifier is the VPC Amazon Resource Name (ARN) or subnet ARN. For an
   * Availability Zone, this identifier is the AZ name, for example, us-west-2b. For an Amazon Web Services Region , this identifier is the
   * Region name, for example, us-west-2.
   *
   * @public
   */
  remoteIdentifier?: string | undefined;

  /**
   * The value for a metric.
   *
   * @public
   */
  value?: number | undefined;

  /**
   * The Amazon Resource Name (ARN) of a local subnet.
   *
   * @public
   */
  localSubnetArn?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of a local VPC.
   *
   * @public
   */
  localVpcArn?: string | undefined;
}

/**
 * @public
 */
export interface GetQueryResultsWorkloadInsightsTopContributorsOutput {
  /**
   * The top contributor network flows overall for a specific metric type, for example, the number of retransmissions.
   *
   * @public
   */
  topContributors?: WorkloadInsightsTopContributorsRow[] | undefined;

  /**
   * The token for the next set of results. You receive this token from a previous call.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface GetQueryResultsWorkloadInsightsTopContributorsDataInput {
  /**
   * The identifier for the scope that includes the resources you want to get data results for. A scope ID is an internally-generated
   * identifier that includes all the resources for a specific root account.
   *
   * @public
   */
  scopeId: string | undefined;

  /**
   * The identifier for the query. A query ID is an internally-generated identifier for a specific query returned from an API call to create
   * a query.
   *
   * @public
   */
  queryId: string | undefined;

  /**
   * The token for the next set of results. You receive this token from a previous call.
   *
   * @public
   */
  nextToken?: string | undefined;

  /**
   * The number of query results that you want to return with this call.
   *
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * A data point for a top contributor network flow in a scope. Network Flow Monitor returns information about the network flows with the
 * top values for each metric type, which are called top contributors.
 *
 * @public
 */
export interface WorkloadInsightsTopContributorsDataPoint {
  /**
   * An array of the timestamps for the data point.
   *
   * @public
   */
  timestamps: Date[] | undefined;

  /**
   * The values for the data point.
   *
   * @public
   */
  values: number[] | undefined;

  /**
   * The label identifying the data point.
   *
   * @public
   */
  label: string | undefined;
}

/**
 * @public
 */
export interface GetQueryResultsWorkloadInsightsTopContributorsDataOutput {
  /**
   * The units for a metric returned by the query.
   *
   * @public
   */
  unit: MetricUnit | undefined;

  /**
   * The datapoints returned by the query.
   *
   * @public
   */
  datapoints: WorkloadInsightsTopContributorsDataPoint[] | undefined;

  /**
   * The token for the next set of results. You receive this token from a previous call.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface GetQueryStatusMonitorTopContributorsInput {
  /**
   * The name of the monitor.
   *
   * @public
   */
  monitorName: string | undefined;

  /**
   * The identifier for the query. A query ID is an internally-generated identifier for a specific query returned from an API call to start
   * a query.
   *
   * @public
   */
  queryId: string | undefined;
}

/**
 * @public
 */
export interface GetQueryStatusMonitorTopContributorsOutput {
  /**
   * When you run a query, use this call to check the status of the query to make sure that the query has `SUCCEEDED` before you review the
   * results.
   *
   * - `QUEUED`: The query is scheduled to run.
   * - `RUNNING`: The query is in progress but not complete.
   * - `SUCCEEDED`: The query completed sucessfully.
   * - `FAILED`: The query failed due to an error.
   * - `CANCELED`: The query was canceled.
   *
   * @public
   */
  status: QueryStatus | undefined;
}

/**
 * @public
 */
export interface GetQueryStatusPerformanceMonitorInput {
  /**
   * The name of the performance monitor.
   *
   * @public
   */
  monitorName: string | undefined;

  /**
   * The identifier for the query. A query ID is an internally-generated identifier for a specific query returned from an API call to start
   * a query.
   *
   * @public
   */
  queryId: string | undefined;
}

/**
 * @public
 */
export interface GetQueryStatusPerformanceMonitorOutput {
  /**
   * When you run a query, use this call to check the status of the query to make sure that the query has `SUCCEEDED` before you review the
   * results.
   *
   * - `QUEUED`: The query is scheduled to run.
   * - `RUNNING`: The query is in progress but not complete.
   * - `SUCCEEDED`: The query completed successfully.
   * - `FAILED`: The query failed due to an error.
   * - `CANCELED`: The query was canceled.
   *
   * @public
   */
  status: QueryStatus | undefined;
}

/**
 * @public
 */
export interface GetQueryStatusWorkloadInsightsTopContributorsInput {
  /**
   * The identifier for the scope that includes the resources you want to get data results for. A scope ID is an internally-generated
   * identifier that includes all the resources for a specific root account.
   *
   * @public
   */
  scopeId: string | undefined;

  /**
   * The identifier for the query. A query ID is an internally-generated identifier for a specific query returned from an API call to start
   * a query.
   *
   * @public
   */
  queryId: string | undefined;
}

/**
 * @public
 */
export interface GetQueryStatusWorkloadInsightsTopContributorsOutput {
  /**
   * When you run a query, use this call to check the status of the query to make sure that the query has `SUCCEEDED` before you review the
   * results.
   *
   * - `QUEUED`: The query is scheduled to run.
   * - `RUNNING`: The query is in progress but not complete.
   * - `SUCCEEDED`: The query completed sucessfully.
   * - `FAILED`: The query failed due to an error.
   * - `CANCELED`: The query was canceled.
   *
   * @public
   */
  status: QueryStatus | undefined;
}

/**
 * @public
 */
export interface GetQueryStatusWorkloadInsightsTopContributorsDataInput {
  /**
   * The identifier for the scope that includes the resources you want to get data results for. A scope ID is an internally-generated
   * identifier that includes all the resources for a specific root account. A scope ID is returned from a `CreateScope` API call.
   *
   * @public
   */
  scopeId: string | undefined;

  /**
   * The identifier for the query. A query ID is an internally-generated identifier for a specific query returned from an API call to start
   * a query.
   *
   * @public
   */
  queryId: string | undefined;
}

/**
 * @public
 */
export interface GetQueryStatusWorkloadInsightsTopContributorsDataOutput {
  /**
   * The status of a query for top contributors data.
   *
   * - `QUEUED`: The query is scheduled to run.
   * - `RUNNING`: The query is in progress but not complete.
   * - `SUCCEEDED`: The query completed sucessfully.
   * - `FAILED`: The query failed due to an error.
   * - `CANCELED`: The query was canceled.
   *
   * @public
   */
  status: QueryStatus | undefined;
}

/**
 * @public
 */
export interface GetScopeInput {
  /**
   * The identifier for the scope that includes the resources you want to get data results for. A scope ID is an internally-generated
   * identifier that includes all the resources for a specific root account. A scope ID is returned from a `CreateScope` API call.
   *
   * @public
   */
  scopeId: string | undefined;
}

/**
 * @public
 */
export interface GetScopeOutput {
  /**
   * The identifier for the scope that includes the resources you want to get data results for. A scope ID is an internally-generated
   * identifier that includes all the resources for a specific root account. A scope ID is returned from a `CreateScope` API call.
   *
   * @public
   */
  scopeId: string | undefined;

  /**
   * The status for a scope. The status can be one of the following: `SUCCEEDED`, `IN_PROGRESS`, `FAILED`, `DEACTIVATING`, or `DEACTIVATED`.
   *
   * A status of `DEACTIVATING` means that you've requested a scope to be deactivated and Network Flow Monitor is in the process of
   * deactivating the scope. A status of `DEACTIVATED` means that the deactivating process is complete.
   *
   * @public
   */
  status: ScopeStatus | undefined;

  /**
   * The Amazon Resource Name (ARN) of the scope.
   *
   * @public
   */
  scopeArn: string | undefined;

  /**
   * The targets to define the scope to be monitored. A target is an array of targetResources, which are currently Region-account pairs,
   * defined by targetResource constructs.
   *
   * @public
   */
  targets: TargetResource[] | undefined;

  /**
   * The tags for a scope.
   *
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface ListMonitorsInput {
  /**
   * The token for the next set of results. You receive this token from a previous call.
   *
   * @public
   */
  nextToken?: string | undefined;

  /**
   * The number of query results that you want to return with this call.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The status of a monitor. The status can be one of the following
   *
   * - `PENDING`: The monitor is in the process of being created.
   * - `ACTIVE`: The monitor is active.
   * - `INACTIVE`: The monitor is inactive.
   * - `ERROR`: Monitor creation failed due to an error.
   * - `DELETING`: The monitor is in the process of being deleted.
   *
   * @public
   */
  monitorStatus?: MonitorStatus | undefined;
}

/**
 * A summary of information about a monitor, including the ARN, the name, and the status.
 *
 * @public
 */
export interface MonitorSummary {
  /**
   * The Amazon Resource Name (ARN) of the monitor.
   *
   * @public
   */
  monitorArn: string | undefined;

  /**
   * The name of the monitor.
   *
   * @public
   */
  monitorName: string | undefined;

  /**
   * The status of a monitor. The status can be one of the following
   *
   * - `PENDING`: The monitor is in the process of being created.
   * - `ACTIVE`: The monitor is active.
   * - `INACTIVE`: The monitor is inactive.
   * - `ERROR`: Monitor creation failed due to an error.
   * - `DELETING`: The monitor is in the process of being deleted.
   *
   * @public
   */
  monitorStatus: MonitorStatus | undefined;
}

/**
 * @public
 */
export interface ListMonitorsOutput {
  /**
   * The monitors that are in an account.
   *
   * @public
   */
  monitors: MonitorSummary[] | undefined;

  /**
   * The token for the next set of results. You receive this token from a previous call.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListPerformanceMonitorsInput {
  /**
   * The token for the next set of results. You receive this token from a previous call.
   *
   * @public
   */
  nextToken?: string | undefined;

  /**
   * The number of performance monitors that you want to return with this call. If you don't specify a value, the default is 25.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The status of the performance monitors that you want to return. If you don't specify a status, Network Flow Monitor returns performance
   * monitors with any status.
   *
   * @public
   */
  monitorStatus?: MonitorStatus | undefined;

  /**
   * The type of the performance monitors that you want to return. If you don't specify a type, Network Flow Monitor returns performance
   * monitors of any type.
   *
   * @public
   */
  monitorType?: PerformanceMonitorType | undefined;
}

/**
 * A summary of information about a performance monitor, including the ARN, the name, the status, and the resources that it tracks network
 * performance for.
 *
 * @public
 */
export interface PerformanceMonitorSummary {
  /**
   * The Amazon Resource Name (ARN) of the performance monitor.
   *
   * @public
   */
  monitorArn: string | undefined;

  /**
   * The name of the performance monitor.
   *
   * @public
   */
  monitorName: string | undefined;

  /**
   * The status of a performance monitor. The status can be one of the following
   *
   * - `PENDING`: The performance monitor is in the process of being created.
   * - `ACTIVE`: The performance monitor is active.
   * - `INACTIVE`: The performance monitor is inactive.
   * - `ERROR`: The performance monitor can't be created or updated.
   * - `DELETING`: The performance monitor is in the process of being deleted.
   *
   * @public
   */
  monitorStatus: MonitorStatus | undefined;

  /**
   * The type of resource that you monitor determines the type of the performance monitor.
   *
   * @public
   */
  monitorType: PerformanceMonitorType | undefined;

  /**
   * The resources that the performance monitor tracks network performance for.
   *
   * @public
   */
  targets?: PerformanceMonitorTarget[] | undefined;
}

/**
 * @public
 */
export interface ListPerformanceMonitorsOutput {
  /**
   * The performance monitors in the account.
   *
   * @public
   */
  monitors: PerformanceMonitorSummary[] | undefined;

  /**
   * The token for the next set of results. You receive this token from a previous call.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListScopesInput {
  /**
   * The token for the next set of results. You receive this token from a previous call.
   *
   * @public
   */
  nextToken?: string | undefined;

  /**
   * The number of query results that you want to return with this call.
   *
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * A summary of information about a scope, including the ARN, target ID, and Amazon Web Services Region.
 *
 * @public
 */
export interface ScopeSummary {
  /**
   * The identifier for the scope that includes the resources that you want to get data results for. A scope ID is an internally-generated
   * identifier that includes all the resources for the accounts in a scope.
   *
   * @public
   */
  scopeId: string | undefined;

  /**
   * The status for a scope. The status can be one of the following: `SUCCEEDED`, `IN_PROGRESS`, `FAILED`, `DEACTIVATING`, or `DEACTIVATED`.
   *
   * A status of `DEACTIVATING` means that you've requested a scope to be deactivated and Network Flow Monitor is in the process of
   * deactivating the scope. A status of `DEACTIVATED` means that the deactivating process is complete.
   *
   * @public
   */
  status: ScopeStatus | undefined;

  /**
   * The Amazon Resource Name (ARN) of the scope.
   *
   * @public
   */
  scopeArn: string | undefined;
}

/**
 * @public
 */
export interface ListScopesOutput {
  /**
   * The scopes returned by the call.
   *
   * @public
   */
  scopes: ScopeSummary[] | undefined;

  /**
   * The token for the next set of results. You receive this token from a previous call.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceInput {
  /**
   * The Amazon Resource Name (ARN) of the resource.
   *
   * @public
   */
  resourceArn: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceOutput {
  /**
   * The tags for a resource.
   *
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface StartQueryMonitorTopContributorsInput {
  /**
   * The name of the monitor.
   *
   * @public
   */
  monitorName: string | undefined;

  /**
   * The timestamp that is the date and time that is the beginning of the period that you want to retrieve results for with your query.
   *
   * @public
   */
  startTime: Date | undefined;

  /**
   * The timestamp that is the date and time end of the period that you want to retrieve results for with your query.
   *
   * @public
   */
  endTime: Date | undefined;

  /**
   * The metric that you want to query top contributors for. That is, you can specify a metric with this call and return the top contributor
   * network flows, for that type of metric, for a monitor and (optionally) within a specific category, such as network flows between
   * Availability Zones.
   *
   * @public
   */
  metricName: MonitorMetric | undefined;

  /**
   * The category that you want to query top contributors for, for a specific monitor. Destination categories can be one of the following:
   *
   * - `INTRA_AZ`: Top contributor network flows within a single Availability Zone
   * - `INTER_AZ`: Top contributor network flows between Availability Zones
   * - `INTER_REGION`: Top contributor network flows between Regions (to the edge of another Region)
   * - `INTER_VPC`: Top contributor network flows between VPCs
   * - `AMAZON_S3`: Top contributor network flows to or from Amazon S3
   * - `AMAZON_DYNAMODB`: Top contributor network flows to or from Amazon Dynamo DB
   * - `UNCLASSIFIED`: Top contributor network flows that do not have a bucket classification
   *
   * @public
   */
  destinationCategory: DestinationCategory | undefined;

  /**
   * The maximum number of top contributors to return.
   *
   * @public
   */
  limit?: number | undefined;
}

/**
 * @public
 */
export interface StartQueryMonitorTopContributorsOutput {
  /**
   * The identifier for the query. A query ID is an internally-generated identifier for a specific query returned from an API call to start
   * a query.
   *
   * @public
   */
  queryId: string | undefined;
}

/**
 * @public
 */
export interface StopQueryMonitorTopContributorsInput {
  /**
   * The name of the monitor.
   *
   * @public
   */
  monitorName: string | undefined;

  /**
   * The identifier for the query. A query ID is an internally-generated identifier for a specific query returned from an API call to create
   * a query.
   *
   * @public
   */
  queryId: string | undefined;
}

/**
 * @public
 */
export interface StopQueryMonitorTopContributorsOutput {}

/**
 * @public
 */
export interface UpdateMonitorInput {
  /**
   * The name of the monitor.
   *
   * @public
   */
  monitorName: string | undefined;

  /**
   * Additional local resources to specify network flows for a monitor, as an array of resources with identifiers and types. A local
   * resource in a workload is the location of hosts where the Network Flow Monitor agent is installed.
   *
   * @public
   */
  localResourcesToAdd?: MonitorLocalResource[] | undefined;

  /**
   * The local resources to remove, as an array of resources with identifiers and types.
   *
   * @public
   */
  localResourcesToRemove?: MonitorLocalResource[] | undefined;

  /**
   * The remote resources to add, as an array of resources with identifiers and types.
   *
   * A remote resource is the other endpoint in the flow of a workload, with a local resource. For example, Amazon Dynamo DB can be a remote
   * resource.
   *
   * @public
   */
  remoteResourcesToAdd?: MonitorRemoteResource[] | undefined;

  /**
   * The remote resources to remove, as an array of resources with identifiers and types.
   *
   * A remote resource is the other endpoint specified for the network flow of a workload, with a local resource. For example, Amazon Dynamo
   * DB can be a remote resource.
   *
   * @public
   */
  remoteResourcesToRemove?: MonitorRemoteResource[] | undefined;

  /**
   * A unique, case-sensitive string of up to 64 ASCII characters that you specify to make an idempotent API request. Don't reuse the same
   * client token for other API requests.
   *
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * @public
 */
export interface UpdateMonitorOutput {
  /**
   * The Amazon Resource Name (ARN) of the monitor.
   *
   * @public
   */
  monitorArn: string | undefined;

  /**
   * The name of the monitor.
   *
   * @public
   */
  monitorName: string | undefined;

  /**
   * The status of a monitor. The status can be one of the following
   *
   * - `PENDING`: The monitor is in the process of being created.
   * - `ACTIVE`: The monitor is active.
   * - `INACTIVE`: The monitor is inactive.
   * - `ERROR`: Monitor creation failed due to an error.
   * - `DELETING`: The monitor is in the process of being deleted.
   *
   * @public
   */
  monitorStatus: MonitorStatus | undefined;

  /**
   * The local resources to monitor. A local resource in a workload is the location of hosts where the Network Flow Monitor agent is
   * installed.
   *
   * @public
   */
  localResources: MonitorLocalResource[] | undefined;

  /**
   * The remote resources updated for a monitor, as an array of resources with identifiers and types.
   *
   * A remote resource is the other endpoint specified for the network flow of a workload, with a local resource. For example, Amazon Dynamo
   * DB can be a remote resource.
   *
   * @public
   */
  remoteResources: MonitorRemoteResource[] | undefined;

  /**
   * The date and time when the monitor was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The last date and time that the monitor was modified.
   *
   * @public
   */
  modifiedAt: Date | undefined;

  /**
   * The tags for a monitor.
   *
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface StartQueryPerformanceMonitorInput {
  /**
   * The name of the performance monitor.
   *
   * @public
   */
  monitorName: string | undefined;

  /**
   * The timestamp that is the date and time that is the beginning of the period that you want to retrieve results for with your query.
   *
   * @public
   */
  startTime: Date | undefined;

  /**
   * The timestamp that is the date and time end of the period that you want to retrieve results for with your query.
   *
   * @public
   */
  endTime: Date | undefined;

  /**
   * The type of query that you want to create. Specify `TOP_PATHS` to return the top paths for the performance monitor.
   *
   * @public
   */
  queryType: PerformanceMonitorQueryType | undefined;

  /**
   * The filters for the query, to return a subset of the top paths. For a `TOP_PATHS` query, you can filter on the following fields:
   *
   * - `local_az_id`: The Availability Zone ID of the local end of a path
   * - `remote_az_id`: The Availability Zone ID of the remote end of a path
   * - `impact_level`: The impact level of a path
   *
   * When you filter on `impact_level`, Network Flow Monitor compares the filter with the most severe impact level for the path over the
   * time period of the query, and the traffic and round-trip time that Network Flow Monitor returns for each path still cover the full time
   * period. Paths that have no impact data don't match an `impact_level` filter, including a `NOT_EQUALS` filter. Network Flow Monitor
   * doesn't filter the subnet pairs within a path by impact level.
   *
   * @public
   */
  filterParameters?: FilterParameter[] | undefined;

  /**
   * The maximum number of top paths that you want the query to return.
   *
   * @public
   */
  limit?: number | undefined;
}

/**
 * @public
 */
export interface StartQueryPerformanceMonitorOutput {
  /**
   * The identifier for the query. A query ID is an internally-generated identifier for a specific query returned from an API call to start
   * a query.
   *
   * @public
   */
  queryId: string | undefined;
}

/**
 * @public
 */
export interface StopQueryPerformanceMonitorInput {
  /**
   * The name of the performance monitor.
   *
   * @public
   */
  monitorName: string | undefined;

  /**
   * The identifier for the query. A query ID is an internally-generated identifier for a specific query returned from an API call to start
   * a query.
   *
   * @public
   */
  queryId: string | undefined;
}

/**
 * @public
 */
export interface StopQueryPerformanceMonitorOutput {}

/**
 * @public
 */
export interface UpdatePerformanceMonitorInput {
  /**
   * The name of the performance monitor.
   *
   * @public
   */
  monitorName: string | undefined;

  /**
   * The resources to add to the performance monitor.
   *
   * @public
   */
  targetsToAdd?: PerformanceMonitorTarget[] | undefined;

  /**
   * The resources to remove from the performance monitor.
   *
   * @public
   */
  targetsToRemove?: PerformanceMonitorTarget[] | undefined;

  /**
   * A unique, case-sensitive string of up to 64 ASCII characters that you specify to make an idempotent API request. If the token matches a
   * previous request, the service ignores the request without returning an error. Don't reuse the same client token for other API requests.
   *
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * @public
 */
export interface UpdatePerformanceMonitorOutput {
  /**
   * The Amazon Resource Name (ARN) of the performance monitor.
   *
   * @public
   */
  monitorArn: string | undefined;

  /**
   * The name of the performance monitor.
   *
   * @public
   */
  monitorName: string | undefined;

  /**
   * The status of a performance monitor. The status can be one of the following
   *
   * - `PENDING`: The performance monitor is in the process of being created.
   * - `ACTIVE`: The performance monitor is active.
   * - `INACTIVE`: The performance monitor is inactive.
   * - `ERROR`: The performance monitor can't be created or updated.
   * - `DELETING`: The performance monitor is in the process of being deleted.
   *
   * @public
   */
  monitorStatus: MonitorStatus | undefined;

  /**
   * The type of resource that you monitor determines the type of the performance monitor.
   *
   * @public
   */
  monitorType: PerformanceMonitorType | undefined;

  /**
   * The resources that the performance monitor tracks network performance for.
   *
   * @public
   */
  targets: PerformanceMonitorTarget[] | undefined;

  /**
   * The date and time when the performance monitor was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The date and time when the performance monitor was last modified.
   *
   * @public
   */
  modifiedAt: Date | undefined;

  /**
   * The tags for a performance monitor.
   *
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface StartQueryWorkloadInsightsTopContributorsInput {
  /**
   * The identifier for the scope that includes the resources you want to get data results for. A scope ID is an internally-generated
   * identifier that includes all the resources for a specific root account. A scope ID is returned from a `CreateScope` API call.
   *
   * @public
   */
  scopeId: string | undefined;

  /**
   * The timestamp that is the date and time that is the beginning of the period that you want to retrieve results for with your query.
   *
   * @public
   */
  startTime: Date | undefined;

  /**
   * The timestamp that is the date and time end of the period that you want to retrieve results for with your query.
   *
   * @public
   */
  endTime: Date | undefined;

  /**
   * The metric that you want to query top contributors for. That is, you can specify this metric to return the top contributor network
   * flows, for this type of metric, for a monitor and (optionally) within a specific category, such as network flows between Availability
   * Zones.
   *
   * @public
   */
  metricName: WorkloadInsightsMetric | undefined;

  /**
   * The destination category for a top contributors row. Destination categories can be one of the following:
   *
   * - `INTRA_AZ`: Top contributor network flows within a single Availability Zone
   * - `INTER_AZ`: Top contributor network flows between Availability Zones
   * - `INTER_REGION`: Top contributor network flows between Regions (to the edge of another Region)
   * - `INTER_VPC`: Top contributor network flows between VPCs
   * - `AWS_SERVICES`: Top contributor network flows to or from Amazon Web Services services
   * - `UNCLASSIFIED`: Top contributor network flows that do not have a bucket classification
   *
   * @public
   */
  destinationCategory: DestinationCategory | undefined;

  /**
   * The maximum number of top contributors to return.
   *
   * @public
   */
  limit?: number | undefined;
}

/**
 * @public
 */
export interface StartQueryWorkloadInsightsTopContributorsOutput {
  /**
   * The identifier for the query. A query ID is an internally-generated identifier for a specific query returned from an API call to start
   * a query.
   *
   * @public
   */
  queryId: string | undefined;
}

/**
 * @public
 */
export interface StartQueryWorkloadInsightsTopContributorsDataInput {
  /**
   * The identifier for the scope that includes the resources you want to get data results for. A scope ID is an internally-generated
   * identifier that includes all the resources for a specific root account.
   *
   * @public
   */
  scopeId: string | undefined;

  /**
   * The timestamp that is the date and time that is the beginning of the period that you want to retrieve results for with your query.
   *
   * @public
   */
  startTime: Date | undefined;

  /**
   * The timestamp that is the date and time end of the period that you want to retrieve results for with your query.
   *
   * @public
   */
  endTime: Date | undefined;

  /**
   * The metric that you want to query top contributors for. That is, you can specify this metric to return the top contributor network
   * flows, for this type of metric, for a monitor and (optionally) within a specific category, such as network flows between Availability
   * Zones.
   *
   * @public
   */
  metricName: WorkloadInsightsMetric | undefined;

  /**
   * The destination category for a top contributors. Destination categories can be one of the following:
   *
   * - `INTRA_AZ`: Top contributor network flows within a single Availability Zone
   * - `INTER_AZ`: Top contributor network flows between Availability Zones
   * - `INTER_REGION`: Top contributor network flows between Regions (to the edge of another Region)
   * - `INTER_VPC`: Top contributor network flows between VPCs
   * - `AWS_SERVICES`: Top contributor network flows to or from Amazon Web Services services
   * - `UNCLASSIFIED`: Top contributor network flows that do not have a bucket classification
   *
   * @public
   */
  destinationCategory: DestinationCategory | undefined;
}

/**
 * @public
 */
export interface StartQueryWorkloadInsightsTopContributorsDataOutput {
  /**
   * The identifier for the query. A query ID is an internally-generated identifier for a specific query returned from an API call to start
   * a query.
   *
   * @public
   */
  queryId: string | undefined;
}

/**
 * @public
 */
export interface StopQueryWorkloadInsightsTopContributorsInput {
  /**
   * The identifier for the scope that includes the resources you want to get data results for. A scope ID is an internally-generated
   * identifier that includes all the resources for a specific root account.
   *
   * @public
   */
  scopeId: string | undefined;

  /**
   * The identifier for the query. A query ID is an internally-generated identifier for a specific query returned from an API call to create
   * a query.
   *
   * @public
   */
  queryId: string | undefined;
}

/**
 * @public
 */
export interface StopQueryWorkloadInsightsTopContributorsOutput {}

/**
 * @public
 */
export interface StopQueryWorkloadInsightsTopContributorsDataInput {
  /**
   * The identifier for the scope that includes the resources you want to get data results for. A scope ID is an internally-generated
   * identifier that includes all the resources for a specific root account.
   *
   * @public
   */
  scopeId: string | undefined;

  /**
   * The identifier for the query. A query ID is an internally-generated identifier for a specific query returned from an API call to create
   * a query.
   *
   * @public
   */
  queryId: string | undefined;
}

/**
 * @public
 */
export interface StopQueryWorkloadInsightsTopContributorsDataOutput {}

/**
 * @public
 */
export interface UpdateScopeInput {
  /**
   * The identifier for the scope that includes the resources you want to get data results for. A scope ID is an internally-generated
   * identifier that includes all the resources for a specific root account.
   *
   * @public
   */
  scopeId: string | undefined;

  /**
   * A list of resources to add to a scope.
   *
   * @public
   */
  resourcesToAdd?: TargetResource[] | undefined;

  /**
   * A list of resources to delete from a scope.
   *
   * @public
   */
  resourcesToDelete?: TargetResource[] | undefined;
}

/**
 * @public
 */
export interface UpdateScopeOutput {
  /**
   * The identifier for the scope that includes the resources you want to get data results for. A scope ID is an internally-generated
   * identifier that includes all the resources for a specific root account.
   *
   * @public
   */
  scopeId: string | undefined;

  /**
   * The status for a scope. The status can be one of the following: `SUCCEEDED`, `IN_PROGRESS`, `FAILED`, `DEACTIVATING`, or `DEACTIVATED`.
   *
   * A status of `DEACTIVATING` means that you've requested a scope to be deactivated and Network Flow Monitor is in the process of
   * deactivating the scope. A status of `DEACTIVATED` means that the deactivating process is complete.
   *
   * @public
   */
  status: ScopeStatus | undefined;

  /**
   * The Amazon Resource Name (ARN) of the scope.
   *
   * @public
   */
  scopeArn: string | undefined;

  /**
   * The tags for a scope.
   *
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface TagResourceInput {
  /**
   * The Amazon Resource Name (ARN) of the resource.
   *
   * @public
   */
  resourceArn: string | undefined;

  /**
   * The tags for a resource.
   *
   * @public
   */
  tags: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface TagResourceOutput {}

/**
 * @public
 */
export interface UntagResourceInput {
  /**
   * The Amazon Resource Name (ARN) of the resource.
   *
   * @public
   */
  resourceArn: string | undefined;

  /**
   * Keys that you specified when you tagged a resource.
   *
   * @public
   */
  tagKeys: string[] | undefined;
}

/**
 * @public
 */
export interface UntagResourceOutput {}
