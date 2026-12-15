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
   * <p>The maximum number of results to return. Valid values are from 1 to 500.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>The token for the next page of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * <p>Describes a network scope returned by <code>ListNetworkScopes</code>.</p>
 * @public
 */
export interface NetworkScopeSummary {
  /**
   * <p>The ID of the network scope.</p>
   * @public
   */
  NetworkScopeId: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the network scope.</p>
   * @public
   */
  NetworkScopeArn: string | undefined;

  /**
   * <p>The name of the network scope.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>How the network scope admits principals. Each principal must be the ID of an AWS account that has the AWS Network Manager service-linked role. With <code>ACCOUNTS</code>, the account can be any AWS account. With <code>ORGANIZATIONS</code>, the account that owns the network scope must be the management account or a delegated administrator for AWS Network Manager in its organization, and each principal must be an active member account of that organization. A delegated administrator can't add the management account. You choose the access mode when you create the network scope, and you can't change it.</p>
   * @public
   */
  AccessMode: NetworkScopeAccessMode | undefined;

  /**
   * <p>The state of the network scope. To see the Regions of the network scope, call <code>GetNetworkScope</code>.</p>
   * @public
   */
  State: NetworkScopeState | undefined;

  /**
   * <p>The reason for the current state of the network scope, if a reason applies.</p>
   * @public
   */
  StateReason?: NetworkScopeStateReason | undefined;

  /**
   * <p>The date and time that the network scope was created.</p>
   * @public
   */
  CreatedAt: Date | undefined;
}

/**
 * @public
 */
export interface ListNetworkScopesResponse {
  /**
   * <p>Information about the network scopes.</p>
   * @public
   */
  NetworkScopes: NetworkScopeSummary[] | undefined;

  /**
   * <p>The token for the next page of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListOrganizationServiceAccessStatusRequest {
  /**
   * <p>The maximum number of results to return.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>The token for the next page of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * <p>The status of an Amazon Web Services Organization and the accounts within that organization.</p>
 * @public
 */
export interface OrganizationStatus {
  /**
   * <p>The ID of an Amazon Web Services Organization.</p>
   * @public
   */
  OrganizationId?: string | undefined;

  /**
   * <p>The status  of the organization's AWS service access. This will be <code>ENABLED</code> or <code>DISABLED</code>.</p>
   * @public
   */
  OrganizationAwsServiceAccessStatus?: string | undefined;

  /**
   * <p>The status of the SLR deployment for the account. This will be either <code>SUCCEEDED</code> or <code>IN_PROGRESS</code>.</p>
   * @public
   */
  SLRDeploymentStatus?: string | undefined;

  /**
   * <p>The current service-linked role (SLR) deployment status for an Amazon Web Services Organization's accounts. This will be either <code>SUCCEEDED</code> or <code>IN_PROGRESS</code>.</p>
   * @public
   */
  AccountStatusList?: AccountStatus[] | undefined;
}

/**
 * @public
 */
export interface ListOrganizationServiceAccessStatusResponse {
  /**
   * <p>Displays the status of an Amazon Web Services Organization.</p>
   * @public
   */
  OrganizationStatus?: OrganizationStatus | undefined;

  /**
   * <p>The token for the next page of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListPeeringsRequest {
  /**
   * <p>The ID of a core network.</p>
   * @public
   */
  CoreNetworkId?: string | undefined;

  /**
   * <p>Returns a list of a peering requests.</p>
   * @public
   */
  PeeringType?: PeeringType | undefined;

  /**
   * <p>Returns a list edge locations for the </p>
   * @public
   */
  EdgeLocation?: string | undefined;

  /**
   * <p>Returns a list of the peering request states.</p>
   * @public
   */
  State?: PeeringState | undefined;

  /**
   * <p>The maximum number of results to return.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>The token for the next page of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListPeeringsResponse {
  /**
   * <p>Lists the transit gateway peerings for the <code>ListPeerings</code> request.</p>
   * @public
   */
  Peerings?: Peering[] | undefined;

  /**
   * <p>The token for the next page of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListSseConnectsRequest {
  /**
   * <p>The maximum number of results to return.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>The token for the next page of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListSseConnectsResponse {
  /**
   * <p>The SSE connects.</p>
   * @public
   */
  SseConnects: SseConnect[] | undefined;

  /**
   * <p>The token for the next page of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListSseConnectTransitGatewayAttachmentsRequest {
  /**
   * <p>The ID of an SSE connect. If you specify this parameter, only the attachments of this SSE connect are returned.</p>
   * @public
   */
  SseConnectId?: string | undefined;

  /**
   * <p>The maximum number of results to return.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>The token for the next page of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListSseConnectTransitGatewayAttachmentsResponse {
  /**
   * <p>The SSE connect transit gateway attachments.</p>
   * @public
   */
  SseConnectTransitGatewayAttachments: SseConnectTransitGatewayAttachment[] | undefined;

  /**
   * <p>The token for the next page of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListSSERegionsRequest {
  /**
   * <p>The SSE provider.</p>
   * @public
   */
  SseVendor: string | undefined;

  /**
   * <p>The maximum number of results to return.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>The token for the next page of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListSSERegionsResponse {
  /**
   * <p>The Regions where the SSE provider is available.</p>
   * @public
   */
  Regions: string[] | undefined;

  /**
   * <p>The token for the next page of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the resource.</p>
   * @public
   */
  ResourceArn: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceResponse {
  /**
   * <p>The list of tags.</p>
   * @public
   */
  TagList?: Tag[] | undefined;
}

/**
 * @public
 */
export interface PutAttachmentRoutingPolicyLabelRequest {
  /**
   * <p>The ID of the core network containing the attachment.</p>
   * @public
   */
  CoreNetworkId: string | undefined;

  /**
   * <p>The ID of the attachment to apply the routing policy label to.</p>
   * @public
   */
  AttachmentId: string | undefined;

  /**
   * <p>The routing policy label to apply to the attachment.</p>
   * @public
   */
  RoutingPolicyLabel: string | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.</p>
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface PutAttachmentRoutingPolicyLabelResponse {
  /**
   * <p>The ID of the core network containing the attachment.</p>
   * @public
   */
  CoreNetworkId?: string | undefined;

  /**
   * <p>The ID of the attachment that received the routing policy label.</p>
   * @public
   */
  AttachmentId?: string | undefined;

  /**
   * <p>The routing policy label that was applied to the attachment.</p>
   * @public
   */
  RoutingPolicyLabel?: string | undefined;
}

/**
 * @public
 */
export interface PutCoreNetworkPolicyRequest {
  /**
   * <p>The ID of a core network.</p>
   * @public
   */
  CoreNetworkId: string | undefined;

  /**
   * <p>The policy document.</p>
   * @public
   */
  PolicyDocument: __AutomaticJsonStringConversion | string | undefined;

  /**
   * <p>a core network policy description.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The ID of a core network policy. </p>
   * @public
   */
  LatestVersionId?: number | undefined;

  /**
   * <p>The client token associated with the request.</p>
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface PutCoreNetworkPolicyResponse {
  /**
   * <p>Describes the changed core network policy.</p>
   * @public
   */
  CoreNetworkPolicy?: CoreNetworkPolicy | undefined;
}

/**
 * @public
 */
export interface PutResourcePolicyRequest {
  /**
   * <p>The JSON resource policy document.</p>
   * @public
   */
  PolicyDocument: __AutomaticJsonStringConversion | string | undefined;

  /**
   * <p>The ARN of the resource policy. </p>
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
   * <p>The ID of the global network.</p>
   * @public
   */
  GlobalNetworkId: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the transit gateway.</p>
   * @public
   */
  TransitGatewayArn: string | undefined;
}

/**
 * @public
 */
export interface RegisterTransitGatewayResponse {
  /**
   * <p>Information about the transit gateway registration.</p>
   * @public
   */
  TransitGatewayRegistration?: TransitGatewayRegistration | undefined;
}

/**
 * @public
 */
export interface RejectAttachmentRequest {
  /**
   * <p>The ID of the attachment.</p>
   * @public
   */
  AttachmentId: string | undefined;
}

/**
 * @public
 */
export interface RejectAttachmentResponse {
  /**
   * <p>Describes the rejected attachment request.</p>
   * @public
   */
  Attachment?: Attachment | undefined;
}

/**
 * @public
 */
export interface RemoveAttachmentRoutingPolicyLabelRequest {
  /**
   * <p>The ID of the core network containing the attachment.</p>
   * @public
   */
  CoreNetworkId: string | undefined;

  /**
   * <p>The ID of the attachment to remove the routing policy label from.</p>
   * @public
   */
  AttachmentId: string | undefined;
}

/**
 * @public
 */
export interface RemoveAttachmentRoutingPolicyLabelResponse {
  /**
   * <p>The ID of the core network containing the attachment.</p>
   * @public
   */
  CoreNetworkId?: string | undefined;

  /**
   * <p>The ID of the attachment from which the routing policy label was removed.</p>
   * @public
   */
  AttachmentId?: string | undefined;

  /**
   * <p>The routing policy label that was removed from the attachment.</p>
   * @public
   */
  RoutingPolicyLabel?: string | undefined;
}

/**
 * @public
 */
export interface RestoreCoreNetworkPolicyVersionRequest {
  /**
   * <p>The ID of a core network.</p>
   * @public
   */
  CoreNetworkId: string | undefined;

  /**
   * <p>The ID of the policy version to restore.</p>
   * @public
   */
  PolicyVersionId: number | undefined;
}

/**
 * @public
 */
export interface RestoreCoreNetworkPolicyVersionResponse {
  /**
   * <p>Describes the restored core network policy.</p>
   * @public
   */
  CoreNetworkPolicy?: CoreNetworkPolicy | undefined;
}

/**
 * @public
 */
export interface StartCoreNetworkPolicyDryRunRequest {
  /**
   * <p>The ID of the core network.</p>
   * @public
   */
  CoreNetworkId: string | undefined;

  /**
   * <p>The ID of the policy version for which to start the dry run.</p>
   * @public
   */
  PolicyVersionId: number | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If a dry run is already in the <code>PENDING</code> state for the policy version, the service returns the current <code>DryRunState</code> of that dry run and doesn't start another dry run.</p>
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface StartCoreNetworkPolicyDryRunResponse {
  /**
   * <p>The ID of the core network.</p>
   * @public
   */
  CoreNetworkId?: string | undefined;

  /**
   * <p>The ID of the policy version.</p>
   * @public
   */
  PolicyVersionId?: number | undefined;

  /**
   * <p>The state of the dry run.</p>
   * @public
   */
  DryRunState?: DryRunState | undefined;
}

/**
 * @public
 */
export interface StartOrganizationServiceAccessUpdateRequest {
  /**
   * <p>The action to take for the update request. This can be either <code>ENABLE</code> or <code>DISABLE</code>.</p>
   * @public
   */
  Action: string | undefined;
}

/**
 * @public
 */
export interface StartOrganizationServiceAccessUpdateResponse {
  /**
   * <p>The status of the service access update request for an Amazon Web Services Organization.</p>
   * @public
   */
  OrganizationStatus?: OrganizationStatus | undefined;
}

/**
 * <p>Describes a source or a destination.</p>
 * @public
 */
export interface RouteAnalysisEndpointOptionsSpecification {
  /**
   * <p>The ARN of the transit gateway attachment.</p>
   * @public
   */
  TransitGatewayAttachmentArn?: string | undefined;

  /**
   * <p>The IP address.</p>
   * @public
   */
  IpAddress?: string | undefined;
}

/**
 * @public
 */
export interface StartRouteAnalysisRequest {
  /**
   * <p>The ID of the global network.</p>
   * @public
   */
  GlobalNetworkId: string | undefined;

  /**
   * <p>The source from which traffic originates.</p>
   * @public
   */
  Source: RouteAnalysisEndpointOptionsSpecification | undefined;

  /**
   * <p>The destination.</p>
   * @public
   */
  Destination: RouteAnalysisEndpointOptionsSpecification | undefined;

  /**
   * <p>Indicates whether to analyze the return path. The default is <code>false</code>.</p>
   * @public
   */
  IncludeReturnPath?: boolean | undefined;

  /**
   * <p>Indicates whether to include the location of middlebox appliances in the route analysis.
   *             The default is <code>false</code>.</p>
   * @public
   */
  UseMiddleboxes?: boolean | undefined;
}

/**
 * @public
 */
export interface StartRouteAnalysisResponse {
  /**
   * <p>The route analysis.</p>
   * @public
   */
  RouteAnalysis?: RouteAnalysis | undefined;
}

/**
 * @public
 */
export interface TagResourceRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the resource.</p>
   * @public
   */
  ResourceArn: string | undefined;

  /**
   * <p>The tags to apply to the specified resource.</p>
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
   * <p>The Amazon Resource Name (ARN) of the resource.</p>
   * @public
   */
  ResourceArn: string | undefined;

  /**
   * <p>The tag keys to remove from the specified resource.</p>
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
   * <p>The ID of the attachment to update the NAT configuration for.</p>
   * @public
   */
  AttachmentId: string | undefined;

  /**
   * <p>Specifies whether to enable or disable NAT gateway support on the attachment. When you disable NAT gateway support, the attachment keeps its NAT rules but doesn't apply them. To enable NAT gateway support, the attachment must have at least one NAT rule, either specified in this request or already configured on the attachment. If you omit this parameter, NAT gateway support is unchanged.</p>
   * @public
   */
  NatGatewaySupport?: NatGatewaySupportValue | undefined;

  /**
   * <p>Specifies whether the core network installs system routes for the NAT CIDR blocks of the attachment's NAT rules. System routes have a route type of <code>SYSTEM</code>. NAT is applied to traffic whether or not this option is enabled. If you omit this parameter, the current value is unchanged.</p>
   * @public
   */
  NatSystemRouteSupport?: boolean | undefined;

  /**
   * <p>The complete set of NAT rules for the attachment, up to 50 rules. The rules that you specify replace the existing rules of the attachment, matched by rule number. Existing rules that aren't included in the request are deleted. To delete all NAT rules, specify an empty list. You can delete all NAT rules only when NAT gateway support is disabled, or when you disable it in the same request. If you omit this parameter, the existing rules are unchanged.</p>
   * @public
   */
  NatGatewayRules?: NatRuleRequest[] | undefined;

  /**
   * <p>The client token associated with the request.</p>
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface UpdateAttachmentNatConfigurationResponse {
  /**
   * <p>The ID of the attachment.</p>
   * @public
   */
  AttachmentId?: string | undefined;

  /**
   * <p>The state of NAT gateway support on the attachment. The transitional states <code>ENABLING</code> and <code>DISABLING</code> change to <code>ENABLED</code> or <code>DISABLED</code> after the update is applied. The state is <code>PENDING_ATTACHMENT_ACCEPTANCE</code> when NAT gateway support is enabled on an attachment that is pending acceptance.</p>
   * @public
   */
  NatGatewaySupport?: NatGatewaySupportState | undefined;

  /**
   * <p>Indicates whether the core network installs system routes for the NAT CIDR blocks of the attachment's NAT rules.</p>
   * @public
   */
  NatSystemRouteSupport?: boolean | undefined;

  /**
   * <p>The NAT rules of the attachment, including rules that are being deleted.</p>
   * @public
   */
  NatGatewayRules?: NatRule[] | undefined;
}

/**
 * @public
 */
export interface UpdateConnectionRequest {
  /**
   * <p>The ID of the global network.</p>
   * @public
   */
  GlobalNetworkId: string | undefined;

  /**
   * <p>The ID of the connection.</p>
   * @public
   */
  ConnectionId: string | undefined;

  /**
   * <p>The ID of the link for the first device in the connection.</p>
   * @public
   */
  LinkId?: string | undefined;

  /**
   * <p>The ID of the link for the second device in the connection.</p>
   * @public
   */
  ConnectedLinkId?: string | undefined;

  /**
   * <p>A description of the connection.</p>
   *          <p>Length Constraints: Maximum length of 256 characters.</p>
   * @public
   */
  Description?: string | undefined;
}

/**
 * @public
 */
export interface UpdateConnectionResponse {
  /**
   * <p>Information about the connection.</p>
   * @public
   */
  Connection?: Connection | undefined;
}

/**
 * @public
 */
export interface UpdateContextStoreRequest {
  /**
   * <p>The ID of the context store.</p>
   * @public
   */
  ContextStoreId: string | undefined;

  /**
   * <p>The new description of the context store.</p>
   *          <p>Constraints: Maximum length of 256 characters. Only printable ASCII characters are allowed.</p>
   * @public
   */
  Description?: string | undefined;
}

/**
 * @public
 */
export interface UpdateContextStoreResponse {
  /**
   * <p>Information about the context store.</p>
   * @public
   */
  ContextStore?: ContextStore | undefined;
}

/**
 * @public
 */
export interface UpdateCoreNetworkRequest {
  /**
   * <p>The ID of a core network.</p>
   * @public
   */
  CoreNetworkId: string | undefined;

  /**
   * <p>The description of the update.</p>
   * @public
   */
  Description?: string | undefined;
}

/**
 * @public
 */
export interface UpdateCoreNetworkResponse {
  /**
   * <p>Returns information about a core network update.</p>
   * @public
   */
  CoreNetwork?: CoreNetwork | undefined;
}

/**
 * @public
 */
export interface UpdateDeviceRequest {
  /**
   * <p>The ID of the global network.</p>
   * @public
   */
  GlobalNetworkId: string | undefined;

  /**
   * <p>The ID of the device.</p>
   * @public
   */
  DeviceId: string | undefined;

  /**
   * <p>The Amazon Web Services location of the device, if applicable. For an on-premises device, you can omit this parameter.</p>
   * @public
   */
  AWSLocation?: AWSLocation | undefined;

  /**
   * <p>A description of the device.</p>
   *          <p>Constraints: Maximum length of 256 characters.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The type of the device.</p>
   * @public
   */
  Type?: string | undefined;

  /**
   * <p>The vendor of the device.</p>
   *          <p>Constraints: Maximum length of 128 characters.</p>
   * @public
   */
  Vendor?: string | undefined;

  /**
   * <p>The model of the device.</p>
   *          <p>Constraints: Maximum length of 128 characters.</p>
   * @public
   */
  Model?: string | undefined;

  /**
   * <p>The serial number of the device.</p>
   *          <p>Constraints: Maximum length of 128 characters.</p>
   * @public
   */
  SerialNumber?: string | undefined;

  /**
   * <p>Describes a location.</p>
   * @public
   */
  Location?: Location | undefined;

  /**
   * <p>The ID of the site.</p>
   * @public
   */
  SiteId?: string | undefined;
}

/**
 * @public
 */
export interface UpdateDeviceResponse {
  /**
   * <p>Information about the device.</p>
   * @public
   */
  Device?: Device | undefined;
}

/**
 * @public
 */
export interface UpdateDirectConnectGatewayAttachmentRequest {
  /**
   * <p>The ID of the Direct Connect gateway attachment for the updated edge locations. </p>
   * @public
   */
  AttachmentId: string | undefined;

  /**
   * <p>One or more edge locations to update for the Direct Connect gateway attachment. The updated array of edge locations overwrites the previous array of locations. <code>EdgeLocations</code> is only used for Direct Connect gateway attachments.</p>
   * @public
   */
  EdgeLocations?: string[] | undefined;
}

/**
 * @public
 */
export interface UpdateDirectConnectGatewayAttachmentResponse {
  /**
   * <p>Returns details of the Direct Connect gateway attachment with the updated edge locations.</p>
   * @public
   */
  DirectConnectGatewayAttachment?: DirectConnectGatewayAttachment | undefined;
}

/**
 * @public
 */
export interface UpdateGlobalNetworkRequest {
  /**
   * <p>The ID of your global network.</p>
   * @public
   */
  GlobalNetworkId: string | undefined;

  /**
   * <p>A description of the global network.</p>
   *          <p>Constraints: Maximum length of 256 characters.</p>
   * @public
   */
  Description?: string | undefined;
}

/**
 * @public
 */
export interface UpdateGlobalNetworkResponse {
  /**
   * <p>Information about the global network object.</p>
   * @public
   */
  GlobalNetwork?: GlobalNetwork | undefined;
}

/**
 * @public
 */
export interface UpdateLinkRequest {
  /**
   * <p>The ID of the global network.</p>
   * @public
   */
  GlobalNetworkId: string | undefined;

  /**
   * <p>The ID of the link.</p>
   * @public
   */
  LinkId: string | undefined;

  /**
   * <p>A description of the link.</p>
   *          <p>Constraints: Maximum length of 256 characters.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The type of the link.</p>
   *          <p>Constraints: Maximum length of 128 characters.</p>
   * @public
   */
  Type?: string | undefined;

  /**
   * <p>The upload and download speed in Mbps. </p>
   * @public
   */
  Bandwidth?: Bandwidth | undefined;

  /**
   * <p>The provider of the link.</p>
   *          <p>Constraints: Maximum length of 128 characters.</p>
   * @public
   */
  Provider?: string | undefined;
}

/**
 * @public
 */
export interface UpdateLinkResponse {
  /**
   * <p>Information about the link.</p>
   * @public
   */
  Link?: Link | undefined;
}

/**
 * @public
 */
export interface UpdateNetworkResourceMetadataRequest {
  /**
   * <p>The ID of the global network.</p>
   * @public
   */
  GlobalNetworkId: string | undefined;

  /**
   * <p>The ARN of the resource.</p>
   * @public
   */
  ResourceArn: string | undefined;

  /**
   * <p>The resource metadata.</p>
   * @public
   */
  Metadata: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface UpdateNetworkResourceMetadataResponse {
  /**
   * <p>The ARN of the resource.</p>
   * @public
   */
  ResourceArn?: string | undefined;

  /**
   * <p>The updated resource metadata.</p>
   * @public
   */
  Metadata?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface UpdateNetworkScopeRequest {
  /**
   * <p>The ID of the network scope to update.</p>
   * @public
   */
  NetworkScopeId: string | undefined;

  /**
   * <p>The new name of the network scope. The name can be up to 128 characters long and can contain letters, numbers, and spaces, as well as the following characters: . _ : / + = @ -. If you omit this parameter, the name is unchanged.</p>
   * @public
   */
  Name?: string | undefined;

  /**
   * <p>The complete set of AWS Regions for the network scope. The Regions that you specify replace the existing Regions of the network scope. Each Region must be one where AWS Ops Agent for networking is available. If you omit this parameter, the Regions are unchanged.</p>
   * @public
   */
  NetworkScopeRegions?: string[] | undefined;
}

/**
 * @public
 */
export interface UpdateNetworkScopeResponse {
  /**
   * <p>Information about the network scope.</p>
   * @public
   */
  NetworkScope: NetworkScope | undefined;
}

/**
 * @public
 */
export interface UpdateSiteRequest {
  /**
   * <p>The ID of the global network.</p>
   * @public
   */
  GlobalNetworkId: string | undefined;

  /**
   * <p>The ID of your site.</p>
   * @public
   */
  SiteId: string | undefined;

  /**
   * <p>A description of your site.</p>
   *          <p>Constraints: Maximum length of 256 characters.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The site location:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>Address</code>: The physical address of the site.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>Latitude</code>: The latitude of the site. </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>Longitude</code>: The longitude of the site.</p>
   *             </li>
   *          </ul>
   * @public
   */
  Location?: Location | undefined;
}

/**
 * @public
 */
export interface UpdateSiteResponse {
  /**
   * <p>Information about the site.</p>
   * @public
   */
  Site?: Site | undefined;
}

/**
 * @public
 */
export interface UpdateSseConnectRequest {
  /**
   * <p>The ID of the SSE connect to update.</p>
   * @public
   */
  SseConnectId: string | undefined;

  /**
   * <p>The complete list of Regions where the SSE connect peers with the SSE provider. This list replaces the current Regions. You must specify at least two Regions, and the SSE provider must be available in each Region. If you omit this parameter, the Regions are unchanged.</p>
   * @public
   */
  SseRegions?: string[] | undefined;

  /**
   * <p>The new description of the SSE connect. If you omit this parameter, the description is unchanged.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request, and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>. Otherwise, it is <code>AccessDeniedException</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface UpdateSseConnectResponse {
  /**
   * <p>Information about the SSE connect.</p>
   * @public
   */
  SseConnect?: SseConnect | undefined;
}

/**
 * @public
 */
export interface UpdateVpcAttachmentRequest {
  /**
   * <p>The ID of the attachment.</p>
   * @public
   */
  AttachmentId: string | undefined;

  /**
   * <p>Adds a subnet ARN to the VPC attachment.</p>
   * @public
   */
  AddSubnetArns?: string[] | undefined;

  /**
   * <p>Removes a subnet ARN from the attachment.</p>
   * @public
   */
  RemoveSubnetArns?: string[] | undefined;

  /**
   * <p>Additional options for updating the VPC attachment. </p>
   * @public
   */
  Options?: VpcOptions | undefined;
}

/**
 * @public
 */
export interface UpdateVpcAttachmentResponse {
  /**
   * <p>Describes the updated VPC attachment.</p>
   * @public
   */
  VpcAttachment?: VpcAttachment | undefined;
}
