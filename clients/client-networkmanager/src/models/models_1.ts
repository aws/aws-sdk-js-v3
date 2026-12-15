// smithy-typescript generated code
import { AutomaticJsonStringConversion as __AutomaticJsonStringConversion } from "@smithy/core/serde";

import type {
  DryRunState,
  NatGatewaySupportState,
  NatGatewaySupportValue,
  NetworkScopeAccessMode,
  NetworkScopeState,
  PeeringState,
  PeeringType,
} from "./enums";
import type {
  AccountStatus,
  Attachment,
  AWSLocation,
  Bandwidth,
  Connection,
  ContextStore,
  CoreNetwork,
  CoreNetworkPolicy,
  Device,
  DirectConnectGatewayAttachment,
  GlobalNetwork,
  Link,
  Location,
  NatRule,
  NatRuleRequest,
  NetworkScope,
  NetworkScopeStateReason,
  Peering,
  RouteAnalysis,
  Site,
  SseConnect,
  SseConnectTransitGatewayAttachment,
  Tag,
  TransitGatewayRegistration,
  VpcAttachment,
  VpcOptions,
} from "./models_0";

/**
 * @public
 */
export interface ListNetworkScopesRequest {
  /**
   * The maximum number of results to return. Valid values are from 1 to 500.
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
 * Describes a network scope returned by `ListNetworkScopes`.
 *
 * @public
 */
export interface NetworkScopeSummary {
  /**
   * The ID of the network scope.
   *
   * @public
   */
  NetworkScopeId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the network scope.
   *
   * @public
   */
  NetworkScopeArn: string | undefined;

  /**
   * The name of the network scope.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * How the network scope admits principals. Each principal must be the ID of an AWS account that has the AWS Network Manager
   * service-linked role. With `ACCOUNTS`, the account can be any AWS account. With `ORGANIZATIONS`, the account that owns the network scope
   * must be the management account or a delegated administrator for AWS Network Manager in its organization, and each principal must be an
   * active member account of that organization. A delegated administrator can't add the management account. You choose the access mode when
   * you create the network scope, and you can't change it.
   *
   * @public
   */
  AccessMode: NetworkScopeAccessMode | undefined;

  /**
   * The state of the network scope. To see the Regions of the network scope, call `GetNetworkScope`.
   *
   * @public
   */
  State: NetworkScopeState | undefined;

  /**
   * The reason for the current state of the network scope, if a reason applies.
   *
   * @public
   */
  StateReason?: NetworkScopeStateReason | undefined;

  /**
   * The date and time that the network scope was created.
   *
   * @public
   */
  CreatedAt: Date | undefined;
}

/**
 * @public
 */
export interface ListNetworkScopesResponse {
  /**
   * Information about the network scopes.
   *
   * @public
   */
  NetworkScopes: NetworkScopeSummary[] | undefined;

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
export interface ListOrganizationServiceAccessStatusRequest {
  /**
   * The maximum number of results to return.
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
 * The status of an Amazon Web Services Organization and the accounts within that organization.
 *
 * @public
 */
export interface OrganizationStatus {
  /**
   * The ID of an Amazon Web Services Organization.
   *
   * @public
   */
  OrganizationId?: string | undefined;

  /**
   * The status of the organization's AWS service access. This will be `ENABLED` or `DISABLED`.
   *
   * @public
   */
  OrganizationAwsServiceAccessStatus?: string | undefined;

  /**
   * The status of the SLR deployment for the account. This will be either `SUCCEEDED` or `IN_PROGRESS`.
   *
   * @public
   */
  SLRDeploymentStatus?: string | undefined;

  /**
   * The current service-linked role (SLR) deployment status for an Amazon Web Services Organization's accounts. This will be either
   * `SUCCEEDED` or `IN_PROGRESS`.
   *
   * @public
   */
  AccountStatusList?: AccountStatus[] | undefined;
}

/**
 * @public
 */
export interface ListOrganizationServiceAccessStatusResponse {
  /**
   * Displays the status of an Amazon Web Services Organization.
   *
   * @public
   */
  OrganizationStatus?: OrganizationStatus | undefined;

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
export interface ListPeeringsRequest {
  /**
   * The ID of a core network.
   *
   * @public
   */
  CoreNetworkId?: string | undefined;

  /**
   * Returns a list of a peering requests.
   *
   * @public
   */
  PeeringType?: PeeringType | undefined;

  /**
   * Returns a list edge locations for the
   *
   * @public
   */
  EdgeLocation?: string | undefined;

  /**
   * Returns a list of the peering request states.
   *
   * @public
   */
  State?: PeeringState | undefined;

  /**
   * The maximum number of results to return.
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
export interface ListPeeringsResponse {
  /**
   * Lists the transit gateway peerings for the `ListPeerings` request.
   *
   * @public
   */
  Peerings?: Peering[] | undefined;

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
export interface ListSseConnectsRequest {
  /**
   * The maximum number of results to return.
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
export interface ListSseConnectsResponse {
  /**
   * The SSE connects.
   *
   * @public
   */
  SseConnects: SseConnect[] | undefined;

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
export interface ListSseConnectTransitGatewayAttachmentsRequest {
  /**
   * The ID of an SSE connect. If you specify this parameter, only the attachments of this SSE connect are returned.
   *
   * @public
   */
  SseConnectId?: string | undefined;

  /**
   * The maximum number of results to return.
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
export interface ListSseConnectTransitGatewayAttachmentsResponse {
  /**
   * The SSE connect transit gateway attachments.
   *
   * @public
   */
  SseConnectTransitGatewayAttachments: SseConnectTransitGatewayAttachment[] | undefined;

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
export interface ListSSERegionsRequest {
  /**
   * The SSE provider.
   *
   * @public
   */
  SseVendor: string | undefined;

  /**
   * The maximum number of results to return.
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
export interface ListSSERegionsResponse {
  /**
   * The Regions where the SSE provider is available.
   *
   * @public
   */
  Regions: string[] | undefined;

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
export interface ListTagsForResourceRequest {
  /**
   * The Amazon Resource Name (ARN) of the resource.
   *
   * @public
   */
  ResourceArn: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceResponse {
  /**
   * The list of tags.
   *
   * @public
   */
  TagList?: Tag[] | undefined;
}

/**
 * @public
 */
export interface PutAttachmentRoutingPolicyLabelRequest {
  /**
   * The ID of the core network containing the attachment.
   *
   * @public
   */
  CoreNetworkId: string | undefined;

  /**
   * The ID of the attachment to apply the routing policy label to.
   *
   * @public
   */
  AttachmentId: string | undefined;

  /**
   * The routing policy label to apply to the attachment.
   *
   * @public
   */
  RoutingPolicyLabel: string | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   *
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface PutAttachmentRoutingPolicyLabelResponse {
  /**
   * The ID of the core network containing the attachment.
   *
   * @public
   */
  CoreNetworkId?: string | undefined;

  /**
   * The ID of the attachment that received the routing policy label.
   *
   * @public
   */
  AttachmentId?: string | undefined;

  /**
   * The routing policy label that was applied to the attachment.
   *
   * @public
   */
  RoutingPolicyLabel?: string | undefined;
}

/**
 * @public
 */
export interface PutCoreNetworkPolicyRequest {
  /**
   * The ID of a core network.
   *
   * @public
   */
  CoreNetworkId: string | undefined;

  /**
   * The policy document.
   *
   * @public
   */
  PolicyDocument: __AutomaticJsonStringConversion | string | undefined;

  /**
   * a core network policy description.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The ID of a core network policy.
   *
   * @public
   */
  LatestVersionId?: number | undefined;

  /**
   * The client token associated with the request.
   *
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface PutCoreNetworkPolicyResponse {
  /**
   * Describes the changed core network policy.
   *
   * @public
   */
  CoreNetworkPolicy?: CoreNetworkPolicy | undefined;
}

/**
 * @public
 */
export interface PutResourcePolicyRequest {
  /**
   * The JSON resource policy document.
   *
   * @public
   */
  PolicyDocument: __AutomaticJsonStringConversion | string | undefined;

  /**
   * The ARN of the resource policy.
   *
   * @public
   */
  ResourceArn: string | undefined;
}

/**
 * @public
 */
export interface PutResourcePolicyResponse {}

/**
 * @public
 */
export interface RegisterTransitGatewayRequest {
  /**
   * The ID of the global network.
   *
   * @public
   */
  GlobalNetworkId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the transit gateway.
   *
   * @public
   */
  TransitGatewayArn: string | undefined;
}

/**
 * @public
 */
export interface RegisterTransitGatewayResponse {
  /**
   * Information about the transit gateway registration.
   *
   * @public
   */
  TransitGatewayRegistration?: TransitGatewayRegistration | undefined;
}

/**
 * @public
 */
export interface RejectAttachmentRequest {
  /**
   * The ID of the attachment.
   *
   * @public
   */
  AttachmentId: string | undefined;
}

/**
 * @public
 */
export interface RejectAttachmentResponse {
  /**
   * Describes the rejected attachment request.
   *
   * @public
   */
  Attachment?: Attachment | undefined;
}

/**
 * @public
 */
export interface RemoveAttachmentRoutingPolicyLabelRequest {
  /**
   * The ID of the core network containing the attachment.
   *
   * @public
   */
  CoreNetworkId: string | undefined;

  /**
   * The ID of the attachment to remove the routing policy label from.
   *
   * @public
   */
  AttachmentId: string | undefined;
}

/**
 * @public
 */
export interface RemoveAttachmentRoutingPolicyLabelResponse {
  /**
   * The ID of the core network containing the attachment.
   *
   * @public
   */
  CoreNetworkId?: string | undefined;

  /**
   * The ID of the attachment from which the routing policy label was removed.
   *
   * @public
   */
  AttachmentId?: string | undefined;

  /**
   * The routing policy label that was removed from the attachment.
   *
   * @public
   */
  RoutingPolicyLabel?: string | undefined;
}

/**
 * @public
 */
export interface RestoreCoreNetworkPolicyVersionRequest {
  /**
   * The ID of a core network.
   *
   * @public
   */
  CoreNetworkId: string | undefined;

  /**
   * The ID of the policy version to restore.
   *
   * @public
   */
  PolicyVersionId: number | undefined;
}

/**
 * @public
 */
export interface RestoreCoreNetworkPolicyVersionResponse {
  /**
   * Describes the restored core network policy.
   *
   * @public
   */
  CoreNetworkPolicy?: CoreNetworkPolicy | undefined;
}

/**
 * @public
 */
export interface StartCoreNetworkPolicyDryRunRequest {
  /**
   * The ID of the core network.
   *
   * @public
   */
  CoreNetworkId: string | undefined;

  /**
   * The ID of the policy version for which to start the dry run.
   *
   * @public
   */
  PolicyVersionId: number | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If a dry run is already in the `PENDING`
   * state for the policy version, the service returns the current `DryRunState` of that dry run and doesn't start another dry run.
   *
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface StartCoreNetworkPolicyDryRunResponse {
  /**
   * The ID of the core network.
   *
   * @public
   */
  CoreNetworkId?: string | undefined;

  /**
   * The ID of the policy version.
   *
   * @public
   */
  PolicyVersionId?: number | undefined;

  /**
   * The state of the dry run.
   *
   * @public
   */
  DryRunState?: DryRunState | undefined;
}

/**
 * @public
 */
export interface StartOrganizationServiceAccessUpdateRequest {
  /**
   * The action to take for the update request. This can be either `ENABLE` or `DISABLE`.
   *
   * @public
   */
  Action: string | undefined;
}

/**
 * @public
 */
export interface StartOrganizationServiceAccessUpdateResponse {
  /**
   * The status of the service access update request for an Amazon Web Services Organization.
   *
   * @public
   */
  OrganizationStatus?: OrganizationStatus | undefined;
}

/**
 * Describes a source or a destination.
 *
 * @public
 */
export interface RouteAnalysisEndpointOptionsSpecification {
  /**
   * The ARN of the transit gateway attachment.
   *
   * @public
   */
  TransitGatewayAttachmentArn?: string | undefined;

  /**
   * The IP address.
   *
   * @public
   */
  IpAddress?: string | undefined;
}

/**
 * @public
 */
export interface StartRouteAnalysisRequest {
  /**
   * The ID of the global network.
   *
   * @public
   */
  GlobalNetworkId: string | undefined;

  /**
   * The source from which traffic originates.
   *
   * @public
   */
  Source: RouteAnalysisEndpointOptionsSpecification | undefined;

  /**
   * The destination.
   *
   * @public
   */
  Destination: RouteAnalysisEndpointOptionsSpecification | undefined;

  /**
   * Indicates whether to analyze the return path. The default is `false`.
   *
   * @public
   */
  IncludeReturnPath?: boolean | undefined;

  /**
   * Indicates whether to include the location of middlebox appliances in the route analysis. The default is `false`.
   *
   * @public
   */
  UseMiddleboxes?: boolean | undefined;
}

/**
 * @public
 */
export interface StartRouteAnalysisResponse {
  /**
   * The route analysis.
   *
   * @public
   */
  RouteAnalysis?: RouteAnalysis | undefined;
}

/**
 * @public
 */
export interface TagResourceRequest {
  /**
   * The Amazon Resource Name (ARN) of the resource.
   *
   * @public
   */
  ResourceArn: string | undefined;

  /**
   * The tags to apply to the specified resource.
   *
   * @public
   */
  Tags: Tag[] | undefined;
}

/**
 * @public
 */
export interface TagResourceResponse {}

/**
 * @public
 */
export interface UntagResourceRequest {
  /**
   * The Amazon Resource Name (ARN) of the resource.
   *
   * @public
   */
  ResourceArn: string | undefined;

  /**
   * The tag keys to remove from the specified resource.
   *
   * @public
   */
  TagKeys: string[] | undefined;
}

/**
 * @public
 */
export interface UntagResourceResponse {}

/**
 * @public
 */
export interface UpdateAttachmentNatConfigurationRequest {
  /**
   * The ID of the attachment to update the NAT configuration for.
   *
   * @public
   */
  AttachmentId: string | undefined;

  /**
   * Specifies whether to enable or disable NAT gateway support on the attachment. When you disable NAT gateway support, the attachment
   * keeps its NAT rules but doesn't apply them. To enable NAT gateway support, the attachment must have at least one NAT rule, either
   * specified in this request or already configured on the attachment. If you omit this parameter, NAT gateway support is unchanged.
   *
   * @public
   */
  NatGatewaySupport?: NatGatewaySupportValue | undefined;

  /**
   * Specifies whether the core network installs system routes for the NAT CIDR blocks of the attachment's NAT rules. System routes have a
   * route type of `SYSTEM`. NAT is applied to traffic whether or not this option is enabled. If you omit this parameter, the current value
   * is unchanged.
   *
   * @public
   */
  NatSystemRouteSupport?: boolean | undefined;

  /**
   * The complete set of NAT rules for the attachment, up to 50 rules. The rules that you specify replace the existing rules of the
   * attachment, matched by rule number. Existing rules that aren't included in the request are deleted. To delete all NAT rules, specify an
   * empty list. You can delete all NAT rules only when NAT gateway support is disabled, or when you disable it in the same request. If you
   * omit this parameter, the existing rules are unchanged.
   *
   * @public
   */
  NatGatewayRules?: NatRuleRequest[] | undefined;

  /**
   * The client token associated with the request.
   *
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface UpdateAttachmentNatConfigurationResponse {
  /**
   * The ID of the attachment.
   *
   * @public
   */
  AttachmentId?: string | undefined;

  /**
   * The state of NAT gateway support on the attachment. The transitional states `ENABLING` and `DISABLING` change to `ENABLED` or
   * `DISABLED` after the update is applied. The state is `PENDING_ATTACHMENT_ACCEPTANCE` when NAT gateway support is enabled on an
   * attachment that is pending acceptance.
   *
   * @public
   */
  NatGatewaySupport?: NatGatewaySupportState | undefined;

  /**
   * Indicates whether the core network installs system routes for the NAT CIDR blocks of the attachment's NAT rules.
   *
   * @public
   */
  NatSystemRouteSupport?: boolean | undefined;

  /**
   * The NAT rules of the attachment, including rules that are being deleted.
   *
   * @public
   */
  NatGatewayRules?: NatRule[] | undefined;
}

/**
 * @public
 */
export interface UpdateConnectionRequest {
  /**
   * The ID of the global network.
   *
   * @public
   */
  GlobalNetworkId: string | undefined;

  /**
   * The ID of the connection.
   *
   * @public
   */
  ConnectionId: string | undefined;

  /**
   * The ID of the link for the first device in the connection.
   *
   * @public
   */
  LinkId?: string | undefined;

  /**
   * The ID of the link for the second device in the connection.
   *
   * @public
   */
  ConnectedLinkId?: string | undefined;

  /**
   * A description of the connection.
   *
   * Length Constraints: Maximum length of 256 characters.
   *
   * @public
   */
  Description?: string | undefined;
}

/**
 * @public
 */
export interface UpdateConnectionResponse {
  /**
   * Information about the connection.
   *
   * @public
   */
  Connection?: Connection | undefined;
}

/**
 * @public
 */
export interface UpdateContextStoreRequest {
  /**
   * The ID of the context store.
   *
   * @public
   */
  ContextStoreId: string | undefined;

  /**
   * The new description of the context store.
   *
   * Constraints: Maximum length of 256 characters. Only printable ASCII characters are allowed.
   *
   * @public
   */
  Description?: string | undefined;
}

/**
 * @public
 */
export interface UpdateContextStoreResponse {
  /**
   * Information about the context store.
   *
   * @public
   */
  ContextStore?: ContextStore | undefined;
}

/**
 * @public
 */
export interface UpdateCoreNetworkRequest {
  /**
   * The ID of a core network.
   *
   * @public
   */
  CoreNetworkId: string | undefined;

  /**
   * The description of the update.
   *
   * @public
   */
  Description?: string | undefined;
}

/**
 * @public
 */
export interface UpdateCoreNetworkResponse {
  /**
   * Returns information about a core network update.
   *
   * @public
   */
  CoreNetwork?: CoreNetwork | undefined;
}

/**
 * @public
 */
export interface UpdateDeviceRequest {
  /**
   * The ID of the global network.
   *
   * @public
   */
  GlobalNetworkId: string | undefined;

  /**
   * The ID of the device.
   *
   * @public
   */
  DeviceId: string | undefined;

  /**
   * The Amazon Web Services location of the device, if applicable. For an on-premises device, you can omit this parameter.
   *
   * @public
   */
  AWSLocation?: AWSLocation | undefined;

  /**
   * A description of the device.
   *
   * Constraints: Maximum length of 256 characters.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The type of the device.
   *
   * @public
   */
  Type?: string | undefined;

  /**
   * The vendor of the device.
   *
   * Constraints: Maximum length of 128 characters.
   *
   * @public
   */
  Vendor?: string | undefined;

  /**
   * The model of the device.
   *
   * Constraints: Maximum length of 128 characters.
   *
   * @public
   */
  Model?: string | undefined;

  /**
   * The serial number of the device.
   *
   * Constraints: Maximum length of 128 characters.
   *
   * @public
   */
  SerialNumber?: string | undefined;

  /**
   * Describes a location.
   *
   * @public
   */
  Location?: Location | undefined;

  /**
   * The ID of the site.
   *
   * @public
   */
  SiteId?: string | undefined;
}

/**
 * @public
 */
export interface UpdateDeviceResponse {
  /**
   * Information about the device.
   *
   * @public
   */
  Device?: Device | undefined;
}

/**
 * @public
 */
export interface UpdateDirectConnectGatewayAttachmentRequest {
  /**
   * The ID of the Direct Connect gateway attachment for the updated edge locations.
   *
   * @public
   */
  AttachmentId: string | undefined;

  /**
   * One or more edge locations to update for the Direct Connect gateway attachment. The updated array of edge locations overwrites the
   * previous array of locations. `EdgeLocations` is only used for Direct Connect gateway attachments.
   *
   * @public
   */
  EdgeLocations?: string[] | undefined;
}

/**
 * @public
 */
export interface UpdateDirectConnectGatewayAttachmentResponse {
  /**
   * Returns details of the Direct Connect gateway attachment with the updated edge locations.
   *
   * @public
   */
  DirectConnectGatewayAttachment?: DirectConnectGatewayAttachment | undefined;
}

/**
 * @public
 */
export interface UpdateGlobalNetworkRequest {
  /**
   * The ID of your global network.
   *
   * @public
   */
  GlobalNetworkId: string | undefined;

  /**
   * A description of the global network.
   *
   * Constraints: Maximum length of 256 characters.
   *
   * @public
   */
  Description?: string | undefined;
}

/**
 * @public
 */
export interface UpdateGlobalNetworkResponse {
  /**
   * Information about the global network object.
   *
   * @public
   */
  GlobalNetwork?: GlobalNetwork | undefined;
}

/**
 * @public
 */
export interface UpdateLinkRequest {
  /**
   * The ID of the global network.
   *
   * @public
   */
  GlobalNetworkId: string | undefined;

  /**
   * The ID of the link.
   *
   * @public
   */
  LinkId: string | undefined;

  /**
   * A description of the link.
   *
   * Constraints: Maximum length of 256 characters.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The type of the link.
   *
   * Constraints: Maximum length of 128 characters.
   *
   * @public
   */
  Type?: string | undefined;

  /**
   * The upload and download speed in Mbps.
   *
   * @public
   */
  Bandwidth?: Bandwidth | undefined;

  /**
   * The provider of the link.
   *
   * Constraints: Maximum length of 128 characters.
   *
   * @public
   */
  Provider?: string | undefined;
}

/**
 * @public
 */
export interface UpdateLinkResponse {
  /**
   * Information about the link.
   *
   * @public
   */
  Link?: Link | undefined;
}

/**
 * @public
 */
export interface UpdateNetworkResourceMetadataRequest {
  /**
   * The ID of the global network.
   *
   * @public
   */
  GlobalNetworkId: string | undefined;

  /**
   * The ARN of the resource.
   *
   * @public
   */
  ResourceArn: string | undefined;

  /**
   * The resource metadata.
   *
   * @public
   */
  Metadata: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface UpdateNetworkResourceMetadataResponse {
  /**
   * The ARN of the resource.
   *
   * @public
   */
  ResourceArn?: string | undefined;

  /**
   * The updated resource metadata.
   *
   * @public
   */
  Metadata?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface UpdateNetworkScopeRequest {
  /**
   * The ID of the network scope to update.
   *
   * @public
   */
  NetworkScopeId: string | undefined;

  /**
   * The new name of the network scope. The name can be up to 128 characters long and can contain letters, numbers, and spaces, as well as
   * the following characters: . _ : / + = @ -. If you omit this parameter, the name is unchanged.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * The complete set of AWS Regions for the network scope. The Regions that you specify replace the existing Regions of the network scope.
   * Each Region must be one where AWS Ops Agent for networking is available. If you omit this parameter, the Regions are unchanged.
   *
   * @public
   */
  NetworkScopeRegions?: string[] | undefined;
}

/**
 * @public
 */
export interface UpdateNetworkScopeResponse {
  /**
   * Information about the network scope.
   *
   * @public
   */
  NetworkScope: NetworkScope | undefined;
}

/**
 * @public
 */
export interface UpdateSiteRequest {
  /**
   * The ID of the global network.
   *
   * @public
   */
  GlobalNetworkId: string | undefined;

  /**
   * The ID of your site.
   *
   * @public
   */
  SiteId: string | undefined;

  /**
   * A description of your site.
   *
   * Constraints: Maximum length of 256 characters.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The site location:
   *
   * - `Address`: The physical address of the site.
   * - `Latitude`: The latitude of the site.
   * - `Longitude`: The longitude of the site.
   *
   * @public
   */
  Location?: Location | undefined;
}

/**
 * @public
 */
export interface UpdateSiteResponse {
  /**
   * Information about the site.
   *
   * @public
   */
  Site?: Site | undefined;
}

/**
 * @public
 */
export interface UpdateSseConnectRequest {
  /**
   * The ID of the SSE connect to update.
   *
   * @public
   */
  SseConnectId: string | undefined;

  /**
   * The complete list of Regions where the SSE connect peers with the SSE provider. This list replaces the current Regions. You must
   * specify at least two Regions, and the SSE provider must be available in each Region. If you omit this parameter, the Regions are
   * unchanged.
   *
   * @public
   */
  SseRegions?: string[] | undefined;

  /**
   * The new description of the SSE connect. If you omit this parameter, the description is unchanged.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `AccessDeniedException`.
   *
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface UpdateSseConnectResponse {
  /**
   * Information about the SSE connect.
   *
   * @public
   */
  SseConnect?: SseConnect | undefined;
}

/**
 * @public
 */
export interface UpdateVpcAttachmentRequest {
  /**
   * The ID of the attachment.
   *
   * @public
   */
  AttachmentId: string | undefined;

  /**
   * Adds a subnet ARN to the VPC attachment.
   *
   * @public
   */
  AddSubnetArns?: string[] | undefined;

  /**
   * Removes a subnet ARN from the attachment.
   *
   * @public
   */
  RemoveSubnetArns?: string[] | undefined;

  /**
   * Additional options for updating the VPC attachment.
   *
   * @public
   */
  Options?: VpcOptions | undefined;
}

/**
 * @public
 */
export interface UpdateVpcAttachmentResponse {
  /**
   * Describes the updated VPC attachment.
   *
   * @public
   */
  VpcAttachment?: VpcAttachment | undefined;
}
