// smithy-typescript generated code
import type {
  _InstanceType,
  ActivityStatus,
  AllocationStrategy,
  AnalysisStatus,
  AttachmentStatus,
  BatchState,
  CurrencyCodeValues,
  EventType,
  ExcessCapacityTerminationPolicy,
  FindingsFound,
  FleetType,
  FlexCostAllocationNetworkResourceType,
  InstanceInterruptionBehavior,
  KeyType,
  LockState,
  ManagedBy,
  MoveStatus,
  NetworkInterfaceAttribute,
  OfferingClassType,
  OfferingTypeValues,
  OnDemandAllocationStrategy,
  PermissionGroup,
  RecurringChargeFrequency,
  ReplacementStrategy,
  ReservedInstanceState,
  ResourceType,
  RIProductDescription,
  Scope,
  SecondaryInterfaceStatus,
  SecondaryInterfaceType,
  SecondaryInterfaceVlanMode,
  SecondaryNetworkType,
  SecurityGroupVpcAssociationState,
  ServiceLinkVirtualInterfaceConfigurationState,
  SnapshotAttributeName,
  SnapshotState,
  SpotInstanceState,
  SpotInstanceType,
  StorageTier,
  TargetCapacityUnitType,
  Tenancy,
  TieringOperationStatus,
  VerifiedAccessLogDeliveryStatusCode,
  VirtualEdgeNetworkGatewayRouteAnnouncementTarget,
  VirtualEdgeNetworkGatewayRouteBorderScope,
  VirtualEdgeNetworkGatewayRouteFilteredReason,
  VirtualEdgeNetworkGatewayRouteInternetScope,
  VirtualEdgeNetworkGatewayRouteOrigin,
  VirtualEdgeNetworkGatewayRouteStatus,
  VirtualEdgeNetworkGatewayRouteTargetType,
  VolumeAttributeName,
} from "./enums";
import type {
  ActiveInstance,
  AlternatePathHint,
  Explanation,
  FlexCostAllocationPolicyAssociationDescription,
  IamInstanceProfileSpecification,
  IpamPoolAllocation,
  IpamResourceDiscoveryAssociation,
  IpPermission,
  PathComponent,
  ReservedInstancesListing,
  SecurityGroupRule,
  Tag,
  TagSpecification,
  TransitGatewayAttachment,
  TransitGatewayPeeringAttachment,
  TransitGatewayVpcAttachment,
  TrunkInterfaceAssociation,
  UserIdGroupPair,
  VerifiedAccessInstance,
  VerifiedAccessTrustProvider,
} from "./models_0";
import type {
  AttributeValue,
  BlockDeviceMapping,
  ConnectionTrackingSpecificationRequest,
  EnaSrdSpecificationRequest,
  FleetLaunchTemplateSpecification,
  InstanceIpv6Address,
  InstanceRequirements,
  InternetGateway,
  Ipam,
  IpamExternalResourceVerificationToken,
  IpamInternetRegistryAssociation,
  IpamPolicy,
  IpamPool,
  IpamPrefixListResolver,
  IpamPrefixListResolverTarget,
  IpamResourceDiscovery,
  IpamScope,
  Ipv4PrefixSpecificationRequest,
  Ipv6PrefixSpecificationRequest,
  LaunchTemplate,
  LaunchTemplateVersion,
  LocalGatewayRouteTable,
  LocalGatewayRouteTableVirtualInterfaceGroupAssociation,
  LocalGatewayRouteTableVpcAssociation,
  LocalGatewayVirtualInterface,
  LocalGatewayVirtualInterfaceGroup,
  MacModificationTask,
  ManagedPrefixList,
  MetricCategory,
  PrivateIpAddressSpecification,
  Subnet,
} from "./models_1";
import type {
  GroupIdentifier,
  InstanceFlexCostAllocationPolicyDocument,
  NatFlexCostAllocationPolicyDocument,
  NatGateway,
  NetworkAcl,
  NetworkInsightsAccessScope,
  NetworkInsightsPath,
  NetworkInterface,
  NetworkInterfaceAttachment,
  NetworkInterfacePermission,
  PcxFlexCostAllocationPolicyDocument,
  PlacementGroup,
  ReplaceRootVolumeTask,
  RouteServer,
  RouteServerEndpoint,
  RouteServerPeer,
  RouteTable,
  SecondaryNetwork,
  SecondaryNetworkAcl,
  SecondaryNetworkAclAssociation,
  SecondaryNetworkAclEntry,
  SecondarySubnet,
  Snapshot,
  SpotDatafeedSubscription,
  SpotInstanceStateFault,
  TrafficMirrorFilter,
  TrafficMirrorFilterRule,
  TrafficMirrorSession,
  TrafficMirrorTarget,
  TransitGateway,
  TransitGatewayConnect,
  TransitGatewayConnectPeer,
  TransitGatewayMeteringPolicy,
  TransitGatewayMulticastDomain,
  TransitGatewayNetworkFunctionAttachment,
  TransitGatewayPolicyTable,
  TransitGatewayRouteTable,
  TransitGatewayRouteTableAnnouncement,
  VerifiedAccessEndpoint,
  VerifiedAccessGroup,
  VirtualEdgeNetworkGateway,
  VirtualEdgeNetworkGatewayAllowedAdvertisement,
  VirtualEdgeNetworkGatewayRoute,
  VirtualEdgeNetworkGatewayRouteTable,
  VirtualEdgeNetworkGatewayRouteTableAssociation,
  VirtualEdgeNetworkGatewayRouteTarget,
  VirtualEdgeNetworkRouteServerPeer,
} from "./models_2";
import type { Byoasn, Filter, IdFormat } from "./models_3";
import type { AttributeBooleanValue, EventInformation, ProductCode } from "./models_4";

/**
 * @public
 */
export interface DescribeInternetGatewaysRequest {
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
   * The IDs of the internet gateways.
   *
   * Default: Describes all your internet gateways.
   *
   * @public
   */
  InternetGatewayIds?: string[] | undefined;

  /**
   * The filters.
   *
   * - `attachment.state` - The current state of the attachment between the gateway and the VPC (`available`). Present only if a VPC is
   *   attached.
   * - `attachment.vpc-id` - The ID of an attached VPC.
   * - `internet-gateway-id` - The ID of the Internet gateway.
   * - `owner-id` - The ID of the Amazon Web Services account that owns the internet gateway.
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
export interface DescribeInternetGatewaysResult {
  /**
   * Information about the internet gateways.
   *
   * @public
   */
  InternetGateways?: InternetGateway[] | undefined;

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
export interface DescribeIpamByoasnRequest {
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
  MaxResults?: number | undefined;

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
export interface DescribeIpamByoasnResult {
  /**
   * ASN and BYOIP CIDR associations.
   *
   * @public
   */
  Byoasns?: Byoasn[] | undefined;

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
export interface DescribeIpamExternalResourceVerificationTokensRequest {
  /**
   * A check for whether you have the required permissions for the action without actually making the request and provides an error
   * response. If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * One or more filters for the request. For more information about filtering, see [Filtering CLI
   * output](https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-filter.html).
   *
   * Available filters:
   *
   * - `ipam-arn`
   * - `ipam-external-resource-verification-token-arn`
   * - `ipam-external-resource-verification-token-id`
   * - `ipam-id`
   * - `ipam-region`
   * - `state`
   * - `status`
   * - `token-name`
   * - `token-value`
   *
   * @public
   */
  Filters?: Filter[] | undefined;

  /**
   * The token for the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of tokens to return in one page of results.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * Verification token IDs.
   *
   * @public
   */
  IpamExternalResourceVerificationTokenIds?: string[] | undefined;
}

/**
 * @public
 */
export interface DescribeIpamExternalResourceVerificationTokensResult {
  /**
   * The token to use to retrieve the next page of results. This value is `null` when there are no more results to return.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * Verification tokens.
   *
   * @public
   */
  IpamExternalResourceVerificationTokens?: IpamExternalResourceVerificationToken[] | undefined;
}

/**
 * @public
 */
export interface DescribeIpamInternetRegistryAssociationsRequest {
  /**
   * Checks whether you have the required permissions for the operation, without actually making the request, and provides an error
   * response. If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The IDs of the internet registry associations to describe.
   *
   * @public
   */
  IpamInternetRegistryAssociationIds?: string[] | undefined;

  /**
   * The maximum number of results to return in a single call. If not specified, all available results are returned. To retrieve the
   * remaining results, make another call with the returned `nextToken` value.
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
   * One or more filters to apply to the results.
   *
   * @public
   */
  Filters?: Filter[] | undefined;
}

/**
 * @public
 */
export interface DescribeIpamInternetRegistryAssociationsResult {
  /**
   * The token to use to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The internet registry associations.
   *
   * @public
   */
  IpamInternetRegistryAssociations?: IpamInternetRegistryAssociation[] | undefined;
}

/**
 * @public
 */
export interface DescribeIpamPoliciesRequest {
  /**
   * A check for whether you have the required permissions for the action without actually making the request and provides an error
   * response. If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * One or more filters for the IPAM policy description.
   *
   * @public
   */
  Filters?: Filter[] | undefined;

  /**
   * The maximum number of results to return in a single call.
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
   * The IDs of the IPAM policies to describe.
   *
   * @public
   */
  IpamPolicyIds?: string[] | undefined;
}

/**
 * @public
 */
export interface DescribeIpamPoliciesResult {
  /**
   * The token to use to retrieve the next page of results. This value is `null` when there are no more results to return.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * Information about the IPAM policies.
   *
   * An IPAM policy is a set of rules that define how public IPv4 addresses from IPAM pools are allocated to Amazon Web Services resources.
   * Each rule maps an Amazon Web Services service to IPAM pools that the service will use to get IP addresses. A single policy can have
   * multiple rules and be applied to multiple Amazon Web Services Regions. If the IPAM pool run out of addresses then the services fallback
   * to Amazon-provided IP addresses. A policy can be applied to an individual Amazon Web Services account or an entity within Amazon Web
   * Services Organizations.
   *
   * @public
   */
  IpamPolicies?: IpamPolicy[] | undefined;
}

/**
 * @public
 */
export interface DescribeIpamPoolAllocationsRequest {
  /**
   * A check for whether you have the required permissions for the action without actually making the request and provides an error
   * response. If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The IDs of the IPAM pool allocations you want to describe.
   *
   * @public
   */
  IpamPoolAllocationIds?: string[] | undefined;

  /**
   * One or more filters for the request. For more information about filtering, see [Filtering CLI
   * output](https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-filter.html).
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
   * The token for the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface DescribeIpamPoolAllocationsResult {
  /**
   * Information about the IPAM pool allocations.
   *
   * @public
   */
  IpamPoolAllocations?: IpamPoolAllocation[] | undefined;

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
export interface DescribeIpamPoolsRequest {
  /**
   * A check for whether you have the required permissions for the action without actually making the request and provides an error
   * response. If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * One or more filters for the request. For more information about filtering, see [Filtering CLI
   * output](https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-filter.html).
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
   * The token for the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The IDs of the IPAM pools you would like information on.
   *
   * @public
   */
  IpamPoolIds?: string[] | undefined;
}

/**
 * @public
 */
export interface DescribeIpamPoolsResult {
  /**
   * The token to use to retrieve the next page of results. This value is `null` when there are no more results to return.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * Information about the IPAM pools.
   *
   * @public
   */
  IpamPools?: IpamPool[] | undefined;
}

/**
 * @public
 */
export interface DescribeIpamPrefixListResolversRequest {
  /**
   * A check for whether you have the required permissions for the action without actually making the request and provides an error
   * response. If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * One or more filters to limit the results.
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
   * The token for the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The IDs of the IPAM prefix list resolvers to describe. If not specified, all resolvers in your account are described.
   *
   * @public
   */
  IpamPrefixListResolverIds?: string[] | undefined;
}

/**
 * @public
 */
export interface DescribeIpamPrefixListResolversResult {
  /**
   * The token to use to retrieve the next page of results. This value is `null` when there are no more results to return.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * Information about the IPAM prefix list resolvers.
   *
   * @public
   */
  IpamPrefixListResolvers?: IpamPrefixListResolver[] | undefined;
}

/**
 * @public
 */
export interface DescribeIpamPrefixListResolverTargetsRequest {
  /**
   * A check for whether you have the required permissions for the action without actually making the request and provides an error
   * response. If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * One or more filters to limit the results.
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
   * The token for the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The IDs of the IPAM prefix list resolver Targets to describe. If not specified, all targets in your account are described.
   *
   * @public
   */
  IpamPrefixListResolverTargetIds?: string[] | undefined;

  /**
   * The ID of the IPAM prefix list resolver to filter targets by. Only targets associated with this resolver will be returned.
   *
   * @public
   */
  IpamPrefixListResolverId?: string | undefined;
}

/**
 * @public
 */
export interface DescribeIpamPrefixListResolverTargetsResult {
  /**
   * The token to use to retrieve the next page of results. This value is `null` when there are no more results to return.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * Information about the IPAM prefix list resolver Targets.
   *
   * @public
   */
  IpamPrefixListResolverTargets?: IpamPrefixListResolverTarget[] | undefined;
}

/**
 * @public
 */
export interface DescribeIpamResourceDiscoveriesRequest {
  /**
   * A check for whether you have the required permissions for the action without actually making the request and provides an error
   * response. If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The IPAM resource discovery IDs.
   *
   * @public
   */
  IpamResourceDiscoveryIds?: string[] | undefined;

  /**
   * The token for the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of resource discoveries to return in one page of results.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The resource discovery filters.
   *
   * @public
   */
  Filters?: Filter[] | undefined;
}

/**
 * @public
 */
export interface DescribeIpamResourceDiscoveriesResult {
  /**
   * The resource discoveries.
   *
   * @public
   */
  IpamResourceDiscoveries?: IpamResourceDiscovery[] | undefined;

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
export interface DescribeIpamResourceDiscoveryAssociationsRequest {
  /**
   * A check for whether you have the required permissions for the action without actually making the request and provides an error
   * response. If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The resource discovery association IDs.
   *
   * @public
   */
  IpamResourceDiscoveryAssociationIds?: string[] | undefined;

  /**
   * Specify the pagination token from a previous request to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of resource discovery associations to return in one page of results.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The resource discovery association filters.
   *
   * @public
   */
  Filters?: Filter[] | undefined;
}

/**
 * @public
 */
export interface DescribeIpamResourceDiscoveryAssociationsResult {
  /**
   * The resource discovery associations.
   *
   * @public
   */
  IpamResourceDiscoveryAssociations?: IpamResourceDiscoveryAssociation[] | undefined;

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
export interface DescribeIpamsRequest {
  /**
   * A check for whether you have the required permissions for the action without actually making the request and provides an error
   * response. If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * One or more filters for the request. For more information about filtering, see [Filtering CLI
   * output](https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-filter.html).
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
   * The token for the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The IDs of the IPAMs you want information on.
   *
   * @public
   */
  IpamIds?: string[] | undefined;
}

/**
 * @public
 */
export interface DescribeIpamsResult {
  /**
   * The token to use to retrieve the next page of results. This value is `null` when there are no more results to return.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * Information about the IPAMs.
   *
   * @public
   */
  Ipams?: Ipam[] | undefined;
}

/**
 * @public
 */
export interface DescribeIpamScopesRequest {
  /**
   * A check for whether you have the required permissions for the action without actually making the request and provides an error
   * response. If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * One or more filters for the request. For more information about filtering, see [Filtering CLI
   * output](https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-filter.html).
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
   * The token for the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The IDs of the scopes you want information on.
   *
   * @public
   */
  IpamScopeIds?: string[] | undefined;
}

/**
 * @public
 */
export interface DescribeIpamScopesResult {
  /**
   * The token to use to retrieve the next page of results. This value is `null` when there are no more results to return.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The scopes you want information on.
   *
   * @public
   */
  IpamScopes?: IpamScope[] | undefined;
}

/**
 * @public
 */
export interface DescribeIpv6PoolsRequest {
  /**
   * The IDs of the IPv6 address pools.
   *
   * @public
   */
  PoolIds?: string[] | undefined;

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

  /**
   * One or more filters.
   *
   * - `tag`:&lt;key&gt; - The key/value combination of a tag assigned to the resource. Use the tag key in the filter name and the tag value
   *   as the filter value. For example, to find all resources that have a tag with the key `Owner` and the value `TeamA`, specify
   *   `tag:Owner` for the filter name and `TeamA` for the filter value.
   * - `tag-key` - The key of a tag assigned to the resource. Use this filter to find all resources assigned a tag with a specific key,
   *   regardless of the tag value.
   *
   * @public
   */
  Filters?: Filter[] | undefined;
}

/**
 * Describes a CIDR block for an address pool.
 *
 * @public
 */
export interface PoolCidrBlock {
  /**
   * The CIDR block.
   *
   * @public
   */
  Cidr?: string | undefined;
}

/**
 * Describes an IPv6 address pool.
 *
 * @public
 */
export interface Ipv6Pool {
  /**
   * The ID of the address pool.
   *
   * @public
   */
  PoolId?: string | undefined;

  /**
   * The description for the address pool.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The CIDR blocks for the address pool.
   *
   * @public
   */
  PoolCidrBlocks?: PoolCidrBlock[] | undefined;

  /**
   * Any tags for the address pool.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface DescribeIpv6PoolsResult {
  /**
   * Information about the IPv6 address pools.
   *
   * @public
   */
  Ipv6Pools?: Ipv6Pool[] | undefined;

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
export interface DescribeKeyPairsRequest {
  /**
   * The key pair names.
   *
   * Default: Describes all of your key pairs.
   *
   * @public
   */
  KeyNames?: string[] | undefined;

  /**
   * The IDs of the key pairs.
   *
   * @public
   */
  KeyPairIds?: string[] | undefined;

  /**
   * If `true`, the public key material is included in the response.
   *
   * Default: `false`
   *
   * @public
   */
  IncludePublicKey?: boolean | undefined;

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
   * - `key-pair-id` - The ID of the key pair.
   * - `fingerprint` - The fingerprint of the key pair.
   * - `key-name` - The name of the key pair.
   * - `tag-key` - The key of a tag assigned to the resource. Use this filter to find all resources assigned a tag with a specific key,
   *   regardless of the tag value.
   * - `tag`:&lt;key&gt; - The key/value combination of a tag assigned to the resource. Use the tag key in the filter name and the tag value
   *   as the filter value. For example, to find all resources that have a tag with the key `Owner` and the value `TeamA`, specify
   *   `tag:Owner` for the filter name and `TeamA` for the filter value.
   *
   * @public
   */
  Filters?: Filter[] | undefined;
}

/**
 * Describes a key pair.
 *
 * @public
 */
export interface KeyPairInfo {
  /**
   * The ID of the key pair.
   *
   * @public
   */
  KeyPairId?: string | undefined;

  /**
   * The type of key pair.
   *
   * @public
   */
  KeyType?: KeyType | undefined;

  /**
   * Any tags applied to the key pair.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * The public key material.
   *
   * @public
   */
  PublicKey?: string | undefined;

  /**
   * If you used Amazon EC2 to create the key pair, this is the date and time when the key was created, in [ISO 8601 date-time
   * format](https://www.iso.org/iso-8601-date-and-time-format.html), in the UTC time zone.
   *
   * If you imported an existing key pair to Amazon EC2, this is the date and time the key was imported, in [ISO 8601 date-time
   * format](https://www.iso.org/iso-8601-date-and-time-format.html), in the UTC time zone.
   *
   * @public
   */
  CreateTime?: Date | undefined;

  /**
   * The name of the key pair.
   *
   * @public
   */
  KeyName?: string | undefined;

  /**
   * If you used CreateKeyPair to create the key pair:
   *
   * - For RSA key pairs, the key fingerprint is the SHA-1 digest of the DER encoded private key.
   * - For ED25519 key pairs, the key fingerprint is the base64-encoded SHA-256 digest, which is the default for OpenSSH, starting with
   *   [OpenSSH 6.8](http://www.openssh.com/txt/release-6.8).
   *
   * If you used ImportKeyPair to provide Amazon Web Services the public key:
   *
   * - For RSA key pairs, the key fingerprint is the MD5 public key fingerprint as specified in section 4 of RFC4716.
   * - For ED25519 key pairs, the key fingerprint is the base64-encoded SHA-256 digest, which is the default for OpenSSH, starting with
   *   [OpenSSH 6.8](http://www.openssh.com/txt/release-6.8).
   *
   * @public
   */
  KeyFingerprint?: string | undefined;
}

/**
 * @public
 */
export interface DescribeKeyPairsResult {
  /**
   * Information about the key pairs.
   *
   * @public
   */
  KeyPairs?: KeyPairInfo[] | undefined;
}

/**
 * @public
 */
export interface DescribeLaunchTemplatesRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * One or more launch template IDs.
   *
   * @public
   */
  LaunchTemplateIds?: string[] | undefined;

  /**
   * One or more launch template names.
   *
   * @public
   */
  LaunchTemplateNames?: string[] | undefined;

  /**
   * One or more filters.
   *
   * - `create-time` - The time the launch template was created.
   * - `launch-template-name` - The name of the launch template.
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
   * The token to request the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to return in a single call. To retrieve the remaining results, make another call with the returned
   * `NextToken` value. This value can be between 1 and 200.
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
 * @public
 */
export interface DescribeLaunchTemplatesResult {
  /**
   * Information about the launch templates.
   *
   * @public
   */
  LaunchTemplates?: LaunchTemplate[] | undefined;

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
export interface DescribeLaunchTemplateVersionsRequest {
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
   * To describe one or more versions of a specified launch template, you must specify either the launch template ID or the launch template
   * name, but not both.
   *
   * To describe all the latest or default launch template versions in your account, you must omit this parameter.
   *
   * @public
   */
  LaunchTemplateId?: string | undefined;

  /**
   * The name of the launch template.
   *
   * To describe one or more versions of a specified launch template, you must specify either the launch template name or the launch
   * template ID, but not both.
   *
   * To describe all the latest or default launch template versions in your account, you must omit this parameter.
   *
   * @public
   */
  LaunchTemplateName?: string | undefined;

  /**
   * One or more versions of the launch template. Valid values depend on whether you are describing a specified launch template (by ID or
   * name) or all launch templates in your account.
   *
   * To describe one or more versions of a specified launch template, valid values are `$Latest`, `$Default`, and numbers.
   *
   * To describe all launch templates in your account that are defined as the latest version, the valid value is `$Latest`. To describe all
   * launch templates in your account that are defined as the default version, the valid value is `$Default`. You can specify `$Latest` and
   * `$Default` in the same request. You cannot specify numbers.
   *
   * @public
   */
  Versions?: string[] | undefined;

  /**
   * The version number after which to describe launch template versions.
   *
   * @public
   */
  MinVersion?: string | undefined;

  /**
   * The version number up to which to describe launch template versions.
   *
   * @public
   */
  MaxVersion?: string | undefined;

  /**
   * The token to request the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to return in a single call. To retrieve the remaining results, make another call with the returned
   * `NextToken` value. This value can be between 1 and 200.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * One or more filters.
   *
   * - `create-time` - The time the launch template version was created.
   * - `ebs-optimized` - A boolean that indicates whether the instance is optimized for Amazon EBS I/O.
   * - `http-endpoint` - Indicates whether the HTTP metadata endpoint on your instances is enabled (`enabled` | `disabled`).
   * - `http-protocol-ipv4` - Indicates whether the IPv4 endpoint for the instance metadata service is enabled (`enabled` | `disabled`).
   * - `host-resource-group-arn` - The ARN of the host resource group in which to launch the instances.
   * - `http-tokens` - The state of token usage for your instance metadata requests (`optional` | `required`).
   * - `iam-instance-profile` - The ARN of the IAM instance profile.
   * - `image-id` - The ID of the AMI.
   * - `instance-type` - The instance type.
   * - `is-default-version` - A boolean that indicates whether the launch template version is the default version.
   * - `kernel-id` - The kernel ID.
   * - `license-configuration-arn` - The ARN of the license configuration.
   * - `network-card-index` - The index of the network card.
   * - `ram-disk-id` - The RAM disk ID.
   *
   * @public
   */
  Filters?: Filter[] | undefined;

  /**
   * If `true`, and if a Systems Manager parameter is specified for `ImageId`, the AMI ID is displayed in the response for `imageId`.
   *
   * If `false`, and if a Systems Manager parameter is specified for `ImageId`, the parameter is displayed in the response for `imageId`.
   *
   * For more information, see [Use a Systems Manager parameter instead of an AMI
   * ID](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/create-launch-template.html#use-an-ssm-parameter-instead-of-an-ami-id) in
   * the *Amazon EC2 User Guide*.
   *
   * Default: `false`
   *
   * @public
   */
  ResolveAlias?: boolean | undefined;

  /**
   * Indicates whether to include managed resources in the output. If this parameter is set to `true`, the output includes resources that
   * are managed by Amazon Web Services services, even if managed resource visibility is set to hidden.
   *
   * @public
   */
  IncludeManagedResources?: boolean | undefined;
}

/**
 * @public
 */
export interface DescribeLaunchTemplateVersionsResult {
  /**
   * Information about the launch template versions.
   *
   * @public
   */
  LaunchTemplateVersions?: LaunchTemplateVersion[] | undefined;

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
export interface DescribeLocalGatewayRouteTablesRequest {
  /**
   * The IDs of the local gateway route tables.
   *
   * @public
   */
  LocalGatewayRouteTableIds?: string[] | undefined;

  /**
   * One or more filters.
   *
   * - `local-gateway-id` - The ID of a local gateway.
   * - `local-gateway-route-table-arn` - The Amazon Resource Name (ARN) of the local gateway route table.
   * - `local-gateway-route-table-id` - The ID of a local gateway route table.
   * - `outpost-arn` - The Amazon Resource Name (ARN) of the Outpost.
   * - `owner-id` - The ID of the Amazon Web Services account that owns the local gateway route table.
   * - `state` - The state of the local gateway route table.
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
export interface DescribeLocalGatewayRouteTablesResult {
  /**
   * Information about the local gateway route tables.
   *
   * @public
   */
  LocalGatewayRouteTables?: LocalGatewayRouteTable[] | undefined;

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
export interface DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsRequest {
  /**
   * The IDs of the associations.
   *
   * @public
   */
  LocalGatewayRouteTableVirtualInterfaceGroupAssociationIds?: string[] | undefined;

  /**
   * One or more filters.
   *
   * - `local-gateway-id` - The ID of a local gateway.
   * - `local-gateway-route-table-arn` - The Amazon Resource Name (ARN) of the local gateway route table for the virtual interface group.
   * - `local-gateway-route-table-id` - The ID of the local gateway route table.
   * - `local-gateway-route-table-virtual-interface-group-association-id` - The ID of the association.
   * - `local-gateway-route-table-virtual-interface-group-id` - The ID of the virtual interface group.
   * - `owner-id` - The ID of the Amazon Web Services account that owns the local gateway virtual interface group association.
   * - `state` - The state of the association.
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
export interface DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsResult {
  /**
   * Information about the associations.
   *
   * @public
   */
  LocalGatewayRouteTableVirtualInterfaceGroupAssociations?: LocalGatewayRouteTableVirtualInterfaceGroupAssociation[] | undefined;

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
export interface DescribeLocalGatewayRouteTableVpcAssociationsRequest {
  /**
   * The IDs of the associations.
   *
   * @public
   */
  LocalGatewayRouteTableVpcAssociationIds?: string[] | undefined;

  /**
   * One or more filters.
   *
   * - `local-gateway-id` - The ID of a local gateway.
   * - `local-gateway-route-table-arn` - The Amazon Resource Name (ARN) of the local gateway route table for the association.
   * - `local-gateway-route-table-id` - The ID of the local gateway route table.
   * - `local-gateway-route-table-vpc-association-id` - The ID of the association.
   * - `owner-id` - The ID of the Amazon Web Services account that owns the local gateway route table for the association.
   * - `state` - The state of the association.
   * - `vpc-id` - The ID of the VPC.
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
export interface DescribeLocalGatewayRouteTableVpcAssociationsResult {
  /**
   * Information about the associations.
   *
   * @public
   */
  LocalGatewayRouteTableVpcAssociations?: LocalGatewayRouteTableVpcAssociation[] | undefined;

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
export interface DescribeLocalGatewaysRequest {
  /**
   * The IDs of the local gateways.
   *
   * @public
   */
  LocalGatewayIds?: string[] | undefined;

  /**
   * One or more filters.
   *
   * - `local-gateway-id` - The ID of a local gateway.
   * - `outpost-arn` - The Amazon Resource Name (ARN) of the Outpost.
   * - `owner-id` - The ID of the Amazon Web Services account that owns the local gateway.
   * - `state` - The state of the association.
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
 * Describes a local gateway.
 *
 * @public
 */
export interface LocalGateway {
  /**
   * The ID of the local gateway.
   *
   * @public
   */
  LocalGatewayId?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the Outpost.
   *
   * @public
   */
  OutpostArn?: string | undefined;

  /**
   * The ID of the Amazon Web Services account that owns the local gateway.
   *
   * @public
   */
  OwnerId?: string | undefined;

  /**
   * The state of the local gateway.
   *
   * @public
   */
  State?: string | undefined;

  /**
   * The tags assigned to the local gateway.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface DescribeLocalGatewaysResult {
  /**
   * Information about the local gateways.
   *
   * @public
   */
  LocalGateways?: LocalGateway[] | undefined;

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
export interface DescribeLocalGatewayVirtualInterfaceGroupsRequest {
  /**
   * The IDs of the virtual interface groups.
   *
   * @public
   */
  LocalGatewayVirtualInterfaceGroupIds?: string[] | undefined;

  /**
   * One or more filters.
   *
   * - `local-gateway-id` - The ID of a local gateway.
   * - `local-gateway-virtual-interface-group-id` - The ID of the virtual interface group.
   * - `local-gateway-virtual-interface-id` - The ID of the virtual interface.
   * - `owner-id` - The ID of the Amazon Web Services account that owns the local gateway virtual interface group.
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
export interface DescribeLocalGatewayVirtualInterfaceGroupsResult {
  /**
   * The virtual interface groups.
   *
   * @public
   */
  LocalGatewayVirtualInterfaceGroups?: LocalGatewayVirtualInterfaceGroup[] | undefined;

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
export interface DescribeLocalGatewayVirtualInterfacesRequest {
  /**
   * The IDs of the virtual interfaces.
   *
   * @public
   */
  LocalGatewayVirtualInterfaceIds?: string[] | undefined;

  /**
   * One or more filters.
   *
   * - `local-address` - The local address.
   * - `local-bgp-asn` - The Border Gateway Protocol (BGP) Autonomous System Number (ASN) of the local gateway.
   * - `local-gateway-id` - The ID of the local gateway.
   * - `local-gateway-virtual-interface-id` - The ID of the virtual interface.
   * - `owner-id` - The ID of the Amazon Web Services account that owns the local gateway virtual interface.
   * - `peer-address` - The peer address.
   * - `peer-bgp-asn` - The peer BGP ASN.
   * - `vlan` - The ID of the VLAN.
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
export interface DescribeLocalGatewayVirtualInterfacesResult {
  /**
   * Information about the virtual interfaces.
   *
   * @public
   */
  LocalGatewayVirtualInterfaces?: LocalGatewayVirtualInterface[] | undefined;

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
export interface DescribeLockedSnapshotsRequest {
  /**
   * The filters.
   *
   * - `lock-state` - The state of the snapshot lock (`compliance-cooloff` | `governance` | `compliance` | `expired`).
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
   * The IDs of the snapshots for which to view the lock status.
   *
   * @public
   */
  SnapshotIds?: string[] | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * Information about a locked snapshot.
 *
 * @public
 */
export interface LockedSnapshotsInfo {
  /**
   * The account ID of the Amazon Web Services account that owns the snapshot.
   *
   * @public
   */
  OwnerId?: string | undefined;

  /**
   * The ID of the snapshot.
   *
   * @public
   */
  SnapshotId?: string | undefined;

  /**
   * The state of the snapshot lock. Valid states include:
   *
   * - `compliance-cooloff` - The snapshot has been locked in compliance mode but it is still within the cooling-off period. The snapshot
   *   can't be deleted, but it can be unlocked and the lock settings can be modified by users with appropriate permissions.
   * - `governance` - The snapshot is locked in governance mode. The snapshot can't be deleted, but it can be unlocked and the lock settings
   *   can be modified by users with appropriate permissions.
   * - `compliance` - The snapshot is locked in compliance mode and the cooling-off period has expired. The snapshot can't be unlocked or
   *   deleted. The lock duration can only be increased by users with appropriate permissions.
   * - `expired` - The snapshot was locked in compliance or governance mode but the lock duration has expired. The snapshot is not locked
   *   and can be deleted.
   *
   * @public
   */
  LockState?: LockState | undefined;

  /**
   * The period of time for which the snapshot is locked, in days.
   *
   * @public
   */
  LockDuration?: number | undefined;

  /**
   * The compliance mode cooling-off period, in hours.
   *
   * @public
   */
  CoolOffPeriod?: number | undefined;

  /**
   * The date and time at which the compliance mode cooling-off period expires, in the UTC time zone (`YYYY-MM-DDThh:mm:ss.sssZ`).
   *
   * @public
   */
  CoolOffPeriodExpiresOn?: Date | undefined;

  /**
   * The date and time at which the snapshot was locked, in the UTC time zone (`YYYY-MM-DDThh:mm:ss.sssZ`).
   *
   * @public
   */
  LockCreatedOn?: Date | undefined;

  /**
   * The date and time at which the lock duration started, in the UTC time zone (`YYYY-MM-DDThh:mm:ss.sssZ`).
   *
   * If you lock a snapshot that is in the `pending` state, the lock duration starts only once the snapshot enters the `completed` state.
   *
   * @public
   */
  LockDurationStartTime?: Date | undefined;

  /**
   * The date and time at which the lock will expire, in the UTC time zone (`YYYY-MM-DDThh:mm:ss.sssZ`).
   *
   * @public
   */
  LockExpiresOn?: Date | undefined;
}

/**
 * @public
 */
export interface DescribeLockedSnapshotsResult {
  /**
   * Information about the snapshots.
   *
   * @public
   */
  Snapshots?: LockedSnapshotsInfo[] | undefined;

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
export interface DescribeMacHostsRequest {
  /**
   * The filters.
   *
   * - `availability-zone` - The Availability Zone of the EC2 Mac Dedicated Host.
   * - `instance-type` - The instance type size that the EC2 Mac Dedicated Host is configured to support.
   *
   * @public
   */
  Filters?: Filter[] | undefined;

  /**
   * The IDs of the EC2 Mac Dedicated Hosts.
   *
   * @public
   */
  HostIds?: string[] | undefined;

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
 * Information about the EC2 Mac Dedicated Host.
 *
 * @public
 */
export interface MacHost {
  /**
   * The EC2 Mac Dedicated Host ID.
   *
   * @public
   */
  HostId?: string | undefined;

  /**
   * The latest macOS versions that the EC2 Mac Dedicated Host can launch without being upgraded.
   *
   * @public
   */
  MacOSLatestSupportedVersions?: string[] | undefined;
}

/**
 * @public
 */
export interface DescribeMacHostsResult {
  /**
   * Information about the EC2 Mac Dedicated Hosts.
   *
   * @public
   */
  MacHosts?: MacHost[] | undefined;

  /**
   * The token to use to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface DescribeMacModificationTasksRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * Specifies one or more filters for the request:
   *
   * - `instance-id` - The ID of the instance for which the task was created.
   * - `task-state` - The state of the task (`successful` | `failed` | `in-progress` | `pending`).
   * - `mac-system-integrity-protection-configuration.sip-status` - The overall SIP state requested in the task (`enabled` | `disabled`).
   * - `start-time` - The date and time the task was created.
   * - `task-type` - The type of task (`sip-modification` | `volume-ownership-delegation`).
   *
   * @public
   */
  Filters?: Filter[] | undefined;

  /**
   * The ID of task.
   *
   * @public
   */
  MacModificationTaskIds?: string[] | undefined;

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
 * @public
 */
export interface DescribeMacModificationTasksResult {
  /**
   * Information about the tasks.
   *
   * @public
   */
  MacModificationTasks?: MacModificationTask[] | undefined;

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
export interface DescribeManagedPrefixListsRequest {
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
   * - `owner-id` - The ID of the prefix list owner.
   * - `prefix-list-id` - The ID of the prefix list.
   * - `prefix-list-name` - The name of the prefix list.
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
   * One or more prefix list IDs.
   *
   * @public
   */
  PrefixListIds?: string[] | undefined;
}

/**
 * @public
 */
export interface DescribeManagedPrefixListsResult {
  /**
   * The token to use to retrieve the next page of results. This value is `null` when there are no more results to return.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * Information about the prefix lists.
   *
   * @public
   */
  PrefixLists?: ManagedPrefixList[] | undefined;
}

/**
 * @public
 */
export interface DescribeMetricCategoriesRequest {
  /**
   * The IDs of the metric categories. If you specify IDs, you can't specify `MaxResults` or `NextToken`.
   *
   * @public
   */
  MetricCategoryIds?: string[] | undefined;

  /**
   * The filters.
   *
   * - `metric-name` - The name of a metric in the metric category.
   *
   * @public
   */
  Filters?: Filter[] | undefined;

  /**
   * The maximum number of items to return for this request. To get the next page of items, make another request with the token returned in
   * the output. For more information, see
   * [Pagination](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Query-Requests.html#api-pagination).
   *
   * Valid range: 5 - 100.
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
 * @public
 */
export interface DescribeMetricCategoriesResult {
  /**
   * Information about the metric categories.
   *
   * @public
   */
  MetricCategories?: MetricCategory[] | undefined;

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
export interface DescribeMovingAddressesRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * One or more Elastic IP addresses.
   *
   * @public
   */
  PublicIps?: string[] | undefined;

  /**
   * The token for the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * One or more filters.
   *
   * - `moving-status` - The status of the Elastic IP address (`MovingToVpc` | `RestoringToClassic`).
   *
   * @public
   */
  Filters?: Filter[] | undefined;

  /**
   * The maximum number of results to return for the request in a single page. The remaining results of the initial request can be seen by
   * sending another request with the returned `NextToken` value. This value can be between 5 and 1000; if `MaxResults` is given a value
   * outside of this range, an error is returned.
   *
   * Default: If no value is provided, the default is 1000.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * > **Note:** This action is deprecated.
 *
 * Describes the status of a moving Elastic IP address.
 *
 * @public
 */
export interface MovingAddressStatus {
  /**
   * The status of the Elastic IP address that's being moved or restored.
   *
   * @public
   */
  MoveStatus?: MoveStatus | undefined;

  /**
   * The Elastic IP address.
   *
   * @public
   */
  PublicIp?: string | undefined;
}

/**
 * @public
 */
export interface DescribeMovingAddressesResult {
  /**
   * The status for each Elastic IP address.
   *
   * @public
   */
  MovingAddressStatuses?: MovingAddressStatus[] | undefined;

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
export interface DescribeNatGatewaysRequest {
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
   * - `nat-gateway-id` - The ID of the NAT gateway.
   * - `state` - The state of the NAT gateway (`pending` | `failed` | `available` | `deleting` | `deleted`).
   * - `subnet-id` - The ID of the subnet in which the NAT gateway resides.
   * - `tag` - The key/value combination of a tag assigned to the resource. Use the tag key in the filter name and the tag value as the
   *   filter value. For example, to find all resources that have a tag with the key `Owner` and the value `TeamA`, specify `tag:Owner` for
   *   the filter name and `TeamA` for the filter value.
   * - `tag-key` - The key of a tag assigned to the resource. Use this filter to find all resources assigned a tag with a specific key,
   *   regardless of the tag value.
   * - `vpc-id` - The ID of the VPC in which the NAT gateway resides.
   *
   * @public
   */
  Filter?: Filter[] | undefined;

  /**
   * The maximum number of items to return for this request. To get the next page of items, make another request with the token returned in
   * the output. For more information, see
   * [Pagination](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Query-Requests.html#api-pagination).
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The IDs of the NAT gateways.
   *
   * @public
   */
  NatGatewayIds?: string[] | undefined;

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
export interface DescribeNatGatewaysResult {
  /**
   * Information about the NAT gateways.
   *
   * @public
   */
  NatGateways?: NatGateway[] | undefined;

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
export interface DescribeNetworkAclsRequest {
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
   * The IDs of the network ACLs.
   *
   * @public
   */
  NetworkAclIds?: string[] | undefined;

  /**
   * The filters.
   *
   * - `association.association-id` - The ID of an association ID for the ACL.
   * - `association.network-acl-id` - The ID of the network ACL involved in the association.
   * - `association.subnet-id` - The ID of the subnet involved in the association.
   * - `default` - Indicates whether the ACL is the default network ACL for the VPC.
   * - `entry.cidr` - The IPv4 CIDR range specified in the entry.
   * - `entry.icmp.code` - The ICMP code specified in the entry, if any.
   * - `entry.icmp.type` - The ICMP type specified in the entry, if any.
   * - `entry.ipv6-cidr` - The IPv6 CIDR range specified in the entry.
   * - `entry.port-range.from` - The start of the port range specified in the entry.
   * - `entry.port-range.to` - The end of the port range specified in the entry.
   * - `entry.protocol` - The protocol specified in the entry (`tcp` | `udp` | `icmp` or a protocol number).
   * - `entry.rule-action` - Allows or denies the matching traffic (`allow` | `deny`).
   * - `entry.egress` - A Boolean that indicates the type of rule. Specify `true` for egress rules, or `false` for ingress rules.
   * - `entry.rule-number` - The number of an entry (in other words, rule) in the set of ACL entries.
   * - `network-acl-id` - The ID of the network ACL.
   * - `owner-id` - The ID of the Amazon Web Services account that owns the network ACL.
   * - `tag` - The key/value combination of a tag assigned to the resource. Use the tag key in the filter name and the tag value as the
   *   filter value. For example, to find all resources that have a tag with the key `Owner` and the value `TeamA`, specify `tag:Owner` for
   *   the filter name and `TeamA` for the filter value.
   * - `tag-key` - The key of a tag assigned to the resource. Use this filter to find all resources assigned a tag with a specific key,
   *   regardless of the tag value.
   * - `vpc-id` - The ID of the VPC for the network ACL.
   *
   * @public
   */
  Filters?: Filter[] | undefined;
}

/**
 * @public
 */
export interface DescribeNetworkAclsResult {
  /**
   * Information about the network ACLs.
   *
   * @public
   */
  NetworkAcls?: NetworkAcl[] | undefined;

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
export interface DescribeNetworkingFlexCostAllocationPoliciesRequest {
  /**
   * The IDs of the flex cost allocation policies to describe.
   *
   * @public
   */
  FcaPolicyIds?: string[] | undefined;

  /**
   * The maximum number of results to return in a single call. The range is 5 to 1000. To retrieve the remaining results, make another call
   * with the returned `nextToken` value.
   *
   * Default: 100
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The filters.
   *
   * - `fca-policy-id` - The ID of the policy.
   * - `managed-by` - The entity that manages the policy (`account` | `declarative-policy`).
   * - `network-resource-type` - The type of network resource that the policy applies to (`natgw` | `ec2` | `pcx`).
   * - `showback-enabled` - Indicates whether showback reporting is enabled for the policy (`true` | `false`).
   *
   * @public
   */
  Filters?: Filter[] | undefined;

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
 * Describes a flex cost allocation policy.
 *
 * @public
 */
export interface FlexCostAllocationPolicyDescription {
  /**
   * The ID of the policy.
   *
   * @public
   */
  FcaPolicyId?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the policy.
   *
   * @public
   */
  FcaPolicyArn?: string | undefined;

  /**
   * The type of network resource that the policy applies to.
   *
   * @public
   */
  NetworkResourceType?: FlexCostAllocationNetworkResourceType | undefined;

  /**
   * The policy document that defines cost allocation for NAT gateways.
   *
   * @public
   */
  NatFcaPolicyDocument?: NatFlexCostAllocationPolicyDocument | undefined;

  /**
   * The policy document that defines cost allocation for EC2 instances.
   *
   * @public
   */
  InstanceFcaPolicyDocument?: InstanceFlexCostAllocationPolicyDocument | undefined;

  /**
   * The policy document that defines cost allocation for Amazon VPC peering connections.
   *
   * @public
   */
  PcxFcaPolicyDocument?: PcxFlexCostAllocationPolicyDocument | undefined;

  /**
   * Indicates whether showback reporting is enabled for the policy.
   *
   * @public
   */
  ShowBackEnabled?: boolean | undefined;

  /**
   * The ID of the account that owns the policy.
   *
   * @public
   */
  OwnerAccount?: string | undefined;

  /**
   * The description of the policy.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The number of the latest version of the policy.
   *
   * @public
   */
  LatestVersion?: number | undefined;

  /**
   * The date and time when the latest version of the policy is expected to apply to network traffic. The policy configuration in this
   * response is from the latest version.
   *
   * @public
   */
  VersionExpectedEffectiveAt?: Date | undefined;

  /**
   * The date and time when the policy was created.
   *
   * @public
   */
  PolicyCreatedAt?: Date | undefined;

  /**
   * The date and time when the policy was last updated.
   *
   * @public
   */
  UpdatedAt?: Date | undefined;

  /**
   * The entity that manages the policy. Valid values are:
   *
   * - `account` - The account that owns the policy created it.
   * - `declarative-policy` - An Amazon Web Services Organizations declarative policy created the policy. You can't modify or delete the
   *   policy.
   *
   * @public
   */
  ManagedBy?: ManagedBy | undefined;

  /**
   * The tags assigned to the policy.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface DescribeNetworkingFlexCostAllocationPoliciesResult {
  /**
   * Information about the flex cost allocation policies.
   *
   * @public
   */
  FlexCostAllocationPolicies?: FlexCostAllocationPolicyDescription[] | undefined;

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
export interface DescribeNetworkingFlexCostAllocationPolicyAssociationsRequest {
  /**
   * The IDs of the policy associations to describe.
   *
   * @public
   */
  FcaPolicyAssociationIds?: string[] | undefined;

  /**
   * The maximum number of results to return in a single call. The range is 5 to 1000. To retrieve the remaining results, make another call
   * with the returned `nextToken` value.
   *
   * Default: 100
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The filters.
   *
   * - `fca-policy-id` - The ID of the policy.
   * - `managed-by` - The entity that manages the association (`account` | `declarative-policy`).
   * - `resource-id` - The ID of the associated network resource.
   *
   * @public
   */
  Filters?: Filter[] | undefined;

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
export interface DescribeNetworkingFlexCostAllocationPolicyAssociationsResult {
  /**
   * Information about the policy associations.
   *
   * @public
   */
  FcaPolicyAssociations?: FlexCostAllocationPolicyAssociationDescription[] | undefined;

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
export interface DescribeNetworkInsightsAccessScopeAnalysesRequest {
  /**
   * The IDs of the Network Access Scope analyses.
   *
   * @public
   */
  NetworkInsightsAccessScopeAnalysisIds?: string[] | undefined;

  /**
   * The ID of the Network Access Scope.
   *
   * @public
   */
  NetworkInsightsAccessScopeId?: string | undefined;

  /**
   * Filters the results based on the start time. The analysis must have started on or after this time.
   *
   * @public
   */
  AnalysisStartTimeBegin?: Date | undefined;

  /**
   * Filters the results based on the start time. The analysis must have started on or before this time.
   *
   * @public
   */
  AnalysisStartTimeEnd?: Date | undefined;

  /**
   * There are no supported filters.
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
 * Describes a Network Access Scope analysis.
 *
 * @public
 */
export interface NetworkInsightsAccessScopeAnalysis {
  /**
   * The ID of the Network Access Scope analysis.
   *
   * @public
   */
  NetworkInsightsAccessScopeAnalysisId?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the Network Access Scope analysis.
   *
   * @public
   */
  NetworkInsightsAccessScopeAnalysisArn?: string | undefined;

  /**
   * The ID of the Network Access Scope.
   *
   * @public
   */
  NetworkInsightsAccessScopeId?: string | undefined;

  /**
   * The status.
   *
   * @public
   */
  Status?: AnalysisStatus | undefined;

  /**
   * The status message.
   *
   * @public
   */
  StatusMessage?: string | undefined;

  /**
   * The warning message.
   *
   * @public
   */
  WarningMessage?: string | undefined;

  /**
   * The analysis start date.
   *
   * @public
   */
  StartDate?: Date | undefined;

  /**
   * The analysis end date.
   *
   * @public
   */
  EndDate?: Date | undefined;

  /**
   * Indicates whether there are findings.
   *
   * @public
   */
  FindingsFound?: FindingsFound | undefined;

  /**
   * The number of network interfaces analyzed.
   *
   * @public
   */
  AnalyzedEniCount?: number | undefined;

  /**
   * The tags.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface DescribeNetworkInsightsAccessScopeAnalysesResult {
  /**
   * The Network Access Scope analyses.
   *
   * @public
   */
  NetworkInsightsAccessScopeAnalyses?: NetworkInsightsAccessScopeAnalysis[] | undefined;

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
export interface DescribeNetworkInsightsAccessScopesRequest {
  /**
   * The IDs of the Network Access Scopes.
   *
   * @public
   */
  NetworkInsightsAccessScopeIds?: string[] | undefined;

  /**
   * There are no supported filters.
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
export interface DescribeNetworkInsightsAccessScopesResult {
  /**
   * The Network Access Scopes.
   *
   * @public
   */
  NetworkInsightsAccessScopes?: NetworkInsightsAccessScope[] | undefined;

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
export interface DescribeNetworkInsightsAnalysesRequest {
  /**
   * The ID of the network insights analyses. You must specify either analysis IDs or a path ID.
   *
   * @public
   */
  NetworkInsightsAnalysisIds?: string[] | undefined;

  /**
   * The ID of the path. You must specify either a path ID or analysis IDs.
   *
   * @public
   */
  NetworkInsightsPathId?: string | undefined;

  /**
   * The time when the network insights analyses started.
   *
   * @public
   */
  AnalysisStartTime?: Date | undefined;

  /**
   * The time when the network insights analyses ended.
   *
   * @public
   */
  AnalysisEndTime?: Date | undefined;

  /**
   * The filters. The following are the possible values:
   *
   * - path-found - A Boolean value that indicates whether a feasible path is found.
   * - status - The status of the analysis (running | succeeded | failed).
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
 * Describes a network insights analysis.
 *
 * @public
 */
export interface NetworkInsightsAnalysis {
  /**
   * The ID of the network insights analysis.
   *
   * @public
   */
  NetworkInsightsAnalysisId?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the network insights analysis.
   *
   * @public
   */
  NetworkInsightsAnalysisArn?: string | undefined;

  /**
   * The ID of the path.
   *
   * @public
   */
  NetworkInsightsPathId?: string | undefined;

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
   * The Amazon Resource Names (ARN) of the resources that the path must ignore.
   *
   * @public
   */
  FilterOutArns?: string[] | undefined;

  /**
   * The time the analysis started.
   *
   * @public
   */
  StartDate?: Date | undefined;

  /**
   * The status of the network insights analysis.
   *
   * @public
   */
  Status?: AnalysisStatus | undefined;

  /**
   * The status message, if the status is `failed`.
   *
   * @public
   */
  StatusMessage?: string | undefined;

  /**
   * The warning message.
   *
   * @public
   */
  WarningMessage?: string | undefined;

  /**
   * Indicates whether the destination is reachable from the source.
   *
   * @public
   */
  NetworkPathFound?: boolean | undefined;

  /**
   * The components in the path from source to destination.
   *
   * @public
   */
  ForwardPathComponents?: PathComponent[] | undefined;

  /**
   * The components in the path from destination to source.
   *
   * @public
   */
  ReturnPathComponents?: PathComponent[] | undefined;

  /**
   * The explanations. For more information, see [Reachability Analyzer explanation
   * codes](https://docs.aws.amazon.com/vpc/latest/reachability/explanation-codes.html).
   *
   * @public
   */
  Explanations?: Explanation[] | undefined;

  /**
   * Potential intermediate components.
   *
   * @public
   */
  AlternatePathHints?: AlternatePathHint[] | undefined;

  /**
   * Potential intermediate accounts.
   *
   * @public
   */
  SuggestedAccounts?: string[] | undefined;

  /**
   * The tags.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface DescribeNetworkInsightsAnalysesResult {
  /**
   * Information about the network insights analyses.
   *
   * @public
   */
  NetworkInsightsAnalyses?: NetworkInsightsAnalysis[] | undefined;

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
export interface DescribeNetworkInsightsPathsRequest {
  /**
   * The IDs of the paths.
   *
   * @public
   */
  NetworkInsightsPathIds?: string[] | undefined;

  /**
   * The filters. The following are the possible values:
   *
   * - destination - The ID of the resource.
   * - filter-at-source.source-address - The source IPv4 address at the source.
   * - filter-at-source.source-port-range - The source port range at the source.
   * - filter-at-source.destination-address - The destination IPv4 address at the source.
   * - filter-at-source.destination-port-range - The destination port range at the source.
   * - filter-at-destination.source-address - The source IPv4 address at the destination.
   * - filter-at-destination.source-port-range - The source port range at the destination.
   * - filter-at-destination.destination-address - The destination IPv4 address at the destination.
   * - filter-at-destination.destination-port-range - The destination port range at the destination.
   * - protocol - The protocol.
   * - source - The ID of the resource.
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
export interface DescribeNetworkInsightsPathsResult {
  /**
   * Information about the paths.
   *
   * @public
   */
  NetworkInsightsPaths?: NetworkInsightsPath[] | undefined;

  /**
   * The token to use to retrieve the next page of results. This value is `null` when there are no more results to return.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Contains the parameters for DescribeNetworkInterfaceAttribute.
 *
 * @public
 */
export interface DescribeNetworkInterfaceAttributeRequest {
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
   * The attribute of the network interface. This parameter is required.
   *
   * @public
   */
  Attribute?: NetworkInterfaceAttribute | undefined;
}

/**
 * Contains the output of DescribeNetworkInterfaceAttribute.
 *
 * @public
 */
export interface DescribeNetworkInterfaceAttributeResult {
  /**
   * The attachment (if any) of the network interface.
   *
   * @public
   */
  Attachment?: NetworkInterfaceAttachment | undefined;

  /**
   * The description of the network interface.
   *
   * @public
   */
  Description?: AttributeValue | undefined;

  /**
   * The security groups associated with the network interface.
   *
   * @public
   */
  Groups?: GroupIdentifier[] | undefined;

  /**
   * The ID of the network interface.
   *
   * @public
   */
  NetworkInterfaceId?: string | undefined;

  /**
   * Indicates whether source/destination checking is enabled.
   *
   * @public
   */
  SourceDestCheck?: AttributeBooleanValue | undefined;

  /**
   * Indicates whether to assign a public IPv4 address to a network interface. This option can be enabled for any network interface but will
   * only apply to the primary network interface (eth0).
   *
   * @public
   */
  AssociatePublicIpAddress?: boolean | undefined;
}

/**
 * Contains the parameters for DescribeNetworkInterfacePermissions.
 *
 * @public
 */
export interface DescribeNetworkInterfacePermissionsRequest {
  /**
   * The network interface permission IDs.
   *
   * @public
   */
  NetworkInterfacePermissionIds?: string[] | undefined;

  /**
   * One or more filters.
   *
   * - `network-interface-permission.network-interface-permission-id` - The ID of the permission.
   * - `network-interface-permission.network-interface-id` - The ID of the network interface.
   * - `network-interface-permission.aws-account-id` - The Amazon Web Services account ID.
   * - `network-interface-permission.aws-service` - The Amazon Web Services service.
   * - `network-interface-permission.permission` - The type of permission (`INSTANCE-ATTACH` | `EIP-ASSOCIATE`).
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
   * the output. If this parameter is not specified, up to 50 results are returned by default. For more information, see
   * [Pagination](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Query-Requests.html#api-pagination).
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * Contains the output for DescribeNetworkInterfacePermissions.
 *
 * @public
 */
export interface DescribeNetworkInterfacePermissionsResult {
  /**
   * The network interface permissions.
   *
   * @public
   */
  NetworkInterfacePermissions?: NetworkInterfacePermission[] | undefined;

  /**
   * The token to include in another request to get the next page of items. This value is `null` when there are no more items to return.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Contains the parameters for DescribeNetworkInterfaces.
 *
 * @public
 */
export interface DescribeNetworkInterfacesRequest {
  /**
   * The token returned from a previous paginated request. Pagination continues from the end of the items returned by the previous request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of items to return for this request. To get the next page of items, make another request with the token returned in
   * the output. You cannot specify this parameter and the network interface IDs parameter in the same request. For more information, see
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

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The network interface IDs.
   *
   * Default: Describes all your network interfaces.
   *
   * @public
   */
  NetworkInterfaceIds?: string[] | undefined;

  /**
   * One or more filters.
   *
   * - `association.allocation-id` - The allocation ID returned when you allocated the Elastic IP address (IPv4) for your network interface.
   * - `association.association-id` - The association ID returned when the network interface was associated with an IPv4 address.
   * - `addresses.association.owner-id` - The owner ID of the addresses associated with the network interface.
   * - `addresses.association.public-ip` - The association ID returned when the network interface was associated with the Elastic IP address
   *   (IPv4).
   * - `addresses.primary` - Whether the private IPv4 address is the primary IP address associated with the network interface.
   * - `addresses.private-ip-address` - The private IPv4 addresses associated with the network interface.
   * - `association.ip-owner-id` - The owner of the Elastic IP address (IPv4) associated with the network interface.
   * - `association.public-ip` - The address of the Elastic IP address (IPv4) bound to the network interface.
   * - `association.public-dns-name` - The public DNS name for the network interface (IPv4).
   * - `attachment.attach-time` - The time that the network interface was attached to an instance.
   * - `attachment.attachment-id` - The ID of the interface attachment.
   * - `attachment.delete-on-termination` - Indicates whether the attachment is deleted when an instance is terminated.
   * - `attachment.device-index` - The device index to which the network interface is attached.
   * - `attachment.instance-id` - The ID of the instance to which the network interface is attached.
   * - `attachment.instance-owner-id` - The owner ID of the instance to which the network interface is attached.
   * - `attachment.status` - The status of the attachment (`attaching` | `attached` | `detaching` | `detached`).
   * - `availability-zone` - The Availability Zone of the network interface.
   * - `availability-zone-id` - The ID of the Availability Zone of the network interface.
   * - `description` - The description of the network interface.
   * - `group-id` - The ID of a security group associated with the network interface.
   * - `ipv6-addresses.ipv6-address` - An IPv6 address associated with the network interface.
   * - `interface-type` - The type of network interface (`api_gateway_managed` | `aws_codestar_connections_managed` | `branch` |
   *   `ec2_instance_connect_endpoint` | `efa` | `efa-only` | `efs` | `evs` | `gateway_load_balancer` | `gateway_load_balancer_endpoint` |
   *   `global_accelerator_managed` | `interface` | `iot_rules_managed` | `lambda` | `load_balancer` | `nat_gateway` |
   *   `network_load_balancer` | `quicksight` | `transit_gateway` | `trunk` | `vpc_endpoint`).
   * - `mac-address` - The MAC address of the network interface.
   * - `network-interface-id` - The ID of the network interface.
   * - `operator.managed` - A Boolean that indicates whether this is a managed network interface.
   * - `operator.principal` - The principal that manages the network interface. Only valid for managed network interfaces, where `managed`
   *   is `true`.
   * - `owner-id` - The Amazon Web Services account ID of the network interface owner.
   * - `private-dns-name` - The private DNS name of the network interface (IPv4).
   * - `private-ip-address` - The private IPv4 address or addresses of the network interface.
   * - `requester-id` - The alias or Amazon Web Services account ID of the principal or service that created the network interface.
   * - `requester-managed` - Indicates whether the network interface is being managed by an Amazon Web Services service (for example, Amazon
   *   Web Services Management Console, Auto Scaling, and so on).
   * - `source-dest-check` - Indicates whether the network interface performs source/destination checking. A value of `true` means checking
   *   is enabled, and `false` means checking is disabled. The value must be `false` for the network interface to perform network address
   *   translation (NAT) in your VPC.
   * - `status` - The status of the network interface. If the network interface is not attached to an instance, the status is `available`;
   *   if a network interface is attached to an instance the status is `in-use`.
   * - `subnet-id` - The ID of the subnet for the network interface.
   * - `tag`:&lt;key&gt; - The key/value combination of a tag assigned to the resource. Use the tag key in the filter name and the tag value
   *   as the filter value. For example, to find all resources that have a tag with the key `Owner` and the value `TeamA`, specify
   *   `tag:Owner` for the filter name and `TeamA` for the filter value.
   * - `tag-key` - The key of a tag assigned to the resource. Use this filter to find all resources assigned a tag with a specific key,
   *   regardless of the tag value.
   * - `vpc-id` - The ID of the VPC for the network interface.
   *
   * @public
   */
  Filters?: Filter[] | undefined;
}

/**
 * @public
 */
export interface DescribeNetworkInterfacesResult {
  /**
   * Information about the network interfaces.
   *
   * @public
   */
  NetworkInterfaces?: NetworkInterface[] | undefined;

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
export interface DescribeOutpostLagsRequest {
  /**
   * The IDs of the Outpost LAGs.
   *
   * @public
   */
  OutpostLagIds?: string[] | undefined;

  /**
   * The filters to use for narrowing down the request. The following filters are supported:
   *
   * - `service-link-virtual-interface-id` - The ID of the service link virtual interface.
   * - `service-link-virtual-interface-arn` - The ARN of the service link virtual interface.
   * - `outpost-id` - The Outpost ID.
   * - `outpost-arn` - The Outpost ARN.
   * - `owner-id` - The ID of the Amazon Web Services account that owns the service link virtual interface.
   * - `vlan` - The ID of the address pool.
   * - `local-address` - The local address.
   * - `peer-address` - The peer address.
   * - `peer-bgp-asn` - The peer BGP ASN.
   * - `outpost-lag-id` - The Outpost LAG ID.
   * - `configuration-state` - The configuration state of the service link virtual interface.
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
 * Describes an Outpost link aggregation group (LAG).
 *
 * @public
 */
export interface OutpostLag {
  /**
   * The Amazon Resource Number (ARN) of the Outpost LAG.
   *
   * @public
   */
  OutpostArn?: string | undefined;

  /**
   * The ID of the Outpost LAG owner.
   *
   * @public
   */
  OwnerId?: string | undefined;

  /**
   * The current state of the Outpost LAG.
   *
   * @public
   */
  State?: string | undefined;

  /**
   * The ID of the Outpost LAG.
   *
   * @public
   */
  OutpostLagId?: string | undefined;

  /**
   * The IDs of the local gateway virtual interfaces associated with the Outpost LAG.
   *
   * @public
   */
  LocalGatewayVirtualInterfaceIds?: string[] | undefined;

  /**
   * The service link virtual interface IDs associated with the Outpost LAG.
   *
   * @public
   */
  ServiceLinkVirtualInterfaceIds?: string[] | undefined;

  /**
   * The tags associated with the Outpost LAG.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface DescribeOutpostLagsResult {
  /**
   * The Outpost LAGs.
   *
   * @public
   */
  OutpostLags?: OutpostLag[] | undefined;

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
export interface DescribePlacementGroupsRequest {
  /**
   * The IDs of the placement groups.
   *
   * @public
   */
  GroupIds?: string[] | undefined;

  /**
   * Checks whether you have the required permissions for the operation, without actually making the request, and provides an error
   * response. If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The names of the placement groups.
   *
   * Constraints:
   *
   * - You can specify a name only if the placement group is owned by your account.
   * - If a placement group is *shared* with your account, specifying the name results in an error. You must use the `GroupId` parameter
   *   instead.
   *
   * @public
   */
  GroupNames?: string[] | undefined;

  /**
   * The filters.
   *
   * - `group-name` - The name of the placement group.
   * - `group-arn` - The Amazon Resource Name (ARN) of the placement group.
   * - `spread-level` - The spread level for the placement group (`host` | `rack`).
   * - `state` - The state of the placement group (`pending` | `available` | `deleting` | `deleted`).
   * - `strategy` - The strategy of the placement group (`cluster` | `spread` | `partition` | `precision-time`).
   * - `tag:<key>` - The key/value combination of a tag assigned to the resource. Use the tag key in the filter name and the tag value as
   *   the filter value. For example, to find all resources that have a tag with the key `Owner` and the value `TeamA`, specify `tag:Owner`
   *   for the filter name and `TeamA` for the filter value.
   * - `tag-key` - The key of a tag assigned to the resource. Use this filter to find all resources that have a tag with a specific key,
   *   regardless of the tag value.
   *
   * @public
   */
  Filters?: Filter[] | undefined;
}

/**
 * @public
 */
export interface DescribePlacementGroupsResult {
  /**
   * Information about the placement groups.
   *
   * @public
   */
  PlacementGroups?: PlacementGroup[] | undefined;
}

/**
 * @public
 */
export interface DescribePrefixListsRequest {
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
   * - `prefix-list-id`: The ID of a prefix list.
   * - `prefix-list-name`: The name of a prefix list.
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
   * One or more prefix list IDs.
   *
   * @public
   */
  PrefixListIds?: string[] | undefined;
}

/**
 * Describes prefixes for Amazon Web Services services.
 *
 * @public
 */
export interface PrefixList {
  /**
   * The IP address range of the Amazon Web Services service.
   *
   * @public
   */
  Cidrs?: string[] | undefined;

  /**
   * The ID of the prefix.
   *
   * @public
   */
  PrefixListId?: string | undefined;

  /**
   * The name of the prefix.
   *
   * @public
   */
  PrefixListName?: string | undefined;
}

/**
 * @public
 */
export interface DescribePrefixListsResult {
  /**
   * The token to use to retrieve the next page of results. This value is `null` when there are no more results to return.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * All available prefix lists.
   *
   * @public
   */
  PrefixLists?: PrefixList[] | undefined;
}

/**
 * @public
 */
export interface DescribePrincipalIdFormatRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The type of resource: `bundle` | `conversion-task` | `customer-gateway` | `dhcp-options` | `elastic-ip-allocation` |
   * `elastic-ip-association` | `export-task` | `flow-log` | `image` | `import-task` | `instance` | `internet-gateway` | `network-acl` |
   * `network-acl-association` | `network-interface` | `network-interface-attachment` | `prefix-list` | `reservation` | `route-table` |
   * `route-table-association` | `security-group` | `snapshot` | `subnet` | `subnet-cidr-block-association` | `volume` | `vpc` |
   * `vpc-cidr-block-association` | `vpc-endpoint` | `vpc-peering-connection` | `vpn-connection` | `vpn-gateway`
   *
   * @public
   */
  Resources?: string[] | undefined;

  /**
   * The maximum number of results to return in a single call. To retrieve the remaining results, make another call with the returned
   * NextToken value.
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
 * PrincipalIdFormat description
 *
 * @public
 */
export interface PrincipalIdFormat {
  /**
   * PrincipalIdFormatARN description
   *
   * @public
   */
  Arn?: string | undefined;

  /**
   * PrincipalIdFormatStatuses description
   *
   * @public
   */
  Statuses?: IdFormat[] | undefined;
}

/**
 * @public
 */
export interface DescribePrincipalIdFormatResult {
  /**
   * Information about the ID format settings for the ARN.
   *
   * @public
   */
  Principals?: PrincipalIdFormat[] | undefined;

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
export interface DescribePublicIpv4PoolsRequest {
  /**
   * The IDs of the address pools.
   *
   * @public
   */
  PoolIds?: string[] | undefined;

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
   * One or more filters.
   *
   * - `tag`:&lt;key&gt; - The key/value combination of a tag assigned to the resource. Use the tag key in the filter name and the tag value
   *   as the filter value. For example, to find all resources that have a tag with the key `Owner` and the value `TeamA`, specify
   *   `tag:Owner` for the filter name and `TeamA` for the filter value.
   * - `tag-key` - The key of a tag assigned to the resource. Use this filter to find all resources assigned a tag with a specific key,
   *   regardless of the tag value.
   *
   * @public
   */
  Filters?: Filter[] | undefined;
}

/**
 * Describes an address range of an IPv4 address pool.
 *
 * @public
 */
export interface PublicIpv4PoolRange {
  /**
   * The first IP address in the range.
   *
   * @public
   */
  FirstAddress?: string | undefined;

  /**
   * The last IP address in the range.
   *
   * @public
   */
  LastAddress?: string | undefined;

  /**
   * The number of addresses in the range.
   *
   * @public
   */
  AddressCount?: number | undefined;

  /**
   * The number of available addresses in the range.
   *
   * @public
   */
  AvailableAddressCount?: number | undefined;
}

/**
 * Describes an IPv4 address pool.
 *
 * @public
 */
export interface PublicIpv4Pool {
  /**
   * The ID of the address pool.
   *
   * @public
   */
  PoolId?: string | undefined;

  /**
   * A description of the address pool.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The address ranges.
   *
   * @public
   */
  PoolAddressRanges?: PublicIpv4PoolRange[] | undefined;

  /**
   * The total number of addresses.
   *
   * @public
   */
  TotalAddressCount?: number | undefined;

  /**
   * The total number of available addresses.
   *
   * @public
   */
  TotalAvailableAddressCount?: number | undefined;

  /**
   * The name of the location from which the address pool is advertised. A network border group is a unique set of Availability Zones or
   * Local Zones from where Amazon Web Services advertises public IP addresses.
   *
   * @public
   */
  NetworkBorderGroup?: string | undefined;

  /**
   * Any tags for the address pool.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface DescribePublicIpv4PoolsResult {
  /**
   * Information about the address pools.
   *
   * @public
   */
  PublicIpv4Pools?: PublicIpv4Pool[] | undefined;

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
export interface DescribeRegionsRequest {
  /**
   * The names of the Regions. You can specify any Regions, whether they are enabled and disabled for your account.
   *
   * @public
   */
  RegionNames?: string[] | undefined;

  /**
   * Indicates whether to display all Regions, including Regions that are disabled for your account.
   *
   * @public
   */
  AllRegions?: boolean | undefined;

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
   * - `endpoint` - The endpoint of the Region (for example, `ec2.us-east-1.amazonaws.com`).
   * - `opt-in-status` - The opt-in status of the Region (`opt-in-not-required` | `opted-in` | `not-opted-in`).
   * - `region-name` - The name of the Region (for example, `us-east-1`).
   *
   * @public
   */
  Filters?: Filter[] | undefined;
}

/**
 * Describes the geography information for a Region.
 *
 * @public
 */
export interface RegionGeography {
  /**
   * The name of the geography, for example, `United States of America`.
   *
   * @public
   */
  Name?: string | undefined;
}

/**
 * Describes a Region.
 *
 * @public
 */
export interface Region {
  /**
   * The Region opt-in status. The possible values are `opt-in-not-required`, `opted-in`, and `not-opted-in`.
   *
   * @public
   */
  OptInStatus?: string | undefined;

  /**
   * The geography information for the Region. The geography is returned as a list.
   *
   * @public
   */
  Geography?: RegionGeography[] | undefined;

  /**
   * The name of the Region.
   *
   * @public
   */
  RegionName?: string | undefined;

  /**
   * The Region service endpoint.
   *
   * @public
   */
  Endpoint?: string | undefined;
}

/**
 * @public
 */
export interface DescribeRegionsResult {
  /**
   * Information about the Regions.
   *
   * @public
   */
  Regions?: Region[] | undefined;
}

/**
 * @public
 */
export interface DescribeReplaceRootVolumeTasksRequest {
  /**
   * The ID of the root volume replacement task to view.
   *
   * @public
   */
  ReplaceRootVolumeTaskIds?: string[] | undefined;

  /**
   * Filter to use:
   *
   * - `instance-id` - The ID of the instance for which the root volume replacement task was created.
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
 * @public
 */
export interface DescribeReplaceRootVolumeTasksResult {
  /**
   * Information about the root volume replacement task.
   *
   * @public
   */
  ReplaceRootVolumeTasks?: ReplaceRootVolumeTask[] | undefined;

  /**
   * The token to include in another request to get the next page of items. This value is `null` when there are no more items to return.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Contains the parameters for DescribeReservedInstances.
 *
 * @public
 */
export interface DescribeReservedInstancesRequest {
  /**
   * Describes whether the Reserved Instance is Standard or Convertible.
   *
   * @public
   */
  OfferingClass?: OfferingClassType | undefined;

  /**
   * One or more Reserved Instance IDs.
   *
   * Default: Describes all your Reserved Instances, or only those otherwise specified.
   *
   * @public
   */
  ReservedInstancesIds?: string[] | undefined;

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
   * - `availability-zone` - The Availability Zone where the Reserved Instance can be used.
   * - `availability-zone-id` - The ID of the Availability Zone where the Reserved Instance can be used.
   * - `duration` - The duration of the Reserved Instance (one year or three years), in seconds (`31536000` | `94608000`).
   * - `end` - The time when the Reserved Instance expires (for example, 2015-08-07T11:54:42.000Z).
   * - `fixed-price` - The purchase price of the Reserved Instance (for example, 9800.0).
   * - `instance-type` - The instance type that is covered by the reservation.
   * - `scope` - The scope of the Reserved Instance (`Region` or `Availability Zone`).
   * - `product-description` - The Reserved Instance product platform description (`Linux/UNIX` | `Linux with SQL Server Standard` |
   *   `Linux with SQL Server Web` | `Linux with SQL Server Enterprise` | `SUSE Linux` | `Red Hat Enterprise Linux` |
   *   `Red Hat Enterprise Linux with HA` | `Windows` | `Windows with SQL Server Standard` | `Windows with SQL Server Web` |
   *   `Windows with SQL Server Enterprise`).
   * - `reserved-instances-id` - The ID of the Reserved Instance.
   * - `start` - The time at which the Reserved Instance purchase request was placed (for example, 2014-08-07T11:54:42.000Z).
   * - `state` - The state of the Reserved Instance (`payment-pending` | `active` | `payment-failed` | `retired`).
   * - `tag:<key>` - The key/value combination of a tag assigned to the resource. Use the tag key in the filter name and the tag value as
   *   the filter value. For example, to find all resources that have a tag with the key `Owner` and the value `TeamA`, specify `tag:Owner`
   *   for the filter name and `TeamA` for the filter value.
   * - `tag-key` - The key of a tag assigned to the resource. Use this filter to find all resources assigned a tag with a specific key,
   *   regardless of the tag value.
   * - `usage-price` - The usage price of the Reserved Instance, per hour (for example, 0.84).
   *
   * @public
   */
  Filters?: Filter[] | undefined;

  /**
   * The Reserved Instance offering type. If you are using tools that predate the 2011-11-01 API version, you only have access to the
   * `Medium Utilization` Reserved Instance offering type.
   *
   * @public
   */
  OfferingType?: OfferingTypeValues | undefined;
}

/**
 * Describes a recurring charge.
 *
 * @public
 */
export interface RecurringCharge {
  /**
   * The amount of the recurring charge.
   *
   * @public
   */
  Amount?: number | undefined;

  /**
   * The frequency of the recurring charge.
   *
   * @public
   */
  Frequency?: RecurringChargeFrequency | undefined;
}

/**
 * Describes a Reserved Instance.
 *
 * @public
 */
export interface ReservedInstances {
  /**
   * The currency of the Reserved Instance. It's specified using ISO 4217 standard currency codes. At this time, the only supported currency
   * is `USD`.
   *
   * @public
   */
  CurrencyCode?: CurrencyCodeValues | undefined;

  /**
   * The tenancy of the instance.
   *
   * @public
   */
  InstanceTenancy?: Tenancy | undefined;

  /**
   * The offering class of the Reserved Instance.
   *
   * @public
   */
  OfferingClass?: OfferingClassType | undefined;

  /**
   * The Reserved Instance offering type.
   *
   * @public
   */
  OfferingType?: OfferingTypeValues | undefined;

  /**
   * The recurring charge tag assigned to the resource.
   *
   * @public
   */
  RecurringCharges?: RecurringCharge[] | undefined;

  /**
   * The scope of the Reserved Instance.
   *
   * @public
   */
  Scope?: Scope | undefined;

  /**
   * Any tags assigned to the resource.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * The ID of the Availability Zone.
   *
   * @public
   */
  AvailabilityZoneId?: string | undefined;

  /**
   * The ID of the Reserved Instance.
   *
   * @public
   */
  ReservedInstancesId?: string | undefined;

  /**
   * The instance type on which the Reserved Instance can be used.
   *
   * @public
   */
  InstanceType?: _InstanceType | undefined;

  /**
   * The Availability Zone in which the Reserved Instance can be used.
   *
   * @public
   */
  AvailabilityZone?: string | undefined;

  /**
   * The date and time the Reserved Instance started.
   *
   * @public
   */
  Start?: Date | undefined;

  /**
   * The time when the Reserved Instance expires.
   *
   * @public
   */
  End?: Date | undefined;

  /**
   * The duration of the Reserved Instance, in seconds.
   *
   * @public
   */
  Duration?: number | undefined;

  /**
   * The usage price of the Reserved Instance, per hour.
   *
   * @public
   */
  UsagePrice?: number | undefined;

  /**
   * The purchase price of the Reserved Instance.
   *
   * @public
   */
  FixedPrice?: number | undefined;

  /**
   * The number of reservations purchased.
   *
   * @public
   */
  InstanceCount?: number | undefined;

  /**
   * The Reserved Instance product platform description.
   *
   * @public
   */
  ProductDescription?: RIProductDescription | undefined;

  /**
   * The state of the Reserved Instance purchase.
   *
   * @public
   */
  State?: ReservedInstanceState | undefined;
}

/**
 * Contains the output for DescribeReservedInstances.
 *
 * @public
 */
export interface DescribeReservedInstancesResult {
  /**
   * A list of Reserved Instances.
   *
   * @public
   */
  ReservedInstances?: ReservedInstances[] | undefined;
}

/**
 * Contains the parameters for DescribeReservedInstancesListings.
 *
 * @public
 */
export interface DescribeReservedInstancesListingsRequest {
  /**
   * One or more Reserved Instance IDs.
   *
   * @public
   */
  ReservedInstancesId?: string | undefined;

  /**
   * One or more Reserved Instance listing IDs.
   *
   * @public
   */
  ReservedInstancesListingId?: string | undefined;

  /**
   * One or more filters.
   *
   * - `reserved-instances-id` - The ID of the Reserved Instances.
   * - `reserved-instances-listing-id` - The ID of the Reserved Instances listing.
   * - `status` - The status of the Reserved Instance listing (`pending` | `active` | `cancelled` | `closed`).
   * - `status-message` - The reason for the status.
   *
   * @public
   */
  Filters?: Filter[] | undefined;
}

/**
 * Contains the output of DescribeReservedInstancesListings.
 *
 * @public
 */
export interface DescribeReservedInstancesListingsResult {
  /**
   * Information about the Reserved Instance listing.
   *
   * @public
   */
  ReservedInstancesListings?: ReservedInstancesListing[] | undefined;
}

/**
 * Contains the parameters for DescribeReservedInstancesModifications.
 *
 * @public
 */
export interface DescribeReservedInstancesModificationsRequest {
  /**
   * IDs for the submitted modification request.
   *
   * @public
   */
  ReservedInstancesModificationIds?: string[] | undefined;

  /**
   * The token to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * One or more filters.
   *
   * - `client-token` - The idempotency token for the modification request.
   * - `create-date` - The time when the modification request was created.
   * - `effective-date` - The time when the modification becomes effective.
   * - `modification-result.reserved-instances-id` - The ID for the Reserved Instances created as part of the modification request. This ID
   *   is only available when the status of the modification is `fulfilled`.
   * - `modification-result.target-configuration.availability-zone` - The Availability Zone for the new Reserved Instances.
   * - `modification-result.target-configuration.availability-zone-id` - The ID of the Availability Zone for the new Reserved Instances.
   * - `modification-result.target-configuration.instance-count` - The number of new Reserved Instances.
   * - `modification-result.target-configuration.instance-type` - The instance type of the new Reserved Instances.
   * - `reserved-instances-id` - The ID of the Reserved Instances modified.
   * - `reserved-instances-modification-id` - The ID of the modification request.
   * - `status` - The status of the Reserved Instances modification request (`processing` | `fulfilled` | `failed`).
   * - `status-message` - The reason for the status.
   * - `update-date` - The time when the modification request was last updated.
   *
   * @public
   */
  Filters?: Filter[] | undefined;
}

/**
 * Describes the configuration settings for the modified Reserved Instances.
 *
 * @public
 */
export interface ReservedInstancesConfiguration {
  /**
   * The Availability Zone for the modified Reserved Instances.
   *
   * @public
   */
  AvailabilityZone?: string | undefined;

  /**
   * The number of modified Reserved Instances.
   *
   * > **Note:** This is a required field for a request.
   *
   * @public
   */
  InstanceCount?: number | undefined;

  /**
   * The instance type for the modified Reserved Instances.
   *
   * @public
   */
  InstanceType?: _InstanceType | undefined;

  /**
   * The network platform of the modified Reserved Instances.
   *
   * @public
   */
  Platform?: string | undefined;

  /**
   * Whether the Reserved Instance is applied to instances in a Region or instances in a specific Availability Zone.
   *
   * @public
   */
  Scope?: Scope | undefined;

  /**
   * The ID of the Availability Zone.
   *
   * @public
   */
  AvailabilityZoneId?: string | undefined;
}

/**
 * Describes the modification request/s.
 *
 * @public
 */
export interface ReservedInstancesModificationResult {
  /**
   * The ID for the Reserved Instances that were created as part of the modification request. This field is only available when the
   * modification is fulfilled.
   *
   * @public
   */
  ReservedInstancesId?: string | undefined;

  /**
   * The target Reserved Instances configurations supplied as part of the modification request.
   *
   * @public
   */
  TargetConfiguration?: ReservedInstancesConfiguration | undefined;
}

/**
 * Describes the ID of a Reserved Instance.
 *
 * @public
 */
export interface ReservedInstancesId {
  /**
   * The ID of the Reserved Instance.
   *
   * @public
   */
  ReservedInstancesId?: string | undefined;
}

/**
 * Describes a Reserved Instance modification.
 *
 * @public
 */
export interface ReservedInstancesModification {
  /**
   * A unique, case-sensitive key supplied by the client to ensure that the request is idempotent. For more information, see [Ensuring
   * Idempotency](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html).
   *
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * The time when the modification request was created.
   *
   * @public
   */
  CreateDate?: Date | undefined;

  /**
   * The time for the modification to become effective.
   *
   * @public
   */
  EffectiveDate?: Date | undefined;

  /**
   * Contains target configurations along with their corresponding new Reserved Instance IDs.
   *
   * @public
   */
  ModificationResults?: ReservedInstancesModificationResult[] | undefined;

  /**
   * The IDs of one or more Reserved Instances.
   *
   * @public
   */
  ReservedInstancesIds?: ReservedInstancesId[] | undefined;

  /**
   * A unique ID for the Reserved Instance modification.
   *
   * @public
   */
  ReservedInstancesModificationId?: string | undefined;

  /**
   * The status of the Reserved Instances modification request.
   *
   * @public
   */
  Status?: string | undefined;

  /**
   * The reason for the status.
   *
   * @public
   */
  StatusMessage?: string | undefined;

  /**
   * The time when the modification request was last updated.
   *
   * @public
   */
  UpdateDate?: Date | undefined;
}

/**
 * Contains the output of DescribeReservedInstancesModifications.
 *
 * @public
 */
export interface DescribeReservedInstancesModificationsResult {
  /**
   * The token to use to retrieve the next page of results. This value is `null` when there are no more results to return.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The Reserved Instance modification information.
   *
   * @public
   */
  ReservedInstancesModifications?: ReservedInstancesModification[] | undefined;
}

/**
 * Contains the parameters for DescribeReservedInstancesOfferings.
 *
 * @public
 */
export interface DescribeReservedInstancesOfferingsRequest {
  /**
   * The Availability Zone in which the Reserved Instance can be used.
   *
   * Either `AvailabilityZone` or `AvailabilityZoneId` can be specified, but not both.
   *
   * @public
   */
  AvailabilityZone?: string | undefined;

  /**
   * Include Reserved Instance Marketplace offerings in the response.
   *
   * @public
   */
  IncludeMarketplace?: boolean | undefined;

  /**
   * The instance type that the reservation will cover (for example, `m1.small`). For more information, see [Amazon EC2 instance
   * types](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html) in the *Amazon EC2 User Guide*.
   *
   * @public
   */
  InstanceType?: _InstanceType | undefined;

  /**
   * The maximum duration (in seconds) to filter when searching for offerings.
   *
   * Default: 94608000 (3 years)
   *
   * @public
   */
  MaxDuration?: number | undefined;

  /**
   * The maximum number of instances to filter when searching for offerings.
   *
   * Default: 20
   *
   * @public
   */
  MaxInstanceCount?: number | undefined;

  /**
   * The minimum duration (in seconds) to filter when searching for offerings.
   *
   * Default: 2592000 (1 month)
   *
   * @public
   */
  MinDuration?: number | undefined;

  /**
   * The offering class of the Reserved Instance. Can be `standard` or `convertible`.
   *
   * @public
   */
  OfferingClass?: OfferingClassType | undefined;

  /**
   * The Reserved Instance product platform description. Instances that include `(Amazon VPC)` in the description are for use with Amazon
   * VPC.
   *
   * @public
   */
  ProductDescription?: RIProductDescription | undefined;

  /**
   * One or more Reserved Instances offering IDs.
   *
   * @public
   */
  ReservedInstancesOfferingIds?: string[] | undefined;

  /**
   * The ID of the Availability Zone.
   *
   * Either `AvailabilityZone` or `AvailabilityZoneId` can be specified, but not both.
   *
   * @public
   */
  AvailabilityZoneId?: string | undefined;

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
   * - `availability-zone` - The Availability Zone where the Reserved Instance can be used.
   * - `availability-zone-id` - The ID of the Availability Zone where the Reserved Instance can be used.
   * - `duration` - The duration of the Reserved Instance (for example, one year or three years), in seconds (`31536000` | `94608000`).
   * - `fixed-price` - The purchase price of the Reserved Instance (for example, 9800.0).
   * - `instance-type` - The instance type that is covered by the reservation.
   * - `marketplace` - Set to `true` to show only Reserved Instance Marketplace offerings. When this filter is not used, which is the
   *   default behavior, all offerings from both Amazon Web Services and the Reserved Instance Marketplace are listed.
   * - `product-description` - The Reserved Instance product platform description (`Linux/UNIX` | `Linux with SQL Server Standard` |
   *   `Linux with SQL Server Web` | `Linux with SQL Server Enterprise` | `SUSE Linux` | `Red Hat Enterprise Linux` |
   *   `Red Hat Enterprise Linux with HA` | `Windows` | `Windows with SQL Server Standard` | `Windows with SQL Server Web` |
   *   `Windows with SQL Server Enterprise`).
   * - `reserved-instances-offering-id` - The Reserved Instances offering ID.
   * - `scope` - The scope of the Reserved Instance (`Availability Zone` or `Region`).
   * - `usage-price` - The usage price of the Reserved Instance, per hour (for example, 0.84).
   *
   * @public
   */
  Filters?: Filter[] | undefined;

  /**
   * The tenancy of the instances covered by the reservation. A Reserved Instance with a tenancy of `dedicated` is applied to instances that
   * run in a VPC on single-tenant hardware (i.e., Dedicated Instances).
   *
   * **Important:** The `host` value cannot be used with this parameter. Use the `default` or `dedicated` values only.
   *
   * Default: `default`
   *
   * @public
   */
  InstanceTenancy?: Tenancy | undefined;

  /**
   * The Reserved Instance offering type. If you are using tools that predate the 2011-11-01 API version, you only have access to the
   * `Medium Utilization` Reserved Instance offering type.
   *
   * @public
   */
  OfferingType?: OfferingTypeValues | undefined;

  /**
   * The token to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to return for the request in a single page. The remaining results of the initial request can be seen by
   * sending another request with the returned `NextToken` value. The maximum is 100.
   *
   * Default: 100
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * Describes a Reserved Instance offering.
 *
 * @public
 */
export interface PricingDetail {
  /**
   * The number of reservations available for the price.
   *
   * @public
   */
  Count?: number | undefined;

  /**
   * The price per instance.
   *
   * @public
   */
  Price?: number | undefined;
}

/**
 * Describes a Reserved Instance offering.
 *
 * @public
 */
export interface ReservedInstancesOffering {
  /**
   * The currency of the Reserved Instance offering you are purchasing. It's specified using ISO 4217 standard currency codes. At this time,
   * the only supported currency is `USD`.
   *
   * @public
   */
  CurrencyCode?: CurrencyCodeValues | undefined;

  /**
   * The tenancy of the instance.
   *
   * @public
   */
  InstanceTenancy?: Tenancy | undefined;

  /**
   * Indicates whether the offering is available through the Reserved Instance Marketplace (resale) or Amazon Web Services. If it's a
   * Reserved Instance Marketplace offering, this is `true`.
   *
   * @public
   */
  Marketplace?: boolean | undefined;

  /**
   * If `convertible` it can be exchanged for Reserved Instances of the same or higher monetary value, with different configurations. If
   * `standard`, it is not possible to perform an exchange.
   *
   * @public
   */
  OfferingClass?: OfferingClassType | undefined;

  /**
   * The Reserved Instance offering type.
   *
   * @public
   */
  OfferingType?: OfferingTypeValues | undefined;

  /**
   * The pricing details of the Reserved Instance offering.
   *
   * @public
   */
  PricingDetails?: PricingDetail[] | undefined;

  /**
   * The recurring charge tag assigned to the resource.
   *
   * @public
   */
  RecurringCharges?: RecurringCharge[] | undefined;

  /**
   * Whether the Reserved Instance is applied to instances in a Region or an Availability Zone.
   *
   * @public
   */
  Scope?: Scope | undefined;

  /**
   * The ID of the Availability Zone.
   *
   * @public
   */
  AvailabilityZoneId?: string | undefined;

  /**
   * The ID of the Reserved Instance offering. This is the offering ID used in GetReservedInstancesExchangeQuote to confirm that an exchange
   * can be made.
   *
   * @public
   */
  ReservedInstancesOfferingId?: string | undefined;

  /**
   * The instance type on which the Reserved Instance can be used.
   *
   * @public
   */
  InstanceType?: _InstanceType | undefined;

  /**
   * The Availability Zone in which the Reserved Instance can be used.
   *
   * @public
   */
  AvailabilityZone?: string | undefined;

  /**
   * The duration of the Reserved Instance, in seconds.
   *
   * @public
   */
  Duration?: number | undefined;

  /**
   * The usage price of the Reserved Instance, per hour.
   *
   * @public
   */
  UsagePrice?: number | undefined;

  /**
   * The purchase price of the Reserved Instance.
   *
   * @public
   */
  FixedPrice?: number | undefined;

  /**
   * The Reserved Instance product platform description.
   *
   * @public
   */
  ProductDescription?: RIProductDescription | undefined;
}

/**
 * Contains the output of DescribeReservedInstancesOfferings.
 *
 * @public
 */
export interface DescribeReservedInstancesOfferingsResult {
  /**
   * The token to use to retrieve the next page of results. This value is `null` when there are no more results to return.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * A list of Reserved Instances offerings.
   *
   * @public
   */
  ReservedInstancesOfferings?: ReservedInstancesOffering[] | undefined;
}

/**
 * @public
 */
export interface DescribeRouteServerEndpointsRequest {
  /**
   * The IDs of the route server endpoints to describe.
   *
   * @public
   */
  RouteServerEndpointIds?: string[] | undefined;

  /**
   * The token for the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to return with a single call.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * One or more filters to apply to the describe request.
   *
   * @public
   */
  Filters?: Filter[] | undefined;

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
export interface DescribeRouteServerEndpointsResult {
  /**
   * Information about the described route server endpoints.
   *
   * @public
   */
  RouteServerEndpoints?: RouteServerEndpoint[] | undefined;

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
export interface DescribeRouteServerPeersRequest {
  /**
   * The IDs of the route server peers to describe.
   *
   * @public
   */
  RouteServerPeerIds?: string[] | undefined;

  /**
   * The token for the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to return with a single call.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * One or more filters to apply to the describe request.
   *
   * @public
   */
  Filters?: Filter[] | undefined;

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
export interface DescribeRouteServerPeersResult {
  /**
   * Information about the described route server peers.
   *
   * @public
   */
  RouteServerPeers?: RouteServerPeer[] | undefined;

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
export interface DescribeRouteServersRequest {
  /**
   * The IDs of the route servers to describe.
   *
   * @public
   */
  RouteServerIds?: string[] | undefined;

  /**
   * The token for the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to return with a single call.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * One or more filters to apply to the describe request.
   *
   * @public
   */
  Filters?: Filter[] | undefined;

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
export interface DescribeRouteServersResult {
  /**
   * Information about the described route servers.
   *
   * @public
   */
  RouteServers?: RouteServer[] | undefined;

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
export interface DescribeRouteTablesRequest {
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
   * The IDs of the route tables.
   *
   * @public
   */
  RouteTableIds?: string[] | undefined;

  /**
   * The filters.
   *
   * - `association.gateway-id` - The ID of the gateway involved in the association.
   * - `association.route-table-association-id` - The ID of an association ID for the route table.
   * - `association.route-table-id` - The ID of the route table involved in the association.
   * - `association.subnet-id` - The ID of the subnet involved in the association.
   * - `association.main` - Indicates whether the route table is the main route table for the VPC (`true` | `false`). Route tables that do
   *   not have an association ID are not returned in the response.
   * - `owner-id` - The ID of the Amazon Web Services account that owns the route table.
   * - `route-table-id` - The ID of the route table.
   * - `route.destination-cidr-block` - The IPv4 CIDR range specified in a route in the table.
   * - `route.destination-ipv6-cidr-block` - The IPv6 CIDR range specified in a route in the route table.
   * - `route.destination-prefix-list-id` - The ID (prefix) of the Amazon Web Services service specified in a route in the table.
   * - `route.egress-only-internet-gateway-id` - The ID of an egress-only Internet gateway specified in a route in the route table.
   * - `route.gateway-id` - The ID of a gateway specified in a route in the table.
   * - `route.instance-id` - The ID of an instance specified in a route in the table.
   * - `route.nat-gateway-id` - The ID of a NAT gateway.
   * - `route.transit-gateway-id` - The ID of a transit gateway.
   * - `route.origin` - Describes how the route was created. `CreateRouteTable` indicates that the route was automatically created when the
   *   route table was created; `CreateRoute` indicates that the route was manually added to the route table; `EnableVgwRoutePropagation`
   *   indicates that the route was propagated by route propagation.
   * - `route.state` - The state of a route in the route table (`active` | `blackhole`). The blackhole state indicates that the route's
   *   target isn't available (for example, the specified gateway isn't attached to the VPC, the specified NAT instance has been terminated,
   *   and so on).
   * - `route.vpc-peering-connection-id` - The ID of a VPC peering connection specified in a route in the table.
   * - `tag` - The key/value combination of a tag assigned to the resource. Use the tag key in the filter name and the tag value as the
   *   filter value. For example, to find all resources that have a tag with the key `Owner` and the value `TeamA`, specify `tag:Owner` for
   *   the filter name and `TeamA` for the filter value.
   * - `tag-key` - The key of a tag assigned to the resource. Use this filter to find all resources assigned a tag with a specific key,
   *   regardless of the tag value.
   * - `vpc-id` - The ID of the VPC for the route table.
   *
   * @public
   */
  Filters?: Filter[] | undefined;
}

/**
 * Contains the output of DescribeRouteTables.
 *
 * @public
 */
export interface DescribeRouteTablesResult {
  /**
   * Information about the route tables.
   *
   * @public
   */
  RouteTables?: RouteTable[] | undefined;

  /**
   * The token to include in another request to get the next page of items. This value is `null` when there are no more items to return.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Describes the time period for a Scheduled Instance to start its first schedule. The time period must span less than one day.
 *
 * @public
 */
export interface SlotDateTimeRangeRequest {
  /**
   * The earliest date and time, in UTC, for the Scheduled Instance to start.
   *
   * @public
   */
  EarliestTime: Date | undefined;

  /**
   * The latest date and time, in UTC, for the Scheduled Instance to start. This value must be later than or equal to the earliest date and
   * at most three months in the future.
   *
   * @public
   */
  LatestTime: Date | undefined;
}

/**
 * Describes the recurring schedule for a Scheduled Instance.
 *
 * @public
 */
export interface ScheduledInstanceRecurrenceRequest {
  /**
   * The frequency (`Daily`, `Weekly`, or `Monthly`).
   *
   * @public
   */
  Frequency?: string | undefined;

  /**
   * The interval quantity. The interval unit depends on the value of `Frequency`. For example, every 2 weeks or every 2 months.
   *
   * @public
   */
  Interval?: number | undefined;

  /**
   * The days. For a monthly schedule, this is one or more days of the month (1-31). For a weekly schedule, this is one or more days of the
   * week (1-7, where 1 is Sunday). You can't specify this value with a daily schedule. If the occurrence is relative to the end of the
   * month, you can specify only a single day.
   *
   * @public
   */
  OccurrenceDays?: number[] | undefined;

  /**
   * Indicates whether the occurrence is relative to the end of the specified week or month. You can't specify this value with a daily
   * schedule.
   *
   * @public
   */
  OccurrenceRelativeToEnd?: boolean | undefined;

  /**
   * The unit for `OccurrenceDays` (`DayOfWeek` or `DayOfMonth`). This value is required for a monthly schedule. You can't specify
   * `DayOfWeek` with a weekly schedule. You can't specify this value with a daily schedule.
   *
   * @public
   */
  OccurrenceUnit?: string | undefined;
}

/**
 * Contains the parameters for DescribeScheduledInstanceAvailability.
 *
 * @public
 */
export interface DescribeScheduledInstanceAvailabilityRequest {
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
   * - `availability-zone` - The Availability Zone (for example, `us-west-2a`).
   * - `instance-type` - The instance type (for example, `c4.large`).
   * - `platform` - The platform (`Linux/UNIX` or `Windows`).
   *
   * @public
   */
  Filters?: Filter[] | undefined;

  /**
   * The time period for the first schedule to start.
   *
   * @public
   */
  FirstSlotStartTimeRange: SlotDateTimeRangeRequest | undefined;

  /**
   * The maximum number of results to return in a single call. This value can be between 5 and 300. The default value is 300. To retrieve
   * the remaining results, make another call with the returned `NextToken` value.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The maximum available duration, in hours. This value must be greater than `MinSlotDurationInHours` and less than 1,720.
   *
   * @public
   */
  MaxSlotDurationInHours?: number | undefined;

  /**
   * The minimum available duration, in hours. The minimum required duration is 1,200 hours per year. For example, the minimum daily
   * schedule is 4 hours, the minimum weekly schedule is 24 hours, and the minimum monthly schedule is 100 hours.
   *
   * @public
   */
  MinSlotDurationInHours?: number | undefined;

  /**
   * The token for the next set of results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The schedule recurrence.
   *
   * @public
   */
  Recurrence: ScheduledInstanceRecurrenceRequest | undefined;
}

/**
 * Describes the recurring schedule for a Scheduled Instance.
 *
 * @public
 */
export interface ScheduledInstanceRecurrence {
  /**
   * The frequency (`Daily`, `Weekly`, or `Monthly`).
   *
   * @public
   */
  Frequency?: string | undefined;

  /**
   * The interval quantity. The interval unit depends on the value of `frequency`. For example, every 2 weeks or every 2 months.
   *
   * @public
   */
  Interval?: number | undefined;

  /**
   * The days. For a monthly schedule, this is one or more days of the month (1-31). For a weekly schedule, this is one or more days of the
   * week (1-7, where 1 is Sunday).
   *
   * @public
   */
  OccurrenceDaySet?: number[] | undefined;

  /**
   * Indicates whether the occurrence is relative to the end of the specified week or month.
   *
   * @public
   */
  OccurrenceRelativeToEnd?: boolean | undefined;

  /**
   * The unit for `occurrenceDaySet` (`DayOfWeek` or `DayOfMonth`).
   *
   * @public
   */
  OccurrenceUnit?: string | undefined;
}

/**
 * Describes a schedule that is available for your Scheduled Instances.
 *
 * @public
 */
export interface ScheduledInstanceAvailability {
  /**
   * The Availability Zone.
   *
   * @public
   */
  AvailabilityZone?: string | undefined;

  /**
   * The number of available instances.
   *
   * @public
   */
  AvailableInstanceCount?: number | undefined;

  /**
   * The time period for the first schedule to start.
   *
   * @public
   */
  FirstSlotStartTime?: Date | undefined;

  /**
   * The hourly price for a single instance.
   *
   * @public
   */
  HourlyPrice?: string | undefined;

  /**
   * The instance type. You can specify one of the C3, C4, M4, or R3 instance types.
   *
   * @public
   */
  InstanceType?: string | undefined;

  /**
   * The maximum term. The only possible value is 365 days.
   *
   * @public
   */
  MaxTermDurationInDays?: number | undefined;

  /**
   * The minimum term. The only possible value is 365 days.
   *
   * @public
   */
  MinTermDurationInDays?: number | undefined;

  /**
   * The network platform.
   *
   * @public
   */
  NetworkPlatform?: string | undefined;

  /**
   * The platform (`Linux/UNIX` or `Windows`).
   *
   * @public
   */
  Platform?: string | undefined;

  /**
   * The purchase token. This token expires in two hours.
   *
   * @public
   */
  PurchaseToken?: string | undefined;

  /**
   * The schedule recurrence.
   *
   * @public
   */
  Recurrence?: ScheduledInstanceRecurrence | undefined;

  /**
   * The number of hours in the schedule.
   *
   * @public
   */
  SlotDurationInHours?: number | undefined;

  /**
   * The total number of hours for a single instance for the entire term.
   *
   * @public
   */
  TotalScheduledInstanceHours?: number | undefined;
}

/**
 * Contains the output of DescribeScheduledInstanceAvailability.
 *
 * @public
 */
export interface DescribeScheduledInstanceAvailabilityResult {
  /**
   * The token required to retrieve the next set of results. This value is `null` when there are no more results to return.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * Information about the available Scheduled Instances.
   *
   * @public
   */
  ScheduledInstanceAvailabilitySet?: ScheduledInstanceAvailability[] | undefined;
}

/**
 * Describes the time period for a Scheduled Instance to start its first schedule.
 *
 * @public
 */
export interface SlotStartTimeRangeRequest {
  /**
   * The earliest date and time, in UTC, for the Scheduled Instance to start.
   *
   * @public
   */
  EarliestTime?: Date | undefined;

  /**
   * The latest date and time, in UTC, for the Scheduled Instance to start.
   *
   * @public
   */
  LatestTime?: Date | undefined;
}

/**
 * Contains the parameters for DescribeScheduledInstances.
 *
 * @public
 */
export interface DescribeScheduledInstancesRequest {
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
   * - `availability-zone` - The Availability Zone (for example, `us-west-2a`).
   * - `instance-type` - The instance type (for example, `c4.large`).
   * - `platform` - The platform (`Linux/UNIX` or `Windows`).
   *
   * @public
   */
  Filters?: Filter[] | undefined;

  /**
   * The maximum number of results to return in a single call. This value can be between 5 and 300. The default value is 100. To retrieve
   * the remaining results, make another call with the returned `NextToken` value.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The token for the next set of results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The Scheduled Instance IDs.
   *
   * @public
   */
  ScheduledInstanceIds?: string[] | undefined;

  /**
   * The time period for the first schedule to start.
   *
   * @public
   */
  SlotStartTimeRange?: SlotStartTimeRangeRequest | undefined;
}

/**
 * Describes a Scheduled Instance.
 *
 * @public
 */
export interface ScheduledInstance {
  /**
   * The Availability Zone.
   *
   * @public
   */
  AvailabilityZone?: string | undefined;

  /**
   * The date when the Scheduled Instance was purchased.
   *
   * @public
   */
  CreateDate?: Date | undefined;

  /**
   * The hourly price for a single instance.
   *
   * @public
   */
  HourlyPrice?: string | undefined;

  /**
   * The number of instances.
   *
   * @public
   */
  InstanceCount?: number | undefined;

  /**
   * The instance type.
   *
   * @public
   */
  InstanceType?: string | undefined;

  /**
   * The network platform.
   *
   * @public
   */
  NetworkPlatform?: string | undefined;

  /**
   * The time for the next schedule to start.
   *
   * @public
   */
  NextSlotStartTime?: Date | undefined;

  /**
   * The platform (`Linux/UNIX` or `Windows`).
   *
   * @public
   */
  Platform?: string | undefined;

  /**
   * The time that the previous schedule ended or will end.
   *
   * @public
   */
  PreviousSlotEndTime?: Date | undefined;

  /**
   * The schedule recurrence.
   *
   * @public
   */
  Recurrence?: ScheduledInstanceRecurrence | undefined;

  /**
   * The Scheduled Instance ID.
   *
   * @public
   */
  ScheduledInstanceId?: string | undefined;

  /**
   * The number of hours in the schedule.
   *
   * @public
   */
  SlotDurationInHours?: number | undefined;

  /**
   * The end date for the Scheduled Instance.
   *
   * @public
   */
  TermEndDate?: Date | undefined;

  /**
   * The start date for the Scheduled Instance.
   *
   * @public
   */
  TermStartDate?: Date | undefined;

  /**
   * The total number of hours for a single instance for the entire term.
   *
   * @public
   */
  TotalScheduledInstanceHours?: number | undefined;
}

/**
 * Contains the output of DescribeScheduledInstances.
 *
 * @public
 */
export interface DescribeScheduledInstancesResult {
  /**
   * The token required to retrieve the next set of results. This value is `null` when there are no more results to return.
   *
   * @public
   */
  NextToken?: string | undefined;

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
export interface DescribeSecondaryInterfacesRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The filters. The following are the possible values:
   *
   * - `attachment.attachment-id` – The ID of the secondary interface attachment.
   * - `attachment.ena-queue-count` – The number of ENA queues for the secondary interface.
   * - `attachment.instance-id` – The ID of the instance to which the secondary interface is attached.
   * - `attachment.instance-owner-id` – The ID of the Amazon Web Services account that owns the instance to which the secondary interface is
   *   attached.
   * - `attachment.status` – The attachment status (`attaching` | `attached` | `detaching` | `detached`).
   * - `ipv6-addresses.ipv6-address` – An IPv6 address associated with the secondary interface.
   * - `private-ipv4-addresses.private-ip-address` – The private IPv4 address associated with the secondary interface.
   * - `owner-id` – The ID of the Amazon Web Services account that owns the secondary interface.
   * - `secondary-interface-arn` – The ARN of the secondary interface.
   * - `secondary-interface-id` – The ID of the secondary interface.
   * - `secondary-interface-type` – The type of secondary interface (`secondary`).
   * - `secondary-network-id` – The ID of the secondary network.
   * - `secondary-network-type` – The type of the secondary network (`rdma` | `virtual-edge`).
   * - `secondary-subnet-id` – The ID of the secondary subnet.
   * - `status` – The status of the secondary interface (`available` | `in-use`).
   * - `tag`:&lt;key&gt; - The key/value combination of a tag assigned to the resource. Use the tag key in the filter name and the tag value
   *   as the filter value. For example, to find all resources that have a tag with the key `Owner` and the value `TeamA`, specify
   *   `tag:Owner` for the filter name and `TeamA` for the filter value.
   * - `tag-key` – The key of a tag assigned to the resource. Use this filter to find all resources assigned a tag with a specific key,
   *   regardless of the tag value.
   * - `vlan-mode` – The VLAN mode of the secondary interface (`access`).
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
   * The IDs of the secondary interfaces.
   *
   * @public
   */
  SecondaryInterfaceIds?: string[] | undefined;
}

/**
 * Describes the attachment of a secondary interface to an instance.
 *
 * @public
 */
export interface SecondaryInterfaceAttachment {
  /**
   * The ID of the attachment.
   *
   * @public
   */
  AttachmentId?: string | undefined;

  /**
   * The timestamp when the attachment was created.
   *
   * @public
   */
  AttachTime?: Date | undefined;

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
   * The number of ENA queues for the secondary interface. This value is returned only for secondary interfaces in `virtual-edge` secondary
   * networks.
   *
   * @public
   */
  EnaQueueCount?: number | undefined;

  /**
   * The ID of the instance to which the secondary interface is attached.
   *
   * @public
   */
  InstanceId?: string | undefined;

  /**
   * The Amazon Web Services account ID of the owner of the instance.
   *
   * @public
   */
  InstanceOwnerId?: string | undefined;

  /**
   * The index of the network card.
   *
   * @public
   */
  NetworkCardIndex?: number | undefined;

  /**
   * The attachment state.
   *
   * @public
   */
  Status?: AttachmentStatus | undefined;
}

/**
 * Describes an IPv6 address assigned to a secondary interface.
 *
 * @public
 */
export interface SecondaryInterfaceIpv6Address {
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
export interface SecondaryInterfaceIpv4Address {
  /**
   * The private IPv4 address.
   *
   * @public
   */
  PrivateIpAddress?: string | undefined;
}

/**
 * Describes a secondary interface.
 *
 * @public
 */
export interface SecondaryInterface {
  /**
   * The Availability Zone of the secondary interface.
   *
   * @public
   */
  AvailabilityZone?: string | undefined;

  /**
   * The ID of the Availability Zone of the secondary interface.
   *
   * @public
   */
  AvailabilityZoneId?: string | undefined;

  /**
   * The attachment information for the secondary interface.
   *
   * @public
   */
  Attachment?: SecondaryInterfaceAttachment | undefined;

  /**
   * The MAC address of the secondary interface.
   *
   * @public
   */
  MacAddress?: string | undefined;

  /**
   * The ID of the Amazon Web Services account that owns the secondary interface.
   *
   * @public
   */
  OwnerId?: string | undefined;

  /**
   * The private IPv4 addresses associated with the secondary interface.
   *
   * @public
   */
  PrivateIpv4Addresses?: SecondaryInterfaceIpv4Address[] | undefined;

  /**
   * The ID of the secondary interface.
   *
   * @public
   */
  SecondaryInterfaceId?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the secondary interface.
   *
   * @public
   */
  SecondaryInterfaceArn?: string | undefined;

  /**
   * The type of secondary interface.
   *
   * @public
   */
  SecondaryInterfaceType?: SecondaryInterfaceType | undefined;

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
   * The type of the secondary network.
   *
   * @public
   */
  SecondaryNetworkType?: SecondaryNetworkType | undefined;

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
   * The tags assigned to the secondary interface.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * The IPv6 addresses associated with the secondary interface. This value is returned only for secondary interfaces in `virtual-edge`
   * secondary networks. A secondary interface in an IPv6 secondary subnet has only IPv6 addresses.
   *
   * @public
   */
  Ipv6Addresses?: SecondaryInterfaceIpv6Address[] | undefined;

  /**
   * The VLAN mode of the secondary interface. This value is returned only for secondary interfaces in `virtual-edge` secondary networks.
   *
   * @public
   */
  VlanMode?: SecondaryInterfaceVlanMode | undefined;
}

/**
 * @public
 */
export interface DescribeSecondaryInterfacesResult {
  /**
   * Information about the secondary interfaces.
   *
   * @public
   */
  SecondaryInterfaces?: SecondaryInterface[] | undefined;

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
export interface DescribeSecondaryNetworkAclAssociationsRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The filters. The following are the possible values:
   *
   * - `owner-id` – The ID of the Amazon Web Services account that owns the association.
   * - `secondary-network-acl-association-arn` – The ARN of the association.
   * - `secondary-network-acl-association-id` – The ID of the association.
   * - `secondary-network-acl-id` – The ID of the secondary network ACL.
   * - `secondary-subnet-id` – The ID of the secondary subnet.
   * - `state` – The state of the association (`create-in-progress` | `create-complete` | `create-failed` | `update-in-progress` |
   *   `update-complete` | `update-failed` | `delete-in-progress` | `delete-complete` | `delete-failed`).
   * - `tag`:&lt;key&gt; - The key/value combination of a tag assigned to the resource. Use the tag key in the filter name and the tag value
   *   as the filter value. For example, to find all resources that have a tag with the key `Owner` and the value `TeamA`, specify
   *   `tag:Owner` for the filter name and `TeamA` for the filter value.
   * - `tag-key` – The key of a tag assigned to the resource. Use this filter to find all resources assigned a tag with a specific key,
   *   regardless of the tag value.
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
   * The IDs of the secondary network ACL associations.
   *
   * @public
   */
  SecondaryNetworkAclAssociationIds?: string[] | undefined;
}

/**
 * @public
 */
export interface DescribeSecondaryNetworkAclAssociationsResult {
  /**
   * Information about the secondary network ACL associations.
   *
   * @public
   */
  SecondaryNetworkAclAssociations?: SecondaryNetworkAclAssociation[] | undefined;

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
export interface DescribeSecondaryNetworkAclEntriesRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The filters. The following are the possible values:
   *
   * - `action` – The action for the entry (`allow` | `deny`).
   * - `direction` – The direction of traffic for the entry (`ingress` | `egress`).
   * - `ipv4-cidr-block` – The IPv4 CIDR block of the entry.
   * - `ipv6-cidr-block` – The IPv6 CIDR block of the entry.
   * - `owner-id` – The ID of the Amazon Web Services account that owns the secondary network ACL.
   * - `port-range.from` – The first port in the port range of the entry.
   * - `port-range.to` – The last port in the port range of the entry.
   * - `protocol` – The protocol number of the entry.
   * - `rule-number` – The rule number of the entry.
   * - `secondary-network-acl-id` – The ID of the secondary network ACL.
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
}

/**
 * @public
 */
export interface DescribeSecondaryNetworkAclEntriesResult {
  /**
   * Information about the secondary network ACL entries.
   *
   * @public
   */
  SecondaryNetworkAclEntries?: SecondaryNetworkAclEntry[] | undefined;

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
export interface DescribeSecondaryNetworkAclsRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The filters. The following are the possible values:
   *
   * - `address-type` – The address family of the secondary network ACL (`ipv4` | `ipv6`).
   * - `owner-id` – The ID of the Amazon Web Services account that owns the secondary network ACL.
   * - `secondary-network-acl-arn` – The ARN of the secondary network ACL.
   * - `secondary-network-acl-id` – The ID of the secondary network ACL.
   * - `secondary-network-id` – The ID of the secondary network.
   * - `state` – The state of the secondary network ACL (`create-in-progress` | `create-complete` | `create-failed` | `update-in-progress` |
   *   `update-complete` | `update-failed` | `delete-in-progress` | `delete-complete` | `delete-failed`).
   * - `tag`:&lt;key&gt; - The key/value combination of a tag assigned to the resource. Use the tag key in the filter name and the tag value
   *   as the filter value. For example, to find all resources that have a tag with the key `Owner` and the value `TeamA`, specify
   *   `tag:Owner` for the filter name and `TeamA` for the filter value.
   * - `tag-key` – The key of a tag assigned to the resource. Use this filter to find all resources assigned a tag with a specific key,
   *   regardless of the tag value.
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
   * The IDs of the secondary network ACLs.
   *
   * @public
   */
  SecondaryNetworkAclIds?: string[] | undefined;
}

/**
 * @public
 */
export interface DescribeSecondaryNetworkAclsResult {
  /**
   * Information about the secondary network ACLs.
   *
   * @public
   */
  SecondaryNetworkAcls?: SecondaryNetworkAcl[] | undefined;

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
export interface DescribeSecondaryNetworksRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The filters. The following are the possible values:
   *
   * - `availability-zone` – The Availability Zone of the secondary network.
   * - `availability-zone-id` – The ID of the Availability Zone of the secondary network.
   * - `default-native-vlan` – The default native VLAN ID of the secondary network.
   * - `ipv4-cidr-block-association.association-id` – The association ID for an IPv4 CIDR block associated with the secondary network.
   * - `ipv4-cidr-block-association.cidr-block` – An IPv4 CIDR block associated with the secondary network.
   * - `ipv4-cidr-block-association.state` – The state of an IPv4 CIDR block associated with the secondary network.
   * - `owner-id` – The ID of the Amazon Web Services account that owns the secondary network.
   * - `secondary-network-id` – The ID of the secondary network.
   * - `secondary-network-arn` – The ARN of the secondary network.
   * - `state` – The state of the secondary network (`create-in-progress` | `create-complete` | `create-failed` | `delete-in-progress` |
   *   `delete-complete` | `delete-failed`).
   * - `tag`:&lt;key&gt; - The key/value combination of a tag assigned to the resource. Use the tag key in the filter name and the tag value
   *   as the filter value. For example, to find all resources that have a tag with the key `Owner` and the value `TeamA`, specify
   *   `tag:Owner` for the filter name and `TeamA` for the filter value.
   * - `tag-key` – The key of a tag assigned to the resource. Use this filter to find all resources assigned a tag with a specific key,
   *   regardless of the tag value.
   * - `type` – The type of the secondary network (`rdma` | `virtual-edge`).
   * - `vlan-mode` – The VLAN mode of the secondary network (`access`).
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
   * The IDs of the secondary networks.
   *
   * @public
   */
  SecondaryNetworkIds?: string[] | undefined;
}

/**
 * @public
 */
export interface DescribeSecondaryNetworksResult {
  /**
   * Information about the secondary networks.
   *
   * @public
   */
  SecondaryNetworks?: SecondaryNetwork[] | undefined;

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
export interface DescribeSecondarySubnetsRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The filters. The following are the possible values:
   *
   * - `ipv4-cidr-block-association.association-id` – The association ID for an IPv4 CIDR block associated with the secondary subnet.
   * - `ipv4-cidr-block-association.cidr-block` – An IPv4 CIDR block associated with the secondary subnet.
   * - `ipv4-cidr-block-association.state` – The state of an IPv4 CIDR block associated with the secondary subnet.
   * - `ipv6-cidr-block-association.association-id` – The association ID for an IPv6 CIDR block associated with the secondary subnet.
   * - `ipv6-cidr-block-association.ipv6-cidr-block` – An IPv6 CIDR block associated with the secondary subnet.
   * - `ipv6-cidr-block-association.state` – The state of an IPv6 CIDR block associated with the secondary subnet.
   * - `owner-id` – The ID of the Amazon Web Services account that owns the secondary subnet.
   * - `secondary-network-id` – The ID of the secondary network.
   * - `secondary-network-type` – The type of the secondary network (`rdma` | `virtual-edge`).
   * - `secondary-subnet-id` – The ID of the secondary subnet.
   * - `secondary-subnet-arn` – The ARN of the secondary subnet.
   * - `state` – The state of the secondary subnet (`create-in-progress` | `create-complete` | `create-failed` | `delete-in-progress` |
   *   `delete-complete` | `delete-failed`).
   * - `tag`:&lt;key&gt; - The key/value combination of a tag assigned to the resource. Use the tag key in the filter name and the tag value
   *   as the filter value. For example, to find all resources that have a tag with the key `Owner` and the value `TeamA`, specify
   *   `tag:Owner` for the filter name and `TeamA` for the filter value.
   * - `tag-key` – The key of a tag assigned to the resource. Use this filter to find all resources assigned a tag with a specific key,
   *   regardless of the tag value.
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
   * The IDs of the secondary subnets.
   *
   * @public
   */
  SecondarySubnetIds?: string[] | undefined;
}

/**
 * @public
 */
export interface DescribeSecondarySubnetsResult {
  /**
   * Information about the secondary subnets.
   *
   * @public
   */
  SecondarySubnets?: SecondarySubnet[] | undefined;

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
export interface DescribeSecurityGroupReferencesRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The IDs of the security groups in your account.
   *
   * @public
   */
  GroupId: string[] | undefined;
}

/**
 * Describes a VPC with a security group that references your security group.
 *
 * @public
 */
export interface SecurityGroupReference {
  /**
   * The ID of your security group.
   *
   * @public
   */
  GroupId?: string | undefined;

  /**
   * The ID of the VPC with the referencing security group.
   *
   * @public
   */
  ReferencingVpcId?: string | undefined;

  /**
   * The ID of the VPC peering connection (if applicable). For more information about security group referencing for peering connections,
   * see [Update your security groups to reference peer security
   * groups](https://docs.aws.amazon.com/vpc/latest/peering/vpc-peering-security-groups.html) in the *VPC Peering Guide*.
   *
   * @public
   */
  VpcPeeringConnectionId?: string | undefined;

  /**
   * The ID of the transit gateway (if applicable).
   *
   * @public
   */
  TransitGatewayId?: string | undefined;
}

/**
 * @public
 */
export interface DescribeSecurityGroupReferencesResult {
  /**
   * Information about the VPCs with the referencing security groups.
   *
   * @public
   */
  SecurityGroupReferenceSet?: SecurityGroupReference[] | undefined;
}

/**
 * @public
 */
export interface DescribeSecurityGroupRulesRequest {
  /**
   * One or more filters.
   *
   * - `group-id` - The ID of the security group.
   * - `security-group-rule-id` - The ID of the security group rule.
   * - `tag`:&lt;key&gt; - The key/value combination of a tag assigned to the resource. Use the tag key in the filter name and the tag value
   *   as the filter value. For example, to find all resources that have a tag with the key `Owner` and the value `TeamA`, specify
   *   `tag:Owner` for the filter name and `TeamA` for the filter value.
   *
   * @public
   */
  Filters?: Filter[] | undefined;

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
   * The token returned from a previous paginated request. Pagination continues from the end of the items returned by the previous request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of items to return for this request. To get the next page of items, make another request with the token returned in
   * the output. This value can be between 5 and 1000. If this parameter is not specified, then all items are returned. For more
   * information, see [Pagination](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Query-Requests.html#api-pagination).
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * @public
 */
export interface DescribeSecurityGroupRulesResult {
  /**
   * Information about security group rules.
   *
   * @public
   */
  SecurityGroupRules?: SecurityGroupRule[] | undefined;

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
export interface DescribeSecurityGroupsRequest {
  /**
   * The IDs of the security groups. Required for security groups in a nondefault VPC.
   *
   * Default: Describes all of your security groups.
   *
   * @public
   */
  GroupIds?: string[] | undefined;

  /**
   * [Default VPC] The names of the security groups. You can specify either the security group name or the security group ID.
   *
   * Default: Describes all of your security groups.
   *
   * @public
   */
  GroupNames?: string[] | undefined;

  /**
   * The token returned from a previous paginated request. Pagination continues from the end of the items returned by the previous request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of items to return for this request. To get the next page of items, make another request with the token returned in
   * the output. This value can be between 5 and 1000. If this parameter is not specified, then all items are returned. For more
   * information, see [Pagination](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Query-Requests.html#api-pagination).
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
   * The filters. If using multiple filters for rules, the results include security groups for which any combination of rules - not
   * necessarily a single rule - match all filters.
   *
   * - `description` - The description of the security group.
   * - `egress.ip-permission.cidr` - An IPv4 CIDR block for an outbound security group rule.
   * - `egress.ip-permission.from-port` - For an outbound rule, the start of port range for the TCP and UDP protocols, or an ICMP type
   *   number.
   * - `egress.ip-permission.group-id` - The ID of a security group that has been referenced in an outbound security group rule.
   * - `egress.ip-permission.group-name` - The name of a security group that is referenced in an outbound security group rule.
   * - `egress.ip-permission.ipv6-cidr` - An IPv6 CIDR block for an outbound security group rule.
   * - `egress.ip-permission.prefix-list-id` - The ID of a prefix list to which a security group rule allows outbound access.
   * - `egress.ip-permission.protocol` - The IP protocol for an outbound security group rule (`tcp` | `udp` | `icmp`, a protocol number,
   *   or -1 for all protocols).
   * - `egress.ip-permission.to-port` - For an outbound rule, the end of port range for the TCP and UDP protocols, or an ICMP code.
   * - `egress.ip-permission.user-id` - The ID of an Amazon Web Services account that has been referenced in an outbound security group
   *   rule.
   * - `group-id` - The ID of the security group.
   * - `group-name` - The name of the security group.
   * - `ip-permission.cidr` - An IPv4 CIDR block for an inbound security group rule.
   * - `ip-permission.from-port` - For an inbound rule, the start of port range for the TCP and UDP protocols, or an ICMP type number.
   * - `ip-permission.group-id` - The ID of a security group that has been referenced in an inbound security group rule.
   * - `ip-permission.group-name` - The name of a security group that is referenced in an inbound security group rule.
   * - `ip-permission.ipv6-cidr` - An IPv6 CIDR block for an inbound security group rule.
   * - `ip-permission.prefix-list-id` - The ID of a prefix list from which a security group rule allows inbound access.
   * - `ip-permission.protocol` - The IP protocol for an inbound security group rule (`tcp` | `udp` | `icmp`, a protocol number, or -1 for
   *   all protocols).
   * - `ip-permission.to-port` - For an inbound rule, the end of port range for the TCP and UDP protocols, or an ICMP code.
   * - `ip-permission.user-id` - The ID of an Amazon Web Services account that has been referenced in an inbound security group rule.
   * - `owner-id` - The Amazon Web Services account ID of the owner of the security group.
   * - `tag`:&lt;key&gt; - The key/value combination of a tag assigned to the resource. Use the tag key in the filter name and the tag value
   *   as the filter value. For example, to find all resources that have a tag with the key `Owner` and the value `TeamA`, specify
   *   `tag:Owner` for the filter name and `TeamA` for the filter value.
   * - `tag-key` - The key of a tag assigned to the resource. Use this filter to find all resources assigned a tag with a specific key,
   *   regardless of the tag value.
   * - `vpc-id` - The ID of the VPC specified when the security group was created.
   *
   * @public
   */
  Filters?: Filter[] | undefined;
}

/**
 * Describes a security group.
 *
 * @public
 */
export interface SecurityGroup {
  /**
   * The ID of the security group.
   *
   * @public
   */
  GroupId?: string | undefined;

  /**
   * The outbound rules associated with the security group.
   *
   * @public
   */
  IpPermissionsEgress?: IpPermission[] | undefined;

  /**
   * Any tags assigned to the security group.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * The ID of the VPC for the security group.
   *
   * @public
   */
  VpcId?: string | undefined;

  /**
   * The ARN of the security group.
   *
   * @public
   */
  SecurityGroupArn?: string | undefined;

  /**
   * The Amazon Web Services account ID of the owner of the security group.
   *
   * @public
   */
  OwnerId?: string | undefined;

  /**
   * The name of the security group.
   *
   * @public
   */
  GroupName?: string | undefined;

  /**
   * A description of the security group.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The inbound rules associated with the security group.
   *
   * @public
   */
  IpPermissions?: IpPermission[] | undefined;
}

/**
 * @public
 */
export interface DescribeSecurityGroupsResult {
  /**
   * The token to include in another request to get the next page of items. This value is `null` when there are no more items to return.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * Information about the security groups.
   *
   * @public
   */
  SecurityGroups?: SecurityGroup[] | undefined;
}

/**
 * @public
 */
export interface DescribeSecurityGroupVpcAssociationsRequest {
  /**
   * Security group VPC association filters.
   *
   * - `group-id`: The security group ID.
   * - `group-owner-id`: The group owner ID.
   * - `state`: The state of the association.
   * - `vpc-id`: The ID of the associated VPC.
   * - `vpc-owner-id`: The account ID of the VPC owner.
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

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * A security group association with a VPC that you made with
 * [AssociateSecurityGroupVpc](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_AssociateSecurityGroupVpc.html).
 *
 * @public
 */
export interface SecurityGroupVpcAssociation {
  /**
   * The association's security group ID.
   *
   * @public
   */
  GroupId?: string | undefined;

  /**
   * The association's VPC ID.
   *
   * @public
   */
  VpcId?: string | undefined;

  /**
   * The Amazon Web Services account ID of the owner of the VPC.
   *
   * @public
   */
  VpcOwnerId?: string | undefined;

  /**
   * The association's state.
   *
   * @public
   */
  State?: SecurityGroupVpcAssociationState | undefined;

  /**
   * The association's state reason.
   *
   * @public
   */
  StateReason?: string | undefined;

  /**
   * The Amazon Web Services account ID of the owner of the security group.
   *
   * @public
   */
  GroupOwnerId?: string | undefined;
}

/**
 * @public
 */
export interface DescribeSecurityGroupVpcAssociationsResult {
  /**
   * The security group VPC associations.
   *
   * @public
   */
  SecurityGroupVpcAssociations?: SecurityGroupVpcAssociation[] | undefined;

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
export interface DescribeServiceLinkVirtualInterfacesRequest {
  /**
   * The IDs of the service link virtual interfaces.
   *
   * @public
   */
  ServiceLinkVirtualInterfaceIds?: string[] | undefined;

  /**
   * The filters to use for narrowing down the request. The following filters are supported:
   *
   * - `outpost-lag-id` - The ID of the Outpost LAG.
   * - `outpost-arn` - The Outpost ARN.
   * - `owner-id` - The ID of the Amazon Web Services account that owns the service link virtual interface.
   * - `state` - The state of the Outpost LAG.
   * - `vlan` - The ID of the address pool.
   * - `service-link-virtual-interface-id` - The ID of the service link virtual interface.
   * - `local-gateway-virtual-interface-id` - The ID of the local gateway virtual interface.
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
 * Describes the service link virtual interfaces that establish connectivity between Amazon Web Services Outpost and on-premises networks.
 *
 * @public
 */
export interface ServiceLinkVirtualInterface {
  /**
   * The ID of the service link virtual interface.
   *
   * @public
   */
  ServiceLinkVirtualInterfaceId?: string | undefined;

  /**
   * The Amazon Resource Number (ARN) for the service link virtual interface.
   *
   * @public
   */
  ServiceLinkVirtualInterfaceArn?: string | undefined;

  /**
   * The Outpost ID for the service link virtual interface.
   *
   * @public
   */
  OutpostId?: string | undefined;

  /**
   * The Outpost Amazon Resource Number (ARN) for the service link virtual interface.
   *
   * @public
   */
  OutpostArn?: string | undefined;

  /**
   * The ID of the Amazon Web Services account that owns the service link virtual interface..
   *
   * @public
   */
  OwnerId?: string | undefined;

  /**
   * The IPv4 address assigned to the local gateway virtual interface on the Outpost side.
   *
   * @public
   */
  LocalAddress?: string | undefined;

  /**
   * The IPv4 peer address for the service link virtual interface.
   *
   * @public
   */
  PeerAddress?: string | undefined;

  /**
   * The ASN for the Border Gateway Protocol (BGP) associated with the service link virtual interface.
   *
   * @public
   */
  PeerBgpAsn?: number | undefined;

  /**
   * The virtual local area network for the service link virtual interface.
   *
   * @public
   */
  Vlan?: number | undefined;

  /**
   * The link aggregation group (LAG) ID for the service link virtual interface.
   *
   * @public
   */
  OutpostLagId?: string | undefined;

  /**
   * The tags associated with the service link virtual interface.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * The current state of the service link virtual interface.
   *
   * @public
   */
  ConfigurationState?: ServiceLinkVirtualInterfaceConfigurationState | undefined;
}

/**
 * @public
 */
export interface DescribeServiceLinkVirtualInterfacesResult {
  /**
   * Describes the service link virtual interfaces.
   *
   * @public
   */
  ServiceLinkVirtualInterfaces?: ServiceLinkVirtualInterface[] | undefined;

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
export interface DescribeSnapshotAttributeRequest {
  /**
   * The snapshot attribute you would like to view.
   *
   * @public
   */
  Attribute: SnapshotAttributeName | undefined;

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
 * Describes the user or group to be added or removed from the list of create volume permissions for a volume.
 *
 * @public
 */
export interface CreateVolumePermission {
  /**
   * The ID of the Amazon Web Services account to be added or removed.
   *
   * @public
   */
  UserId?: string | undefined;

  /**
   * The group to be added or removed. The possible value is `all`.
   *
   * @public
   */
  Group?: PermissionGroup | undefined;
}

/**
 * @public
 */
export interface DescribeSnapshotAttributeResult {
  /**
   * The product codes.
   *
   * @public
   */
  ProductCodes?: ProductCode[] | undefined;

  /**
   * The ID of the EBS snapshot.
   *
   * @public
   */
  SnapshotId?: string | undefined;

  /**
   * The users and groups that have the permissions for creating volumes from the snapshot.
   *
   * @public
   */
  CreateVolumePermissions?: CreateVolumePermission[] | undefined;
}

/**
 * @public
 */
export interface DescribeSnapshotsRequest {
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
   * Scopes the results to snapshots with the specified owners. You can specify a combination of Amazon Web Services account IDs, `self`,
   * and `amazon`.
   *
   * @public
   */
  OwnerIds?: string[] | undefined;

  /**
   * The IDs of the Amazon Web Services accounts that can create volumes from the snapshot.
   *
   * @public
   */
  RestorableByUserIds?: string[] | undefined;

  /**
   * The snapshot IDs.
   *
   * Default: Describes the snapshots for which you have create volume permissions.
   *
   * @public
   */
  SnapshotIds?: string[] | undefined;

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
   * - `description` - A description of the snapshot.
   * - `encrypted` - Indicates whether the snapshot is encrypted (`true` | `false`)
   * - `owner-alias` - The owner alias, from an Amazon-maintained list (`amazon`). This is not the user-configured Amazon Web Services
   *   account alias set using the IAM console. We recommend that you use the related parameter instead of this filter.
   * - `owner-id` - The Amazon Web Services account ID of the owner. We recommend that you use the related parameter instead of this filter.
   * - `progress` - The progress of the snapshot, as a percentage (for example, 80%).
   * - `snapshot-id` - The snapshot ID.
   * - `start-time` - The time stamp when the snapshot was initiated.
   * - `status` - The status of the snapshot (`pending` | `completed` | `error`).
   * - `storage-tier` - The storage tier of the snapshot (`archive` | `standard`).
   * - `transfer-type` - The type of operation used to create the snapshot (`time-based` | `standard`).
   * - `tag`:&lt;key&gt; - The key/value combination of a tag assigned to the resource. Use the tag key in the filter name and the tag value
   *   as the filter value. For example, to find all resources that have a tag with the key `Owner` and the value `TeamA`, specify
   *   `tag:Owner` for the filter name and `TeamA` for the filter value.
   * - `tag-key` - The key of a tag assigned to the resource. Use this filter to find all resources assigned a tag with a specific key,
   *   regardless of the tag value.
   * - `volume-id` - The ID of the volume the snapshot is for.
   * - `volume-size` - The size of the volume, in GiB.
   *
   * @public
   */
  Filters?: Filter[] | undefined;
}

/**
 * @public
 */
export interface DescribeSnapshotsResult {
  /**
   * The token to include in another request to get the next page of items. This value is `null` when there are no more items to return.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * Information about the snapshots.
   *
   * @public
   */
  Snapshots?: Snapshot[] | undefined;
}

/**
 * @public
 */
export interface DescribeSnapshotTierStatusRequest {
  /**
   * The filters.
   *
   * - `snapshot-id` - The snapshot ID.
   * - `volume-id` - The ID of the volume the snapshot is for.
   * - `last-tiering-operation` - The state of the last archive or restore action. (`archival-in-progress` | `archival-completed` |
   *   `archival-failed` | `permanent-restore-in-progress` | `permanent-restore-completed` | `permanent-restore-failed` |
   *   `temporary-restore-in-progress` | `temporary-restore-completed` | `temporary-restore-failed`)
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
 * Provides information about a snapshot's storage tier.
 *
 * @public
 */
export interface SnapshotTierStatus {
  /**
   * The ID of the snapshot.
   *
   * @public
   */
  SnapshotId?: string | undefined;

  /**
   * The ID of the volume from which the snapshot was created.
   *
   * @public
   */
  VolumeId?: string | undefined;

  /**
   * The state of the snapshot.
   *
   * @public
   */
  Status?: SnapshotState | undefined;

  /**
   * The ID of the Amazon Web Services account that owns the snapshot.
   *
   * @public
   */
  OwnerId?: string | undefined;

  /**
   * The tags that are assigned to the snapshot.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * The storage tier in which the snapshot is stored. `standard` indicates that the snapshot is stored in the standard snapshot storage
   * tier and that it is ready for use. `archive` indicates that the snapshot is currently archived and that it must be restored before it
   * can be used.
   *
   * @public
   */
  StorageTier?: StorageTier | undefined;

  /**
   * The date and time when the last archive or restore process was started.
   *
   * @public
   */
  LastTieringStartTime?: Date | undefined;

  /**
   * The progress of the last archive or restore process, as a percentage.
   *
   * @public
   */
  LastTieringProgress?: number | undefined;

  /**
   * The status of the last archive or restore process.
   *
   * @public
   */
  LastTieringOperationStatus?: TieringOperationStatus | undefined;

  /**
   * A message describing the status of the last archive or restore process.
   *
   * @public
   */
  LastTieringOperationStatusDetail?: string | undefined;

  /**
   * The date and time when the last archive process was completed.
   *
   * @public
   */
  ArchivalCompleteTime?: Date | undefined;

  /**
   * Only for archived snapshots that are temporarily restored. Indicates the date and time when a temporarily restored snapshot will be
   * automatically re-archived.
   *
   * @public
   */
  RestoreExpiryTime?: Date | undefined;
}

/**
 * @public
 */
export interface DescribeSnapshotTierStatusResult {
  /**
   * Information about the snapshot's storage tier.
   *
   * @public
   */
  SnapshotTierStatuses?: SnapshotTierStatus[] | undefined;

  /**
   * The token to include in another request to get the next page of items. This value is `null` when there are no more items to return.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Contains the parameters for DescribeSpotDatafeedSubscription.
 *
 * @public
 */
export interface DescribeSpotDatafeedSubscriptionRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * Contains the output of DescribeSpotDatafeedSubscription.
 *
 * @public
 */
export interface DescribeSpotDatafeedSubscriptionResult {
  /**
   * The Spot Instance data feed subscription.
   *
   * @public
   */
  SpotDatafeedSubscription?: SpotDatafeedSubscription | undefined;
}

/**
 * Contains the parameters for DescribeSpotFleetInstances.
 *
 * @public
 */
export interface DescribeSpotFleetInstancesRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the Spot Fleet request.
   *
   * @public
   */
  SpotFleetRequestId: string | undefined;

  /**
   * The token to include in another request to get the next page of items. This value is `null` when there are no more items to return.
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
 * Contains the output of DescribeSpotFleetInstances.
 *
 * @public
 */
export interface DescribeSpotFleetInstancesResponse {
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
   * The ID of the Spot Fleet request.
   *
   * @public
   */
  SpotFleetRequestId?: string | undefined;
}

/**
 * Contains the parameters for DescribeSpotFleetRequestHistory.
 *
 * @public
 */
export interface DescribeSpotFleetRequestHistoryRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The ID of the Spot Fleet request.
   *
   * @public
   */
  SpotFleetRequestId: string | undefined;

  /**
   * The type of events to describe. By default, all events are described.
   *
   * @public
   */
  EventType?: EventType | undefined;

  /**
   * The starting date and time for the events, in UTC format (for example, *YYYY*-*MM*-*DD*T*HH*:*MM*:*SS*Z).
   *
   * @public
   */
  StartTime: Date | undefined;

  /**
   * The token to include in another request to get the next page of items. This value is `null` when there are no more items to return.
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
 * Describes an event in the history of the Spot Fleet request.
 *
 * @public
 */
export interface HistoryRecord {
  /**
   * Information about the event.
   *
   * @public
   */
  EventInformation?: EventInformation | undefined;

  /**
   * The event type.
   *
   * - `error` - An error with the Spot Fleet request.
   * - `fleetRequestChange` - A change in the status or configuration of the Spot Fleet request.
   * - `instanceChange` - An instance was launched or terminated.
   * - `Information` - An informational event.
   *
   * @public
   */
  EventType?: EventType | undefined;

  /**
   * The date and time of the event, in UTC format (for example, *YYYY*-*MM*-*DD*T*HH*:*MM*:*SS*Z).
   *
   * @public
   */
  Timestamp?: Date | undefined;
}

/**
 * Contains the output of DescribeSpotFleetRequestHistory.
 *
 * @public
 */
export interface DescribeSpotFleetRequestHistoryResponse {
  /**
   * Information about the events in the history of the Spot Fleet request.
   *
   * @public
   */
  HistoryRecords?: HistoryRecord[] | undefined;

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
   * The ID of the Spot Fleet request.
   *
   * @public
   */
  SpotFleetRequestId?: string | undefined;

  /**
   * The starting date and time for the events, in UTC format (for example, *YYYY*-*MM*-*DD*T*HH*:*MM*:*SS*Z).
   *
   * @public
   */
  StartTime?: Date | undefined;
}

/**
 * Contains the parameters for DescribeSpotFleetRequests.
 *
 * @public
 */
export interface DescribeSpotFleetRequestsRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The IDs of the Spot Fleet requests.
   *
   * @public
   */
  SpotFleetRequestIds?: string[] | undefined;

  /**
   * The token to include in another request to get the next page of items. This value is `null` when there are no more items to return.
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
 * Describes whether monitoring is enabled.
 *
 * @public
 */
export interface SpotFleetMonitoring {
  /**
   * Enables monitoring for the instance.
   *
   * Default: `false`
   *
   * @public
   */
  Enabled?: boolean | undefined;
}

/**
 * Describes a network interface.
 *
 * @public
 */
export interface InstanceNetworkInterfaceSpecification {
  /**
   * Indicates whether to assign a public IPv4 address to an instance you launch in a VPC. The public IP address can only be assigned to a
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
   * If set to `true`, the interface is deleted when the instance is terminated. You can specify `true` only if creating a new network
   * interface when launching an instance.
   *
   * @public
   */
  DeleteOnTermination?: boolean | undefined;

  /**
   * The description of the network interface. Applies only if creating a network interface when launching an instance.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The position of the network interface in the attachment order. A primary network interface has a device index of 0.
   *
   * If you specify a network interface when launching an instance, you must specify the device index.
   *
   * @public
   */
  DeviceIndex?: number | undefined;

  /**
   * The IDs of the security groups for the network interface. Applies only if creating a network interface when launching an instance.
   *
   * @public
   */
  Groups?: string[] | undefined;

  /**
   * A number of IPv6 addresses to assign to the network interface. Amazon EC2 chooses the IPv6 addresses from the range of the subnet. You
   * cannot specify this option and the option to assign specific IPv6 addresses in the same request. You can specify this option if you've
   * specified a minimum number of instances to launch.
   *
   * @public
   */
  Ipv6AddressCount?: number | undefined;

  /**
   * The IPv6 addresses to assign to the network interface. You cannot specify this option and the option to assign a number of IPv6
   * addresses in the same request. You cannot specify this option if you've specified a minimum number of instances to launch.
   *
   * @public
   */
  Ipv6Addresses?: InstanceIpv6Address[] | undefined;

  /**
   * The ID of the network interface.
   *
   * If you are creating a Spot Fleet, omit this parameter because you can’t specify a network interface ID in a launch specification.
   *
   * @public
   */
  NetworkInterfaceId?: string | undefined;

  /**
   * The private IPv4 address of the network interface. Applies only if creating a network interface when launching an instance. You cannot
   * specify this option if you're launching more than one instance in a
   * [RunInstances](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RunInstances.html) request.
   *
   * @public
   */
  PrivateIpAddress?: string | undefined;

  /**
   * The private IPv4 addresses to assign to the network interface. Only one private IPv4 address can be designated as primary. You cannot
   * specify this option if you're launching more than one instance in a
   * [RunInstances](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RunInstances.html) request.
   *
   * @public
   */
  PrivateIpAddresses?: PrivateIpAddressSpecification[] | undefined;

  /**
   * The number of secondary private IPv4 addresses. You can’t specify this parameter and also specify a secondary private IP address using
   * the `PrivateIpAddress` parameter.
   *
   * @public
   */
  SecondaryPrivateIpAddressCount?: number | undefined;

  /**
   * The ID of the subnet associated with the network interface. Applies only if creating a network interface when launching an instance.
   *
   * @public
   */
  SubnetId?: string | undefined;

  /**
   * Indicates whether to assign a carrier IP address to the network interface.
   *
   * You can only assign a carrier IP address to a network interface that is in a subnet in a Wavelength Zone. For more information about
   * carrier IP addresses, see [Carrier IP
   * address](https://docs.aws.amazon.com/wavelength/latest/developerguide/how-wavelengths-work.html#provider-owned-ip) in the *Amazon Web
   * Services Wavelength Developer Guide*.
   *
   * @public
   */
  AssociateCarrierIpAddress?: boolean | undefined;

  /**
   * The type of network interface.
   *
   * If you specify `efa-only`, do not assign any IP addresses to the network interface. EFA-only network interfaces do not support IP
   * addresses.
   *
   * Valid values: `interface` | `efa` | `efa-only`
   *
   * @public
   */
  InterfaceType?: string | undefined;

  /**
   * The index of the network card. Some instance types support multiple network cards. The primary network interface must be assigned to
   * network card index 0. The default is network card index 0.
   *
   * If you are using [RequestSpotInstances](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RequestSpotInstances.html) to create
   * Spot Instances, omit this parameter because you can’t specify the network card index when using this API. To specify the network card
   * index, use [RunInstances](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RunInstances.html).
   *
   * @public
   */
  NetworkCardIndex?: number | undefined;

  /**
   * The IPv4 delegated prefixes to be assigned to the network interface. You cannot use this option if you use the `Ipv4PrefixCount`
   * option.
   *
   * @public
   */
  Ipv4Prefixes?: Ipv4PrefixSpecificationRequest[] | undefined;

  /**
   * The number of IPv4 delegated prefixes to be automatically assigned to the network interface. You cannot use this option if you use the
   * `Ipv4Prefix` option.
   *
   * @public
   */
  Ipv4PrefixCount?: number | undefined;

  /**
   * The IPv6 delegated prefixes to be assigned to the network interface. You cannot use this option if you use the `Ipv6PrefixCount`
   * option.
   *
   * @public
   */
  Ipv6Prefixes?: Ipv6PrefixSpecificationRequest[] | undefined;

  /**
   * The number of IPv6 delegated prefixes to be automatically assigned to the network interface. You cannot use this option if you use the
   * `Ipv6Prefix` option.
   *
   * @public
   */
  Ipv6PrefixCount?: number | undefined;

  /**
   * The primary IPv6 address of the network interface. When you enable an IPv6 GUA address to be a primary IPv6, the first IPv6 GUA will be
   * made the primary IPv6 address until the instance is terminated or the network interface is detached. For more information about primary
   * IPv6 addresses, see [RunInstances](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RunInstances.html).
   *
   * @public
   */
  PrimaryIpv6?: boolean | undefined;

  /**
   * Specifies the ENA Express settings for the network interface that's attached to the instance.
   *
   * @public
   */
  EnaSrdSpecification?: EnaSrdSpecificationRequest | undefined;

  /**
   * A security group connection tracking specification that enables you to set the timeout for connection tracking on an Elastic network
   * interface. For more information, see [Connection tracking
   * timeouts](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/security-group-connection-tracking.html#connection-tracking-timeouts) in
   * the *Amazon EC2 User Guide*.
   *
   * @public
   */
  ConnectionTrackingSpecification?: ConnectionTrackingSpecificationRequest | undefined;

  /**
   * The number of ENA queues to be created with the instance.
   *
   * @public
   */
  EnaQueueCount?: number | undefined;
}

/**
 * Describes Spot Instance placement.
 *
 * @public
 */
export interface SpotPlacement {
  /**
   * The Availability Zone. For example, `us-east-2a`.
   *
   * [Spot Fleet only] To specify multiple Availability Zones, separate them using commas; for example, "`us-east-2a`, `us-east-2b`".
   *
   * Either `AvailabilityZone` or `AvailabilityZoneId` must be specified in the request, but not both.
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

  /**
   * The tenancy of the instance (if the instance is running in a VPC). An instance with a tenancy of `dedicated` runs on single-tenant
   * hardware. The `host` tenancy is not supported for Spot Instances.
   *
   * @public
   */
  Tenancy?: Tenancy | undefined;

  /**
   * The ID of the Availability Zone. For example, `use2-az1`.
   *
   * [Spot Fleet only] To specify multiple Availability Zones, separate them using commas; for example, "`use2-az1`, `use2-bz1`".
   *
   * Either `AvailabilityZone` or `AvailabilityZoneId` must be specified in the request, but not both.
   *
   * @public
   */
  AvailabilityZoneId?: string | undefined;
}

/**
 * The tags for a Spot Fleet resource.
 *
 * @public
 */
export interface SpotFleetTagSpecification {
  /**
   * The type of resource. Currently, the only resource type that is supported is `instance`. To tag the Spot Fleet request on creation, use
   * the `TagSpecifications` parameter in `SpotFleetRequestConfigData`.
   *
   * @public
   */
  ResourceType?: ResourceType | undefined;

  /**
   * The tags.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * Describes the launch specification for one or more Spot Instances. If you include On-Demand capacity in your fleet request or want to
 * specify an EFA network device, you can't use `SpotFleetLaunchSpecification`; you must use
 * [LaunchTemplateConfig](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_LaunchTemplateConfig.html).
 *
 * @public
 */
export interface SpotFleetLaunchSpecification {
  /**
   * Deprecated.
   *
   * @public
   */
  AddressingType?: string | undefined;

  /**
   * One or more block devices that are mapped to the Spot Instances. You can't specify both a snapshot ID and an encryption value. This is
   * because only blank volumes can be encrypted on creation. If a snapshot is the basis for a volume, it is not blank and its encryption
   * status is used for the volume encryption status.
   *
   * @public
   */
  BlockDeviceMappings?: BlockDeviceMapping[] | undefined;

  /**
   * Indicates whether the instances are optimized for EBS I/O. This optimization provides dedicated throughput to Amazon EBS and an
   * optimized configuration stack to provide optimal EBS I/O performance. This optimization isn't available with all instance types.
   * Additional usage charges apply when using an EBS Optimized instance.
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
   * The instance type.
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
   * Enable or disable monitoring for the instances.
   *
   * @public
   */
  Monitoring?: SpotFleetMonitoring | undefined;

  /**
   * The network interfaces.
   *
   * > **Note:** `SpotFleetLaunchSpecification` does not support Elastic Fabric Adapter (EFA). You must use
   * > [LaunchTemplateConfig](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_LaunchTemplateConfig.html) instead.
   *
   * @public
   */
  NetworkInterfaces?: InstanceNetworkInterfaceSpecification[] | undefined;

  /**
   * The placement information.
   *
   * @public
   */
  Placement?: SpotPlacement | undefined;

  /**
   * The ID of the RAM disk. Some kernels require additional drivers at launch. Check the kernel requirements for information about whether
   * you need to specify a RAM disk. To find kernel requirements, refer to the Amazon Web Services Resource Center and search for the kernel
   * ID.
   *
   * @public
   */
  RamdiskId?: string | undefined;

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
   * The IDs of the subnets in which to launch the instances. To specify multiple subnets, separate them using commas; for example,
   * "subnet-1234abcdeexample1, subnet-0987cdef6example2".
   *
   * If you specify a network interface, you must specify any subnets as part of the network interface instead of using this parameter.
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

  /**
   * The number of units provided by the specified instance type. These are the same units that you chose to set the target capacity in
   * terms of instances, or a performance characteristic such as vCPUs, memory, or I/O.
   *
   * If the target capacity divided by this value is not a whole number, Amazon EC2 rounds the number of instances to the next whole number.
   * If this value is not specified, the default is 1.
   *
   * > **Note:** When specifying weights, the price used in the `lowestPrice` and `priceCapacityOptimized` allocation strategies is
   * > per *unit* hour (where the instance price is divided by the specified weight). However, if all the specified weights are above the
   * > requested `TargetCapacity`, resulting in only 1 instance being launched, the price used is per *instance* hour.
   *
   * @public
   */
  WeightedCapacity?: number | undefined;

  /**
   * The tags to apply during creation.
   *
   * @public
   */
  TagSpecifications?: SpotFleetTagSpecification[] | undefined;

  /**
   * The attributes for the instance types. When you specify instance attributes, Amazon EC2 will identify instance types with those
   * attributes.
   *
   * > **Note:** If you specify `InstanceRequirements`, you can't specify `InstanceType`.
   *
   * @public
   */
  InstanceRequirements?: InstanceRequirements | undefined;

  /**
   * The security groups.
   *
   * If you specify a network interface, you must specify any security groups as part of the network interface instead of using this
   * parameter.
   *
   * @public
   */
  SecurityGroups?: GroupIdentifier[] | undefined;
}

/**
 * Describes overrides for a launch template.
 *
 * @public
 */
export interface LaunchTemplateOverrides {
  /**
   * The instance type.
   *
   * @public
   */
  InstanceType?: _InstanceType | undefined;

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
   * The ID of the subnet in which to launch the instances.
   *
   * @public
   */
  SubnetId?: string | undefined;

  /**
   * The Availability Zone in which to launch the instances. For example, `us-east-2a`.
   *
   * Either `AvailabilityZone` or `AvailabilityZoneId` must be specified in the request, but not both.
   *
   * @public
   */
  AvailabilityZone?: string | undefined;

  /**
   * The number of units provided by the specified instance type. These are the same units that you chose to set the target capacity in
   * terms of instances, or a performance characteristic such as vCPUs, memory, or I/O.
   *
   * If the target capacity divided by this value is not a whole number, Amazon EC2 rounds the number of instances to the next whole number.
   * If this value is not specified, the default is 1.
   *
   * > **Note:** When specifying weights, the price used in the `lowestPrice` and `priceCapacityOptimized` allocation strategies is
   * > per *unit* hour (where the instance price is divided by the specified weight). However, if all the specified weights are above the
   * > requested `TargetCapacity`, resulting in only 1 instance being launched, the price used is per *instance* hour.
   *
   * @public
   */
  WeightedCapacity?: number | undefined;

  /**
   * The priority for the launch template override. The highest priority is launched first.
   *
   * If `OnDemandAllocationStrategy` is set to `prioritized`, Spot Fleet uses priority to determine which launch template override to use
   * first in fulfilling On-Demand capacity.
   *
   * If the Spot `AllocationStrategy` is set to `capacityOptimizedPrioritized`, Spot Fleet uses priority on a best-effort basis to determine
   * which launch template override to use in fulfilling Spot capacity, but optimizes for capacity first.
   *
   * Valid values are whole numbers starting at `0`. The lower the number, the higher the priority. If no number is set, the launch template
   * override has the lowest priority. You can set the same priority for different launch template overrides.
   *
   * @public
   */
  Priority?: number | undefined;

  /**
   * The instance requirements. When you specify instance requirements, Amazon EC2 will identify instance types with the provided
   * requirements, and then use your On-Demand and Spot allocation strategies to launch instances from these instance types, in the same way
   * as when you specify a list of instance types.
   *
   * > **Note:** If you specify `InstanceRequirements`, you can't specify `InstanceType`.
   *
   * @public
   */
  InstanceRequirements?: InstanceRequirements | undefined;

  /**
   * The ID of the Availability Zone in which to launch the instances. For example, `use2-az1`.
   *
   * Either `AvailabilityZone` or `AvailabilityZoneId` must be specified in the request, but not both.
   *
   * @public
   */
  AvailabilityZoneId?: string | undefined;
}

/**
 * Describes a launch template and overrides.
 *
 * @public
 */
export interface LaunchTemplateConfig {
  /**
   * The launch template to use. Make sure that the launch template does not contain the `NetworkInterfaceId` parameter because you can't
   * specify a network interface ID in a Spot Fleet.
   *
   * @public
   */
  LaunchTemplateSpecification?: FleetLaunchTemplateSpecification | undefined;

  /**
   * Any parameters that you specify override the same parameters in the launch template.
   *
   * @public
   */
  Overrides?: LaunchTemplateOverrides[] | undefined;
}

/**
 * Describes a Classic Load Balancer.
 *
 * @public
 */
export interface ClassicLoadBalancer {
  /**
   * The name of the load balancer.
   *
   * @public
   */
  Name?: string | undefined;
}

/**
 * Describes the Classic Load Balancers to attach to a Spot Fleet. Spot Fleet registers the running Spot Instances with these Classic Load
 * Balancers.
 *
 * @public
 */
export interface ClassicLoadBalancersConfig {
  /**
   * One or more Classic Load Balancers.
   *
   * @public
   */
  ClassicLoadBalancers?: ClassicLoadBalancer[] | undefined;
}

/**
 * Describes a load balancer target group.
 *
 * @public
 */
export interface TargetGroup {
  /**
   * The Amazon Resource Name (ARN) of the target group.
   *
   * @public
   */
  Arn?: string | undefined;
}

/**
 * Describes the target groups to attach to a Spot Fleet. Spot Fleet registers the running Spot Instances with these target groups.
 *
 * @public
 */
export interface TargetGroupsConfig {
  /**
   * One or more target groups.
   *
   * @public
   */
  TargetGroups?: TargetGroup[] | undefined;
}

/**
 * Describes the Classic Load Balancers and target groups to attach to a Spot Fleet request.
 *
 * @public
 */
export interface LoadBalancersConfig {
  /**
   * The Classic Load Balancers.
   *
   * @public
   */
  ClassicLoadBalancersConfig?: ClassicLoadBalancersConfig | undefined;

  /**
   * The target groups.
   *
   * @public
   */
  TargetGroupsConfig?: TargetGroupsConfig | undefined;
}

/**
 * The Spot Instance replacement strategy to use when Amazon EC2 emits a signal that your Spot Instance is at an elevated risk of being
 * interrupted. For more information, see [Capacity
 * rebalancing](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-fleet-capacity-rebalance.html) in the *Amazon EC2 User Guide*.
 *
 * @public
 */
export interface SpotCapacityRebalance {
  /**
   * The replacement strategy to use. Only available for fleets of type `maintain`.
   *
   * `launch` - Spot Fleet launches a new replacement Spot Instance when a rebalance notification is emitted for an existing Spot Instance
   * in the fleet. Spot Fleet does not terminate the instances that receive a rebalance notification. You can terminate the old instances,
   * or you can leave them running. You are charged for all instances while they are running.
   *
   * `launch-before-terminate` - Spot Fleet launches a new replacement Spot Instance when a rebalance notification is emitted for an
   * existing Spot Instance in the fleet, and then, after a delay that you specify (in `TerminationDelay`), terminates the instances that
   * received a rebalance notification.
   *
   * @public
   */
  ReplacementStrategy?: ReplacementStrategy | undefined;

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
export interface SpotMaintenanceStrategies {
  /**
   * The Spot Instance replacement strategy to use when Amazon EC2 emits a signal that your Spot Instance is at an elevated risk of being
   * interrupted. For more information, see [Capacity
   * rebalancing](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-fleet-capacity-rebalance.html) in the *Amazon EC2 User Guide*.
   *
   * @public
   */
  CapacityRebalance?: SpotCapacityRebalance | undefined;
}

/**
 * Describes the configuration of a Spot Fleet request.
 *
 * @public
 */
export interface SpotFleetRequestConfigData {
  /**
   * The strategy that determines how to allocate the target Spot Instance capacity across the Spot Instance pools specified by the Spot
   * Fleet launch configuration. For more information, see [Allocation strategies for Spot
   * Instances](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-fleet-allocation-strategy.html) in the *Amazon EC2 User Guide*.
   *
   * - **priceCapacityOptimized (recommended)**
   *
   *   Spot Fleet identifies the pools with the highest capacity availability for the number of instances that are launching. This means
   *   that we will request Spot Instances from the pools that we believe have the lowest chance of interruption in the near term. Spot
   *   Fleet then requests Spot Instances from the lowest priced of these pools.
   *
   * - **capacityOptimized**
   *
   *   Spot Fleet identifies the pools with the highest capacity availability for the number of instances that are launching. This means
   *   that we will request Spot Instances from the pools that we believe have the lowest chance of interruption in the near term. To give
   *   certain instance types a higher chance of launching first, use `capacityOptimizedPrioritized`. Set a priority for each instance type
   *   by using the `Priority` parameter for `LaunchTemplateOverrides`. You can assign the same priority to different
   *   `LaunchTemplateOverrides`. EC2 implements the priorities on a best-effort basis, but optimizes for capacity first.
   *   `capacityOptimizedPrioritized` is supported only if your Spot Fleet uses a launch template. Note that if the
   *   `OnDemandAllocationStrategy` is set to `prioritized`, the same priority is applied when fulfilling On-Demand capacity.
   *
   * - **diversified**
   *
   *   Spot Fleet requests instances from all of the Spot Instance pools that you specify.
   *
   * - **lowestPrice (not recommended)**
   *
   *   > **Important:** We don't recommend the `lowestPrice` allocation strategy because it has the highest risk of interruption for your
   *   Spot Instances.
   *
   *   Spot Fleet requests instances from the lowest priced Spot Instance pool that has available capacity. If the lowest priced pool
   *   doesn't have available capacity, the Spot Instances come from the next lowest priced pool that has available capacity. If a pool runs
   *   out of capacity before fulfilling your desired capacity, Spot Fleet will continue to fulfill your request by drawing from the next
   *   lowest priced pool. To ensure that your desired capacity is met, you might receive Spot Instances from several pools. Because this
   *   strategy only considers instance price and not capacity availability, it might lead to high interruption rates.
   *
   * Default: `lowestPrice`
   *
   * @public
   */
  AllocationStrategy?: AllocationStrategy | undefined;

  /**
   * The order of the launch template overrides to use in fulfilling On-Demand capacity. If you specify `lowestPrice`, Spot Fleet uses price
   * to determine the order, launching the lowest price first. If you specify `prioritized`, Spot Fleet uses the priority that you assign to
   * each Spot Fleet launch template override, launching the highest priority first. If you do not specify a value, Spot Fleet defaults to
   * `lowestPrice`.
   *
   * @public
   */
  OnDemandAllocationStrategy?: OnDemandAllocationStrategy | undefined;

  /**
   * The strategies for managing your Spot Instances that are at an elevated risk of being interrupted.
   *
   * @public
   */
  SpotMaintenanceStrategies?: SpotMaintenanceStrategies | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of your listings. This helps to avoid duplicate
   * listings. For more information, see [Ensuring
   * Idempotency](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html).
   *
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * Indicates whether running instances should be terminated if you decrease the target capacity of the Spot Fleet request below the
   * current size of the Spot Fleet.
   *
   * Supported only for fleets of type `maintain`.
   *
   * @public
   */
  ExcessCapacityTerminationPolicy?: ExcessCapacityTerminationPolicy | undefined;

  /**
   * The number of units fulfilled by this request compared to the set target capacity. You cannot set this value.
   *
   * @public
   */
  FulfilledCapacity?: number | undefined;

  /**
   * The number of On-Demand units fulfilled by this request compared to the set target On-Demand capacity.
   *
   * @public
   */
  OnDemandFulfilledCapacity?: number | undefined;

  /**
   * The Amazon Resource Name (ARN) of an Identity and Access Management (IAM) role that grants the Spot Fleet the permission to request,
   * launch, terminate, and tag instances on your behalf. For more information, see [Spot Fleet
   * prerequisites](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-fleet-requests.html#spot-fleet-prerequisites) in the *Amazon
   * EC2 User Guide*. Spot Fleet can terminate Spot Instances on your behalf when you cancel its Spot Fleet request using
   * [CancelSpotFleetRequests](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CancelSpotFleetRequests) or when the Spot Fleet
   * request expires, if you set `TerminateInstancesWithExpiration`.
   *
   * @public
   */
  IamFleetRole: string | undefined;

  /**
   * The launch specifications for the Spot Fleet request. If you specify `LaunchSpecifications`, you can't specify `LaunchTemplateConfigs`.
   * If you include On-Demand capacity in your request, you must use `LaunchTemplateConfigs`.
   *
   * > **Note:** If an AMI specified in a launch specification is deregistered or disabled, no new instances can be launched from the AMI.
   * > For fleets of type `maintain`, the target capacity will not be maintained.
   *
   * @public
   */
  LaunchSpecifications?: SpotFleetLaunchSpecification[] | undefined;

  /**
   * The launch template and overrides. If you specify `LaunchTemplateConfigs`, you can't specify `LaunchSpecifications`. If you include
   * On-Demand capacity in your request, you must use `LaunchTemplateConfigs`.
   *
   * @public
   */
  LaunchTemplateConfigs?: LaunchTemplateConfig[] | undefined;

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
   * The number of units to request for the Spot Fleet. You can choose to set the target capacity in terms of instances or a performance
   * characteristic that is important to your application workload, such as vCPUs, memory, or I/O. If the request type is `maintain`, you
   * can specify a target capacity of 0 and add capacity later.
   *
   * @public
   */
  TargetCapacity: number | undefined;

  /**
   * The number of On-Demand units to request. You can choose to set the target capacity in terms of instances or a performance
   * characteristic that is important to your application workload, such as vCPUs, memory, or I/O. If the request type is `maintain`, you
   * can specify a target capacity of 0 and add capacity later.
   *
   * @public
   */
  OnDemandTargetCapacity?: number | undefined;

  /**
   * The maximum amount per hour for On-Demand Instances that you're willing to pay. You can use the `onDemandMaxTotalPrice` parameter, the
   * `spotMaxTotalPrice` parameter, or both parameters to ensure that your fleet cost does not exceed your budget. If you set a maximum
   * price per hour for the On-Demand Instances and Spot Instances in your request, Spot Fleet will launch instances until it reaches the
   * maximum amount you're willing to pay. When the maximum amount you're willing to pay is reached, the fleet stops launching instances
   * even if it hasn’t met the target capacity.
   *
   * > **Note:** If your fleet includes T instances that are configured as `unlimited`, and if their average CPU usage exceeds the baseline
   * > utilization, you will incur a charge for surplus credits. The `onDemandMaxTotalPrice` does not account for surplus credits, and, if
   * > you use surplus credits, your final cost might be higher than what you specified for `onDemandMaxTotalPrice`. For more information,
   * > see [Surplus credits can incur
   * > charges](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/burstable-performance-instances-unlimited-mode-concepts.html#unlimited-mode-surplus-credits)
   * > in the *Amazon EC2 User Guide*.
   *
   * @public
   */
  OnDemandMaxTotalPrice?: string | undefined;

  /**
   * The maximum amount per hour for Spot Instances that you're willing to pay. You can use the `spotMaxTotalPrice` parameter, the
   * `onDemandMaxTotalPrice` parameter, or both parameters to ensure that your fleet cost does not exceed your budget. If you set a maximum
   * price per hour for the On-Demand Instances and Spot Instances in your request, Spot Fleet will launch instances until it reaches the
   * maximum amount you're willing to pay. When the maximum amount you're willing to pay is reached, the fleet stops launching instances
   * even if it hasn’t met the target capacity.
   *
   * > **Note:** If your fleet includes T instances that are configured as `unlimited`, and if their average CPU usage exceeds the baseline
   * > utilization, you will incur a charge for surplus credits. The `spotMaxTotalPrice` does not account for surplus credits, and, if you
   * > use surplus credits, your final cost might be higher than what you specified for `spotMaxTotalPrice`. For more information, see
   * > [Surplus credits can incur
   * > charges](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/burstable-performance-instances-unlimited-mode-concepts.html#unlimited-mode-surplus-credits)
   * > in the *Amazon EC2 User Guide*.
   *
   * @public
   */
  SpotMaxTotalPrice?: string | undefined;

  /**
   * Indicates whether running Spot Instances are terminated when the Spot Fleet request expires.
   *
   * @public
   */
  TerminateInstancesWithExpiration?: boolean | undefined;

  /**
   * The type of request. Indicates whether the Spot Fleet only requests the target capacity or also attempts to maintain it. When this
   * value is `request`, the Spot Fleet only places the required requests. It does not attempt to replenish Spot Instances if capacity is
   * diminished, nor does it submit requests in alternative Spot pools if capacity is not available. When this value is `maintain`, the Spot
   * Fleet maintains the target capacity. The Spot Fleet places the required requests to meet capacity and automatically replenishes any
   * interrupted instances. Default: `maintain`. `instant` is listed but is not used by Spot Fleet.
   *
   * @public
   */
  Type?: FleetType | undefined;

  /**
   * The start date and time of the request, in UTC format (*YYYY*-*MM*-*DD*T*HH*:*MM*:*SS*Z). By default, Amazon EC2 starts fulfilling the
   * request immediately.
   *
   * @public
   */
  ValidFrom?: Date | undefined;

  /**
   * The end date and time of the request, in UTC format (*YYYY*-*MM*-*DD*T*HH*:*MM*:*SS*Z). After the end date and time, no new Spot
   * Instance requests are placed or able to fulfill the request. If no value is specified, the Spot Fleet request remains until you cancel
   * it.
   *
   * @public
   */
  ValidUntil?: Date | undefined;

  /**
   * Indicates whether Spot Fleet should replace unhealthy instances.
   *
   * @public
   */
  ReplaceUnhealthyInstances?: boolean | undefined;

  /**
   * The behavior when a Spot Instance is interrupted. The default is `terminate`.
   *
   * @public
   */
  InstanceInterruptionBehavior?: InstanceInterruptionBehavior | undefined;

  /**
   * One or more Classic Load Balancers and target groups to attach to the Spot Fleet request. Spot Fleet registers the running Spot
   * Instances with the specified Classic Load Balancers and target groups.
   *
   * With Network Load Balancers, Spot Fleet cannot register instances that have the following instance types: C1, CC1, CC2, CG1, CG2, CR1,
   * CS1, G1, G2, HI1, HS1, M1, M2, M3, and T1.
   *
   * @public
   */
  LoadBalancersConfig?: LoadBalancersConfig | undefined;

  /**
   * The number of Spot pools across which to allocate your target Spot capacity. Valid only when Spot **AllocationStrategy** is set to
   * `lowest-price`. Spot Fleet selects the cheapest Spot pools and evenly allocates your target Spot capacity across the number of Spot
   * pools that you specify.
   *
   * Note that Spot Fleet attempts to draw Spot Instances from the number of pools that you specify on a best effort basis. If a pool runs
   * out of Spot capacity before fulfilling your target capacity, Spot Fleet will continue to fulfill your request by drawing from the next
   * cheapest pool. To ensure that your target capacity is met, you might receive Spot Instances from more than the number of pools that you
   * specified. Similarly, if most of the pools have no Spot capacity, you might receive your full target capacity from fewer than the
   * number of pools that you specified.
   *
   * @public
   */
  InstancePoolsToUseCount?: number | undefined;

  /**
   * Reserved.
   *
   * @public
   */
  Context?: string | undefined;

  /**
   * The unit for the target capacity. You can specify this parameter only when using attribute-based instance type selection.
   *
   * Default: `units` (the number of instances)
   *
   * @public
   */
  TargetCapacityUnitType?: TargetCapacityUnitType | undefined;

  /**
   * The key-value pair for tagging the Spot Fleet request on creation. The value for `ResourceType` must be `spot-fleet-request`, otherwise
   * the Spot Fleet request fails. To tag instances at launch, specify the tags in the [launch
   * template](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-launch-templates.html#create-launch-template) (valid only if you use
   * `LaunchTemplateConfigs`) or in the `SpotFleetTagSpecification` (valid only if you use `LaunchSpecifications`). For information about
   * tagging after launch, see [Tag your resources](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_Tags.html#tag-resources).
   *
   * @public
   */
  TagSpecifications?: TagSpecification[] | undefined;
}

/**
 * Describes a Spot Fleet request.
 *
 * @public
 */
export interface SpotFleetRequestConfig {
  /**
   * The progress of the Spot Fleet request. If there is an error, the status is `error`. After all requests are placed, the status is
   * `pending_fulfillment`. If the size of the fleet is equal to or greater than its target capacity, the status is `fulfilled`. If the size
   * of the fleet is decreased, the status is `pending_termination` while Spot Instances are terminating.
   *
   * @public
   */
  ActivityStatus?: ActivityStatus | undefined;

  /**
   * The creation date and time of the request.
   *
   * @public
   */
  CreateTime?: Date | undefined;

  /**
   * The configuration of the Spot Fleet request.
   *
   * @public
   */
  SpotFleetRequestConfig?: SpotFleetRequestConfigData | undefined;

  /**
   * The ID of the Spot Fleet request.
   *
   * @public
   */
  SpotFleetRequestId?: string | undefined;

  /**
   * The state of the Spot Fleet request.
   *
   * @public
   */
  SpotFleetRequestState?: BatchState | undefined;

  /**
   * The tags for a Spot Fleet resource.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * Contains the output of DescribeSpotFleetRequests.
 *
 * @public
 */
export interface DescribeSpotFleetRequestsResponse {
  /**
   * The token to include in another request to get the next page of items. This value is `null` when there are no more items to return.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * Information about the configuration of your Spot Fleet.
   *
   * @public
   */
  SpotFleetRequestConfigs?: SpotFleetRequestConfig[] | undefined;
}

/**
 * Contains the parameters for DescribeSpotInstanceRequests.
 *
 * @public
 */
export interface DescribeSpotInstanceRequestsRequest {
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
   * The IDs of the Spot Instance requests.
   *
   * @public
   */
  SpotInstanceRequestIds?: string[] | undefined;

  /**
   * The filters.
   *
   * - `availability-zone-group` - The Availability Zone group.
   * - `create-time` - The time stamp when the Spot Instance request was created.
   * - `fault-code` - The fault code related to the request.
   * - `fault-message` - The fault message related to the request.
   * - `instance-id` - The ID of the instance that fulfilled the request.
   * - `launch-group` - The Spot Instance launch group.
   * - `launch.block-device-mapping.delete-on-termination` - Indicates whether the EBS volume is deleted on instance termination.
   * - `launch.block-device-mapping.device-name` - The device name for the volume in the block device mapping (for example, `/dev/sdh` or
   *   `xvdh`).
   * - `launch.block-device-mapping.snapshot-id` - The ID of the snapshot for the EBS volume.
   * - `launch.block-device-mapping.volume-size` - The size of the EBS volume, in GiB.
   * - `launch.block-device-mapping.volume-type` - The type of EBS volume: `gp2` or `gp3` for General Purpose SSD, `gp3a` for General
   *   Purpose Adaptive SSD, `io1` or `io2` for Provisioned IOPS SSD, `io2a` for Provisioned IOPS Adaptive SSD, `st1` for Throughput
   *   Optimized HDD, `sc1` for Cold HDD, or `standard` for Magnetic.
   * - `launch.group-id` - The ID of the security group for the instance.
   * - `launch.group-name` - The name of the security group for the instance.
   * - `launch.image-id` - The ID of the AMI.
   * - `launch.instance-type` - The type of instance (for example, `m3.medium`).
   * - `launch.kernel-id` - The kernel ID.
   * - `launch.key-name` - The name of the key pair the instance launched with.
   * - `launch.monitoring-enabled` - Whether detailed monitoring is enabled for the Spot Instance.
   * - `launch.ramdisk-id` - The RAM disk ID.
   * - `launched-availability-zone` - The Availability Zone in which the request is launched.
   * - `launched-availability-zone-id` - The ID of the Availability Zone in which the request is launched.
   * - `network-interface.addresses.primary` - Indicates whether the IP address is the primary private IP address.
   * - `network-interface.delete-on-termination` - Indicates whether the network interface is deleted when the instance is terminated.
   * - `network-interface.description` - A description of the network interface.
   * - `network-interface.device-index` - The index of the device for the network interface attachment on the instance.
   * - `network-interface.group-id` - The ID of the security group associated with the network interface.
   * - `network-interface.network-interface-id` - The ID of the network interface.
   * - `network-interface.private-ip-address` - The primary private IP address of the network interface.
   * - `network-interface.subnet-id` - The ID of the subnet for the instance.
   * - `product-description` - The product description associated with the instance (`Linux/UNIX` | `Windows`).
   * - `spot-instance-request-id` - The Spot Instance request ID.
   * - `spot-price` - The maximum hourly price for any Spot Instance launched to fulfill the request.
   * - `state` - The state of the Spot Instance request (`open` | `active` | `closed` | `cancelled` | `failed`). Spot request status
   *   information can help you track your Amazon EC2 Spot Instance requests. For more information, see [Spot request
   *   status](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-request-status.html) in the *Amazon EC2 User Guide*.
   * - `status-code` - The short code describing the most recent evaluation of your Spot Instance request.
   * - `status-message` - The message explaining the status of the Spot Instance request.
   * - `tag:<key>` - The key/value combination of a tag assigned to the resource. Use the tag key in the filter name and the tag value as
   *   the filter value. For example, to find all resources that have a tag with the key `Owner` and the value `TeamA`, specify `tag:Owner`
   *   for the filter name and `TeamA` for the filter value.
   * - `tag-key` - The key of a tag assigned to the resource. Use this filter to find all resources assigned a tag with a specific key,
   *   regardless of the tag value.
   * - `type` - The type of Spot Instance request (`one-time` | `persistent`).
   * - `valid-from` - The start date of the request.
   * - `valid-until` - The end date of the request.
   *
   * @public
   */
  Filters?: Filter[] | undefined;
}

/**
 * Describes the monitoring of an instance.
 *
 * @public
 */
export interface RunInstancesMonitoringEnabled {
  /**
   * The IDs of the metric categories to associate with the instance. To specify metric categories, you must also enable detailed
   * monitoring.
   *
   * @public
   */
  MetricCategoryIds?: string[] | undefined;

  /**
   * Indicates whether detailed monitoring is enabled. Otherwise, basic monitoring is enabled.
   *
   * @public
   */
  Enabled: boolean | undefined;
}

/**
 * Describes the launch specification for an instance.
 *
 * @public
 */
export interface LaunchSpecification {
  /**
   * The base64-encoded user data that instances use when starting up. User data is limited to 16 KB.
   *
   * @public
   */
  UserData?: string | undefined;

  /**
   * Deprecated.
   *
   * @public
   */
  AddressingType?: string | undefined;

  /**
   * The block device mapping entries.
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
   * The IDs of the security groups.
   *
   * @public
   */
  SecurityGroups?: GroupIdentifier[] | undefined;

  /**
   * Describes the monitoring of an instance.
   *
   * @public
   */
  Monitoring?: RunInstancesMonitoringEnabled | undefined;
}

/**
 * Describes the status of a Spot Instance request.
 *
 * @public
 */
export interface SpotInstanceStatus {
  /**
   * The status code. For a list of status codes, see [Spot request status
   * codes](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-request-status.html#spot-instance-request-status-understand) in
   * the *Amazon EC2 User Guide*.
   *
   * @public
   */
  Code?: string | undefined;

  /**
   * The description for the status code.
   *
   * @public
   */
  Message?: string | undefined;

  /**
   * The date and time of the most recent status update, in UTC format (for example, *YYYY*-*MM*-*DD*T*HH*:*MM*:*SS*Z).
   *
   * @public
   */
  UpdateTime?: Date | undefined;
}

/**
 * Describes a Spot Instance request.
 *
 * @public
 */
export interface SpotInstanceRequest {
  /**
   * Deprecated.
   *
   * @public
   */
  ActualBlockHourlyPrice?: string | undefined;

  /**
   * The Availability Zone group. If you specify the same Availability Zone group for all Spot Instance requests, all Spot Instances are
   * launched in the same Availability Zone.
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

  /**
   * The date and time when the Spot Instance request was created, in UTC format (for example, *YYYY*-*MM*-*DD*T*HH*:*MM*:*SS*Z).
   *
   * @public
   */
  CreateTime?: Date | undefined;

  /**
   * The fault codes for the Spot Instance request, if any.
   *
   * @public
   */
  Fault?: SpotInstanceStateFault | undefined;

  /**
   * The instance ID, if an instance has been launched to fulfill the Spot Instance request.
   *
   * @public
   */
  InstanceId?: string | undefined;

  /**
   * The instance launch group. Launch groups are Spot Instances that launch together and terminate together.
   *
   * @public
   */
  LaunchGroup?: string | undefined;

  /**
   * Additional information for launching instances.
   *
   * @public
   */
  LaunchSpecification?: LaunchSpecification | undefined;

  /**
   * The Availability Zone in which the request is launched.
   *
   * Either `launchedAvailabilityZone` or `launchedAvailabilityZoneId` can be specified, but not both
   *
   * @public
   */
  LaunchedAvailabilityZone?: string | undefined;

  /**
   * The ID of the Availability Zone in which the request is launched.
   *
   * Either `launchedAvailabilityZone` or `launchedAvailabilityZoneId` can be specified, but not both
   *
   * @public
   */
  LaunchedAvailabilityZoneId?: string | undefined;

  /**
   * The product description associated with the Spot Instance.
   *
   * @public
   */
  ProductDescription?: RIProductDescription | undefined;

  /**
   * The ID of the Spot Instance request.
   *
   * @public
   */
  SpotInstanceRequestId?: string | undefined;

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
   * The state of the Spot Instance request. Spot request status information helps track your Spot Instance requests. For more information,
   * see [Spot request status](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-request-status.html) in the *Amazon EC2 User Guide*.
   *
   * @public
   */
  State?: SpotInstanceState | undefined;

  /**
   * The status code and status message describing the Spot Instance request.
   *
   * @public
   */
  Status?: SpotInstanceStatus | undefined;

  /**
   * Any tags assigned to the resource.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * The Spot Instance request type.
   *
   * @public
   */
  Type?: SpotInstanceType | undefined;

  /**
   * The start date of the request, in UTC format (for example, *YYYY*-*MM*-*DD*T*HH*:*MM*:*SS*Z). The request becomes active at this date
   * and time.
   *
   * @public
   */
  ValidFrom?: Date | undefined;

  /**
   * The end date of the request, in UTC format (*YYYY*-*MM*-*DD*T*HH*:*MM*:*SS*Z).
   *
   * - For a persistent request, the request remains active until the `validUntil` date and time is reached. Otherwise, the request remains
   *   active until you cancel it.
   * - For a one-time request, the request remains active until all instances launch, the request is canceled, or the `validUntil` date and
   *   time is reached. By default, the request is valid for 7 days from the date the request was created.
   *
   * @public
   */
  ValidUntil?: Date | undefined;

  /**
   * The behavior when a Spot Instance is interrupted.
   *
   * @public
   */
  InstanceInterruptionBehavior?: InstanceInterruptionBehavior | undefined;
}

/**
 * Contains the output of DescribeSpotInstanceRequests.
 *
 * @public
 */
export interface DescribeSpotInstanceRequestsResult {
  /**
   * The Spot Instance requests.
   *
   * @public
   */
  SpotInstanceRequests?: SpotInstanceRequest[] | undefined;

  /**
   * The token to include in another request to get the next page of items. This value is `null` when there are no more items to return.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Contains the parameters for DescribeSpotPriceHistory.
 *
 * @public
 */
export interface DescribeSpotPriceHistoryRequest {
  /**
   * Filters the results by the specified ID of the Availability Zone.
   *
   * Either `AvailabilityZone` or `AvailabilityZoneId` can be specified, but not both
   *
   * @public
   */
  AvailabilityZoneId?: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The date and time, up to the past 90 days, from which to start retrieving the price history data, in UTC format (for
   * example, *YYYY*-*MM*-*DD*T*HH*:*MM*:*SS*Z).
   *
   * @public
   */
  StartTime?: Date | undefined;

  /**
   * The date and time, up to the current date, from which to stop retrieving the price history data, in UTC format (for
   * example, *YYYY*-*MM*-*DD*T*HH*:*MM*:*SS*Z).
   *
   * @public
   */
  EndTime?: Date | undefined;

  /**
   * Filters the results by the specified instance types.
   *
   * @public
   */
  InstanceTypes?: _InstanceType[] | undefined;

  /**
   * Filters the results by the specified basic product descriptions.
   *
   * @public
   */
  ProductDescriptions?: string[] | undefined;

  /**
   * The filters.
   *
   * - `availability-zone` - The Availability Zone for which prices should be returned.
   * - `availability-zone-id` - The ID of the Availability Zone for which prices should be returned.
   * - `instance-type` - The type of instance (for example, `m3.medium`).
   * - `product-description` - The product description for the Spot price (`Linux/UNIX` | `Red Hat Enterprise Linux` | `SUSE Linux` |
   *   `Windows` | `Linux/UNIX (Amazon VPC)` | `Red Hat Enterprise Linux (Amazon VPC)` | `SUSE Linux (Amazon VPC)` |
   *   `Windows (Amazon VPC)`).
   * - `spot-price` - The Spot price. The value must match exactly (or use wildcards; greater than or less than comparison is not
   *   supported).
   * - `timestamp` - The time stamp of the Spot price history, in UTC format (for example, *ddd MMM dd HH*:*mm*:*ss* UTC *YYYY*). You can
   *   use wildcards (`*` and `?`). Greater than or less than comparison is not supported.
   *
   * @public
   */
  Filters?: Filter[] | undefined;

  /**
   * Filters the results by the specified Availability Zone.
   *
   * Either `AvailabilityZone` or `AvailabilityZoneId` can be specified, but not both
   *
   * @public
   */
  AvailabilityZone?: string | undefined;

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
 * The maximum price per unit hour that you are willing to pay for a Spot Instance. We do not recommend using this parameter because it
 * can lead to increased interruptions. If you do not specify this parameter, you will pay the current Spot price.
 *
 * > **Important:** If you specify a maximum price, your instances will be interrupted more frequently than if you do not specify this
 * > parameter.
 *
 * @public
 */
export interface SpotPrice {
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
   * The instance type.
   *
   * @public
   */
  InstanceType?: _InstanceType | undefined;

  /**
   * A general description of the AMI.
   *
   * @public
   */
  ProductDescription?: RIProductDescription | undefined;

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
   * The date and time the request was created, in UTC format (for example, *YYYY*-*MM*-*DD*T*HH*:*MM*:*SS*Z).
   *
   * @public
   */
  Timestamp?: Date | undefined;
}

/**
 * Contains the output of DescribeSpotPriceHistory.
 *
 * @public
 */
export interface DescribeSpotPriceHistoryResult {
  /**
   * The token to include in another request to get the next page of items. This value is an empty string (`""`) or `null` when there are no
   * more items to return.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The historical Spot prices.
   *
   * @public
   */
  SpotPriceHistory?: SpotPrice[] | undefined;
}

/**
 * @public
 */
export interface DescribeStaleSecurityGroupsRequest {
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
   * The ID of the VPC.
   *
   * @public
   */
  VpcId: string | undefined;
}

/**
 * Describes a stale rule in a security group.
 *
 * @public
 */
export interface StaleIpPermission {
  /**
   * If the protocol is TCP or UDP, this is the start of the port range. If the protocol is ICMP or ICMPv6, this is the ICMP type or -1 (all
   * ICMP types).
   *
   * @public
   */
  FromPort?: number | undefined;

  /**
   * The IP protocol name (`tcp`, `udp`, `icmp`, `icmpv6`) or number (see [Protocol
   * Numbers)](http://www.iana.org/assignments/protocol-numbers/protocol-numbers.xhtml).
   *
   * @public
   */
  IpProtocol?: string | undefined;

  /**
   * The IP ranges. Not applicable for stale security group rules.
   *
   * @public
   */
  IpRanges?: string[] | undefined;

  /**
   * The prefix list IDs. Not applicable for stale security group rules.
   *
   * @public
   */
  PrefixListIds?: string[] | undefined;

  /**
   * If the protocol is TCP or UDP, this is the end of the port range. If the protocol is ICMP or ICMPv6, this is the ICMP code or -1 (all
   * ICMP codes).
   *
   * @public
   */
  ToPort?: number | undefined;

  /**
   * The security group pairs. Returns the ID of the referenced security group and VPC, and the ID and status of the VPC peering connection.
   *
   * @public
   */
  UserIdGroupPairs?: UserIdGroupPair[] | undefined;
}

/**
 * Describes a stale security group (a security group that contains stale rules).
 *
 * @public
 */
export interface StaleSecurityGroup {
  /**
   * The description of the security group.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The ID of the security group.
   *
   * @public
   */
  GroupId?: string | undefined;

  /**
   * The name of the security group.
   *
   * @public
   */
  GroupName?: string | undefined;

  /**
   * Information about the stale inbound rules in the security group.
   *
   * @public
   */
  StaleIpPermissions?: StaleIpPermission[] | undefined;

  /**
   * Information about the stale outbound rules in the security group.
   *
   * @public
   */
  StaleIpPermissionsEgress?: StaleIpPermission[] | undefined;

  /**
   * The ID of the VPC for the security group.
   *
   * @public
   */
  VpcId?: string | undefined;
}

/**
 * @public
 */
export interface DescribeStaleSecurityGroupsResult {
  /**
   * The token to include in another request to get the next page of items. This value is `null` when there are no more items to return.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * Information about the stale security groups.
   *
   * @public
   */
  StaleSecurityGroupSet?: StaleSecurityGroup[] | undefined;
}

/**
 * @public
 */
export interface DescribeStoreImageTasksRequest {
  /**
   * The AMI IDs for which to show progress. Up to 20 AMI IDs can be included in a request.
   *
   * @public
   */
  ImageIds?: string[] | undefined;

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
   * - `task-state` - Returns tasks in a certain state (`InProgress` | `Completed` | `Failed`)
   * - `bucket` - Returns task information for tasks that targeted a specific bucket. For the filter value, specify the bucket name.
   *
   * > **Note:** When you specify the `ImageIds` parameter, any filters that you specify are ignored. To use the filters, you must remove
   * > the `ImageIds` parameter.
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
   * You cannot specify this parameter and the `ImageIds` parameter in the same call.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * The information about the AMI store task, including the progress of the task.
 *
 * @public
 */
export interface StoreImageTaskResult {
  /**
   * The ID of the AMI that is being stored.
   *
   * @public
   */
  AmiId?: string | undefined;

  /**
   * The time the task started.
   *
   * @public
   */
  TaskStartTime?: Date | undefined;

  /**
   * The name of the Amazon S3 bucket that contains the stored AMI object.
   *
   * @public
   */
  Bucket?: string | undefined;

  /**
   * The name of the stored AMI object in the bucket.
   *
   * @public
   */
  S3objectKey?: string | undefined;

  /**
   * The progress of the task as a percentage.
   *
   * @public
   */
  ProgressPercentage?: number | undefined;

  /**
   * The state of the store task (`InProgress`, `Completed`, or `Failed`).
   *
   * @public
   */
  StoreTaskState?: string | undefined;

  /**
   * If the tasks fails, the reason for the failure is returned. If the task succeeds, `null` is returned.
   *
   * @public
   */
  StoreTaskFailureReason?: string | undefined;
}

/**
 * @public
 */
export interface DescribeStoreImageTasksResult {
  /**
   * The information about the AMI store tasks.
   *
   * @public
   */
  StoreImageTaskResults?: StoreImageTaskResult[] | undefined;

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
export interface DescribeSubnetsRequest {
  /**
   * The filters.
   *
   * - `availability-zone` - The Availability Zone for the subnet. You can also use `availabilityZone` as the filter name.
   * - `availability-zone-id` - The ID of the Availability Zone for the subnet. You can also use `availabilityZoneId` as the filter name.
   * - `available-ip-address-count` - The number of IPv4 addresses in the subnet that are available.
   * - `cidr-block` - The IPv4 CIDR block of the subnet. The CIDR block you specify must exactly match the subnet's CIDR block for
   *   information to be returned for the subnet. You can also use `cidr` or `cidrBlock` as the filter names.
   * - `customer-owned-ipv4-pool` - The customer-owned IPv4 address pool associated with the subnet.
   * - `default-for-az` - Indicates whether this is the default subnet for the Availability Zone (`true` | `false`). You can also use
   *   `defaultForAz` as the filter name.
   * - `enable-dns64` - Indicates whether DNS queries made to the Amazon-provided DNS Resolver in this subnet should return synthetic IPv6
   *   addresses for IPv4-only destinations.
   * - `enable-lni-at-device-index` - Indicates the device position for local network interfaces in this subnet. For example, `1` indicates
   *   local network interfaces in this subnet are the secondary network interface (eth1).
   * - `ipv6-cidr-block-association.ipv6-cidr-block` - An IPv6 CIDR block associated with the subnet.
   * - `ipv6-cidr-block-association.association-id` - An association ID for an IPv6 CIDR block associated with the subnet.
   * - `ipv6-cidr-block-association.state` - The state of an IPv6 CIDR block associated with the subnet.
   * - `ipv6-native` - Indicates whether this is an IPv6 only subnet (`true` | `false`).
   * - `map-customer-owned-ip-on-launch` - Indicates whether a network interface created in this subnet (including a network interface
   *   created by RunInstances) receives a customer-owned IPv4 address.
   * - `map-public-ip-on-launch` - Indicates whether instances launched in this subnet receive a public IPv4 address.
   * - `outpost-arn` - The Amazon Resource Name (ARN) of the Outpost.
   * - `owner-id` - The ID of the Amazon Web Services account that owns the subnet.
   * - `private-dns-name-options-on-launch.hostname-type` - The type of hostname to assign to instances in the subnet at launch. For
   *   IPv4-only and dual-stack (IPv4 and IPv6) subnets, an instance DNS name can be based on the instance IPv4 address (ip-name) or the
   *   instance ID (resource-name). For IPv6 only subnets, an instance DNS name must be based on the instance ID (resource-name).
   * - `private-dns-name-options-on-launch.enable-resource-name-dns-a-record` - Indicates whether to respond to DNS queries for instance
   *   hostnames with DNS A records.
   * - `private-dns-name-options-on-launch.enable-resource-name-dns-aaaa-record` - Indicates whether to respond to DNS queries for instance
   *   hostnames with DNS AAAA records.
   * - `state` - The state of the subnet (`pending` | `available`).
   * - `subnet-arn` - The Amazon Resource Name (ARN) of the subnet.
   * - `subnet-id` - The ID of the subnet.
   * - `tag` - The key/value combination of a tag assigned to the resource. Use the tag key in the filter name and the tag value as the
   *   filter value. For example, to find all resources that have a tag with the key `Owner` and the value `TeamA`, specify `tag:Owner` for
   *   the filter name and `TeamA` for the filter value.
   * - `tag-key` - The key of a tag assigned to the resource. Use this filter to find all resources assigned a tag with a specific key,
   *   regardless of the tag value.
   * - `vpc-id` - The ID of the VPC for the subnet.
   *
   * @public
   */
  Filters?: Filter[] | undefined;

  /**
   * The IDs of the subnets.
   *
   * Default: Describes all your subnets.
   *
   * @public
   */
  SubnetIds?: string[] | undefined;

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
export interface DescribeSubnetsResult {
  /**
   * The token to include in another request to get the next page of items. This value is `null` when there are no more items to return.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * Information about the subnets.
   *
   * @public
   */
  Subnets?: Subnet[] | undefined;
}

/**
 * @public
 */
export interface DescribeTagsRequest {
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
   * - `key` - The tag key.
   * - `resource-id` - The ID of the resource.
   * - `resource-type` - The resource type. For a list of possible values, see
   *   [TagSpecification](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_TagSpecification.html).
   * - `tag`:&lt;key&gt; - The key/value combination of the tag. For example, specify "tag:Owner" for the filter name and "TeamA" for the
   *   filter value to find resources with the tag "Owner=TeamA".
   * - `value` - The tag value.
   *
   * @public
   */
  Filters?: Filter[] | undefined;

  /**
   * The maximum number of items to return for this request. This value can be between 5 and 1000. To get the next page of items, make
   * another request with the token returned in the output. For more information, see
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
 * Describes a tag.
 *
 * @public
 */
export interface TagDescription {
  /**
   * The tag key.
   *
   * @public
   */
  Key?: string | undefined;

  /**
   * The ID of the resource.
   *
   * @public
   */
  ResourceId?: string | undefined;

  /**
   * The resource type.
   *
   * @public
   */
  ResourceType?: ResourceType | undefined;

  /**
   * The tag value.
   *
   * @public
   */
  Value?: string | undefined;
}

/**
 * @public
 */
export interface DescribeTagsResult {
  /**
   * The token to include in another request to get the next page of items. This value is `null` when there are no more items to return.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The tags.
   *
   * @public
   */
  Tags?: TagDescription[] | undefined;
}

/**
 * @public
 */
export interface DescribeTrafficMirrorFilterRulesRequest {
  /**
   * Traffic filter rule IDs.
   *
   * @public
   */
  TrafficMirrorFilterRuleIds?: string[] | undefined;

  /**
   * Traffic filter ID.
   *
   * @public
   */
  TrafficMirrorFilterId?: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * Traffic mirror filters.
   *
   * - `traffic-mirror-filter-rule-id`: The ID of the Traffic Mirror rule.
   * - `traffic-mirror-filter-id`: The ID of the filter that this rule is associated with.
   * - `rule-number`: The number of the Traffic Mirror rule.
   * - `rule-action`: The action taken on the filtered traffic. Possible actions are `accept` and `reject`.
   * - `traffic-direction`: The traffic direction. Possible directions are `ingress` and `egress`.
   * - `protocol`: The protocol, for example UDP, assigned to the Traffic Mirror rule.
   * - `source-cidr-block`: The source CIDR block assigned to the Traffic Mirror rule.
   * - `destination-cidr-block`: The destination CIDR block assigned to the Traffic Mirror rule.
   * - `description`: The description of the Traffic Mirror rule.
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
}

/**
 * @public
 */
export interface DescribeTrafficMirrorFilterRulesResult {
  /**
   * Traffic mirror rules.
   *
   * @public
   */
  TrafficMirrorFilterRules?: TrafficMirrorFilterRule[] | undefined;

  /**
   * The token to use to retrieve the next page of results. The value is `null` when there are no more results to return.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface DescribeTrafficMirrorFiltersRequest {
  /**
   * The ID of the Traffic Mirror filter.
   *
   * @public
   */
  TrafficMirrorFilterIds?: string[] | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * One or more filters. The possible values are:
   *
   * - `description`: The Traffic Mirror filter description.
   * - `traffic-mirror-filter-id`: The ID of the Traffic Mirror filter.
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
}

/**
 * @public
 */
export interface DescribeTrafficMirrorFiltersResult {
  /**
   * Information about one or more Traffic Mirror filters.
   *
   * @public
   */
  TrafficMirrorFilters?: TrafficMirrorFilter[] | undefined;

  /**
   * The token to use to retrieve the next page of results. The value is `null` when there are no more results to return.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface DescribeTrafficMirrorSessionsRequest {
  /**
   * The ID of the Traffic Mirror session.
   *
   * @public
   */
  TrafficMirrorSessionIds?: string[] | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * One or more filters. The possible values are:
   *
   * - `description`: The Traffic Mirror session description.
   * - `network-interface-id`: The ID of the Traffic Mirror session network interface.
   * - `owner-id`: The ID of the account that owns the Traffic Mirror session.
   * - `packet-length`: The assigned number of packets to mirror.
   * - `session-number`: The assigned session number.
   * - `traffic-mirror-filter-id`: The ID of the Traffic Mirror filter.
   * - `traffic-mirror-session-id`: The ID of the Traffic Mirror session.
   * - `traffic-mirror-target-id`: The ID of the Traffic Mirror target.
   * - `virtual-network-id`: The virtual network ID of the Traffic Mirror session.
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
}

/**
 * @public
 */
export interface DescribeTrafficMirrorSessionsResult {
  /**
   * Describes one or more Traffic Mirror sessions. By default, all Traffic Mirror sessions are described. Alternatively, you can filter the
   * results.
   *
   * @public
   */
  TrafficMirrorSessions?: TrafficMirrorSession[] | undefined;

  /**
   * The token to use to retrieve the next page of results. The value is `null` when there are no more results to return.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface DescribeTrafficMirrorTargetsRequest {
  /**
   * The ID of the Traffic Mirror targets.
   *
   * @public
   */
  TrafficMirrorTargetIds?: string[] | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * One or more filters. The possible values are:
   *
   * - `description`: The Traffic Mirror target description.
   * - `network-interface-id`: The ID of the Traffic Mirror session network interface.
   * - `network-load-balancer-arn`: The Amazon Resource Name (ARN) of the Network Load Balancer that is associated with the session.
   * - `owner-id`: The ID of the account that owns the Traffic Mirror session.
   * - `traffic-mirror-target-id`: The ID of the Traffic Mirror target.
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
}

/**
 * @public
 */
export interface DescribeTrafficMirrorTargetsResult {
  /**
   * Information about one or more Traffic Mirror targets.
   *
   * @public
   */
  TrafficMirrorTargets?: TrafficMirrorTarget[] | undefined;

  /**
   * The token to use to retrieve the next page of results. The value is `null` when there are no more results to return.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface DescribeTransitGatewayAttachmentsRequest {
  /**
   * The IDs of the attachments.
   *
   * @public
   */
  TransitGatewayAttachmentIds?: string[] | undefined;

  /**
   * One or more filters. The possible values are:
   *
   * - `association.state` - The state of the association (`associating` | `associated` | `disassociating`).
   * - `association.transit-gateway-route-table-id` - The ID of the route table for the transit gateway.
   * - `resource-id` - The ID of the resource.
   * - `resource-owner-id` - The ID of the Amazon Web Services account that owns the resource.
   * - `resource-type` - The resource type. Valid values are `vpc` | `vpn` | `direct-connect-gateway` | `peering` | `connect`.
   * - `state` - The state of the attachment. Valid values are `available` | `deleted` | `deleting` | `failed` | `failing` |
   *   `initiatingRequest` | `modifying` | `pendingAcceptance` | `pending` | `rollingBack` | `rejected` | `rejecting`.
   * - `transit-gateway-attachment-id` - The ID of the attachment.
   * - `transit-gateway-id` - The ID of the transit gateway.
   * - `transit-gateway-owner-id` - The ID of the Amazon Web Services account that owns the transit gateway.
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
export interface DescribeTransitGatewayAttachmentsResult {
  /**
   * Information about the attachments.
   *
   * @public
   */
  TransitGatewayAttachments?: TransitGatewayAttachment[] | undefined;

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
export interface DescribeTransitGatewayConnectPeersRequest {
  /**
   * The IDs of the Connect peers.
   *
   * @public
   */
  TransitGatewayConnectPeerIds?: string[] | undefined;

  /**
   * One or more filters. The possible values are:
   *
   * - `state` - The state of the Connect peer (`pending` | `available` | `deleting` | `deleted`).
   * - `transit-gateway-attachment-id` - The ID of the attachment.
   * - `transit-gateway-connect-peer-id` - The ID of the Connect peer.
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
export interface DescribeTransitGatewayConnectPeersResult {
  /**
   * Information about the Connect peers.
   *
   * @public
   */
  TransitGatewayConnectPeers?: TransitGatewayConnectPeer[] | undefined;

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
export interface DescribeTransitGatewayConnectsRequest {
  /**
   * The IDs of the attachments.
   *
   * @public
   */
  TransitGatewayAttachmentIds?: string[] | undefined;

  /**
   * One or more filters. The possible values are:
   *
   * - `options.protocol` - The tunnel protocol (`gre`).
   * - `state` - The state of the attachment (`initiating` | `initiatingRequest` | `pendingAcceptance` | `rollingBack` | `pending` |
   *   `available` | `modifying` | `deleting` | `deleted` | `failed` | `rejected` | `rejecting` | `failing`).
   * - `transit-gateway-attachment-id` - The ID of the Connect attachment.
   * - `transit-gateway-id` - The ID of the transit gateway.
   * - `transport-transit-gateway-attachment-id` - The ID of the transit gateway attachment from which the Connect attachment was created.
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
export interface DescribeTransitGatewayConnectsResult {
  /**
   * Information about the Connect attachments.
   *
   * @public
   */
  TransitGatewayConnects?: TransitGatewayConnect[] | undefined;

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
export interface DescribeTransitGatewayMeteringPoliciesRequest {
  /**
   * The IDs of the transit gateway metering policies to describe.
   *
   * @public
   */
  TransitGatewayMeteringPolicyIds?: string[] | undefined;

  /**
   * One or more filters to apply when describing transit gateway metering policies.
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
export interface DescribeTransitGatewayMeteringPoliciesResult {
  /**
   * Information about the transit gateway metering policies.
   *
   * @public
   */
  TransitGatewayMeteringPolicies?: TransitGatewayMeteringPolicy[] | undefined;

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
export interface DescribeTransitGatewayMulticastDomainsRequest {
  /**
   * The ID of the transit gateway multicast domain.
   *
   * @public
   */
  TransitGatewayMulticastDomainIds?: string[] | undefined;

  /**
   * One or more filters. The possible values are:
   *
   * - `state` - The state of the transit gateway multicast domain. Valid values are `pending` | `available` | `deleting` | `deleted`.
   * - `transit-gateway-id` - The ID of the transit gateway.
   * - `transit-gateway-multicast-domain-id` - The ID of the transit gateway multicast domain.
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
export interface DescribeTransitGatewayMulticastDomainsResult {
  /**
   * Information about the transit gateway multicast domains.
   *
   * @public
   */
  TransitGatewayMulticastDomains?: TransitGatewayMulticastDomain[] | undefined;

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
export interface DescribeTransitGatewayNetworkFunctionAttachmentsRequest {
  /**
   * The IDs of the network function attachments.
   *
   * @public
   */
  TransitGatewayAttachmentIds?: string[] | undefined;

  /**
   * One or more filters. The possible values are:
   *
   * - `service-name` - The name of the Gateway Load Balancer endpoint service.
   * - `state` - The state of the attachment. Valid values are `available` | `deleted` | `deleting` | `failed` | `failing` | `modifying` |
   *   `pendingAcceptance` | `pending` | `rollingBack` | `rejected` | `rejecting`.
   * - `transit-gateway-attachment-id` - The ID of the attachment.
   * - `transit-gateway-id` - The ID of the transit gateway.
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
export interface DescribeTransitGatewayNetworkFunctionAttachmentsResult {
  /**
   * Information about the network function attachments.
   *
   * @public
   */
  TransitGatewayNetworkFunctionAttachments?: TransitGatewayNetworkFunctionAttachment[] | undefined;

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
export interface DescribeTransitGatewayPeeringAttachmentsRequest {
  /**
   * One or more IDs of the transit gateway peering attachments.
   *
   * @public
   */
  TransitGatewayAttachmentIds?: string[] | undefined;

  /**
   * One or more filters. The possible values are:
   *
   * - `transit-gateway-attachment-id` - The ID of the transit gateway attachment.
   * - `local-owner-id` - The ID of your Amazon Web Services account.
   * - `remote-owner-id` - The ID of the Amazon Web Services account in the remote Region that owns the transit gateway.
   * - `state` - The state of the peering attachment. Valid values are `available` | `deleted` | `deleting` | `failed` | `failing` |
   *   `initiatingRequest` | `modifying` | `pendingAcceptance` | `pending` | `rollingBack` | `rejected` | `rejecting`).
   * - `tag`:&lt;key&gt; - The key/value combination of a tag assigned to the resource. Use the tag key in the filter name and the tag value
   *   as the filter value. For example, to find all resources that have a tag with the key `Owner` and the value `TeamA`, specify
   *   `tag:Owner` for the filter name and `TeamA` for the filter value.
   * - `tag-key` - The key of a tag assigned to the resource. Use this filter to find all resources that have a tag with a specific key,
   *   regardless of the tag value.
   * - `transit-gateway-id` - The ID of the transit gateway.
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
export interface DescribeTransitGatewayPeeringAttachmentsResult {
  /**
   * The transit gateway peering attachments.
   *
   * @public
   */
  TransitGatewayPeeringAttachments?: TransitGatewayPeeringAttachment[] | undefined;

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
export interface DescribeTransitGatewayPolicyTablesRequest {
  /**
   * The IDs of the transit gateway policy tables.
   *
   * @public
   */
  TransitGatewayPolicyTableIds?: string[] | undefined;

  /**
   * The filters associated with the transit gateway policy table.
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
export interface DescribeTransitGatewayPolicyTablesResult {
  /**
   * Describes the transit gateway policy tables.
   *
   * @public
   */
  TransitGatewayPolicyTables?: TransitGatewayPolicyTable[] | undefined;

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
export interface DescribeTransitGatewayRouteTableAnnouncementsRequest {
  /**
   * The IDs of the transit gateway route tables that are being advertised.
   *
   * @public
   */
  TransitGatewayRouteTableAnnouncementIds?: string[] | undefined;

  /**
   * The filters associated with the transit gateway policy table.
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
export interface DescribeTransitGatewayRouteTableAnnouncementsResult {
  /**
   * Describes the transit gateway route table announcement.
   *
   * @public
   */
  TransitGatewayRouteTableAnnouncements?: TransitGatewayRouteTableAnnouncement[] | undefined;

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
export interface DescribeTransitGatewayRouteTablesRequest {
  /**
   * The IDs of the transit gateway route tables.
   *
   * @public
   */
  TransitGatewayRouteTableIds?: string[] | undefined;

  /**
   * One or more filters. The possible values are:
   *
   * - `default-association-route-table` - Indicates whether this is the default association route table for the transit gateway (`true` |
   *   `false`).
   * - `default-propagation-route-table` - Indicates whether this is the default propagation route table for the transit gateway (`true` |
   *   `false`).
   * - `state` - The state of the route table (`available` | `deleting` | `deleted` | `pending`).
   * - `transit-gateway-id` - The ID of the transit gateway.
   * - `transit-gateway-route-table-id` - The ID of the transit gateway route table.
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
export interface DescribeTransitGatewayRouteTablesResult {
  /**
   * Information about the transit gateway route tables.
   *
   * @public
   */
  TransitGatewayRouteTables?: TransitGatewayRouteTable[] | undefined;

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
export interface DescribeTransitGatewaysRequest {
  /**
   * The IDs of the transit gateways.
   *
   * @public
   */
  TransitGatewayIds?: string[] | undefined;

  /**
   * One or more filters. The possible values are:
   *
   * - `options.propagation-default-route-table-id` - The ID of the default propagation route table.
   * - `options.amazon-side-asn` - The private ASN for the Amazon side of a BGP session.
   * - `options.association-default-route-table-id` - The ID of the default association route table.
   * - `options.auto-accept-shared-attachments` - Indicates whether there is automatic acceptance of attachment requests (`enable` |
   *   `disable`).
   * - `options.default-route-table-association` - Indicates whether resource attachments are automatically associated with the default
   *   association route table (`enable` | `disable`).
   * - `options.default-route-table-propagation` - Indicates whether resource attachments automatically propagate routes to the default
   *   propagation route table (`enable` | `disable`).
   * - `options.dns-support` - Indicates whether DNS support is enabled (`enable` | `disable`).
   * - `options.vpn-ecmp-support` - Indicates whether Equal Cost Multipath Protocol support is enabled (`enable` | `disable`).
   * - `owner-id` - The ID of the Amazon Web Services account that owns the transit gateway.
   * - `state` - The state of the transit gateway (`available` | `deleted` | `deleting` | `modifying` | `pending`).
   * - `transit-gateway-id` - The ID of the transit gateway.
   * - `tag-key`- The key/value combination of a tag assigned to the resource. Use the tag key in the filter name and the tag value as the
   *   filter value. For example, to find all resources that have a tag with the key `Owner` and the value `TeamA`, specify `tag:Owner` for
   *   the filter name and `TeamA` for the filter value.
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
export interface DescribeTransitGatewaysResult {
  /**
   * Information about the transit gateways.
   *
   * @public
   */
  TransitGateways?: TransitGateway[] | undefined;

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
export interface DescribeTransitGatewayVpcAttachmentsRequest {
  /**
   * The IDs of the attachments.
   *
   * @public
   */
  TransitGatewayAttachmentIds?: string[] | undefined;

  /**
   * One or more filters. The possible values are:
   *
   * - `state` - The state of the attachment. Valid values are `available` | `deleted` | `deleting` | `failed` | `failing` |
   *   `initiatingRequest` | `modifying` | `pendingAcceptance` | `pending` | `rollingBack` | `rejected` | `rejecting`.
   * - `transit-gateway-attachment-id` - The ID of the attachment.
   * - `transit-gateway-id` - The ID of the transit gateway.
   * - `vpc-id` - The ID of the VPC.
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
export interface DescribeTransitGatewayVpcAttachmentsResult {
  /**
   * Information about the VPC attachments.
   *
   * @public
   */
  TransitGatewayVpcAttachments?: TransitGatewayVpcAttachment[] | undefined;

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
export interface DescribeTrunkInterfaceAssociationsRequest {
  /**
   * The IDs of the associations.
   *
   * @public
   */
  AssociationIds?: string[] | undefined;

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
   * - `gre-key` - The ID of a trunk interface association.
   * - `interface-protocol` - The interface protocol. Valid values are `VLAN` and `GRE`.
   *
   * @public
   */
  Filters?: Filter[] | undefined;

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
}

/**
 * @public
 */
export interface DescribeTrunkInterfaceAssociationsResult {
  /**
   * Information about the trunk associations.
   *
   * @public
   */
  InterfaceAssociations?: TrunkInterfaceAssociation[] | undefined;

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
export interface DescribeVerifiedAccessEndpointsRequest {
  /**
   * The ID of the Verified Access endpoint.
   *
   * @public
   */
  VerifiedAccessEndpointIds?: string[] | undefined;

  /**
   * The ID of the Verified Access instance.
   *
   * @public
   */
  VerifiedAccessInstanceId?: string | undefined;

  /**
   * The ID of the Verified Access group.
   *
   * @public
   */
  VerifiedAccessGroupId?: string | undefined;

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
   * One or more filters. Filter names and values are case-sensitive.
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
export interface DescribeVerifiedAccessEndpointsResult {
  /**
   * Details about the Verified Access endpoints.
   *
   * @public
   */
  VerifiedAccessEndpoints?: VerifiedAccessEndpoint[] | undefined;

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
export interface DescribeVerifiedAccessGroupsRequest {
  /**
   * The ID of the Verified Access groups.
   *
   * @public
   */
  VerifiedAccessGroupIds?: string[] | undefined;

  /**
   * The ID of the Verified Access instance.
   *
   * @public
   */
  VerifiedAccessInstanceId?: string | undefined;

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
   * One or more filters. Filter names and values are case-sensitive.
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
export interface DescribeVerifiedAccessGroupsResult {
  /**
   * Details about the Verified Access groups.
   *
   * @public
   */
  VerifiedAccessGroups?: VerifiedAccessGroup[] | undefined;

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
export interface DescribeVerifiedAccessInstanceLoggingConfigurationsRequest {
  /**
   * The IDs of the Verified Access instances.
   *
   * @public
   */
  VerifiedAccessInstanceIds?: string[] | undefined;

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
   * One or more filters. Filter names and values are case-sensitive.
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
 * Describes a log delivery status.
 *
 * @public
 */
export interface VerifiedAccessLogDeliveryStatus {
  /**
   * The status code.
   *
   * @public
   */
  Code?: VerifiedAccessLogDeliveryStatusCode | undefined;

  /**
   * The status message.
   *
   * @public
   */
  Message?: string | undefined;
}

/**
 * Options for CloudWatch Logs as a logging destination.
 *
 * @public
 */
export interface VerifiedAccessLogCloudWatchLogsDestination {
  /**
   * Indicates whether logging is enabled.
   *
   * @public
   */
  Enabled?: boolean | undefined;

  /**
   * The delivery status for access logs.
   *
   * @public
   */
  DeliveryStatus?: VerifiedAccessLogDeliveryStatus | undefined;

  /**
   * The ID of the CloudWatch Logs log group.
   *
   * @public
   */
  LogGroup?: string | undefined;
}

/**
 * Options for Kinesis as a logging destination.
 *
 * @public
 */
export interface VerifiedAccessLogKinesisDataFirehoseDestination {
  /**
   * Indicates whether logging is enabled.
   *
   * @public
   */
  Enabled?: boolean | undefined;

  /**
   * The delivery status.
   *
   * @public
   */
  DeliveryStatus?: VerifiedAccessLogDeliveryStatus | undefined;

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
export interface VerifiedAccessLogS3Destination {
  /**
   * Indicates whether logging is enabled.
   *
   * @public
   */
  Enabled?: boolean | undefined;

  /**
   * The delivery status.
   *
   * @public
   */
  DeliveryStatus?: VerifiedAccessLogDeliveryStatus | undefined;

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
   * The Amazon Web Services account number that owns the bucket.
   *
   * @public
   */
  BucketOwner?: string | undefined;
}

/**
 * Describes the options for Verified Access logs.
 *
 * @public
 */
export interface VerifiedAccessLogs {
  /**
   * Amazon S3 logging options.
   *
   * @public
   */
  S3?: VerifiedAccessLogS3Destination | undefined;

  /**
   * CloudWatch Logs logging destination.
   *
   * @public
   */
  CloudWatchLogs?: VerifiedAccessLogCloudWatchLogsDestination | undefined;

  /**
   * Kinesis logging destination.
   *
   * @public
   */
  KinesisDataFirehose?: VerifiedAccessLogKinesisDataFirehoseDestination | undefined;

  /**
   * The log version.
   *
   * @public
   */
  LogVersion?: string | undefined;

  /**
   * Indicates whether trust data is included in the logs.
   *
   * @public
   */
  IncludeTrustContext?: boolean | undefined;
}

/**
 * Describes logging options for an Amazon Web Services Verified Access instance.
 *
 * @public
 */
export interface VerifiedAccessInstanceLoggingConfiguration {
  /**
   * The ID of the Amazon Web Services Verified Access instance.
   *
   * @public
   */
  VerifiedAccessInstanceId?: string | undefined;

  /**
   * Details about the logging options.
   *
   * @public
   */
  AccessLogs?: VerifiedAccessLogs | undefined;
}

/**
 * @public
 */
export interface DescribeVerifiedAccessInstanceLoggingConfigurationsResult {
  /**
   * The logging configuration for the Verified Access instances.
   *
   * @public
   */
  LoggingConfigurations?: VerifiedAccessInstanceLoggingConfiguration[] | undefined;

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
export interface DescribeVerifiedAccessInstancesRequest {
  /**
   * The IDs of the Verified Access instances.
   *
   * @public
   */
  VerifiedAccessInstanceIds?: string[] | undefined;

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
   * One or more filters. Filter names and values are case-sensitive.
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
export interface DescribeVerifiedAccessInstancesResult {
  /**
   * Details about the Verified Access instances.
   *
   * @public
   */
  VerifiedAccessInstances?: VerifiedAccessInstance[] | undefined;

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
export interface DescribeVerifiedAccessTrustProvidersRequest {
  /**
   * The IDs of the Verified Access trust providers.
   *
   * @public
   */
  VerifiedAccessTrustProviderIds?: string[] | undefined;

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
   * One or more filters. Filter names and values are case-sensitive.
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
export interface DescribeVerifiedAccessTrustProvidersResult {
  /**
   * Details about the Verified Access trust providers.
   *
   * @public
   */
  VerifiedAccessTrustProviders?: VerifiedAccessTrustProvider[] | undefined;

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
export interface DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The filters. The following are the possible values:
   *
   * - `ipam-pool-id` – The ID of the IPAM pool.
   * - `ipv4-cidr-block` – The IPv4 CIDR block of the allowed advertisement.
   * - `ipv6-cidr-block` – The IPv6 CIDR block of the allowed advertisement.
   * - `owner-id` – The ID of the Amazon Web Services account that owns the allowed advertisement.
   * - `state` – The state of the allowed advertisement (`create-in-progress` | `create-complete` | `create-failed` | `delete-in-progress` |
   *   `delete-complete` | `delete-failed`).
   * - `types` – A location where the CIDR block can be advertised (`internet` | `aws-global-network`).
   * - `virtual-edge-network-gateway-id` – The ID of the virtual edge network gateway.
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
}

/**
 * @public
 */
export interface DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsResult {
  /**
   * Information about the allowed advertisements.
   *
   * @public
   */
  VirtualEdgeNetworkGatewayAllowedAdvertisements?: VirtualEdgeNetworkGatewayAllowedAdvertisement[] | undefined;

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
export interface DescribeVirtualEdgeNetworkGatewayRoutesRequest {
  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The filters. The following are the possible values:
   *
   * - `ipv4-destination-cidr-block` – The IPv4 destination CIDR block of the route.
   * - `ipv6-destination-cidr-block` – The IPv6 destination CIDR block of the route.
   * - `mtu` – The maximum transmission unit (MTU) of the route (`1500` | `8500`).
   * - `owner-id` – The ID of the Amazon Web Services account that owns the route.
   * - `reachability-scope` – A reachability scope of the route (`internet` | `aws-global-network`).
   * - `route-preference` – The preference used to choose between routes to the same destination, where a lower value wins.
   * - `target-type` – The target type of the route (`blackhole` | `internet` | `subnet`).
   * - `target.ipv4-address` – The IPv4 address of a route target.
   * - `target.ipv6-address` – The IPv6 address of a route target.
   * - `target.secondary-interface-id` – The ID of the secondary interface of a route target.
   * - `target.secondary-subnet-id` – The ID of the secondary subnet of a route target.
   * - `target.weight` – The weight of a route target.
   * - `virtual-edge-network-gateway-route-table-id` – The ID of the virtual edge network gateway route table.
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
}

/**
 * @public
 */
export interface DescribeVirtualEdgeNetworkGatewayRoutesResult {
  /**
   * Information about the routes.
   *
   * @public
   */
  VirtualEdgeNetworkGatewayRoutes?: VirtualEdgeNetworkGatewayRoute[] | undefined;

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
export interface DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsRequest {
  /**
   * The IDs of the virtual edge network gateway route table associations.
   *
   * @public
   */
  VirtualEdgeNetworkGatewayRouteTableAssociationIds?: string[] | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The filters. The following are the possible values:
   *
   * - `bgp-options.route-filter.max-prefix-length` – The maximum prefix length in the route filter of the association.
   * - `bgp-options.route-propagation-enabled` – Indicates whether route propagation is enabled for the association (`true` | `false`).
   * - `owner-id` – The ID of the Amazon Web Services account that owns the association.
   * - `secondary-subnet-id` – The ID of the secondary subnet.
   * - `state` – The state of the association (`create-in-progress` | `create-complete` | `create-failed` | `update-in-progress` |
   *   `update-complete` | `update-failed` | `delete-in-progress` | `delete-complete` | `delete-failed`).
   * - `tag`:&lt;key&gt; - The key/value combination of a tag assigned to the resource. Use the tag key in the filter name and the tag value
   *   as the filter value. For example, to find all resources that have a tag with the key `Owner` and the value `TeamA`, specify
   *   `tag:Owner` for the filter name and `TeamA` for the filter value.
   * - `tag-key` – The key of a tag assigned to the resource. Use this filter to find all resources assigned a tag with a specific key,
   *   regardless of the tag value.
   * - `virtual-edge-network-gateway-route-table-association-arn` – The ARN of the association.
   * - `virtual-edge-network-gateway-route-table-association-id` – The ID of the association.
   * - `virtual-edge-network-gateway-route-table-id` – The ID of the virtual edge network gateway route table.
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
}

/**
 * @public
 */
export interface DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsResult {
  /**
   * Information about the virtual edge network gateway route table associations.
   *
   * @public
   */
  VirtualEdgeNetworkGatewayRouteTableAssociations?: VirtualEdgeNetworkGatewayRouteTableAssociation[] | undefined;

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
export interface DescribeVirtualEdgeNetworkGatewayRouteTableFibRequest {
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
   * The filters. The following are the possible values:
   *
   * - `ipv4-destination-cidr-block` – The IPv4 destination CIDR block of the route.
   * - `ipv6-destination-cidr-block` – The IPv6 destination CIDR block of the route.
   * - `mtu` – The maximum transmission unit (MTU) of the route.
   * - `target-type` – The target type of the route (`blackhole` | `internet` | `subnet`).
   * - `target.ipv4-address` – The IPv4 address of a route target.
   * - `target.ipv6-address` – The IPv6 address of a route target.
   * - `target.secondary-interface-id` – The ID of the secondary interface of a route target.
   * - `target.secondary-subnet-id` – The ID of the secondary subnet of a route target.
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
}

/**
 * Describes a route in the forwarding information base (FIB) of a virtual edge network gateway route table.
 *
 * @public
 */
export interface VirtualEdgeNetworkGatewayRouteFibEntry {
  /**
   * The IPv4 CIDR block used for the destination match.
   *
   * @public
   */
  Ipv4DestinationCidrBlock?: string | undefined;

  /**
   * The IPv6 CIDR block used for the destination match.
   *
   * @public
   */
  Ipv6DestinationCidrBlock?: string | undefined;

  /**
   * The type of target for the route, which determines where the gateway forwards matching traffic. Valid values:
   *
   * - `blackhole` – Drops matching traffic.
   * - `internet` – Forwards matching traffic to the internet.
   * - `subnet` – Forwards matching traffic to a secondary subnet.
   *
   * @public
   */
  TargetType?: VirtualEdgeNetworkGatewayRouteTargetType | undefined;

  /**
   * The targets that the route forwards traffic to. A target is one of the following:
   *
   * - A blackhole, which drops the traffic.
   * - An IP address.
   * - A secondary subnet.
   * - The internet.
   *
   * @public
   */
  Targets?: VirtualEdgeNetworkGatewayRouteTarget[] | undefined;

  /**
   * The maximum transmission unit (MTU), in bytes, for the route.
   *
   * @public
   */
  Mtu?: number | undefined;
}

/**
 * @public
 */
export interface DescribeVirtualEdgeNetworkGatewayRouteTableFibResult {
  /**
   * Information about the routes in the FIB.
   *
   * @public
   */
  VirtualEdgeNetworkGatewayRoutes?: VirtualEdgeNetworkGatewayRouteFibEntry[] | undefined;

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
export interface DescribeVirtualEdgeNetworkGatewayRouteTableRibRequest {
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
   * The filters. The following are the possible values:
   *
   * - `announcement-target` – The highest target to which the route is announced (`local` | `aws-global-network` | `internet`).
   * - `border-scope` – The border scope of the route (`region` | `continental` | `global`).
   * - `filtered` – Indicates whether the route is filtered out of the FIB (`true` | `false`).
   * - `filtered-reason` – The reason that the route is filtered out of the FIB (`another-route-preferred` | `bogon-or-martian` |
   *   `dampened` | `internal-error` | `invalid-prepend-value` | `invalid-scope-community-value` | `prefix-length-exceeded` |
   *   `prefix-limit-exceeded` | `prefix-not-allowed` | `private-prefix-requires-community` | `route-propagation-disabled` |
   *   `transit-violation`).
   * - `internet-scope` – The internet scope of the route (`city`).
   * - `ipv4-destination-cidr-block` – The IPv4 destination CIDR block of the route.
   * - `ipv6-destination-cidr-block` – The IPv6 destination CIDR block of the route.
   * - `mtu` – The maximum transmission unit (MTU) of the route.
   * - `origin` – The origin of the route (`create-virtual-edge-network-gateway-route` | `route-server-peer-endpoint-1` |
   *   `route-server-peer-endpoint-2`).
   * - `prepend-count` – The number of AS path prepends for the route.
   * - `route-preference` – The preference used to choose between routes to the same destination, where a lower value wins.
   * - `status` – The status of the route (`active` | `mismatch`).
   * - `target-type` – The target type of the route (`blackhole` | `internet` | `subnet`).
   * - `target.ipv4-address` – The IPv4 address of a route target.
   * - `target.ipv6-address` – The IPv6 address of a route target.
   * - `target.secondary-interface-id` – The ID of the secondary interface of a route target.
   * - `target.secondary-subnet-id` – The ID of the secondary subnet of a route target.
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
}

/**
 * Describes a route in the routing information base (RIB) of a virtual edge network gateway route table.
 *
 * @public
 */
export interface VirtualEdgeNetworkGatewayRouteRibEntry {
  /**
   * The IPv4 CIDR block used for the destination match.
   *
   * @public
   */
  Ipv4DestinationCidrBlock?: string | undefined;

  /**
   * The IPv6 CIDR block used for the destination match.
   *
   * @public
   */
  Ipv6DestinationCidrBlock?: string | undefined;

  /**
   * The type of target for the route, which determines where the gateway forwards matching traffic. Valid values:
   *
   * - `blackhole` – Drops matching traffic.
   * - `internet` – Forwards matching traffic to the internet.
   * - `subnet` – Forwards matching traffic to a secondary subnet.
   *
   * @public
   */
  TargetType?: VirtualEdgeNetworkGatewayRouteTargetType | undefined;

  /**
   * The targets that the route forwards traffic to. A target is one of the following:
   *
   * - A blackhole, which drops the traffic.
   * - An IP address.
   * - A secondary subnet.
   * - The internet.
   *
   * @public
   */
  Targets?: VirtualEdgeNetworkGatewayRouteTarget[] | undefined;

  /**
   * The highest target to which the route is announced. `local` announces the route within the virtual edge network only.
   * `aws-global-network` also announces it to the Amazon Web Services global network. `internet` also announces it to the internet.
   *
   * @public
   */
  AnnouncementTarget?: VirtualEdgeNetworkGatewayRouteAnnouncementTarget | undefined;

  /**
   * The scope of the route announcement on the Amazon Web Services network. `region` announces it within the edge location's Amazon Web
   * Services Region. `continental` announces it within the edge location's continent. `global` announces it worldwide.
   *
   * @public
   */
  BorderScope?: VirtualEdgeNetworkGatewayRouteBorderScope | undefined;

  /**
   * The scope of the route announcement on the internet. `city` announces it to the internet from the edge location's metro only.
   *
   * @public
   */
  InternetScope?: VirtualEdgeNetworkGatewayRouteInternetScope | undefined;

  /**
   * The number of times the AS path is prepended for the route, from 1 to 3. The value is 0 for blackhole routes.
   *
   * @public
   */
  PrependCount?: number | undefined;

  /**
   * The route preference of the route.
   *
   * @public
   */
  RoutePreference?: number | undefined;

  /**
   * The origin of the route. Valid values:
   *
   * - `create-virtual-edge-network-gateway-route` – A static route.
   * - `route-server-peer-endpoint-1` – A route learned from a route server peer on route server endpoint 1.
   * - `route-server-peer-endpoint-2` – A route learned from a route server peer on route server endpoint 2.
   *
   * @public
   */
  Origin?: VirtualEdgeNetworkGatewayRouteOrigin | undefined;

  /**
   * The status of a route learned from a route server peer. Valid values:
   *
   * - `active` – Both route server endpoints report the same route.
   * - `mismatch` – Only one route server endpoint reports the route, or the endpoints report different versions of it.
   *
   * Static routes don't have a status.
   *
   * @public
   */
  Status?: VirtualEdgeNetworkGatewayRouteStatus | undefined;

  /**
   * The length of the BGP AS path of the route.
   *
   * @public
   */
  AsPathLength?: number | undefined;

  /**
   * The BGP multi-exit discriminator (MED) of the route.
   *
   * @public
   */
  Med?: number | undefined;

  /**
   * The BGP local preference of the route.
   *
   * @public
   */
  LocalPref?: number | undefined;

  /**
   * The maximum transmission unit (MTU), in bytes, for the route.
   *
   * @public
   */
  Mtu?: number | undefined;

  /**
   * Indicates whether the route is filtered out of the forwarding information base (FIB).
   *
   * @public
   */
  Filtered?: boolean | undefined;

  /**
   * The reason that the route is filtered out of the FIB.
   *
   * - `another-route-preferred` – BGP best-path selection prefers another route for the same prefix (higher local preference, shorter AS
   *   path, or lower MED).
   * - `bogon-or-martian` – The route is for a bogon or martian prefix (an address range that shouldn't appear on the public internet) and
   *   is announced beyond the virtual edge network. Bogon prefixes
   *   include 0.0.0.0/0, 10.0.0.0/8, 100.64.0.0/10, 127.0.0.0/8, 169.254.0.0/16, 172.16.0.0/12, 192.0.2.0/24, 192.168.0.0/16, 198.51.100.0/24, 203.0.113.0/24, 240.0.0.0/4,
   *   ::/0, 2001:db8::/32, and fc00::/7.
   * - `dampened` – The route is suppressed because it was repeatedly announced and withdrawn.
   * - `internal-error` – The route is filtered because of an internal error.
   * - `invalid-prepend-value` – The AS path prepend value is invalid. The prepend value must be between 1 and 3.
   * - `invalid-scope-community-value` – The route carries a community with ASN 16509 and an unsupported function or value, or a public
   *   prefix doesn't carry an announcement community. The supported announcement communities are `16509:1:1000000`, `16509:1:2100000`,
   *   `16509:1:2200000`, `16509:1:2300000`, `16509:1:3110000`, `16509:1:3210000`, and `16509:1:3310000`.
   * - `prefix-length-exceeded` – The route is more specific than the maximum prefix length of the route filter or the maximum prefix length
   *   for its announcement target. The maximum prefix length for IPv4 is /32 for `local`, /28 for `aws-global-network`, and /24 for
   *   `internet`. For IPv6, the maximum prefix length is /128 for `local`, /64 for `aws-global-network`, and /48 for `internet`.
   * - `prefix-limit-exceeded` – The secondary network has reached the maximum number of routes learned from route server peers for the
   *   announcement target.
   * - `prefix-not-allowed` – The route is for a public prefix that isn't covered by an allowed advertisement of the virtual edge network
   *   gateway.
   * - `private-prefix-requires-community` – The route is for a private prefix and isn't limited to the virtual edge network. Private
   *   prefixes are 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16, and 100.64.0.0/10 for IPv4, and unique local address prefixes in fd00::/8
   *   outside fd00::/16 for IPv6. A private prefix must carry the `NO_EXPORT` community, the blackhole community `65535:666`, or the
   *   community `16509:1:1000000`.
   * - `route-propagation-disabled` – Route propagation is disabled for the route table association.
   * - `transit-violation` – A prefix learned from Direct Connect is re-advertised beyond the virtual edge network.
   *
   * @public
   */
  FilteredReason?: VirtualEdgeNetworkGatewayRouteFilteredReason | undefined;
}

/**
 * @public
 */
export interface DescribeVirtualEdgeNetworkGatewayRouteTableRibResult {
  /**
   * Information about the routes in the RIB.
   *
   * @public
   */
  VirtualEdgeNetworkGatewayRoutes?: VirtualEdgeNetworkGatewayRouteRibEntry[] | undefined;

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
export interface DescribeVirtualEdgeNetworkGatewayRouteTablesRequest {
  /**
   * The IDs of the virtual edge network gateway route tables.
   *
   * @public
   */
  VirtualEdgeNetworkGatewayRouteTableIds?: string[] | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The filters. The following are the possible values:
   *
   * - `owner-id` – The ID of the Amazon Web Services account that owns the route table.
   * - `state` – The state of the route table (`create-in-progress` | `create-complete` | `create-failed` | `update-in-progress` |
   *   `update-complete` | `update-failed` | `delete-in-progress` | `delete-complete` | `delete-failed`).
   * - `tag`:&lt;key&gt; - The key/value combination of a tag assigned to the resource. Use the tag key in the filter name and the tag value
   *   as the filter value. For example, to find all resources that have a tag with the key `Owner` and the value `TeamA`, specify
   *   `tag:Owner` for the filter name and `TeamA` for the filter value.
   * - `tag-key` – The key of a tag assigned to the resource. Use this filter to find all resources assigned a tag with a specific key,
   *   regardless of the tag value.
   * - `virtual-edge-network-gateway-id` – The ID of the virtual edge network gateway.
   * - `virtual-edge-network-gateway-route-table-arn` – The ARN of the route table.
   * - `virtual-edge-network-gateway-route-table-id` – The ID of the route table.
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
}

/**
 * @public
 */
export interface DescribeVirtualEdgeNetworkGatewayRouteTablesResult {
  /**
   * Information about the virtual edge network gateway route tables.
   *
   * @public
   */
  VirtualEdgeNetworkGatewayRouteTables?: VirtualEdgeNetworkGatewayRouteTable[] | undefined;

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
export interface DescribeVirtualEdgeNetworkGatewaysRequest {
  /**
   * The IDs of the virtual edge network gateways.
   *
   * @public
   */
  VirtualEdgeNetworkGatewayIds?: string[] | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The filters. The following are the possible values:
   *
   * - `owner-id` – The ID of the Amazon Web Services account that owns the virtual edge network gateway.
   * - `secondary-network-id` – The ID of the secondary network.
   * - `state` – The state of the virtual edge network gateway (`create-in-progress` | `create-complete` | `create-failed` |
   *   `update-in-progress` | `update-complete` | `update-failed` | `delete-in-progress` | `delete-complete` | `delete-failed`).
   * - `tag`:&lt;key&gt; - The key/value combination of a tag assigned to the resource. Use the tag key in the filter name and the tag value
   *   as the filter value. For example, to find all resources that have a tag with the key `Owner` and the value `TeamA`, specify
   *   `tag:Owner` for the filter name and `TeamA` for the filter value.
   * - `tag-key` – The key of a tag assigned to the resource. Use this filter to find all resources assigned a tag with a specific key,
   *   regardless of the tag value.
   * - `virtual-edge-network-gateway-arn` – The ARN of the virtual edge network gateway.
   * - `virtual-edge-network-gateway-id` – The ID of the virtual edge network gateway.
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
}

/**
 * @public
 */
export interface DescribeVirtualEdgeNetworkGatewaysResult {
  /**
   * Information about the virtual edge network gateways.
   *
   * @public
   */
  VirtualEdgeNetworkGateways?: VirtualEdgeNetworkGateway[] | undefined;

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
export interface DescribeVirtualEdgeNetworkRouteServerPeersRequest {
  /**
   * The IDs of the route server peers.
   *
   * @public
   */
  VirtualEdgeNetworkRouteServerPeerIds?: string[] | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `UnauthorizedOperation`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The filters. The following are the possible values:
   *
   * - `amazon-side-asn` – The ASN for the Amazon side of the BGP session.
   * - `bgp-options.bfd-configuration.duration` – The BFD duration, in milliseconds.
   * - `bgp-options.bfd-configuration.multiplier` – The BFD multiplier.
   * - `bgp-options.peer-asn` – The ASN of the peer.
   * - `bgp-options.peer-liveness-detection` – The liveness detection method for the peer (`bgp-keepalive` | `bfd`).
   * - `owner-id` – The ID of the Amazon Web Services account that owns the route server peer.
   * - `secondary-subnet-id` – The ID of the secondary subnet.
   * - `state` – The state of the route server peer (`create-in-progress` | `create-complete` | `create-failed` | `delete-in-progress` |
   *   `delete-complete` | `delete-failed`).
   * - `tag`:&lt;key&gt; - The key/value combination of a tag assigned to the resource. Use the tag key in the filter name and the tag value
   *   as the filter value. For example, to find all resources that have a tag with the key `Owner` and the value `TeamA`, specify
   *   `tag:Owner` for the filter name and `TeamA` for the filter value.
   * - `tag-key` – The key of a tag assigned to the resource. Use this filter to find all resources assigned a tag with a specific key,
   *   regardless of the tag value.
   * - `virtual-edge-network-route-server-peer-arn` – The ARN of the route server peer.
   * - `virtual-edge-network-route-server-peer-id` – The ID of the route server peer.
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
}

/**
 * @public
 */
export interface DescribeVirtualEdgeNetworkRouteServerPeersResult {
  /**
   * Information about the route server peers.
   *
   * @public
   */
  VirtualEdgeNetworkRouteServerPeers?: VirtualEdgeNetworkRouteServerPeer[] | undefined;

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
export interface DescribeVolumeAttributeRequest {
  /**
   * The attribute of the volume. This parameter is required.
   *
   * @public
   */
  Attribute: VolumeAttributeName | undefined;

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
export interface DescribeVolumeAttributeResult {
  /**
   * The state of `autoEnableIO` attribute.
   *
   * @public
   */
  AutoEnableIO?: AttributeBooleanValue | undefined;

  /**
   * A list of product codes.
   *
   * @public
   */
  ProductCodes?: ProductCode[] | undefined;

  /**
   * The ID of the volume.
   *
   * @public
   */
  VolumeId?: string | undefined;
}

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
