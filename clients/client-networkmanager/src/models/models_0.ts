// smithy-typescript generated code
import { AutomaticJsonStringConversion as __AutomaticJsonStringConversion } from "@smithy/core/serde";

import type {
  AttachmentErrorCode,
  AttachmentState,
  AttachmentType,
  ChangeAction,
  ChangeSetState,
  ChangeStatus,
  ChangeType,
  ConnectionState,
  ConnectionStatus,
  ConnectionType,
  ConnectPeerAssociationState,
  ConnectPeerErrorCode,
  ConnectPeerState,
  ContextChangeType,
  ContextStoreAssociationState,
  ContextStoreState,
  CoreNetworkPolicyAlias,
  CoreNetworkState,
  CustomerGatewayAssociationState,
  DeviceState,
  DryRunChangeState,
  DryRunState,
  GlobalNetworkState,
  LinkAssociationState,
  LinkState,
  MultipathResilienceMode,
  NatGatewaySupportState,
  NatGatewaySupportValue,
  NatRuleState,
  NetworkScopeAccessMode,
  NetworkScopePrincipalState,
  NetworkScopePrincipalStateReasonCode,
  NetworkScopeState,
  NetworkScopeStateReasonCode,
  PeeringErrorCode,
  PeeringState,
  PeeringType,
  RouteAnalysisCompletionReasonCode,
  RouteAnalysisCompletionResultCode,
  RouteAnalysisStatus,
  RouteState,
  RouteTableType,
  RouteType,
  RoutingPolicyDirection,
  SegmentActionServiceInsertion,
  SendViaMode,
  SiteState,
  SseConnectPartnerLinkStatus,
  SseConnectPeerHealthStatus,
  SseConnectRouteSource,
  SseConnectState,
  SseConnectTransitGatewayAttachmentState,
  SseConnectTransitGatewayAttachmentStateReasonCode,
  SseLicenseModel,
  SseRouteType,
  TransitGatewayConnectPeerAssociationState,
  TransitGatewayRegistrationState,
  TunnelProtocol,
} from "./enums";

/**
 * @public
 */
export interface AcceptAttachmentRequest {
  /**
   * The ID of the attachment.
   *
   * @public
   */
  AttachmentId: string | undefined;
}

/**
 * Describes the error associated with an attachment request.
 *
 * @public
 */
export interface AttachmentError {
  /**
   * The error code for the attachment request.
   *
   * @public
   */
  Code?: AttachmentErrorCode | undefined;

  /**
   * The message associated with the error `code`.
   *
   * @public
   */
  Message?: string | undefined;

  /**
   * The ARN of the requested attachment resource.
   *
   * @public
   */
  ResourceArn?: string | undefined;

  /**
   * The ID of the attachment request.
   *
   * @public
   */
  RequestId?: string | undefined;
}

/**
 * Describes a tag.
 *
 * @public
 */
export interface Tag {
  /**
   * The tag key.
   *
   * Constraints: Maximum length of 128 characters.
   *
   * @public
   */
  Key?: string | undefined;

  /**
   * The tag value.
   *
   * Constraints: Maximum length of 256 characters.
   *
   * @public
   */
  Value?: string | undefined;
}

/**
 * Describes proposed changes to a network function group.
 *
 * @public
 */
export interface ProposedNetworkFunctionGroupChange {
  /**
   * The list of proposed changes to the key-value tags associated with the network function group.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * The proposed new attachment policy rule number for the network function group.
   *
   * @public
   */
  AttachmentPolicyRuleNumber?: number | undefined;

  /**
   * The proposed name change for the network function group name.
   *
   * @public
   */
  NetworkFunctionGroupName?: string | undefined;
}

/**
 * Describes a proposed segment change. In some cases, the segment change must first be evaluated and accepted.
 *
 * @public
 */
export interface ProposedSegmentChange {
  /**
   * The list of key-value tags that changed for the segment.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * The rule number in the policy document that applies to this change.
   *
   * @public
   */
  AttachmentPolicyRuleNumber?: number | undefined;

  /**
   * The name of the segment to change.
   *
   * @public
   */
  SegmentName?: string | undefined;
}

/**
 * Describes a core network attachment.
 *
 * @public
 */
export interface Attachment {
  /**
   * The ID of a core network.
   *
   * @public
   */
  CoreNetworkId?: string | undefined;

  /**
   * The ARN of a core network.
   *
   * @public
   */
  CoreNetworkArn?: string | undefined;

  /**
   * The ID of the attachment.
   *
   * @public
   */
  AttachmentId?: string | undefined;

  /**
   * The ID of the attachment account owner.
   *
   * @public
   */
  OwnerAccountId?: string | undefined;

  /**
   * The type of attachment.
   *
   * @public
   */
  AttachmentType?: AttachmentType | undefined;

  /**
   * The state of the attachment.
   *
   * @public
   */
  State?: AttachmentState | undefined;

  /**
   * The Region where the edge is located. This is returned for all attachment types except a Direct Connect gateway attachment, which
   * instead returns `EdgeLocations`.
   *
   * @public
   */
  EdgeLocation?: string | undefined;

  /**
   * The edge locations that the Direct Connect gateway is associated with. This is returned only for Direct Connect gateway attachments.
   * All other attachment types retrun `EdgeLocation`.
   *
   * @public
   */
  EdgeLocations?: string[] | undefined;

  /**
   * The attachment resource ARN.
   *
   * @public
   */
  ResourceArn?: string | undefined;

  /**
   * The policy rule number associated with the attachment.
   *
   * @public
   */
  AttachmentPolicyRuleNumber?: number | undefined;

  /**
   * The name of the segment attachment.
   *
   * @public
   */
  SegmentName?: string | undefined;

  /**
   * The name of the network function group.
   *
   * @public
   */
  NetworkFunctionGroupName?: string | undefined;

  /**
   * The state of NAT gateway support on the attachment. This is returned only to the core network owner for attachment types that support
   * NAT.
   *
   * @public
   */
  NatGatewaySupport?: NatGatewaySupportState | undefined;

  /**
   * Indicates whether the core network installs system routes for the NAT CIDR blocks of the attachment's NAT rules. This is returned only
   * to the core network owner for attachment types that support NAT.
   *
   * @public
   */
  NatSystemRouteSupport?: boolean | undefined;

  /**
   * The tags associated with the attachment.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * The attachment to move from one segment to another.
   *
   * @public
   */
  ProposedSegmentChange?: ProposedSegmentChange | undefined;

  /**
   * Describes a proposed change to a network function group associated with the attachment.
   *
   * @public
   */
  ProposedNetworkFunctionGroupChange?: ProposedNetworkFunctionGroupChange | undefined;

  /**
   * The timestamp when the attachment was created.
   *
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * The timestamp when the attachment was last updated.
   *
   * @public
   */
  UpdatedAt?: Date | undefined;

  /**
   * Describes the error associated with the attachment request.
   *
   * @public
   */
  LastModificationErrors?: AttachmentError[] | undefined;
}

/**
 * @public
 */
export interface AcceptAttachmentResponse {
  /**
   * The response to the attachment request.
   *
   * @public
   */
  Attachment?: Attachment | undefined;
}

/**
 * Describes a validation exception for a field.
 *
 * @public
 */
export interface ValidationExceptionField {
  /**
   * The name of the field.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * The message for the field.
   *
   * @public
   */
  Message: string | undefined;
}

/**
 * Describes the current status of an account within an Amazon Web Services Organization, including service-linked roles (SLRs).
 *
 * @public
 */
export interface AccountStatus {
  /**
   * The ID of an account within the Amazon Web Services Organization.
   *
   * @public
   */
  AccountId?: string | undefined;

  /**
   * The status of SLR deployment for the account.
   *
   * @public
   */
  SLRDeploymentStatus?: string | undefined;
}

/**
 * @public
 */
export interface AssociateConnectPeerRequest {
  /**
   * The ID of your global network.
   *
   * @public
   */
  GlobalNetworkId: string | undefined;

  /**
   * The ID of the Connect peer.
   *
   * @public
   */
  ConnectPeerId: string | undefined;

  /**
   * The ID of the device.
   *
   * @public
   */
  DeviceId: string | undefined;

  /**
   * The ID of the link.
   *
   * @public
   */
  LinkId?: string | undefined;
}

/**
 * Describes a core network Connect peer association.
 *
 * @public
 */
export interface ConnectPeerAssociation {
  /**
   * The ID of the Connect peer.
   *
   * @public
   */
  ConnectPeerId?: string | undefined;

  /**
   * The ID of the global network.
   *
   * @public
   */
  GlobalNetworkId?: string | undefined;

  /**
   * The ID of the device to connect to.
   *
   * @public
   */
  DeviceId?: string | undefined;

  /**
   * The ID of the link.
   *
   * @public
   */
  LinkId?: string | undefined;

  /**
   * The state of the Connect peer association.
   *
   * @public
   */
  State?: ConnectPeerAssociationState | undefined;
}

/**
 * @public
 */
export interface AssociateConnectPeerResponse {
  /**
   * The response to the Connect peer request.
   *
   * @public
   */
  ConnectPeerAssociation?: ConnectPeerAssociation | undefined;
}

/**
 * @public
 */
export interface AssociateContextStoreRequest {
  /**
   * The ID of the context store.
   *
   * @public
   */
  ContextStoreId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the transit gateway to associate with the context store.
   *
   * @public
   */
  TransitGatewayArn?: string | undefined;
}

/**
 * Describes the association between a context store and a transit gateway.
 *
 * @public
 */
export interface ContextStoreAssociation {
  /**
   * The ID of the context store.
   *
   * @public
   */
  ContextStoreId?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the transit gateway.
   *
   * @public
   */
  TransitGatewayArn?: string | undefined;

  /**
   * The date and time that the association was created.
   *
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * The state of the association. The possible values are the following:
   *
   * - `ASSOCIATING`: The transit gateway is being associated with the context store.
   * - `ASSOCIATED`: The transit gateway is associated with the context store.
   * - `DISASSOCIATING`: The transit gateway is being disassociated from the context store.
   * - `FAILED`: The association failed. To remove it, disassociate the transit gateway.
   *
   * @public
   */
  State?: ContextStoreAssociationState | undefined;
}

/**
 * @public
 */
export interface AssociateContextStoreResponse {
  /**
   * Information about the context store association.
   *
   * @public
   */
  ContextStoreAssociation?: ContextStoreAssociation | undefined;
}

/**
 * @public
 */
export interface AssociateCustomerGatewayRequest {
  /**
   * The Amazon Resource Name (ARN) of the customer gateway.
   *
   * @public
   */
  CustomerGatewayArn: string | undefined;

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
   * The ID of the link.
   *
   * @public
   */
  LinkId?: string | undefined;
}

/**
 * Describes the association between a customer gateway, a device, and a link.
 *
 * @public
 */
export interface CustomerGatewayAssociation {
  /**
   * The Amazon Resource Name (ARN) of the customer gateway.
   *
   * @public
   */
  CustomerGatewayArn?: string | undefined;

  /**
   * The ID of the global network.
   *
   * @public
   */
  GlobalNetworkId?: string | undefined;

  /**
   * The ID of the device.
   *
   * @public
   */
  DeviceId?: string | undefined;

  /**
   * The ID of the link.
   *
   * @public
   */
  LinkId?: string | undefined;

  /**
   * The association state.
   *
   * @public
   */
  State?: CustomerGatewayAssociationState | undefined;
}

/**
 * @public
 */
export interface AssociateCustomerGatewayResponse {
  /**
   * The customer gateway association.
   *
   * @public
   */
  CustomerGatewayAssociation?: CustomerGatewayAssociation | undefined;
}

/**
 * @public
 */
export interface AssociateLinkRequest {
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
   * The ID of the link.
   *
   * @public
   */
  LinkId: string | undefined;
}

/**
 * Describes the association between a device and a link.
 *
 * @public
 */
export interface LinkAssociation {
  /**
   * The ID of the global network.
   *
   * @public
   */
  GlobalNetworkId?: string | undefined;

  /**
   * The device ID for the link association.
   *
   * @public
   */
  DeviceId?: string | undefined;

  /**
   * The ID of the link.
   *
   * @public
   */
  LinkId?: string | undefined;

  /**
   * The state of the association.
   *
   * @public
   */
  LinkAssociationState?: LinkAssociationState | undefined;
}

/**
 * @public
 */
export interface AssociateLinkResponse {
  /**
   * The link association.
   *
   * @public
   */
  LinkAssociation?: LinkAssociation | undefined;
}

/**
 * @public
 */
export interface AssociateNetworkScopePrincipalRequest {
  /**
   * The ID of the network scope to associate the principal with.
   *
   * @public
   */
  NetworkScopeId: string | undefined;

  /**
   * The 12-digit ID of the AWS account to associate with the network scope.
   *
   * @public
   */
  Principal: string | undefined;
}

/**
 * Contains a code and a message that describe why a network scope principal is in its current state, for example why the account isn't
 * covered in a Region of the network scope.
 *
 * @public
 */
export interface NetworkScopePrincipalStateReason {
  /**
   * A stable code that identifies why the resource is in its current state. Branch on this value rather than on `Message`.
   *
   * @public
   */
  Code?: NetworkScopePrincipalStateReasonCode | undefined;

  /**
   * A human-readable description of the reason, including details such as the action that was denied, the account, or the Region. Don't
   * parse this value to determine state.
   *
   * @public
   */
  Message?: string | undefined;
}

/**
 * @public
 */
export interface AssociateNetworkScopePrincipalResponse {
  /**
   * The ID of the network scope.
   *
   * @public
   */
  NetworkScopeId: string | undefined;

  /**
   * The principal.
   *
   * @public
   */
  Principal: string | undefined;

  /**
   * The AWS Regions of the network scope. A principal always has all of the Regions of the network scope. To see whether the account is
   * covered in each Region, call `ListNetworkScopePrincipals`.
   *
   * @public
   */
  PrincipalRegions: string[] | undefined;

  /**
   * The state of the principal, which is `ASSOCIATING` while the association is being applied.
   *
   * @public
   */
  State: NetworkScopePrincipalState | undefined;

  /**
   * The reason for the current state of the principal, if a reason applies.
   *
   * @public
   */
  StateReason?: NetworkScopePrincipalStateReason | undefined;
}

/**
 * @public
 */
export interface AssociateTransitGatewayConnectPeerRequest {
  /**
   * The ID of the global network.
   *
   * @public
   */
  GlobalNetworkId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the Connect peer.
   *
   * @public
   */
  TransitGatewayConnectPeerArn: string | undefined;

  /**
   * The ID of the device.
   *
   * @public
   */
  DeviceId: string | undefined;

  /**
   * The ID of the link.
   *
   * @public
   */
  LinkId?: string | undefined;
}

/**
 * Describes a transit gateway Connect peer association.
 *
 * @public
 */
export interface TransitGatewayConnectPeerAssociation {
  /**
   * The Amazon Resource Name (ARN) of the transit gateway Connect peer.
   *
   * @public
   */
  TransitGatewayConnectPeerArn?: string | undefined;

  /**
   * The ID of the global network.
   *
   * @public
   */
  GlobalNetworkId?: string | undefined;

  /**
   * The ID of the device.
   *
   * @public
   */
  DeviceId?: string | undefined;

  /**
   * The ID of the link.
   *
   * @public
   */
  LinkId?: string | undefined;

  /**
   * The state of the association.
   *
   * @public
   */
  State?: TransitGatewayConnectPeerAssociationState | undefined;
}

/**
 * @public
 */
export interface AssociateTransitGatewayConnectPeerResponse {
  /**
   * The transit gateway Connect peer association.
   *
   * @public
   */
  TransitGatewayConnectPeerAssociation?: TransitGatewayConnectPeerAssociation | undefined;
}

/**
 * Describes a NAT rule of an attachment.
 *
 * @public
 */
export interface NatRule {
  /**
   * The rule number. Rule numbers identify the rules of an attachment and don't set the order in which rules are evaluated.
   *
   * @public
   */
  RuleNumber?: number | undefined;

  /**
   * The source CIDR block that the rule matches for traffic from the attachment.
   *
   * @public
   */
  MatchSourceCidr?: string | undefined;

  /**
   * The CIDR block that matching source addresses are translated to.
   *
   * @public
   */
  NatCidr?: string | undefined;

  /**
   * The state of the NAT rule. The possible values are the following:
   *
   * - `CREATING`: The rule is being created.
   * - `MODIFYING`: The rule is being modified.
   * - `DELETING`: The rule is being deleted.
   * - `ACTIVATING`: NAT gateway support is being enabled, and the rule is being applied.
   * - `ACTIVATED`: NAT gateway support is enabled, and the rule is applied.
   * - `DEACTIVATING`: NAT gateway support is being disabled, and the rule is being removed from use.
   * - `DEACTIVATED`: NAT gateway support is disabled, and the rule isn't applied.
   * - `FAILED`: The attachment failed to be created, and the rule isn't applied.
   * - `PENDING_ATTACHMENT_ACCEPTANCE`: The attachment is pending acceptance. The rule is applied after the attachment is accepted.
   *
   * @public
   */
  State?: NatRuleState | undefined;
}

/**
 * Describes the NAT configuration of a core network attachment.
 *
 * @public
 */
export interface AttachmentNatConfiguration {
  /**
   * The ID of the attachment.
   *
   * @public
   */
  AttachmentId?: string | undefined;

  /**
   * The state of NAT gateway support on the attachment.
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
   * The NAT rules of the attachment.
   *
   * @public
   */
  NatGatewayRules?: NatRule[] | undefined;
}

/**
 * Summary information about routing policy associations for an attachment.
 *
 * @public
 */
export interface AttachmentRoutingPolicyAssociationSummary {
  /**
   * The ID of the attachment associated with the routing policy.
   *
   * @public
   */
  AttachmentId?: string | undefined;

  /**
   * The list of routing policies that are pending association with the attachment.
   *
   * @public
   */
  PendingRoutingPolicies?: string[] | undefined;

  /**
   * The list of routing policies currently associated with the attachment.
   *
   * @public
   */
  AssociatedRoutingPolicies?: string[] | undefined;

  /**
   * The routing policy label associated with the attachment.
   *
   * @public
   */
  RoutingPolicyLabel?: string | undefined;
}

/**
 * Specifies a location in Amazon Web Services.
 *
 * @public
 */
export interface AWSLocation {
  /**
   * The Zone that the device is located in. Specify the ID of an Availability Zone, Local Zone, Wavelength Zone, or an Outpost.
   *
   * @public
   */
  Zone?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the subnet that the device is located in.
   *
   * @public
   */
  SubnetArn?: string | undefined;
}

/**
 * Describes bandwidth information.
 *
 * @public
 */
export interface Bandwidth {
  /**
   * Upload speed in Mbps.
   *
   * @public
   */
  UploadSpeed?: number | undefined;

  /**
   * Download speed in Mbps.
   *
   * @public
   */
  DownloadSpeed?: number | undefined;
}

/**
 * Describes the BGP options.
 *
 * @public
 */
export interface BgpOptions {
  /**
   * The Peer ASN of the BGP.
   *
   * @public
   */
  PeerAsn?: number | undefined;
}

/**
 * Describes a core network Connect attachment options.
 *
 * @public
 */
export interface ConnectAttachmentOptions {
  /**
   * The protocol used for the attachment connection.
   *
   * @public
   */
  Protocol?: TunnelProtocol | undefined;
}

/**
 * Describes a core network Connect attachment.
 *
 * @public
 */
export interface ConnectAttachment {
  /**
   * The attachment details.
   *
   * @public
   */
  Attachment?: Attachment | undefined;

  /**
   * The ID of the transport attachment.
   *
   * @public
   */
  TransportAttachmentId?: string | undefined;

  /**
   * Options for connecting an attachment.
   *
   * @public
   */
  Options?: ConnectAttachmentOptions | undefined;
}

/**
 * Describes a connection.
 *
 * @public
 */
export interface Connection {
  /**
   * The ID of the connection.
   *
   * @public
   */
  ConnectionId?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the connection.
   *
   * @public
   */
  ConnectionArn?: string | undefined;

  /**
   * The ID of the global network.
   *
   * @public
   */
  GlobalNetworkId?: string | undefined;

  /**
   * The ID of the first device in the connection.
   *
   * @public
   */
  DeviceId?: string | undefined;

  /**
   * The ID of the second device in the connection.
   *
   * @public
   */
  ConnectedDeviceId?: string | undefined;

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
   * The description of the connection.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The date and time that the connection was created.
   *
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * The state of the connection.
   *
   * @public
   */
  State?: ConnectionState | undefined;

  /**
   * The tags for the connection.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * Describes connection health.
 *
 * @public
 */
export interface ConnectionHealth {
  /**
   * The connection type.
   *
   * @public
   */
  Type?: ConnectionType | undefined;

  /**
   * The connection status.
   *
   * @public
   */
  Status?: ConnectionStatus | undefined;

  /**
   * The time the status was last updated.
   *
   * @public
   */
  Timestamp?: Date | undefined;
}

/**
 * Describes a core network BGP configuration.
 *
 * @public
 */
export interface ConnectPeerBgpConfiguration {
  /**
   * The ASN of the Coret Network.
   *
   * @public
   */
  CoreNetworkAsn?: number | undefined;

  /**
   * The ASN of the Connect peer.
   *
   * @public
   */
  PeerAsn?: number | undefined;

  /**
   * The address of a core network.
   *
   * @public
   */
  CoreNetworkAddress?: string | undefined;

  /**
   * The address of a core network Connect peer.
   *
   * @public
   */
  PeerAddress?: string | undefined;
}

/**
 * Describes a core network Connect peer configuration.
 *
 * @public
 */
export interface ConnectPeerConfiguration {
  /**
   * The IP address of a core network.
   *
   * @public
   */
  CoreNetworkAddress?: string | undefined;

  /**
   * The IP address of the Connect peer.
   *
   * @public
   */
  PeerAddress?: string | undefined;

  /**
   * The inside IP addresses used for a Connect peer configuration.
   *
   * @public
   */
  InsideCidrBlocks?: string[] | undefined;

  /**
   * The protocol used for a Connect peer configuration.
   *
   * @public
   */
  Protocol?: TunnelProtocol | undefined;

  /**
   * The Connect peer BGP configurations.
   *
   * @public
   */
  BgpConfigurations?: ConnectPeerBgpConfiguration[] | undefined;
}

/**
 * Describes an error associated with a Connect peer request
 *
 * @public
 */
export interface ConnectPeerError {
  /**
   * The error code for the Connect peer request.
   *
   * @public
   */
  Code?: ConnectPeerErrorCode | undefined;

  /**
   * The message associated with the error `code`.
   *
   * @public
   */
  Message?: string | undefined;

  /**
   * The ARN of the requested Connect peer resource.
   *
   * @public
   */
  ResourceArn?: string | undefined;

  /**
   * The ID of the Connect peer request.
   *
   * @public
   */
  RequestId?: string | undefined;
}

/**
 * Describes a core network Connect peer.
 *
 * @public
 */
export interface ConnectPeer {
  /**
   * The ID of a core network.
   *
   * @public
   */
  CoreNetworkId?: string | undefined;

  /**
   * The ID of the attachment to connect.
   *
   * @public
   */
  ConnectAttachmentId?: string | undefined;

  /**
   * The ID of the Connect peer.
   *
   * @public
   */
  ConnectPeerId?: string | undefined;

  /**
   * The Connect peer Regions where edges are located.
   *
   * @public
   */
  EdgeLocation?: string | undefined;

  /**
   * The state of the Connect peer.
   *
   * @public
   */
  State?: ConnectPeerState | undefined;

  /**
   * The timestamp when the Connect peer was created.
   *
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * The configuration of the Connect peer.
   *
   * @public
   */
  Configuration?: ConnectPeerConfiguration | undefined;

  /**
   * The list of key-value tags associated with the Connect peer.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * The subnet ARN for the Connect peer. This only applies only when the protocol is NO_ENCAP.
   *
   * @public
   */
  SubnetArn?: string | undefined;

  /**
   * Describes the error associated with the attachment request.
   *
   * @public
   */
  LastModificationErrors?: ConnectPeerError[] | undefined;
}

/**
 * Summary description of a Connect peer.
 *
 * @public
 */
export interface ConnectPeerSummary {
  /**
   * The ID of a core network.
   *
   * @public
   */
  CoreNetworkId?: string | undefined;

  /**
   * The ID of a Connect peer attachment.
   *
   * @public
   */
  ConnectAttachmentId?: string | undefined;

  /**
   * The ID of a Connect peer.
   *
   * @public
   */
  ConnectPeerId?: string | undefined;

  /**
   * The Region where the edge is located.
   *
   * @public
   */
  EdgeLocation?: string | undefined;

  /**
   * The state of a Connect peer.
   *
   * @public
   */
  ConnectPeerState?: ConnectPeerState | undefined;

  /**
   * The timestamp when a Connect peer was created.
   *
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * The list of key-value tags associated with the Connect peer summary.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * The subnet ARN for the Connect peer summary.
   *
   * @public
   */
  SubnetArn?: string | undefined;
}

/**
 * Describes a context entry in a context store. A context entry describes a resource, such as a security group, subnet, or attachment.
 *
 * @public
 */
export interface ContextEntry {
  /**
   * The ID of the context entry.
   *
   * @public
   */
  ContextId?: string | undefined;

  /**
   * The type of the context entry, for example `SegmentId`, `Subnet`, or `Attachment`.
   *
   * @public
   */
  ContextType?: string | undefined;

  /**
   * The type of the segment, for example `SecurityGroup`. Network Manager returns this value only when the context type is `SegmentId`.
   *
   * @public
   */
  SegmentType?: string | undefined;

  /**
   * The ID of the resource, for example a security group ID, subnet ID, or transit gateway attachment ID.
   *
   * @public
   */
  PublicId?: string | undefined;

  /**
   * The Amazon Web Services Region of the resource.
   *
   * @public
   */
  Region?: string | undefined;

  /**
   * The ID of the Availability Zone of the resource, for example `use1-az2`. Network Manager returns this value only when the context type
   * is `Subnet`.
   *
   * @public
   */
  AvailabilityZone?: string | undefined;

  /**
   * The type of the attachment, for example `VPC`. Network Manager returns this value only when the context type is `Attachment`.
   *
   * @public
   */
  AttachmentType?: string | undefined;
}

/**
 * Describes a context entry that was added to or removed from a context store.
 *
 * @public
 */
export interface ContextChange {
  /**
   * The type of change. The possible values are the following:
   *
   * - `ADDED`: The context entry was added to the context store.
   * - `REMOVED`: The context entry was removed from the context store.
   *
   * @public
   */
  ChangeType?: ContextChangeType | undefined;

  /**
   * The context entry that was added or removed.
   *
   * @public
   */
  Context?: ContextEntry | undefined;
}

/**
 * Describes a context store.
 *
 * @public
 */
export interface ContextStore {
  /**
   * The ID of the global network that the context store belongs to.
   *
   * @public
   */
  GlobalNetworkId?: string | undefined;

  /**
   * The ID of the context store.
   *
   * @public
   */
  ContextStoreId?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the context store.
   *
   * @public
   */
  ContextStoreArn?: string | undefined;

  /**
   * The description of the context store.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The date and time that the context store was created.
   *
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * The state of the context store. The possible values are the following:
   *
   * - `PENDING`: The context store is being created.
   * - `AVAILABLE`: The context store is ready to use.
   * - `UPDATING`: The context store is being updated.
   * - `DELETING`: The context store is being deleted.
   * - `DELETED`: The context store is deleted.
   *
   * @public
   */
  State?: ContextStoreState | undefined;

  /**
   * The tags associated with the context store.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * Describes a core network edge.
 *
 * @public
 */
export interface CoreNetworkEdge {
  /**
   * The Region where a core network edge is located.
   *
   * @public
   */
  EdgeLocation?: string | undefined;

  /**
   * The ASN of a core network edge.
   *
   * @public
   */
  Asn?: number | undefined;

  /**
   * The inside IP addresses used for core network edges.
   *
   * @public
   */
  InsideCidrBlocks?: string[] | undefined;
}

/**
 * Describes the segments associated with the service insertion action.
 *
 * @public
 */
export interface ServiceInsertionSegments {
  /**
   * The list of segments associated with the `send-via` action.
   *
   * @public
   */
  SendVia?: string[] | undefined;

  /**
   * The list of segments associated with the `send-to` action.
   *
   * @public
   */
  SendTo?: string[] | undefined;
}

/**
 * Describes a network function group.
 *
 * @public
 */
export interface CoreNetworkNetworkFunctionGroup {
  /**
   * The name of the network function group.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * The core network edge locations.
   *
   * @public
   */
  EdgeLocations?: string[] | undefined;

  /**
   * The segments associated with the network function group.
   *
   * @public
   */
  Segments?: ServiceInsertionSegments | undefined;
}

/**
 * Describes a core network segment, which are dedicated routes. Only attachments within this segment can communicate with each other.
 *
 * @public
 */
export interface CoreNetworkSegment {
  /**
   * The name of a core network segment.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * The Regions where the edges are located.
   *
   * @public
   */
  EdgeLocations?: string[] | undefined;

  /**
   * The shared segments of a core network.
   *
   * @public
   */
  SharedSegments?: string[] | undefined;
}

/**
 * Describes a core network.
 *
 * @public
 */
export interface CoreNetwork {
  /**
   * The ID of the global network that your core network is a part of.
   *
   * @public
   */
  GlobalNetworkId?: string | undefined;

  /**
   * The ID of a core network.
   *
   * @public
   */
  CoreNetworkId?: string | undefined;

  /**
   * The ARN of a core network.
   *
   * @public
   */
  CoreNetworkArn?: string | undefined;

  /**
   * The description of a core network.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The timestamp when a core network was created.
   *
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * The current state of a core network.
   *
   * @public
   */
  State?: CoreNetworkState | undefined;

  /**
   * The segments within a core network.
   *
   * @public
   */
  Segments?: CoreNetworkSegment[] | undefined;

  /**
   * The network function groups associated with a core network.
   *
   * @public
   */
  NetworkFunctionGroups?: CoreNetworkNetworkFunctionGroup[] | undefined;

  /**
   * The edges within a core network.
   *
   * @public
   */
  Edges?: CoreNetworkEdge[] | undefined;

  /**
   * The list of key-value tags associated with a core network.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * Information about a change in multipath resilience.
 *
 * @public
 */
export interface MultipathResilienceChangeValues {
  /**
   * The mode (best-effort/disabled) of multipath resilience.
   *
   * @public
   */
  Mode?: MultipathResilienceMode | undefined;

  /**
   * A set of two edge locations.
   *
   * @public
   */
  EdgeSets?: string[][] | undefined;
}

/**
 * Information about a routing policy association.
 *
 * @public
 */
export interface RoutingPolicyAssociationDetail {
  /**
   * The names of the routing policies in the association.
   *
   * @public
   */
  RoutingPolicyNames?: string[] | undefined;

  /**
   * The names of the segments that are shared with each other in the association.
   *
   * @public
   */
  SharedSegments?: string[] | undefined;
}

/**
 * Describes a network function group for service insertion.
 *
 * @public
 */
export interface NetworkFunctionGroup {
  /**
   * The name of the network function group.
   *
   * @public
   */
  Name?: string | undefined;
}

/**
 * Describes the edge that's used for the override.
 *
 * @public
 */
export interface EdgeOverride {
  /**
   * The list of edge locations.
   *
   * @public
   */
  EdgeSets?: string[][] | undefined;

  /**
   * The edge that should be used when overriding the current edge order.
   *
   * @public
   */
  UseEdge?: string | undefined;
}

/**
 * The list of network function groups and edge overrides for the service insertion action. Used for both the `send-to` and `send-via`
 * actions.
 *
 * @public
 */
export interface Via {
  /**
   * The list of network function groups associated with the service insertion action.
   *
   * @public
   */
  NetworkFunctionGroups?: NetworkFunctionGroup[] | undefined;

  /**
   * Describes any edge overrides. An edge override is a specific edge to be used for traffic.
   *
   * @public
   */
  WithEdgeOverrides?: EdgeOverride[] | undefined;
}

/**
 * Displays a list of the destination segments. Used only when the service insertion action is `send-to`.
 *
 * @public
 */
export interface WhenSentTo {
  /**
   * The list of destination segments when the service insertion action is `send-to`.
   *
   * @public
   */
  WhenSentToSegmentsList?: string[] | undefined;
}

/**
 * Describes the action that the service insertion will take for any segments associated with it.
 *
 * @public
 */
export interface ServiceInsertionAction {
  /**
   * The action the service insertion takes for traffic. `send-via` sends east-west traffic between attachments. `send-to` sends north-south
   * traffic to the security appliance, and then from that to either the Internet or to an on-premesis location.
   *
   * @public
   */
  Action?: SegmentActionServiceInsertion | undefined;

  /**
   * Describes the mode packets take for the `send-via` action. This is not used when the action is `send-to`. `dual-hop` packets traverse
   * attachments in both the source to the destination core network edges. This mode requires that an inspection attachment must be present
   * in all Regions of the service insertion-enabled segments. For `single-hop`, packets traverse a single intermediate inserted attachment.
   * You can use `EdgeOverride` to specify a specific edge to use.
   *
   * @public
   */
  Mode?: SendViaMode | undefined;

  /**
   * The list of destination segments if the service insertion action is `send-via`.
   *
   * @public
   */
  WhenSentTo?: WhenSentTo | undefined;

  /**
   * The list of network function groups and any edge overrides for the chosen service insertion action. Used for both `send-to` or
   * `send-via`.
   *
   * @public
   */
  Via?: Via | undefined;
}

/**
 * Describes a core network change.
 *
 * @public
 */
export interface CoreNetworkChangeValues {
  /**
   * The names of the segments in a core network.
   *
   * @public
   */
  SegmentName?: string | undefined;

  /**
   * The network function group name if the change event is associated with a network function group.
   *
   * @public
   */
  NetworkFunctionGroupName?: string | undefined;

  /**
   * The Regions where edges are located in a core network.
   *
   * @public
   */
  EdgeLocations?: string[] | undefined;

  /**
   * The ASN of a core network.
   *
   * @public
   */
  Asn?: number | undefined;

  /**
   * The IP addresses used for a core network.
   *
   * @public
   */
  Cidr?: string | undefined;

  /**
   * The ID of the destination.
   *
   * @public
   */
  DestinationIdentifier?: string | undefined;

  /**
   * The inside IP addresses used for core network change values.
   *
   * @public
   */
  InsideCidrBlocks?: string[] | undefined;

  /**
   * The shared segments for a core network change value.
   *
   * @public
   */
  SharedSegments?: string[] | undefined;

  /**
   * Describes the service insertion action.
   *
   * @public
   */
  ServiceInsertionActions?: ServiceInsertionAction[] | undefined;

  /**
   * Indicates whether Equal Cost Multipath (ECMP) is enabled for the core network.
   *
   * @public
   */
  VpnEcmpSupport?: boolean | undefined;

  /**
   * Indicates whether public DNS support is supported. The default is `true`.
   *
   * @public
   */
  DnsSupport?: boolean | undefined;

  /**
   * Indicates whether security group referencing is enabled for the core network.
   *
   * @public
   */
  SecurityGroupReferencingSupport?: boolean | undefined;

  /**
   * The routing policy direction (inbound/outbound) in the core network change values.
   *
   * @public
   */
  RoutingPolicyDirection?: RoutingPolicyDirection | undefined;

  /**
   * The routing policy configuration in the core network change values.
   *
   * @public
   */
  RoutingPolicy?: string | undefined;

  /**
   * The edge locations of peers in the core network change values.
   *
   * @public
   */
  PeerEdgeLocations?: string[] | undefined;

  /**
   * The attachment identifier in the core network change values.
   *
   * @public
   */
  AttachmentId?: string | undefined;

  /**
   * The names of the routing policies and other association details in the core network change values.
   *
   * @public
   */
  RoutingPolicyAssociationDetails?: RoutingPolicyAssociationDetail[] | undefined;

  /**
   * The change in multipath resilience configuration in the core network change values.
   *
   * @public
   */
  MultipathResilience?: MultipathResilienceChangeValues | undefined;
}

/**
 * Details describing a core network change.
 *
 * @public
 */
export interface CoreNetworkChange {
  /**
   * The type of change.
   *
   * @public
   */
  Type?: ChangeType | undefined;

  /**
   * The action to take for a core network.
   *
   * @public
   */
  Action?: ChangeAction | undefined;

  /**
   * The resource identifier.
   *
   * @public
   */
  Identifier?: string | undefined;

  /**
   * The previous values for a core network.
   *
   * @public
   */
  PreviousValues?: CoreNetworkChangeValues | undefined;

  /**
   * The new value for a core network
   *
   * @public
   */
  NewValues?: CoreNetworkChangeValues | undefined;

  /**
   * Uniquely identifies the path for a change within the changeset. For example, the `IdentifierPath` for a core network segment change
   * might be `"CORE_NETWORK_SEGMENT/us-east-1/devsegment"`.
   *
   * @public
   */
  IdentifierPath?: string | undefined;
}

/**
 * Describes a core network change event.
 *
 * @public
 */
export interface CoreNetworkChangeEventValues {
  /**
   * The edge location for the core network change event.
   *
   * @public
   */
  EdgeLocation?: string | undefined;

  /**
   * The edge location of the peer in a core network change event.
   *
   * @public
   */
  PeerEdgeLocation?: string | undefined;

  /**
   * The routing policy direction (inbound/outbound) in a core network change event.
   *
   * @public
   */
  RoutingPolicyDirection?: RoutingPolicyDirection | undefined;

  /**
   * The segment name if the change event is associated with a segment.
   *
   * @public
   */
  SegmentName?: string | undefined;

  /**
   * The changed network function group name.
   *
   * @public
   */
  NetworkFunctionGroupName?: string | undefined;

  /**
   * The ID of the attachment if the change event is associated with an attachment.
   *
   * @public
   */
  AttachmentId?: string | undefined;

  /**
   * For a `STATIC_ROUTE` event, this is the IP address.
   *
   * @public
   */
  Cidr?: string | undefined;

  /**
   * The names of the routing policies and other association details in a core network change event.
   *
   * @public
   */
  RoutingPolicyAssociationDetails?: RoutingPolicyAssociationDetail[] | undefined;
}

/**
 * Describes a core network change event. This can be a change to a segment, attachment, route, etc.
 *
 * @public
 */
export interface CoreNetworkChangeEvent {
  /**
   * Describes the type of change event.
   *
   * @public
   */
  Type?: ChangeType | undefined;

  /**
   * The action taken for the change event.
   *
   * @public
   */
  Action?: ChangeAction | undefined;

  /**
   * Uniquely identifies the path for a change within the changeset. For example, the `IdentifierPath` for a core network segment change
   * might be `"CORE_NETWORK_SEGMENT/us-east-1/devsegment"`.
   *
   * @public
   */
  IdentifierPath?: string | undefined;

  /**
   * The timestamp for an event change in status.
   *
   * @public
   */
  EventTime?: Date | undefined;

  /**
   * The status of the core network change event.
   *
   * @public
   */
  Status?: ChangeStatus | undefined;

  /**
   * Details of the change event.
   *
   * @public
   */
  Values?: CoreNetworkChangeEventValues | undefined;
}

/**
 * Describes a core network
 *
 * @public
 */
export interface CoreNetworkNetworkFunctionGroupIdentifier {
  /**
   * The ID of the core network.
   *
   * @public
   */
  CoreNetworkId?: string | undefined;

  /**
   * The network function group name.
   *
   * @public
   */
  NetworkFunctionGroupName?: string | undefined;

  /**
   * The location for the core network edge.
   *
   * @public
   */
  EdgeLocation?: string | undefined;
}

/**
 * Provides details about an error in a core network policy.
 *
 * @public
 */
export interface CoreNetworkPolicyError {
  /**
   * The error code associated with a core network policy error.
   *
   * @public
   */
  ErrorCode: string | undefined;

  /**
   * The message associated with a core network policy error code.
   *
   * @public
   */
  Message: string | undefined;

  /**
   * The JSON path where the error was discovered in the policy document.
   *
   * @public
   */
  Path?: string | undefined;
}

/**
 * Describes a core network policy. You can have only one LIVE Core Policy.
 *
 * @public
 */
export interface CoreNetworkPolicy {
  /**
   * The ID of a core network.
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
   * Whether a core network policy is the current LIVE policy or the most recently submitted policy.
   *
   * @public
   */
  Alias?: CoreNetworkPolicyAlias | undefined;

  /**
   * The description of a core network policy.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The timestamp when a core network policy was created.
   *
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * The state of a core network policy.
   *
   * @public
   */
  ChangeSetState?: ChangeSetState | undefined;

  /**
   * Describes any errors in a core network policy.
   *
   * @public
   */
  PolicyErrors?: CoreNetworkPolicyError[] | undefined;

  /**
   * Describes a core network policy.
   *
   * @public
   */
  PolicyDocument?: __AutomaticJsonStringConversion | string | undefined;

  /**
   * The state of the dry run for the policy version.
   *
   * Possible values:
   *
   * `PENDING` - The dry run is in progress.
   *
   * `AVAILABLE` - The dry run results are ready.
   *
   * `STALE` - The dry run no longer reflects the current state of the core network. To get current results, start a new dry run.
   *
   * `FAILED` - The dry run failed. For the reason, see `DryRunFailureReason`.
   *
   * @public
   */
  DryRunState?: DryRunState | undefined;

  /**
   * The timestamp when the dry run state of the policy version was last updated.
   *
   * @public
   */
  DryRunUpdatedAt?: Date | undefined;

  /**
   * The reason that the dry run failed. The service returns this value only when `DryRunState` is `FAILED`.
   *
   * @public
   */
  DryRunFailureReason?: string | undefined;
}

/**
 * Describes a core network policy version.
 *
 * @public
 */
export interface CoreNetworkPolicyVersion {
  /**
   * The ID of a core network.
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
   * Whether a core network policy is the current policy or the most recently submitted policy.
   *
   * @public
   */
  Alias?: CoreNetworkPolicyAlias | undefined;

  /**
   * The description of a core network policy version.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The timestamp when a core network policy version was created.
   *
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * The status of the policy version change set.
   *
   * @public
   */
  ChangeSetState?: ChangeSetState | undefined;
}

/**
 * Information about the next hop for a route in the core network.
 *
 * @public
 */
export interface RoutingInformationNextHop {
  /**
   * The IP address of the next hop.
   *
   * @public
   */
  IpAddress?: string | undefined;

  /**
   * The ID of the core network attachment for the next hop.
   *
   * @public
   */
  CoreNetworkAttachmentId?: string | undefined;

  /**
   * The ID of the resource for the next hop.
   *
   * @public
   */
  ResourceId?: string | undefined;

  /**
   * The type of resource for the next hop.
   *
   * @public
   */
  ResourceType?: string | undefined;

  /**
   * The name of the segment for the next hop.
   *
   * @public
   */
  SegmentName?: string | undefined;

  /**
   * The edge location for the next hop.
   *
   * @public
   */
  EdgeLocation?: string | undefined;
}

/**
 * Routing information for a core network, including route details and BGP attributes.
 *
 * @public
 */
export interface CoreNetworkRoutingInformation {
  /**
   * The IP prefix for the route.
   *
   * @public
   */
  Prefix?: string | undefined;

  /**
   * The next hop information for the route.
   *
   * @public
   */
  NextHop?: RoutingInformationNextHop | undefined;

  /**
   * The BGP local preference value for the route.
   *
   * @public
   */
  LocalPreference?: string | undefined;

  /**
   * The BGP Multi-Exit Discriminator (MED) value for the route.
   *
   * @public
   */
  Med?: string | undefined;

  /**
   * The BGP AS path for the route.
   *
   * @public
   */
  AsPath?: string[] | undefined;

  /**
   * The BGP community values for the route.
   *
   * @public
   */
  Communities?: string[] | undefined;
}

/**
 * Returns details about a core network edge.
 *
 * @public
 */
export interface CoreNetworkSegmentEdgeIdentifier {
  /**
   * The ID of a core network.
   *
   * @public
   */
  CoreNetworkId?: string | undefined;

  /**
   * The name of the segment edge.
   *
   * @public
   */
  SegmentName?: string | undefined;

  /**
   * The Region where the segment edge is located.
   *
   * @public
   */
  EdgeLocation?: string | undefined;
}

/**
 * Returns summary information about a core network.
 *
 * @public
 */
export interface CoreNetworkSummary {
  /**
   * The ID of a core network.
   *
   * @public
   */
  CoreNetworkId?: string | undefined;

  /**
   * a core network ARN.
   *
   * @public
   */
  CoreNetworkArn?: string | undefined;

  /**
   * The global network ID.
   *
   * @public
   */
  GlobalNetworkId?: string | undefined;

  /**
   * The ID of the account owner.
   *
   * @public
   */
  OwnerAccountId?: string | undefined;

  /**
   * The state of a core network.
   *
   * @public
   */
  State?: CoreNetworkState | undefined;

  /**
   * The description of a core network.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The key-value tags associated with a core network summary.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * Describes a NAT rule to configure on an attachment. Source addresses in the source CIDR block of traffic from the attachment are
 * translated to the same host addresses in the NAT CIDR block. Traffic to an address in the NAT CIDR block is translated back to the
 * matching address in the source CIDR block.
 *
 * @public
 */
export interface NatRuleRequest {
  /**
   * The rule number, from 1 to 32766. Each rule number must be unique for the attachment.
   *
   * @public
   */
  RuleNumber: number | undefined;

  /**
   * The IPv4 CIDR block to match against the source address of traffic from the attachment. The CIDR block can't overlap with the multicast
   * range (224.0.0.0/4).
   *
   * @public
   */
  MatchSourceCidr: string | undefined;

  /**
   * The IPv4 CIDR block to translate matching source addresses to. The prefix length must be the same as the prefix length of
   * `MatchSourceCidr`. The CIDR block must be within a private (RFC 1918) or shared address space (RFC 6598) range. The CIDR blocks of the
   * NAT rules of an attachment can't overlap with each other.
   *
   * @public
   */
  NatCidr: string | undefined;
}

/**
 * @public
 */
export interface CreateConnectAttachmentRequest {
  /**
   * The ID of a core network where you want to create the attachment.
   *
   * @public
   */
  CoreNetworkId: string | undefined;

  /**
   * The Region where the edge is located.
   *
   * @public
   */
  EdgeLocation: string | undefined;

  /**
   * The ID of the attachment between the two connections.
   *
   * @public
   */
  TransportAttachmentId: string | undefined;

  /**
   * The routing policy label to apply to the Connect attachment for traffic routing decisions.
   *
   * @public
   */
  RoutingPolicyLabel?: string | undefined;

  /**
   * Specifies whether to enable NAT gateway support on the Connect attachment. NAT is supported only on Connect attachments that use the
   * GRE tunnel protocol. Tunnel-less Connect attachments aren't supported. To enable NAT gateway support, you must also specify at least
   * one NAT rule. If you don't specify a value, NAT gateway support is disabled. Only the core network owner can configure NAT on an
   * attachment.
   *
   * @public
   */
  NatGatewaySupport?: NatGatewaySupportValue | undefined;

  /**
   * The NAT rules for the Connect attachment, up to 50 rules.
   *
   * @public
   */
  NatGatewayRules?: NatRuleRequest[] | undefined;

  /**
   * Options for creating an attachment.
   *
   * @public
   */
  Options: ConnectAttachmentOptions | undefined;

  /**
   * The list of key-value tags associated with the request.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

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
export interface CreateConnectAttachmentResponse {
  /**
   * The response to a Connect attachment request.
   *
   * @public
   */
  ConnectAttachment?: ConnectAttachment | undefined;
}

/**
 * @public
 */
export interface CreateConnectionRequest {
  /**
   * The ID of the global network.
   *
   * @public
   */
  GlobalNetworkId: string | undefined;

  /**
   * The ID of the first device in the connection.
   *
   * @public
   */
  DeviceId: string | undefined;

  /**
   * The ID of the second device in the connection.
   *
   * @public
   */
  ConnectedDeviceId: string | undefined;

  /**
   * The ID of the link for the first device.
   *
   * @public
   */
  LinkId?: string | undefined;

  /**
   * The ID of the link for the second device.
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

  /**
   * The tags to apply to the resource during creation.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateConnectionResponse {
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
export interface CreateConnectPeerRequest {
  /**
   * The ID of the connection attachment.
   *
   * @public
   */
  ConnectAttachmentId: string | undefined;

  /**
   * A Connect peer core network address. This only applies only when the protocol is `GRE`.
   *
   * @public
   */
  CoreNetworkAddress?: string | undefined;

  /**
   * The Connect peer address.
   *
   * @public
   */
  PeerAddress: string | undefined;

  /**
   * The Connect peer BGP options. This only applies only when the protocol is `GRE`.
   *
   * @public
   */
  BgpOptions?: BgpOptions | undefined;

  /**
   * The inside IP addresses used for BGP peering.
   *
   * @public
   */
  InsideCidrBlocks?: string[] | undefined;

  /**
   * The tags associated with the peer request.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * The client token associated with the request.
   *
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * The subnet ARN for the Connect peer. This only applies only when the protocol is NO_ENCAP.
   *
   * @public
   */
  SubnetArn?: string | undefined;
}

/**
 * @public
 */
export interface CreateConnectPeerResponse {
  /**
   * The response to the request.
   *
   * @public
   */
  ConnectPeer?: ConnectPeer | undefined;
}

/**
 * @public
 */
export interface CreateContextStoreRequest {
  /**
   * The ID of the global network to create the context store in.
   *
   * @public
   */
  GlobalNetworkId: string | undefined;

  /**
   * A description of the context store.
   *
   * Constraints: Maximum length of 256 characters. Only printable ASCII characters are allowed.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The tags to apply to the context store during creation.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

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
export interface CreateContextStoreResponse {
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
export interface CreateCoreNetworkRequest {
  /**
   * The ID of the global network that a core network will be a part of.
   *
   * @public
   */
  GlobalNetworkId: string | undefined;

  /**
   * The description of a core network.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * Key-value tags associated with a core network request.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * The policy document for creating a core network.
   *
   * @public
   */
  PolicyDocument?: string | undefined;

  /**
   * The client token associated with a core network request.
   *
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface CreateCoreNetworkResponse {
  /**
   * Returns details about a core network.
   *
   * @public
   */
  CoreNetwork?: CoreNetwork | undefined;
}

/**
 * @public
 */
export interface CreateCoreNetworkPrefixListAssociationRequest {
  /**
   * The ID of the core network to associate with the prefix list.
   *
   * @public
   */
  CoreNetworkId: string | undefined;

  /**
   * The ARN of the prefix list to associate with the core network.
   *
   * @public
   */
  PrefixListArn: string | undefined;

  /**
   * An optional alias for the prefix list association.
   *
   * @public
   */
  PrefixListAlias: string | undefined;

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
export interface CreateCoreNetworkPrefixListAssociationResponse {
  /**
   * The ID of the core network associated with the prefix list.
   *
   * @public
   */
  CoreNetworkId?: string | undefined;

  /**
   * The ARN of the prefix list that was associated with the core network.
   *
   * @public
   */
  PrefixListArn?: string | undefined;

  /**
   * The alias of the prefix list association, if provided.
   *
   * @public
   */
  PrefixListAlias?: string | undefined;
}

/**
 * Describes a location.
 *
 * @public
 */
export interface Location {
  /**
   * The physical address.
   *
   * @public
   */
  Address?: string | undefined;

  /**
   * The latitude.
   *
   * @public
   */
  Latitude?: string | undefined;

  /**
   * The longitude.
   *
   * @public
   */
  Longitude?: string | undefined;
}

/**
 * @public
 */
export interface CreateDeviceRequest {
  /**
   * The ID of the global network.
   *
   * @public
   */
  GlobalNetworkId: string | undefined;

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
   * The location of the device.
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

  /**
   * The tags to apply to the resource during creation.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * Describes a device.
 *
 * @public
 */
export interface Device {
  /**
   * The ID of the device.
   *
   * @public
   */
  DeviceId?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the device.
   *
   * @public
   */
  DeviceArn?: string | undefined;

  /**
   * The ID of the global network.
   *
   * @public
   */
  GlobalNetworkId?: string | undefined;

  /**
   * The Amazon Web Services location of the device.
   *
   * @public
   */
  AWSLocation?: AWSLocation | undefined;

  /**
   * The description of the device.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The device type.
   *
   * @public
   */
  Type?: string | undefined;

  /**
   * The device vendor.
   *
   * @public
   */
  Vendor?: string | undefined;

  /**
   * The device model.
   *
   * @public
   */
  Model?: string | undefined;

  /**
   * The device serial number.
   *
   * @public
   */
  SerialNumber?: string | undefined;

  /**
   * The site location.
   *
   * @public
   */
  Location?: Location | undefined;

  /**
   * The site ID.
   *
   * @public
   */
  SiteId?: string | undefined;

  /**
   * The date and time that the site was created.
   *
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * The device state.
   *
   * @public
   */
  State?: DeviceState | undefined;

  /**
   * The tags for the device.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateDeviceResponse {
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
export interface CreateDirectConnectGatewayAttachmentRequest {
  /**
   * The ID of the Cloud WAN core network that the Direct Connect gateway attachment should be attached to.
   *
   * @public
   */
  CoreNetworkId: string | undefined;

  /**
   * The ARN of the Direct Connect gateway attachment.
   *
   * @public
   */
  DirectConnectGatewayArn: string | undefined;

  /**
   * The routing policy label to apply to the Direct Connect Gateway attachment for traffic routing decisions.
   *
   * @public
   */
  RoutingPolicyLabel?: string | undefined;

  /**
   * One or more core network edge locations that the Direct Connect gateway attachment is associated with.
   *
   * @public
   */
  EdgeLocations: string[] | undefined;

  /**
   * Specifies whether to enable NAT gateway support on the Direct Connect gateway attachment. To enable NAT gateway support, you must also
   * specify at least one NAT rule. If you don't specify a value, NAT gateway support is disabled. Only the core network owner can configure
   * NAT on an attachment.
   *
   * @public
   */
  NatGatewaySupport?: NatGatewaySupportValue | undefined;

  /**
   * Specifies whether the core network installs system routes for the NAT CIDR blocks of the attachment's NAT rules. System routes have a
   * route type of `SYSTEM`. NAT is applied to traffic whether or not this option is enabled. The default is `true`.
   *
   * @public
   */
  NatSystemRouteSupport?: boolean | undefined;

  /**
   * The NAT rules for the Direct Connect gateway attachment, up to 50 rules.
   *
   * @public
   */
  NatGatewayRules?: NatRuleRequest[] | undefined;

  /**
   * The key value tags to apply to the Direct Connect gateway attachment during creation.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * client token
   *
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * Describes a Direct Connect gateway attachment.
 *
 * @public
 */
export interface DirectConnectGatewayAttachment {
  /**
   * Describes a core network attachment.
   *
   * @public
   */
  Attachment?: Attachment | undefined;

  /**
   * The Direct Connect gateway attachment ARN.
   *
   * @public
   */
  DirectConnectGatewayArn?: string | undefined;
}

/**
 * @public
 */
export interface CreateDirectConnectGatewayAttachmentResponse {
  /**
   * Describes the details of a `CreateDirectConnectGatewayAttachment` request.
   *
   * @public
   */
  DirectConnectGatewayAttachment?: DirectConnectGatewayAttachment | undefined;
}

/**
 * @public
 */
export interface CreateGlobalNetworkRequest {
  /**
   * A description of the global network.
   *
   * Constraints: Maximum length of 256 characters.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The tags to apply to the resource during creation.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * Describes a global network. This is a single private network acting as a high-level container for your network objects, including an
 * Amazon Web Services-managed Core Network.
 *
 * @public
 */
export interface GlobalNetwork {
  /**
   * The ID of the global network.
   *
   * @public
   */
  GlobalNetworkId?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the global network.
   *
   * @public
   */
  GlobalNetworkArn?: string | undefined;

  /**
   * The description of the global network.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The date and time that the global network was created.
   *
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * The state of the global network.
   *
   * @public
   */
  State?: GlobalNetworkState | undefined;

  /**
   * The tags for the global network.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateGlobalNetworkResponse {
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
export interface CreateLinkRequest {
  /**
   * The ID of the global network.
   *
   * @public
   */
  GlobalNetworkId: string | undefined;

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
   * Constraints: Maximum length of 128 characters. Cannot include the following characters: | \ ^
   *
   * @public
   */
  Type?: string | undefined;

  /**
   * The upload speed and download speed in Mbps.
   *
   * @public
   */
  Bandwidth: Bandwidth | undefined;

  /**
   * The provider of the link.
   *
   * Constraints: Maximum length of 128 characters. Cannot include the following characters: | \ ^
   *
   * @public
   */
  Provider?: string | undefined;

  /**
   * The ID of the site.
   *
   * @public
   */
  SiteId: string | undefined;

  /**
   * The tags to apply to the resource during creation.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * Describes a link.
 *
 * @public
 */
export interface Link {
  /**
   * The ID of the link.
   *
   * @public
   */
  LinkId?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the link.
   *
   * @public
   */
  LinkArn?: string | undefined;

  /**
   * The ID of the global network.
   *
   * @public
   */
  GlobalNetworkId?: string | undefined;

  /**
   * The ID of the site.
   *
   * @public
   */
  SiteId?: string | undefined;

  /**
   * The description of the link.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The type of the link.
   *
   * @public
   */
  Type?: string | undefined;

  /**
   * The bandwidth for the link.
   *
   * @public
   */
  Bandwidth?: Bandwidth | undefined;

  /**
   * The provider of the link.
   *
   * @public
   */
  Provider?: string | undefined;

  /**
   * The date and time that the link was created.
   *
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * The state of the link.
   *
   * @public
   */
  State?: LinkState | undefined;

  /**
   * The tags for the link.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateLinkResponse {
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
export interface CreateNetworkScopeRequest {
  /**
   * The name of the network scope. The name can be up to 128 characters long and can contain letters, numbers, and spaces, as well as the
   * following characters: . _ : / + = @ -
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
   * The AWS Regions that the network scope covers. Each Region must be one where AWS Ops Agent for networking is available and can appear
   * only once.
   *
   * @public
   */
  NetworkScopeRegions: string[] | undefined;

  /**
   * The tags to apply to the resource during creation.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If you retry within 8 hours with the
   * same client token and the same parameters, the operation returns the network scope that the first request created. If that network
   * scope no longer exists, the operation returns `ConflictException`, and you need a new client token. If you reuse a client token with
   * different parameters, the operation returns `ValidationException`. If you don't specify a client token, the AWS SDK generates one.
   *
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * Contains a code and a message that describe why a network scope is in its current state.
 *
 * @public
 */
export interface NetworkScopeStateReason {
  /**
   * A stable code that identifies why the resource is in its current state. Branch on this value rather than on `Message`.
   *
   * @public
   */
  Code?: NetworkScopeStateReasonCode | undefined;

  /**
   * A human-readable description of the reason, including details such as the action that was denied, the account, or the Region. Don't
   * parse this value to determine state.
   *
   * @public
   */
  Message?: string | undefined;
}

/**
 * Describes a network scope.
 *
 * @public
 */
export interface NetworkScope {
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
   * The AWS Regions that the network scope covers.
   *
   * @public
   */
  NetworkScopeRegions: string[] | undefined;

  /**
   * The state of the network scope. The possible values are the following:
   *
   * - `PENDING`: The network scope is being created.
   * - `AVAILABLE`: The network scope is ready to use.
   * - `UPDATING`: A change to the Regions of the network scope is being applied.
   * - `DELETING`: The network scope is being deleted.
   * - `DELETED`: The network scope is deleted. `GetNetworkScope` and `ListNetworkScopes` return it for 2 hours.
   * - `FAILED`: A prerequisite that you must complete blocked the creation or the deletion of the network scope. The network scope isn't in
   *   use, `StateReason` describes what to complete, and deleting the network scope is the only way to leave this state. A change that's
   *   blocked by a prerequisite that you must complete leaves the network scope `AVAILABLE` with a `StateReason`. If a change fails for
   *   another reason, the network scope stays `UPDATING` while the change is retried.
   *
   * @public
   */
  State: NetworkScopeState | undefined;

  /**
   * The reason for the current state of the network scope. A `FAILED` network scope always has a reason. An `AVAILABLE` network scope has a
   * reason when there's a prerequisite that you must complete. For an `AVAILABLE` network scope, the reason clears after you resolve the
   * cause and the network scope is next checked. A `FAILED` network scope keeps its reason until you delete it.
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
export interface CreateNetworkScopeResponse {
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
export interface CreateSiteRequest {
  /**
   * The ID of the global network.
   *
   * @public
   */
  GlobalNetworkId: string | undefined;

  /**
   * A description of your site.
   *
   * Constraints: Maximum length of 256 characters.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The site location. This information is used for visualization in the Network Manager console. If you specify the address, the latitude
   * and longitude are automatically calculated.
   *
   * - `Address`: The physical address of the site.
   * - `Latitude`: The latitude of the site.
   * - `Longitude`: The longitude of the site.
   *
   * @public
   */
  Location?: Location | undefined;

  /**
   * The tags to apply to the resource during creation.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * Describes a site.
 *
 * @public
 */
export interface Site {
  /**
   * The ID of the site.
   *
   * @public
   */
  SiteId?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the site.
   *
   * @public
   */
  SiteArn?: string | undefined;

  /**
   * The ID of the global network.
   *
   * @public
   */
  GlobalNetworkId?: string | undefined;

  /**
   * The description of the site.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The location of the site.
   *
   * @public
   */
  Location?: Location | undefined;

  /**
   * The date and time that the site was created.
   *
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * The state of the site.
   *
   * @public
   */
  State?: SiteState | undefined;

  /**
   * The tags for the site.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateSiteResponse {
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
export interface CreateSiteToSiteVpnAttachmentRequest {
  /**
   * The ID of a core network where you're creating a site-to-site VPN attachment.
   *
   * @public
   */
  CoreNetworkId: string | undefined;

  /**
   * The ARN identifying the VPN attachment.
   *
   * @public
   */
  VpnConnectionArn: string | undefined;

  /**
   * The routing policy label to apply to the Site-to-Site VPN attachment for traffic routing decisions.
   *
   * @public
   */
  RoutingPolicyLabel?: string | undefined;

  /**
   * Specifies whether to enable NAT gateway support on the Site-to-Site VPN attachment. To enable NAT gateway support, you must also
   * specify at least one NAT rule. If you don't specify a value, NAT gateway support is disabled. Only the core network owner can configure
   * NAT on an attachment.
   *
   * @public
   */
  NatGatewaySupport?: NatGatewaySupportValue | undefined;

  /**
   * Specifies whether the core network installs system routes for the NAT CIDR blocks of the attachment's NAT rules. System routes have a
   * route type of `SYSTEM`. NAT is applied to traffic whether or not this option is enabled. The default is `true` for VPN connections that
   * use BGP and `false` for VPN connections that use static routing. If the VPN connection uses static routing, you must specify `false` or
   * omit this parameter.
   *
   * @public
   */
  NatSystemRouteSupport?: boolean | undefined;

  /**
   * The NAT rules for the Site-to-Site VPN attachment, up to 50 rules.
   *
   * @public
   */
  NatGatewayRules?: NatRuleRequest[] | undefined;

  /**
   * The tags associated with the request.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * The client token associated with the request.
   *
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * Creates a site-to-site VPN attachment.
 *
 * @public
 */
export interface SiteToSiteVpnAttachment {
  /**
   * Provides details about a site-to-site VPN attachment.
   *
   * @public
   */
  Attachment?: Attachment | undefined;

  /**
   * The ARN of the site-to-site VPN attachment.
   *
   * @public
   */
  VpnConnectionArn?: string | undefined;
}

/**
 * @public
 */
export interface CreateSiteToSiteVpnAttachmentResponse {
  /**
   * Details about a site-to-site VPN attachment.
   *
   * @public
   */
  SiteToSiteVpnAttachment?: SiteToSiteVpnAttachment | undefined;
}

/**
 * @public
 */
export interface CreateSseConnectRequest {
  /**
   * A description of the SSE connect.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The Regions where the SSE connect peers with the SSE provider. You must specify at least two Regions, and the SSE provider must be
   * available in each Region.
   *
   * @public
   */
  SseRegions: string[] | undefined;

  /**
   * The SSE provider to connect to. You can't change the SSE provider after you create the SSE connect.
   *
   * @public
   */
  SseVendor: string | undefined;

  /**
   * How you subscribe to the SSE provider. Valid values:
   *
   * - `BRING_YOUR_OWN_LICENSE` – You have an agreement directly with the SSE provider. This is the default.
   * - `AWS_MARKETPLACE` – You subscribed to the SSE provider through Amazon Web Services Marketplace.
   *
   * @public
   */
  SseLicenseModel?: SseLicenseModel | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `AccessDeniedException`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The tags to apply to the SSE connect.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure that the operation completes no more than one time. If you retry a
   * request with the same client token, the operation returns the result of the original request instead of creating another resource.
   *
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * Describes a Region where an SSE connect has attachments.
 *
 * @public
 */
export interface SseConnectAttachmentRegion {
  /**
   * The name of the Region.
   *
   * @public
   */
  RegionName?: string | undefined;
}

/**
 * Describes a Region where an SSE connect peers with the SSE provider.
 *
 * @public
 */
export interface SseConnectSseRegion {
  /**
   * The name of the Region.
   *
   * @public
   */
  RegionName?: string | undefined;

  /**
   * The health of the connection between the SSE connect and the SSE provider in the Region.
   *
   * @public
   */
  PeerHealthStatus?: SseConnectPeerHealthStatus | undefined;
}

/**
 * Describes an SSE connect, which connects your transit gateways or core network to an SSE provider.
 *
 * @public
 */
export interface SseConnect {
  /**
   * The ID of the SSE connect.
   *
   * @public
   */
  SseConnectId?: string | undefined;

  /**
   * The ARN of the SSE connect.
   *
   * @public
   */
  SseConnectArn?: string | undefined;

  /**
   * The description of the SSE connect.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The Regions where the SSE connect peers with the SSE provider, and the peer health in each Region.
   *
   * @public
   */
  SseRegions?: SseConnectSseRegion[] | undefined;

  /**
   * The Regions where the SSE connect has attachments.
   *
   * @public
   */
  AttachmentRegions?: SseConnectAttachmentRegion[] | undefined;

  /**
   * The SSE provider.
   *
   * @public
   */
  SseVendor?: string | undefined;

  /**
   * The state of the SSE connect. Valid values:
   *
   * - `CREATING` – The SSE connect is being created.
   * - `AVAILABLE` – The SSE connect is available for use.
   * - `UPDATING` – An update is in progress.
   * - `FAILED` – The operation didn't complete.
   * - `DELETING` – The SSE connect is being deleted.
   * - `DELETED` – The SSE connect was deleted.
   *
   * @public
   */
  State?: SseConnectState | undefined;

  /**
   * The status of the link between the SSE connect and your account with the SSE provider. The link status is separate from the state of
   * the SSE connect. Link the SSE connect before you add attachments.
   *
   * - `PENDING` – Account linking is in progress.
   * - `LINKED` – Account linking is complete.
   * - `NOT_LINKED` – The SSE connect isn't linked to an account with the SSE provider.
   *
   * @public
   */
  PartnerLinkStatus?: SseConnectPartnerLinkStatus | undefined;

  /**
   * The timestamp when the SSE connect was created.
   *
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * The timestamp when the SSE connect was last updated.
   *
   * @public
   */
  UpdatedAt?: Date | undefined;

  /**
   * The tags associated with the SSE connect.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateSseConnectResponse {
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
export interface CreateSseConnectAttachmentRequest {
  /**
   * The ID of the core network to attach to the SSE connect.
   *
   * @public
   */
  CoreNetworkId: string | undefined;

  /**
   * The ARN of the SSE connect.
   *
   * @public
   */
  SseConnectArn: string | undefined;

  /**
   * The tags to apply to the attachment.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure that the operation completes no more than one time. If you retry a
   * request with the same client token, the operation returns the result of the original request instead of creating another resource.
   *
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * Describes an attachment between an SSE connect and a Cloud WAN core network.
 *
 * @public
 */
export interface SseConnectAttachment {
  /**
   * The attachment details.
   *
   * @public
   */
  Attachment?: Attachment | undefined;

  /**
   * The ARN of the SSE connect.
   *
   * @public
   */
  SseConnectArn?: string | undefined;
}

/**
 * @public
 */
export interface CreateSseConnectAttachmentResponse {
  /**
   * Information about the SSE connect core network attachment.
   *
   * @public
   */
  SseConnectAttachment?: SseConnectAttachment | undefined;
}

/**
 * @public
 */
export interface CreateSseConnectTransitGatewayAttachmentRequest {
  /**
   * The ID of the SSE connect.
   *
   * @public
   */
  SseConnectId: string | undefined;

  /**
   * The ARN of the transit gateway to attach.
   *
   * @public
   */
  TransitGatewayArn: string | undefined;

  /**
   * Checks whether you have the required permissions for the action, without actually making the request, and provides an error response.
   * If you have the required permissions, the error response is `DryRunOperation`. Otherwise, it is `AccessDeniedException`.
   *
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The tags to apply to the attachment.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure that the operation completes no more than one time. If you retry a
   * request with the same client token, the operation returns the result of the original request instead of creating another resource.
   *
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * Describes the reason for the state of an SSE connect transit gateway attachment.
 *
 * @public
 */
export interface SseConnectTransitGatewayAttachmentStateReason {
  /**
   * The reason code. `TRANSIT_GATEWAY_OWNER_REJECTED` means that the transit gateway owner rejected the attachment.
   *
   * @public
   */
  Code?: SseConnectTransitGatewayAttachmentStateReasonCode | undefined;

  /**
   * A message that describes the reason for the state.
   *
   * @public
   */
  Message?: string | undefined;
}

/**
 * Describes an attachment between an SSE connect and a transit gateway.
 *
 * @public
 */
export interface SseConnectTransitGatewayAttachment {
  /**
   * The ID of the SSE connect transit gateway attachment.
   *
   * @public
   */
  SseConnectTransitGatewayAttachmentId?: string | undefined;

  /**
   * The ARN of the SSE connect transit gateway attachment.
   *
   * @public
   */
  SseConnectTransitGatewayAttachmentArn?: string | undefined;

  /**
   * The ID of the SSE connect.
   *
   * @public
   */
  SseConnectId?: string | undefined;

  /**
   * The ID of the account that owns the attachment.
   *
   * @public
   */
  OwnerAccountId?: string | undefined;

  /**
   * The ARN of the transit gateway.
   *
   * @public
   */
  TransitGatewayArn?: string | undefined;

  /**
   * The ID of the underlying transit gateway attachment. Use this ID to accept or reject the attachment and to configure transit gateway
   * route table association and propagation.
   *
   * @public
   */
  TransitGatewayAttachmentId?: string | undefined;

  /**
   * The state of the attachment. Valid values:
   *
   * - `CREATING` – The attachment is being created.
   * - `PENDING_ATTACHMENT_ACCEPTANCE` – The transit gateway owner must accept the attachment.
   * - `AVAILABLE` – The attachment is available for routing.
   * - `UPDATING` – An update is in progress.
   * - `FAILED` – The attachment couldn't be created or updated.
   * - `REJECTED` – The transit gateway owner rejected the attachment.
   * - `DELETING` – The attachment is being deleted.
   * - `DELETED` – The attachment was deleted.
   *
   * @public
   */
  State?: SseConnectTransitGatewayAttachmentState | undefined;

  /**
   * The reason for the current state of the attachment, if available.
   *
   * @public
   */
  StateReason?: SseConnectTransitGatewayAttachmentStateReason | undefined;

  /**
   * The timestamp when the attachment was created.
   *
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * The timestamp when the attachment was last updated.
   *
   * @public
   */
  UpdatedAt?: Date | undefined;

  /**
   * The tags associated with the attachment.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateSseConnectTransitGatewayAttachmentResponse {
  /**
   * Information about the SSE connect transit gateway attachment.
   *
   * @public
   */
  SseConnectTransitGatewayAttachment?: SseConnectTransitGatewayAttachment | undefined;
}

/**
 * @public
 */
export interface CreateTransitGatewayPeeringRequest {
  /**
   * The ID of a core network.
   *
   * @public
   */
  CoreNetworkId: string | undefined;

  /**
   * The ARN of the transit gateway for the peering request.
   *
   * @public
   */
  TransitGatewayArn: string | undefined;

  /**
   * The list of key-value tags associated with the request.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * The client token associated with the request.
   *
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * Describes additional information about missing permissions.
 *
 * @public
 */
export interface PermissionsErrorContext {
  /**
   * The missing permissions.
   *
   * @public
   */
  MissingPermission?: string | undefined;
}

/**
 * Describes an error associated with a peering request.
 *
 * @public
 */
export interface PeeringError {
  /**
   * The error code for the peering request.
   *
   * @public
   */
  Code?: PeeringErrorCode | undefined;

  /**
   * The message associated with the error `code`.
   *
   * @public
   */
  Message?: string | undefined;

  /**
   * The ARN of the requested peering resource.
   *
   * @public
   */
  ResourceArn?: string | undefined;

  /**
   * The ID of the Peering request.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * Provides additional information about missing permissions for the peering error.
   *
   * @public
   */
  MissingPermissionsContext?: PermissionsErrorContext | undefined;
}

/**
 * Describes a peering connection.
 *
 * @public
 */
export interface Peering {
  /**
   * The ID of the core network for the peering request.
   *
   * @public
   */
  CoreNetworkId?: string | undefined;

  /**
   * The ARN of a core network.
   *
   * @public
   */
  CoreNetworkArn?: string | undefined;

  /**
   * The ID of the peering attachment.
   *
   * @public
   */
  PeeringId?: string | undefined;

  /**
   * The ID of the account owner.
   *
   * @public
   */
  OwnerAccountId?: string | undefined;

  /**
   * The type of peering. This will be `TRANSIT_GATEWAY`.
   *
   * @public
   */
  PeeringType?: PeeringType | undefined;

  /**
   * The current state of the peering connection.
   *
   * @public
   */
  State?: PeeringState | undefined;

  /**
   * The edge location for the peer.
   *
   * @public
   */
  EdgeLocation?: string | undefined;

  /**
   * The resource ARN of the peer.
   *
   * @public
   */
  ResourceArn?: string | undefined;

  /**
   * The list of key-value tags associated with the peering.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * The timestamp when the attachment peer was created.
   *
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * Describes the error associated with the peering request.
   *
   * @public
   */
  LastModificationErrors?: PeeringError[] | undefined;
}

/**
 * Describes a transit gateway peering attachment.
 *
 * @public
 */
export interface TransitGatewayPeering {
  /**
   * Describes a transit gateway peer connection.
   *
   * @public
   */
  Peering?: Peering | undefined;

  /**
   * The ARN of the transit gateway.
   *
   * @public
   */
  TransitGatewayArn?: string | undefined;

  /**
   * The ID of the transit gateway peering attachment.
   *
   * @public
   */
  TransitGatewayPeeringAttachmentId?: string | undefined;
}

/**
 * @public
 */
export interface CreateTransitGatewayPeeringResponse {
  /**
   * Returns information about the transit gateway peering connection request.
   *
   * @public
   */
  TransitGatewayPeering?: TransitGatewayPeering | undefined;
}

/**
 * @public
 */
export interface CreateTransitGatewayRouteTableAttachmentRequest {
  /**
   * The ID of the peer for the
   *
   * @public
   */
  PeeringId: string | undefined;

  /**
   * The ARN of the transit gateway route table for the attachment request. For example,
   * `"TransitGatewayRouteTableArn": "arn:aws:ec2:us-west-2:123456789012:transit-gateway-route-table/tgw-rtb-9876543210123456"`.
   *
   * @public
   */
  TransitGatewayRouteTableArn: string | undefined;

  /**
   * The routing policy label to apply to the Transit Gateway route table attachment for traffic routing decisions.
   *
   * @public
   */
  RoutingPolicyLabel?: string | undefined;

  /**
   * The list of key-value tags associated with the request.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * The client token associated with the request.
   *
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * Describes a transit gateway route table attachment.
 *
 * @public
 */
export interface TransitGatewayRouteTableAttachment {
  /**
   * Describes a core network attachment.
   *
   * @public
   */
  Attachment?: Attachment | undefined;

  /**
   * The ID of the peering attachment.
   *
   * @public
   */
  PeeringId?: string | undefined;

  /**
   * The ARN of the transit gateway attachment route table. For example,
   * `"TransitGatewayRouteTableArn": "arn:aws:ec2:us-west-2:123456789012:transit-gateway-route-table/tgw-rtb-9876543210123456"`.
   *
   * @public
   */
  TransitGatewayRouteTableArn?: string | undefined;
}

/**
 * @public
 */
export interface CreateTransitGatewayRouteTableAttachmentResponse {
  /**
   * The route table associated with the create transit gateway route table attachment request.
   *
   * @public
   */
  TransitGatewayRouteTableAttachment?: TransitGatewayRouteTableAttachment | undefined;
}

/**
 * Describes the VPC options.
 *
 * @public
 */
export interface VpcOptions {
  /**
   * Indicates whether IPv6 is supported.
   *
   * @public
   */
  Ipv6Support?: boolean | undefined;

  /**
   * Indicates whether appliance mode is supported. If enabled, traffic flow between a source and destination use the same Availability Zone
   * for the VPC attachment for the lifetime of that flow. The default value is `false`.
   *
   * @public
   */
  ApplianceModeSupport?: boolean | undefined;

  /**
   * Indicates whether DNS is supported.
   *
   * @public
   */
  DnsSupport?: boolean | undefined;

  /**
   * Indicates whether security group referencing is enabled for this VPC attachment. The default is `true`. However, at the core network
   * policy-level the default is set to `false`.
   *
   * @public
   */
  SecurityGroupReferencingSupport?: boolean | undefined;
}

/**
 * @public
 */
export interface CreateVpcAttachmentRequest {
  /**
   * The ID of a core network for the VPC attachment.
   *
   * @public
   */
  CoreNetworkId: string | undefined;

  /**
   * The ARN of the VPC.
   *
   * @public
   */
  VpcArn: string | undefined;

  /**
   * The subnet ARN of the VPC attachment.
   *
   * @public
   */
  SubnetArns: string[] | undefined;

  /**
   * Options for the VPC attachment.
   *
   * @public
   */
  Options?: VpcOptions | undefined;

  /**
   * The routing policy label to apply to the VPC attachment for traffic routing decisions.
   *
   * @public
   */
  RoutingPolicyLabel?: string | undefined;

  /**
   * Specifies whether to enable NAT gateway support on the VPC attachment. To enable NAT gateway support, you must also specify at least
   * one NAT rule. If you don't specify a value, NAT gateway support is disabled. Only the core network owner can configure NAT on an
   * attachment.
   *
   * @public
   */
  NatGatewaySupport?: NatGatewaySupportValue | undefined;

  /**
   * The NAT rules for the VPC attachment, up to 50 rules.
   *
   * @public
   */
  NatGatewayRules?: NatRuleRequest[] | undefined;

  /**
   * The key-value tags associated with the request.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * The client token associated with the request.
   *
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * Describes a VPC attachment.
 *
 * @public
 */
export interface VpcAttachment {
  /**
   * Provides details about the VPC attachment.
   *
   * @public
   */
  Attachment?: Attachment | undefined;

  /**
   * The subnet ARNs.
   *
   * @public
   */
  SubnetArns?: string[] | undefined;

  /**
   * Provides details about the VPC attachment.
   *
   * @public
   */
  Options?: VpcOptions | undefined;
}

/**
 * @public
 */
export interface CreateVpcAttachmentResponse {
  /**
   * Provides details about the VPC attachment.
   *
   * @public
   */
  VpcAttachment?: VpcAttachment | undefined;
}

/**
 * @public
 */
export interface DeleteAttachmentRequest {
  /**
   * The ID of the attachment to delete.
   *
   * @public
   */
  AttachmentId: string | undefined;
}

/**
 * @public
 */
export interface DeleteAttachmentResponse {
  /**
   * Information about the deleted attachment.
   *
   * @public
   */
  Attachment?: Attachment | undefined;
}

/**
 * @public
 */
export interface DeleteConnectionRequest {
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
}

/**
 * @public
 */
export interface DeleteConnectionResponse {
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
export interface DeleteConnectPeerRequest {
  /**
   * The ID of the deleted Connect peer.
   *
   * @public
   */
  ConnectPeerId: string | undefined;
}

/**
 * @public
 */
export interface DeleteConnectPeerResponse {
  /**
   * Information about the deleted Connect peer.
   *
   * @public
   */
  ConnectPeer?: ConnectPeer | undefined;
}

/**
 * @public
 */
export interface DeleteContextStoreRequest {
  /**
   * The ID of the context store to delete.
   *
   * @public
   */
  ContextStoreId: string | undefined;
}

/**
 * @public
 */
export interface DeleteContextStoreResponse {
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
export interface DeleteCoreNetworkRequest {
  /**
   * The network ID of the deleted core network.
   *
   * @public
   */
  CoreNetworkId: string | undefined;
}

/**
 * @public
 */
export interface DeleteCoreNetworkResponse {
  /**
   * Information about the deleted core network.
   *
   * @public
   */
  CoreNetwork?: CoreNetwork | undefined;
}

/**
 * @public
 */
export interface DeleteCoreNetworkPolicyVersionRequest {
  /**
   * The ID of a core network for the deleted policy.
   *
   * @public
   */
  CoreNetworkId: string | undefined;

  /**
   * The version ID of the deleted policy.
   *
   * @public
   */
  PolicyVersionId: number | undefined;
}

/**
 * @public
 */
export interface DeleteCoreNetworkPolicyVersionResponse {
  /**
   * Returns information about the deleted policy version.
   *
   * @public
   */
  CoreNetworkPolicy?: CoreNetworkPolicy | undefined;
}

/**
 * @public
 */
export interface DeleteCoreNetworkPrefixListAssociationRequest {
  /**
   * The ID of the core network from which to delete the prefix list association.
   *
   * @public
   */
  CoreNetworkId: string | undefined;

  /**
   * The ARN of the prefix list to disassociate from the core network.
   *
   * @public
   */
  PrefixListArn: string | undefined;
}

/**
 * @public
 */
export interface DeleteCoreNetworkPrefixListAssociationResponse {
  /**
   * The ID of the core network from which the prefix list association was deleted.
   *
   * @public
   */
  CoreNetworkId?: string | undefined;

  /**
   * The ARN of the prefix list that was disassociated from the core network.
   *
   * @public
   */
  PrefixListArn?: string | undefined;
}

/**
 * @public
 */
export interface DeleteDeviceRequest {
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
}

/**
 * @public
 */
export interface DeleteDeviceResponse {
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
export interface DeleteGlobalNetworkRequest {
  /**
   * The ID of the global network.
   *
   * @public
   */
  GlobalNetworkId: string | undefined;
}

/**
 * @public
 */
export interface DeleteGlobalNetworkResponse {
  /**
   * Information about the global network.
   *
   * @public
   */
  GlobalNetwork?: GlobalNetwork | undefined;
}

/**
 * @public
 */
export interface DeleteLinkRequest {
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
}

/**
 * @public
 */
export interface DeleteLinkResponse {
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
export interface DeleteNetworkScopeRequest {
  /**
   * The ID of the network scope to delete.
   *
   * @public
   */
  NetworkScopeId: string | undefined;
}

/**
 * @public
 */
export interface DeleteNetworkScopeResponse {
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
export interface DeletePeeringRequest {
  /**
   * The ID of the peering connection to delete.
   *
   * @public
   */
  PeeringId: string | undefined;
}

/**
 * @public
 */
export interface DeletePeeringResponse {
  /**
   * Information about a deleted peering connection.
   *
   * @public
   */
  Peering?: Peering | undefined;
}

/**
 * @public
 */
export interface DeleteResourcePolicyRequest {
  /**
   * The ARN of the policy to delete.
   *
   * @public
   */
  ResourceArn: string | undefined;
}

/**
 * @public
 */
export interface DeleteResourcePolicyResponse {}

/**
 * @public
 */
export interface DeleteSiteRequest {
  /**
   * The ID of the global network.
   *
   * @public
   */
  GlobalNetworkId: string | undefined;

  /**
   * The ID of the site.
   *
   * @public
   */
  SiteId: string | undefined;
}

/**
 * @public
 */
export interface DeleteSiteResponse {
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
export interface DeleteSseConnectRequest {
  /**
   * The ID of the SSE connect to delete.
   *
   * @public
   */
  SseConnectId: string | undefined;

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
export interface DeleteSseConnectResponse {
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
export interface DeleteSseConnectTransitGatewayAttachmentRequest {
  /**
   * The ID of the SSE connect transit gateway attachment to delete.
   *
   * @public
   */
  SseConnectTransitGatewayAttachmentId: string | undefined;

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
export interface DeleteSseConnectTransitGatewayAttachmentResponse {
  /**
   * Information about the SSE connect transit gateway attachment.
   *
   * @public
   */
  SseConnectTransitGatewayAttachment?: SseConnectTransitGatewayAttachment | undefined;
}

/**
 * @public
 */
export interface DeregisterTransitGatewayRequest {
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
 * Describes the status of a transit gateway registration.
 *
 * @public
 */
export interface TransitGatewayRegistrationStateReason {
  /**
   * The code for the state reason.
   *
   * @public
   */
  Code?: TransitGatewayRegistrationState | undefined;

  /**
   * The message for the state reason.
   *
   * @public
   */
  Message?: string | undefined;
}

/**
 * Describes the registration of a transit gateway to a global network.
 *
 * @public
 */
export interface TransitGatewayRegistration {
  /**
   * The ID of the global network.
   *
   * @public
   */
  GlobalNetworkId?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the transit gateway.
   *
   * @public
   */
  TransitGatewayArn?: string | undefined;

  /**
   * The state of the transit gateway registration.
   *
   * @public
   */
  State?: TransitGatewayRegistrationStateReason | undefined;
}

/**
 * @public
 */
export interface DeregisterTransitGatewayResponse {
  /**
   * The transit gateway registration information.
   *
   * @public
   */
  TransitGatewayRegistration?: TransitGatewayRegistration | undefined;
}

/**
 * @public
 */
export interface DescribeGlobalNetworksRequest {
  /**
   * The IDs of one or more global networks. The maximum is 10.
   *
   * @public
   */
  GlobalNetworkIds?: string[] | undefined;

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
export interface DescribeGlobalNetworksResponse {
  /**
   * Information about the global networks.
   *
   * @public
   */
  GlobalNetworks?: GlobalNetwork[] | undefined;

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
export interface DisassociateConnectPeerRequest {
  /**
   * The ID of the global network.
   *
   * @public
   */
  GlobalNetworkId: string | undefined;

  /**
   * The ID of the Connect peer to disassociate from a device.
   *
   * @public
   */
  ConnectPeerId: string | undefined;
}

/**
 * @public
 */
export interface DisassociateConnectPeerResponse {
  /**
   * Describes the Connect peer association.
   *
   * @public
   */
  ConnectPeerAssociation?: ConnectPeerAssociation | undefined;
}

/**
 * @public
 */
export interface DisassociateContextStoreRequest {
  /**
   * The ID of the context store.
   *
   * @public
   */
  ContextStoreId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the transit gateway to disassociate from the context store.
   *
   * @public
   */
  TransitGatewayArn: string | undefined;
}

/**
 * @public
 */
export interface DisassociateContextStoreResponse {
  /**
   * Information about the context store association.
   *
   * @public
   */
  ContextStoreAssociation?: ContextStoreAssociation | undefined;
}

/**
 * @public
 */
export interface DisassociateCustomerGatewayRequest {
  /**
   * The ID of the global network.
   *
   * @public
   */
  GlobalNetworkId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the customer gateway.
   *
   * @public
   */
  CustomerGatewayArn: string | undefined;
}

/**
 * @public
 */
export interface DisassociateCustomerGatewayResponse {
  /**
   * Information about the customer gateway association.
   *
   * @public
   */
  CustomerGatewayAssociation?: CustomerGatewayAssociation | undefined;
}

/**
 * @public
 */
export interface DisassociateLinkRequest {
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
   * The ID of the link.
   *
   * @public
   */
  LinkId: string | undefined;
}

/**
 * @public
 */
export interface DisassociateLinkResponse {
  /**
   * Information about the link association.
   *
   * @public
   */
  LinkAssociation?: LinkAssociation | undefined;
}

/**
 * @public
 */
export interface DisassociateNetworkScopePrincipalRequest {
  /**
   * The ID of the network scope to disassociate the principal from.
   *
   * @public
   */
  NetworkScopeId: string | undefined;

  /**
   * The principal to disassociate.
   *
   * @public
   */
  Principal: string | undefined;
}

/**
 * @public
 */
export interface DisassociateNetworkScopePrincipalResponse {
  /**
   * The ID of the network scope.
   *
   * @public
   */
  NetworkScopeId: string | undefined;

  /**
   * The principal.
   *
   * @public
   */
  Principal: string | undefined;

  /**
   * The state of the principal, which is `DISASSOCIATING` while the principal is being removed.
   *
   * @public
   */
  State: NetworkScopePrincipalState | undefined;

  /**
   * The reason for the current state of the principal, if a reason applies. A reason is included only when the removal has already started
   * and is blocked by a prerequisite that you must complete.
   *
   * @public
   */
  StateReason?: NetworkScopePrincipalStateReason | undefined;
}

/**
 * @public
 */
export interface DisassociateTransitGatewayConnectPeerRequest {
  /**
   * The ID of the global network.
   *
   * @public
   */
  GlobalNetworkId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the transit gateway Connect peer.
   *
   * @public
   */
  TransitGatewayConnectPeerArn: string | undefined;
}

/**
 * @public
 */
export interface DisassociateTransitGatewayConnectPeerResponse {
  /**
   * The transit gateway Connect peer association.
   *
   * @public
   */
  TransitGatewayConnectPeerAssociation?: TransitGatewayConnectPeerAssociation | undefined;
}

/**
 * @public
 */
export interface ExecuteCoreNetworkChangeSetRequest {
  /**
   * The ID of a core network.
   *
   * @public
   */
  CoreNetworkId: string | undefined;

  /**
   * The ID of the policy version.
   *
   * @public
   */
  PolicyVersionId: number | undefined;
}

/**
 * @public
 */
export interface ExecuteCoreNetworkChangeSetResponse {}

/**
 * @public
 */
export interface GetConnectAttachmentRequest {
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
export interface GetConnectAttachmentResponse {
  /**
   * Details about the Connect attachment.
   *
   * @public
   */
  ConnectAttachment?: ConnectAttachment | undefined;
}

/**
 * @public
 */
export interface GetConnectionsRequest {
  /**
   * The ID of the global network.
   *
   * @public
   */
  GlobalNetworkId: string | undefined;

  /**
   * One or more connection IDs.
   *
   * @public
   */
  ConnectionIds?: string[] | undefined;

  /**
   * The ID of the device.
   *
   * @public
   */
  DeviceId?: string | undefined;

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
export interface GetConnectionsResponse {
  /**
   * Information about the connections.
   *
   * @public
   */
  Connections?: Connection[] | undefined;

  /**
   * The token to use for the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface GetConnectPeerRequest {
  /**
   * The ID of the Connect peer.
   *
   * @public
   */
  ConnectPeerId: string | undefined;
}

/**
 * @public
 */
export interface GetConnectPeerResponse {
  /**
   * Returns information about a core network Connect peer.
   *
   * @public
   */
  ConnectPeer?: ConnectPeer | undefined;
}

/**
 * @public
 */
export interface GetConnectPeerAssociationsRequest {
  /**
   * The ID of the global network.
   *
   * @public
   */
  GlobalNetworkId: string | undefined;

  /**
   * The IDs of the Connect peers.
   *
   * @public
   */
  ConnectPeerIds?: string[] | undefined;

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
export interface GetConnectPeerAssociationsResponse {
  /**
   * Displays a list of Connect peer associations.
   *
   * @public
   */
  ConnectPeerAssociations?: ConnectPeerAssociation[] | undefined;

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
export interface GetContextStoreRequest {
  /**
   * The ID of the context store.
   *
   * @public
   */
  ContextStoreId: string | undefined;
}

/**
 * @public
 */
export interface GetContextStoreResponse {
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
export interface GetContextStoreAssociationRequest {
  /**
   * The ID of the context store.
   *
   * @public
   */
  ContextStoreId: string | undefined;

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
export interface GetContextStoreAssociationResponse {
  /**
   * Information about the context store association.
   *
   * @public
   */
  ContextStoreAssociation?: ContextStoreAssociation | undefined;
}

/**
 * @public
 */
export interface GetContextVersionRequest {
  /**
   * The ID of the context store.
   *
   * @public
   */
  ContextStoreId: string | undefined;
}

/**
 * @public
 */
export interface GetContextVersionResponse {
  /**
   * The current version of the context entries.
   *
   * @public
   */
  VersionId?: string | undefined;
}

/**
 * @public
 */
export interface GetCoreNetworkRequest {
  /**
   * The ID of a core network.
   *
   * @public
   */
  CoreNetworkId: string | undefined;
}

/**
 * @public
 */
export interface GetCoreNetworkResponse {
  /**
   * Details about a core network.
   *
   * @public
   */
  CoreNetwork?: CoreNetwork | undefined;
}

/**
 * @public
 */
export interface GetCoreNetworkChangeEventsRequest {
  /**
   * The ID of a core network.
   *
   * @public
   */
  CoreNetworkId: string | undefined;

  /**
   * The ID of the policy version.
   *
   * @public
   */
  PolicyVersionId: number | undefined;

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
export interface GetCoreNetworkChangeEventsResponse {
  /**
   * The response to `GetCoreNetworkChangeEventsRequest`.
   *
   * @public
   */
  CoreNetworkChangeEvents?: CoreNetworkChangeEvent[] | undefined;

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
export interface GetCoreNetworkChangeSetRequest {
  /**
   * The ID of a core network.
   *
   * @public
   */
  CoreNetworkId: string | undefined;

  /**
   * The ID of the policy version.
   *
   * @public
   */
  PolicyVersionId: number | undefined;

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
export interface GetCoreNetworkChangeSetResponse {
  /**
   * Describes a core network changes.
   *
   * @public
   */
  CoreNetworkChanges?: CoreNetworkChange[] | undefined;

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
export interface GetCoreNetworkPolicyRequest {
  /**
   * The ID of a core network.
   *
   * @public
   */
  CoreNetworkId: string | undefined;

  /**
   * The ID of a core network policy version.
   *
   * @public
   */
  PolicyVersionId?: number | undefined;

  /**
   * The alias of a core network policy
   *
   * @public
   */
  Alias?: CoreNetworkPolicyAlias | undefined;
}

/**
 * @public
 */
export interface GetCoreNetworkPolicyResponse {
  /**
   * The details about a core network policy.
   *
   * @public
   */
  CoreNetworkPolicy?: CoreNetworkPolicy | undefined;
}

/**
 * @public
 */
export interface GetCustomerGatewayAssociationsRequest {
  /**
   * The ID of the global network.
   *
   * @public
   */
  GlobalNetworkId: string | undefined;

  /**
   * One or more customer gateway Amazon Resource Names (ARNs). The maximum is 10.
   *
   * @public
   */
  CustomerGatewayArns?: string[] | undefined;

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
export interface GetCustomerGatewayAssociationsResponse {
  /**
   * The customer gateway associations.
   *
   * @public
   */
  CustomerGatewayAssociations?: CustomerGatewayAssociation[] | undefined;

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
export interface GetDevicesRequest {
  /**
   * The ID of the global network.
   *
   * @public
   */
  GlobalNetworkId: string | undefined;

  /**
   * One or more device IDs. The maximum is 10.
   *
   * @public
   */
  DeviceIds?: string[] | undefined;

  /**
   * The ID of the site.
   *
   * @public
   */
  SiteId?: string | undefined;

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
export interface GetDevicesResponse {
  /**
   * The devices.
   *
   * @public
   */
  Devices?: Device[] | undefined;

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
export interface GetDirectConnectGatewayAttachmentRequest {
  /**
   * The ID of the Direct Connect gateway attachment that you want to see details about.
   *
   * @public
   */
  AttachmentId: string | undefined;
}

/**
 * @public
 */
export interface GetDirectConnectGatewayAttachmentResponse {
  /**
   * Shows details about the Direct Connect gateway attachment.
   *
   * @public
   */
  DirectConnectGatewayAttachment?: DirectConnectGatewayAttachment | undefined;
}

/**
 * @public
 */
export interface GetLinkAssociationsRequest {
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
  DeviceId?: string | undefined;

  /**
   * The ID of the link.
   *
   * @public
   */
  LinkId?: string | undefined;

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
export interface GetLinkAssociationsResponse {
  /**
   * The link associations.
   *
   * @public
   */
  LinkAssociations?: LinkAssociation[] | undefined;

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
export interface GetLinksRequest {
  /**
   * The ID of the global network.
   *
   * @public
   */
  GlobalNetworkId: string | undefined;

  /**
   * One or more link IDs. The maximum is 10.
   *
   * @public
   */
  LinkIds?: string[] | undefined;

  /**
   * The ID of the site.
   *
   * @public
   */
  SiteId?: string | undefined;

  /**
   * The link type.
   *
   * @public
   */
  Type?: string | undefined;

  /**
   * The link provider.
   *
   * @public
   */
  Provider?: string | undefined;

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
export interface GetLinksResponse {
  /**
   * The links.
   *
   * @public
   */
  Links?: Link[] | undefined;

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
export interface GetNetworkResourceCountsRequest {
  /**
   * The ID of the global network.
   *
   * @public
   */
  GlobalNetworkId: string | undefined;

  /**
   * The resource type.
   *
   * The following are the supported resource types for Direct Connect:
   *
   * - `dxcon`
   * - `dx-gateway`
   * - `dx-vif`
   *
   * The following are the supported resource types for Network Manager:
   *
   * - `attachment`
   * - `connect-peer`
   * - `connection`
   * - `core-network`
   * - `device`
   * - `link`
   * - `peering`
   * - `site`
   *
   * The following are the supported resource types for Amazon VPC:
   *
   * - `customer-gateway`
   * - `transit-gateway`
   * - `transit-gateway-attachment`
   * - `transit-gateway-connect-peer`
   * - `transit-gateway-route-table`
   * - `vpn-connection`
   *
   * @public
   */
  ResourceType?: string | undefined;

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
 * Describes a resource count.
 *
 * @public
 */
export interface NetworkResourceCount {
  /**
   * The resource type.
   *
   * @public
   */
  ResourceType?: string | undefined;

  /**
   * The resource count.
   *
   * @public
   */
  Count?: number | undefined;
}

/**
 * @public
 */
export interface GetNetworkResourceCountsResponse {
  /**
   * The count of resources.
   *
   * @public
   */
  NetworkResourceCounts?: NetworkResourceCount[] | undefined;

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
export interface GetNetworkResourceRelationshipsRequest {
  /**
   * The ID of the global network.
   *
   * @public
   */
  GlobalNetworkId: string | undefined;

  /**
   * The ID of a core network.
   *
   * @public
   */
  CoreNetworkId?: string | undefined;

  /**
   * The ARN of the registered gateway.
   *
   * @public
   */
  RegisteredGatewayArn?: string | undefined;

  /**
   * The Amazon Web Services Region.
   *
   * @public
   */
  AwsRegion?: string | undefined;

  /**
   * The Amazon Web Services account ID.
   *
   * @public
   */
  AccountId?: string | undefined;

  /**
   * The resource type.
   *
   * The following are the supported resource types for Direct Connect:
   *
   * - `dxcon`
   * - `dx-gateway`
   * - `dx-vif`
   *
   * The following are the supported resource types for Network Manager:
   *
   * - `attachment`
   * - `connect-peer`
   * - `connection`
   * - `core-network`
   * - `device`
   * - `link`
   * - `peering`
   * - `site`
   *
   * The following are the supported resource types for Amazon VPC:
   *
   * - `customer-gateway`
   * - `transit-gateway`
   * - `transit-gateway-attachment`
   * - `transit-gateway-connect-peer`
   * - `transit-gateway-route-table`
   * - `vpn-connection`
   *
   * @public
   */
  ResourceType?: string | undefined;

  /**
   * The ARN of the gateway.
   *
   * @public
   */
  ResourceArn?: string | undefined;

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
 * Describes a resource relationship.
 *
 * @public
 */
export interface Relationship {
  /**
   * The ARN of the resource.
   *
   * @public
   */
  From?: string | undefined;

  /**
   * The ARN of the resource.
   *
   * @public
   */
  To?: string | undefined;
}

/**
 * @public
 */
export interface GetNetworkResourceRelationshipsResponse {
  /**
   * The resource relationships.
   *
   * @public
   */
  Relationships?: Relationship[] | undefined;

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
export interface GetNetworkResourcesRequest {
  /**
   * The ID of the global network.
   *
   * @public
   */
  GlobalNetworkId: string | undefined;

  /**
   * The ID of a core network.
   *
   * @public
   */
  CoreNetworkId?: string | undefined;

  /**
   * The ARN of the gateway.
   *
   * @public
   */
  RegisteredGatewayArn?: string | undefined;

  /**
   * The Amazon Web Services Region.
   *
   * @public
   */
  AwsRegion?: string | undefined;

  /**
   * The Amazon Web Services account ID.
   *
   * @public
   */
  AccountId?: string | undefined;

  /**
   * The resource type.
   *
   * The following are the supported resource types for Direct Connect:
   *
   * - `dxcon`
   * - `dx-gateway`
   * - `dx-vif`
   *
   * The following are the supported resource types for Network Manager:
   *
   * - `attachment`
   * - `connect-peer`
   * - `connection`
   * - `core-network`
   * - `device`
   * - `link`
   * - `peering`
   * - `site`
   *
   * The following are the supported resource types for Amazon VPC:
   *
   * - `customer-gateway`
   * - `transit-gateway`
   * - `transit-gateway-attachment`
   * - `transit-gateway-connect-peer`
   * - `transit-gateway-route-table`
   * - `vpn-connection`
   *
   * @public
   */
  ResourceType?: string | undefined;

  /**
   * The ARN of the resource.
   *
   * @public
   */
  ResourceArn?: string | undefined;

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
 * Describes a network resource.
 *
 * @public
 */
export interface NetworkResource {
  /**
   * The ARN of the gateway.
   *
   * @public
   */
  RegisteredGatewayArn?: string | undefined;

  /**
   * The ID of a core network.
   *
   * @public
   */
  CoreNetworkId?: string | undefined;

  /**
   * The Amazon Web Services Region.
   *
   * @public
   */
  AwsRegion?: string | undefined;

  /**
   * The Amazon Web Services account ID.
   *
   * @public
   */
  AccountId?: string | undefined;

  /**
   * The resource type.
   *
   * The following are the supported resource types for Direct Connect:
   *
   * - `dxcon`
   * - `dx-gateway`
   * - `dx-vif`
   *
   * The following are the supported resource types for Network Manager:
   *
   * - `attachment`
   * - `connect-peer`
   * - `connection`
   * - `core-network`
   * - `device`
   * - `link`
   * - `peering`
   * - `site`
   *
   * The following are the supported resource types for Amazon VPC:
   *
   * - `customer-gateway`
   * - `transit-gateway`
   * - `transit-gateway-attachment`
   * - `transit-gateway-connect-peer`
   * - `transit-gateway-route-table`
   * - `vpn-connection`
   *
   * @public
   */
  ResourceType?: string | undefined;

  /**
   * The ID of the resource.
   *
   * @public
   */
  ResourceId?: string | undefined;

  /**
   * The ARN of the resource.
   *
   * @public
   */
  ResourceArn?: string | undefined;

  /**
   * Information about the resource, in JSON format. Network Manager gets this information by describing the resource using its Describe API
   * call.
   *
   * @public
   */
  Definition?: string | undefined;

  /**
   * The time that the resource definition was retrieved.
   *
   * @public
   */
  DefinitionTimestamp?: Date | undefined;

  /**
   * The tags.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * The resource metadata.
   *
   * @public
   */
  Metadata?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface GetNetworkResourcesResponse {
  /**
   * The network resources.
   *
   * @public
   */
  NetworkResources?: NetworkResource[] | undefined;

  /**
   * The token for the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Describes a route table.
 *
 * @public
 */
export interface RouteTableIdentifier {
  /**
   * The ARN of the transit gateway route table for the attachment request. For example,
   * `"TransitGatewayRouteTableArn": "arn:aws:ec2:us-west-2:123456789012:transit-gateway-route-table/tgw-rtb-9876543210123456"`.
   *
   * @public
   */
  TransitGatewayRouteTableArn?: string | undefined;

  /**
   * The segment edge in a core network.
   *
   * @public
   */
  CoreNetworkSegmentEdge?: CoreNetworkSegmentEdgeIdentifier | undefined;

  /**
   * The route table identifier associated with the network function group.
   *
   * @public
   */
  CoreNetworkNetworkFunctionGroup?: CoreNetworkNetworkFunctionGroupIdentifier | undefined;
}

/**
 * @public
 */
export interface GetNetworkRoutesRequest {
  /**
   * The ID of the global network.
   *
   * @public
   */
  GlobalNetworkId: string | undefined;

  /**
   * The ID of the route table.
   *
   * @public
   */
  RouteTableIdentifier: RouteTableIdentifier | undefined;

  /**
   * An exact CIDR block.
   *
   * @public
   */
  ExactCidrMatches?: string[] | undefined;

  /**
   * The most specific route that matches the traffic (longest prefix match).
   *
   * @public
   */
  LongestPrefixMatches?: string[] | undefined;

  /**
   * The routes with a subnet that match the specified CIDR filter.
   *
   * @public
   */
  SubnetOfMatches?: string[] | undefined;

  /**
   * The routes with a CIDR that encompasses the CIDR filter. Example: If you specify 10.0.1.0/30, then the result returns 10.0.1.0/29.
   *
   * @public
   */
  SupernetOfMatches?: string[] | undefined;

  /**
   * The IDs of the prefix lists.
   *
   * @public
   */
  PrefixListIds?: string[] | undefined;

  /**
   * The route states.
   *
   * @public
   */
  States?: RouteState[] | undefined;

  /**
   * The route types.
   *
   * @public
   */
  Types?: RouteType[] | undefined;

  /**
   * Filter by route table destination. Possible Values: TRANSIT_GATEWAY_ATTACHMENT_ID, RESOURCE_ID, or RESOURCE_TYPE.
   *
   * @public
   */
  DestinationFilters?: Record<string, string[]> | undefined;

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
 * Describes the destination of a network route.
 *
 * @public
 */
export interface NetworkRouteDestination {
  /**
   * The ID of a core network attachment.
   *
   * @public
   */
  CoreNetworkAttachmentId?: string | undefined;

  /**
   * The ID of the transit gateway attachment.
   *
   * @public
   */
  TransitGatewayAttachmentId?: string | undefined;

  /**
   * The name of the segment.
   *
   * @public
   */
  SegmentName?: string | undefined;

  /**
   * The network function group name associated with the destination.
   *
   * @public
   */
  NetworkFunctionGroupName?: string | undefined;

  /**
   * The edge location for the network destination.
   *
   * @public
   */
  EdgeLocation?: string | undefined;

  /**
   * The resource type.
   *
   * @public
   */
  ResourceType?: string | undefined;

  /**
   * The ID of the resource.
   *
   * @public
   */
  ResourceId?: string | undefined;
}

/**
 * Describes a network route.
 *
 * @public
 */
export interface NetworkRoute {
  /**
   * A unique identifier for the route, such as a CIDR block.
   *
   * @public
   */
  DestinationCidrBlock?: string | undefined;

  /**
   * The destinations.
   *
   * @public
   */
  Destinations?: NetworkRouteDestination[] | undefined;

  /**
   * The ID of the prefix list.
   *
   * @public
   */
  PrefixListId?: string | undefined;

  /**
   * The route state. The possible values are `ACTIVE`, `BLACKHOLE`, and `PENDING_DEPLOYMENT`.
   *
   * `PENDING_DEPLOYMENT` - The route might not be installed, because routing policies or service insertion act on an overlapping CIDR
   * block. The route is resolved only after the policy version is deployed. Only `ListCoreNetworkDryRunRoutes` returns this value.
   *
   * @public
   */
  State?: RouteState | undefined;

  /**
   * The route type. The possible values are `PROPAGATED`, `STATIC`, and `SYSTEM`. A `SYSTEM` route is installed by the core network for the
   * NAT CIDR block of an attachment's NAT rule.
   *
   * @public
   */
  Type?: RouteType | undefined;

  /**
   * Indicates whether the route overlaps with another route, so that the route used to forward traffic can't be determined. Only
   * `ListCoreNetworkDryRunRoutes` returns this value.
   *
   * @public
   */
  IsOverlappingRoute?: boolean | undefined;

  /**
   * How the route changes when the policy version is applied, compared to the current routes of the core network. Only
   * `ListCoreNetworkDryRunRoutes` returns this value.
   *
   * Possible values:
   *
   * `ADDED` - The policy version adds the route.
   *
   * `REMOVED` - The policy version removes the route.
   *
   * `UPDATED` - The policy version changes the route.
   *
   * `NO_CHANGES` - The policy version doesn't change the route.
   *
   * @public
   */
  DryRunChangeState?: DryRunChangeState | undefined;
}

/**
 * @public
 */
export interface GetNetworkRoutesResponse {
  /**
   * The ARN of the route table.
   *
   * @public
   */
  RouteTableArn?: string | undefined;

  /**
   * Describes a core network segment edge.
   *
   * @public
   */
  CoreNetworkSegmentEdge?: CoreNetworkSegmentEdgeIdentifier | undefined;

  /**
   * Describes the network function group route table that the routes are from. This field is present only when you specify
   * `CoreNetworkNetworkFunctionGroup` in `RouteTableIdentifier`.
   *
   * @public
   */
  CoreNetworkNetworkFunctionGroup?: CoreNetworkNetworkFunctionGroupIdentifier | undefined;

  /**
   * The route table type.
   *
   * @public
   */
  RouteTableType?: RouteTableType | undefined;

  /**
   * The time when Network Manager last collected the routes in the route table.
   *
   * @public
   */
  RouteTableTimestamp?: Date | undefined;

  /**
   * The network routes.
   *
   * @public
   */
  NetworkRoutes?: NetworkRoute[] | undefined;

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
export interface GetNetworkScopeRequest {
  /**
   * The ID of the network scope to describe.
   *
   * @public
   */
  NetworkScopeId: string | undefined;
}

/**
 * @public
 */
export interface GetNetworkScopeResponse {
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
export interface GetNetworkTelemetryRequest {
  /**
   * The ID of the global network.
   *
   * @public
   */
  GlobalNetworkId: string | undefined;

  /**
   * The ID of a core network.
   *
   * @public
   */
  CoreNetworkId?: string | undefined;

  /**
   * The ARN of the gateway.
   *
   * @public
   */
  RegisteredGatewayArn?: string | undefined;

  /**
   * The Amazon Web Services Region.
   *
   * @public
   */
  AwsRegion?: string | undefined;

  /**
   * The Amazon Web Services account ID.
   *
   * @public
   */
  AccountId?: string | undefined;

  /**
   * The resource type. The following are the supported resource types:
   *
   * - `connect-peer`
   * - `transit-gateway-connect-peer`
   * - `vpn-connection`
   *
   * @public
   */
  ResourceType?: string | undefined;

  /**
   * The ARN of the resource.
   *
   * @public
   */
  ResourceArn?: string | undefined;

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
 * Describes the telemetry information for a resource.
 *
 * @public
 */
export interface NetworkTelemetry {
  /**
   * The ARN of the gateway.
   *
   * @public
   */
  RegisteredGatewayArn?: string | undefined;

  /**
   * The ID of a core network.
   *
   * @public
   */
  CoreNetworkId?: string | undefined;

  /**
   * The Amazon Web Services Region.
   *
   * @public
   */
  AwsRegion?: string | undefined;

  /**
   * The Amazon Web Services account ID.
   *
   * @public
   */
  AccountId?: string | undefined;

  /**
   * The resource type.
   *
   * @public
   */
  ResourceType?: string | undefined;

  /**
   * The ID of the resource.
   *
   * @public
   */
  ResourceId?: string | undefined;

  /**
   * The ARN of the resource.
   *
   * @public
   */
  ResourceArn?: string | undefined;

  /**
   * The address.
   *
   * @public
   */
  Address?: string | undefined;

  /**
   * The connection health.
   *
   * @public
   */
  Health?: ConnectionHealth | undefined;
}

/**
 * @public
 */
export interface GetNetworkTelemetryResponse {
  /**
   * The network telemetry.
   *
   * @public
   */
  NetworkTelemetry?: NetworkTelemetry[] | undefined;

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
export interface GetResourcePolicyRequest {
  /**
   * The ARN of the resource.
   *
   * @public
   */
  ResourceArn: string | undefined;
}

/**
 * @public
 */
export interface GetResourcePolicyResponse {
  /**
   * The resource policy document.
   *
   * @public
   */
  PolicyDocument?: __AutomaticJsonStringConversion | string | undefined;
}

/**
 * @public
 */
export interface GetRouteAnalysisRequest {
  /**
   * The ID of the global network.
   *
   * @public
   */
  GlobalNetworkId: string | undefined;

  /**
   * The ID of the route analysis.
   *
   * @public
   */
  RouteAnalysisId: string | undefined;
}

/**
 * Describes a source or a destination.
 *
 * @public
 */
export interface RouteAnalysisEndpointOptions {
  /**
   * The ARN of the transit gateway attachment.
   *
   * @public
   */
  TransitGatewayAttachmentArn?: string | undefined;

  /**
   * The ARN of the transit gateway.
   *
   * @public
   */
  TransitGatewayArn?: string | undefined;

  /**
   * The IP address.
   *
   * @public
   */
  IpAddress?: string | undefined;
}

/**
 * Describes the status of an analysis at completion.
 *
 * @public
 */
export interface RouteAnalysisCompletion {
  /**
   * The result of the analysis. If the status is `NOT_CONNECTED`, check the reason code.
   *
   * @public
   */
  ResultCode?: RouteAnalysisCompletionResultCode | undefined;

  /**
   * The reason code. Available only if a connection is not found.
   *
   * - `BLACKHOLE_ROUTE_FOR_DESTINATION_FOUND` - Found a black hole route with the destination CIDR block.
   * - `CYCLIC_PATH_DETECTED` - Found the same resource multiple times while traversing the path.
   * - `INACTIVE_ROUTE_FOR_DESTINATION_FOUND` - Found an inactive route with the destination CIDR block.
   * - `MAX_HOPS_EXCEEDED` - Analysis exceeded 64 hops without finding the destination.
   * - `ROUTE_NOT_FOUND` - Cannot find a route table with the destination CIDR block.
   * - `TGW_ATTACH_ARN_NO_MATCH` - Found an attachment, but not with the correct destination ARN.
   * - `TGW_ATTACH_NOT_FOUND` - Cannot find an attachment.
   * - `TGW_ATTACH_NOT_IN_TGW` - Found an attachment, but not to the correct transit gateway.
   * - `TGW_ATTACH_STABLE_ROUTE_TABLE_NOT_FOUND` - The state of the route table association is not associated.
   *
   * @public
   */
  ReasonCode?: RouteAnalysisCompletionReasonCode | undefined;

  /**
   * Additional information about the path. Available only if a connection is not found.
   *
   * @public
   */
  ReasonContext?: Record<string, string> | undefined;
}

/**
 * Describes a network resource.
 *
 * @public
 */
export interface NetworkResourceSummary {
  /**
   * The ARN of the gateway.
   *
   * @public
   */
  RegisteredGatewayArn?: string | undefined;

  /**
   * The ARN of the resource.
   *
   * @public
   */
  ResourceArn?: string | undefined;

  /**
   * The resource type.
   *
   * @public
   */
  ResourceType?: string | undefined;

  /**
   * Information about the resource, in JSON format. Network Manager gets this information by describing the resource using its Describe API
   * call.
   *
   * @public
   */
  Definition?: string | undefined;

  /**
   * The value for the Name tag.
   *
   * @public
   */
  NameTag?: string | undefined;

  /**
   * Indicates whether this is a middlebox appliance.
   *
   * @public
   */
  IsMiddlebox?: boolean | undefined;
}

/**
 * Describes a path component.
 *
 * @public
 */
export interface PathComponent {
  /**
   * The sequence number in the path. The destination is 0.
   *
   * @public
   */
  Sequence?: number | undefined;

  /**
   * The resource.
   *
   * @public
   */
  Resource?: NetworkResourceSummary | undefined;

  /**
   * The destination CIDR block in the route table.
   *
   * @public
   */
  DestinationCidrBlock?: string | undefined;
}

/**
 * Describes a route analysis path.
 *
 * @public
 */
export interface RouteAnalysisPath {
  /**
   * The status of the analysis at completion.
   *
   * @public
   */
  CompletionStatus?: RouteAnalysisCompletion | undefined;

  /**
   * The route analysis path.
   *
   * @public
   */
  Path?: PathComponent[] | undefined;
}

/**
 * Describes a route analysis.
 *
 * @public
 */
export interface RouteAnalysis {
  /**
   * The ID of the global network.
   *
   * @public
   */
  GlobalNetworkId?: string | undefined;

  /**
   * The ID of the AWS account that created the route analysis.
   *
   * @public
   */
  OwnerAccountId?: string | undefined;

  /**
   * The ID of the route analysis.
   *
   * @public
   */
  RouteAnalysisId?: string | undefined;

  /**
   * The time that the analysis started.
   *
   * @public
   */
  StartTimestamp?: Date | undefined;

  /**
   * The status of the route analysis.
   *
   * @public
   */
  Status?: RouteAnalysisStatus | undefined;

  /**
   * The source.
   *
   * @public
   */
  Source?: RouteAnalysisEndpointOptions | undefined;

  /**
   * The destination.
   *
   * @public
   */
  Destination?: RouteAnalysisEndpointOptions | undefined;

  /**
   * Indicates whether to analyze the return path. The return path is not analyzed if the forward path analysis does not succeed.
   *
   * @public
   */
  IncludeReturnPath?: boolean | undefined;

  /**
   * Indicates whether to include the location of middlebox appliances in the route analysis.
   *
   * @public
   */
  UseMiddleboxes?: boolean | undefined;

  /**
   * The forward path.
   *
   * @public
   */
  ForwardPath?: RouteAnalysisPath | undefined;

  /**
   * The return path.
   *
   * @public
   */
  ReturnPath?: RouteAnalysisPath | undefined;
}

/**
 * @public
 */
export interface GetRouteAnalysisResponse {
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
export interface GetSitesRequest {
  /**
   * The ID of the global network.
   *
   * @public
   */
  GlobalNetworkId: string | undefined;

  /**
   * One or more site IDs. The maximum is 10.
   *
   * @public
   */
  SiteIds?: string[] | undefined;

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
export interface GetSitesResponse {
  /**
   * The sites.
   *
   * @public
   */
  Sites?: Site[] | undefined;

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
export interface GetSiteToSiteVpnAttachmentRequest {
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
export interface GetSiteToSiteVpnAttachmentResponse {
  /**
   * Describes the site-to-site attachment.
   *
   * @public
   */
  SiteToSiteVpnAttachment?: SiteToSiteVpnAttachment | undefined;
}

/**
 * @public
 */
export interface GetSseConnectRequest {
  /**
   * The ID of the SSE connect.
   *
   * @public
   */
  SseConnectId: string | undefined;
}

/**
 * @public
 */
export interface GetSseConnectResponse {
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
export interface GetSseConnectAttachmentRequest {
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
export interface GetSseConnectAttachmentResponse {
  /**
   * Information about the SSE connect core network attachment.
   *
   * @public
   */
  SseConnectAttachment?: SseConnectAttachment | undefined;
}

/**
 * @public
 */
export interface GetSseConnectRoutesRequest {
  /**
   * The ID of the SSE connect.
   *
   * @public
   */
  SseConnectId: string | undefined;

  /**
   * The Region to return routes for. The Region must be one of the Regions of the SSE connect or a Region where the SSE connect has an
   * attachment.
   *
   * @public
   */
  RegionName: string | undefined;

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

  /**
   * Filters the routes by route destination. A route matches a filter if any of its destinations has one of the filter values. If you
   * specify more than one filter, a route must match all of them. The following filters are supported:
   *
   * - `sse-connect-transit-gateway-attachment-id` – The ID of an SSE connect transit gateway attachment.
   * - `sse-connect-core-network-attachment-id` – The ID of an SSE connect core network attachment.
   * - `sse-region` – The Region of the SSE provider destination.
   * - `sse-vendor` – The SSE provider of the destination.
   * - `sse-route-type` – The type of SSE provider route, `DEFAULT` or `SNAT`.
   *
   * @public
   */
  DestinationFilters?: Record<string, string[]> | undefined;

  /**
   * Returns only the routes whose destination CIDR block exactly matches one of these CIDR blocks.
   *
   * @public
   */
  ExactCidrMatches?: string[] | undefined;
}

/**
 * Describes a core network route destination.
 *
 * @public
 */
export interface SseRouteCoreNetworkDestination {
  /**
   * The ID of the SSE connect core network attachment.
   *
   * @public
   */
  SseConnectCoreNetworkAttachmentId?: string | undefined;
}

/**
 * Describes an SSE provider route destination.
 *
 * @public
 */
export interface SseRouteSseDestination {
  /**
   * The Region of the SSE provider destination.
   *
   * @public
   */
  SseRegion?: string | undefined;

  /**
   * The SSE provider.
   *
   * @public
   */
  SseVendor?: string | undefined;

  /**
   * The type of SSE provider route. Valid values:
   *
   * - `DEFAULT` – A default route that sends traffic from your network to the SSE provider.
   * - `SNAT` – A route for the source NAT (SNAT) prefixes that the SSE provider assigned to your account.
   *
   * @public
   */
  SseRouteType?: SseRouteType | undefined;
}

/**
 * Describes a transit gateway route destination.
 *
 * @public
 */
export interface SseRouteTransitGatewayDestination {
  /**
   * The ID of the SSE connect transit gateway attachment.
   *
   * @public
   */
  SseConnectTransitGatewayAttachmentId?: string | undefined;
}

/**
 * Describes a destination of an SSE connect route. Exactly one of the members is set.
 *
 * @public
 */
export interface SseConnectRouteDestination {
  /**
   * The SSE provider destination, if the route points to the SSE provider.
   *
   * @public
   */
  SseDestination?: SseRouteSseDestination | undefined;

  /**
   * The transit gateway destination, if the route points to an SSE connect transit gateway attachment.
   *
   * @public
   */
  TransitGatewayDestination?: SseRouteTransitGatewayDestination | undefined;

  /**
   * The core network destination, if the route points to an SSE connect core network attachment.
   *
   * @public
   */
  CoreNetworkDestination?: SseRouteCoreNetworkDestination | undefined;
}

/**
 * Describes a route of an SSE connect.
 *
 * @public
 */
export interface SseConnectRoute {
  /**
   * The destination CIDR block of the route.
   *
   * @public
   */
  DestinationCidrBlock?: string | undefined;

  /**
   * The destinations of the route.
   *
   * @public
   */
  Destinations?: SseConnectRouteDestination[] | undefined;

  /**
   * The source of the traffic that this route applies to. Valid values:
   *
   * - `SSE` – Traffic that the SSE connect receives from the SSE provider.
   * - `ATTACHED_NETWORK` – Traffic that the SSE connect receives from an attached transit gateway or core network.
   *
   * @public
   */
  Source?: SseConnectRouteSource | undefined;
}

/**
 * @public
 */
export interface GetSseConnectRoutesResponse {
  /**
   * The routes.
   *
   * @public
   */
  Routes: SseConnectRoute[] | undefined;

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
export interface GetSseConnectTransitGatewayAttachmentRequest {
  /**
   * The ID of the SSE connect transit gateway attachment.
   *
   * @public
   */
  SseConnectTransitGatewayAttachmentId: string | undefined;
}

/**
 * @public
 */
export interface GetSseConnectTransitGatewayAttachmentResponse {
  /**
   * Information about the SSE connect transit gateway attachment.
   *
   * @public
   */
  SseConnectTransitGatewayAttachment?: SseConnectTransitGatewayAttachment | undefined;
}

/**
 * @public
 */
export interface GetTransitGatewayConnectPeerAssociationsRequest {
  /**
   * The ID of the global network.
   *
   * @public
   */
  GlobalNetworkId: string | undefined;

  /**
   * One or more transit gateway Connect peer Amazon Resource Names (ARNs).
   *
   * @public
   */
  TransitGatewayConnectPeerArns?: string[] | undefined;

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
export interface GetTransitGatewayConnectPeerAssociationsResponse {
  /**
   * Information about the transit gateway Connect peer associations.
   *
   * @public
   */
  TransitGatewayConnectPeerAssociations?: TransitGatewayConnectPeerAssociation[] | undefined;

  /**
   * The token to use for the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface GetTransitGatewayPeeringRequest {
  /**
   * The ID of the peering request.
   *
   * @public
   */
  PeeringId: string | undefined;
}

/**
 * @public
 */
export interface GetTransitGatewayPeeringResponse {
  /**
   * Returns information about a transit gateway peering.
   *
   * @public
   */
  TransitGatewayPeering?: TransitGatewayPeering | undefined;
}

/**
 * @public
 */
export interface GetTransitGatewayRegistrationsRequest {
  /**
   * The ID of the global network.
   *
   * @public
   */
  GlobalNetworkId: string | undefined;

  /**
   * The Amazon Resource Names (ARNs) of one or more transit gateways. The maximum is 10.
   *
   * @public
   */
  TransitGatewayArns?: string[] | undefined;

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
export interface GetTransitGatewayRegistrationsResponse {
  /**
   * The transit gateway registrations.
   *
   * @public
   */
  TransitGatewayRegistrations?: TransitGatewayRegistration[] | undefined;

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
export interface GetTransitGatewayRouteTableAttachmentRequest {
  /**
   * The ID of the transit gateway route table attachment.
   *
   * @public
   */
  AttachmentId: string | undefined;
}

/**
 * @public
 */
export interface GetTransitGatewayRouteTableAttachmentResponse {
  /**
   * Returns information about the transit gateway route table attachment.
   *
   * @public
   */
  TransitGatewayRouteTableAttachment?: TransitGatewayRouteTableAttachment | undefined;
}

/**
 * @public
 */
export interface GetVpcAttachmentRequest {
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
export interface GetVpcAttachmentResponse {
  /**
   * Returns details about a VPC attachment.
   *
   * @public
   */
  VpcAttachment?: VpcAttachment | undefined;
}

/**
 * @public
 */
export interface ListAttachmentNatConfigurationsRequest {
  /**
   * The ID of a core network. Returns the NAT configurations of attachments in the core network that support NAT.
   *
   * @public
   */
  CoreNetworkId?: string | undefined;

  /**
   * The ID of an attachment. Returns the NAT configuration of the specified attachment. If you specify both an attachment ID and a core
   * network ID, the attachment ID is used.
   *
   * @public
   */
  AttachmentId?: string | undefined;

  /**
   * The filters to apply to the results. Values for the same filter are joined with OR, and different filters are joined with AND. You can
   * specify up to 10 filter values in total. The following filters are supported:
   *
   * - `nat-gateway-support`: The state of NAT gateway support on the attachment, for example `ENABLED`.
   * - `nat-system-route-support`: Whether system routes are installed for the attachment, `true` or `false`.
   * - `rule-number`: The rule number of a NAT rule.
   * - `match-source-cidr`: The source CIDR block of a NAT rule. The value must exactly match the CIDR block of the rule.
   * - `nat-cidr`: The NAT CIDR block of a NAT rule. The value must exactly match the CIDR block of the rule.
   * - `nat-rule-state`: The state of a NAT rule, for example `ACTIVATED`.
   *
   * @public
   */
  Filters?: Record<string, string[]> | undefined;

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
export interface ListAttachmentNatConfigurationsResponse {
  /**
   * The NAT configurations of the attachments.
   *
   * @public
   */
  AttachmentNatConfigurations: AttachmentNatConfiguration[] | undefined;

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
export interface ListAttachmentRoutingPolicyAssociationsRequest {
  /**
   * The ID of the core network to list attachment routing policy associations for.
   *
   * @public
   */
  CoreNetworkId: string | undefined;

  /**
   * The ID of a specific attachment to filter the routing policy associations.
   *
   * @public
   */
  AttachmentId?: string | undefined;

  /**
   * The maximum number of results to return in a single page.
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
export interface ListAttachmentRoutingPolicyAssociationsResponse {
  /**
   * The list of attachment routing policy associations.
   *
   * @public
   */
  AttachmentRoutingPolicyAssociations?: AttachmentRoutingPolicyAssociationSummary[] | undefined;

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
export interface ListAttachmentsRequest {
  /**
   * The ID of a core network.
   *
   * @public
   */
  CoreNetworkId?: string | undefined;

  /**
   * The type of attachment.
   *
   * @public
   */
  AttachmentType?: AttachmentType | undefined;

  /**
   * The Region where the edge is located.
   *
   * @public
   */
  EdgeLocation?: string | undefined;

  /**
   * The state of the attachment.
   *
   * @public
   */
  State?: AttachmentState | undefined;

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
export interface ListAttachmentsResponse {
  /**
   * Describes the list of attachments.
   *
   * @public
   */
  Attachments?: Attachment[] | undefined;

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
export interface ListConnectPeersRequest {
  /**
   * The ID of a core network.
   *
   * @public
   */
  CoreNetworkId?: string | undefined;

  /**
   * The ID of the attachment.
   *
   * @public
   */
  ConnectAttachmentId?: string | undefined;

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
export interface ListConnectPeersResponse {
  /**
   * Describes the Connect peers.
   *
   * @public
   */
  ConnectPeers?: ConnectPeerSummary[] | undefined;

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
export interface ListContextChangesRequest {
  /**
   * The ID of the context store.
   *
   * @public
   */
  ContextStoreId: string | undefined;

  /**
   * The version to return changes from. Specify a version returned by `ListContexts`, `GetContextVersion`, or the `ToVersionId` of a
   * previous `ListContextChanges` request. If the version is no longer available, the request fails, and you must call `ListContexts` to
   * get the current context entries.
   *
   * @public
   */
  FromVersionId: string | undefined;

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
export interface ListContextChangesResponse {
  /**
   * The context entries that were added or removed.
   *
   * @public
   */
  ContextChanges?: ContextChange[] | undefined;

  /**
   * The version that the changes start from.
   *
   * @public
   */
  FromVersionId?: string | undefined;

  /**
   * The version that the changes bring the context entries up to. To get later changes, specify this value as `FromVersionId` in your next
   * request. All pages of the same request return the same version.
   *
   * @public
   */
  ToVersionId?: string | undefined;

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
export interface ListContextsRequest {
  /**
   * The ID of the context store.
   *
   * @public
   */
  ContextStoreId: string | undefined;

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
export interface ListContextsResponse {
  /**
   * The context entries.
   *
   * @public
   */
  Contexts?: ContextEntry[] | undefined;

  /**
   * The token for the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The version of the returned context entries. All pages of the same request return the same version.
   *
   * @public
   */
  VersionId?: string | undefined;
}

/**
 * @public
 */
export interface ListContextStoreAssociationsRequest {
  /**
   * The ID of the context store.
   *
   * @public
   */
  ContextStoreId: string | undefined;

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
export interface ListContextStoreAssociationsResponse {
  /**
   * The context store associations.
   *
   * @public
   */
  ContextStoreAssociations?: ContextStoreAssociation[] | undefined;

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
export interface ListContextStoresRequest {
  /**
   * The ID of a global network. If you specify this parameter, only the context stores in the global network are returned.
   *
   * @public
   */
  GlobalNetworkId?: string | undefined;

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
export interface ListContextStoresResponse {
  /**
   * The context stores.
   *
   * @public
   */
  ContextStores?: ContextStore[] | undefined;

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
export interface ListCoreNetworkDryRunRoutesRequest {
  /**
   * The ID of the core network.
   *
   * @public
   */
  CoreNetworkId: string | undefined;

  /**
   * The edge location to return routes for.
   *
   * @public
   */
  EdgeLocation: string | undefined;

  /**
   * The name of the segment to return routes for. You must specify either `SegmentName` or `NetworkFunctionGroupName`, but not both.
   *
   * @public
   */
  SegmentName?: string | undefined;

  /**
   * The name of the network function group to return routes for. You must specify either `SegmentName` or `NetworkFunctionGroupName`, but
   * not both.
   *
   * @public
   */
  NetworkFunctionGroupName?: string | undefined;

  /**
   * The ID of the policy version that the dry run was started for.
   *
   * @public
   */
  PolicyVersionId: number | undefined;

  /**
   * The Classless Inter-Domain Routing (CIDR) blocks that the routes must exactly match. You can specify up to 10 values.
   *
   * @public
   */
  ExactCidrMatches?: string[] | undefined;

  /**
   * The CIDR blocks for which to return the most specific route (longest prefix match). You can specify up to 10 values.
   *
   * @public
   */
  LongestPrefixMatches?: string[] | undefined;

  /**
   * The CIDR blocks that the CIDR blocks of the routes must be subnets of. You can specify up to 10 values.
   *
   * @public
   */
  SubnetOfMatches?: string[] | undefined;

  /**
   * The CIDR blocks that the CIDR blocks of the routes must encompass. For example, if you specify 10.24.34.0/23, the results
   * include 10.24.34.0/22. You can specify up to 10 values.
   *
   * @public
   */
  SupernetOfMatches?: string[] | undefined;

  /**
   * The IDs of the prefix lists that the routes must belong to. You can specify up to 10 values.
   *
   * @public
   */
  PrefixListIds?: string[] | undefined;

  /**
   * The states of the routes to return. You can specify up to 10 values.
   *
   * @public
   */
  States?: RouteState[] | undefined;

  /**
   * The types of the routes to return. You can specify up to 10 values.
   *
   * @public
   */
  Types?: RouteType[] | undefined;

  /**
   * Filters the routes by destination. Possible values: `TRANSIT_GATEWAY_ATTACHMENT_ID`, `RESOURCE_ID`, or `RESOURCE_TYPE`. You can specify
   * up to 20 filters, with up to 20 values for each filter.
   *
   * @public
   */
  DestinationFilters?: Record<string, string[]> | undefined;

  /**
   * The change states that the routes must have. For a description of each change state, see `NetworkRoute$DryRunChangeState`.
   *
   * @public
   */
  DryRunChangeStates?: DryRunChangeState[] | undefined;

  /**
   * Specifies whether to return only overlapping routes.
   *
   * @public
   */
  IsOverlappingRoute?: boolean | undefined;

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
export interface ListCoreNetworkDryRunRoutesResponse {
  /**
   * The routes that the policy version produces.
   *
   * @public
   */
  NetworkRoutes?: NetworkRoute[] | undefined;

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
export interface ListCoreNetworkPolicyVersionsRequest {
  /**
   * The ID of a core network.
   *
   * @public
   */
  CoreNetworkId: string | undefined;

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
export interface ListCoreNetworkPolicyVersionsResponse {
  /**
   * Describes core network policy versions.
   *
   * @public
   */
  CoreNetworkPolicyVersions?: CoreNetworkPolicyVersion[] | undefined;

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
export interface ListCoreNetworkPrefixListAssociationsRequest {
  /**
   * The ID of the core network to list prefix list associations for.
   *
   * @public
   */
  CoreNetworkId: string | undefined;

  /**
   * The ARN of a specific prefix list to filter the associations.
   *
   * @public
   */
  PrefixListArn?: string | undefined;

  /**
   * The maximum number of results to return in a single page.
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
 * Information about a prefix list association with a core network.
 *
 * @public
 */
export interface PrefixListAssociation {
  /**
   * The ID of the core network in the association.
   *
   * @public
   */
  CoreNetworkId?: string | undefined;

  /**
   * The ARN of the prefix list in the association.
   *
   * @public
   */
  PrefixListArn?: string | undefined;

  /**
   * The alias of the prefix list in the association.
   *
   * @public
   */
  PrefixListAlias?: string | undefined;
}

/**
 * @public
 */
export interface ListCoreNetworkPrefixListAssociationsResponse {
  /**
   * The list of prefix list associations for the core network.
   *
   * @public
   */
  PrefixListAssociations?: PrefixListAssociation[] | undefined;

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
export interface ListCoreNetworkRoutingInformationRequest {
  /**
   * The ID of the core network to retrieve routing information for.
   *
   * @public
   */
  CoreNetworkId: string | undefined;

  /**
   * The name of the segment to filter routing information by.
   *
   * @public
   */
  SegmentName: string | undefined;

  /**
   * The edge location to filter routing information by.
   *
   * @public
   */
  EdgeLocation: string | undefined;

  /**
   * Filters to apply based on next hop information. Each filter value must exactly match the corresponding next hop value. Values for the
   * same filter are joined with OR, and different filters are joined with AND. The following filters are supported:
   *
   * - `core-network-attachment-id`: The ID of the core network attachment for the next hop, for example `attachment-0123456789abcdef0`.
   * - `segment-name`: The name of the segment for the next hop.
   * - `edge-location`: The edge location for the next hop, for example `us-east-1`.
   * - `resource-id`: The ID of the resource for the next hop.
   * - `resource-type`: The type of resource for the next hop. The possible values are `vpc`, `vpn`, `connect-peer`,
   *   `direct-connect-gateway`, `transit-gateway-route-table`, `attachment`, and `blackhole`.
   * - `ip-address`: The IP address of the next hop. For a Site-to-Site VPN next hop, this is the outside IP address of the AWS side of the
   *   VPN tunnel. For a Connect peer next hop, this is the core network BGP address of the Connect peer. The value must be a single IPv4 or
   *   IPv6 address.
   *
   * You can specify up to 10 filter values in total across `NextHopFilters` and the other match parameters in the request. Each filter
   * value can be up to 256 characters.
   *
   * @public
   */
  NextHopFilters?: Record<string, string[]> | undefined;

  /**
   * Exact prefix values to match when filtering routing information.
   *
   * @public
   */
  ExactPrefixMatches?: string[] | undefined;

  /**
   * Filters routing information based on the longest prefix that matches each provided IP address.
   *
   * @public
   */
  LongestPrefixMatches?: string[] | undefined;

  /**
   * Prefix values to filter routing information whose prefix is a subnet of the prefixes provided.
   *
   * @public
   */
  SubnetOfMatches?: string[] | undefined;

  /**
   * Prefix values to filter routing information whose prefix is a supernet of the prefixes provided.
   *
   * @public
   */
  SupernetOfMatches?: string[] | undefined;

  /**
   * Local preference values to match when filtering routing information.
   *
   * @public
   */
  LocalPreferenceMatches?: string[] | undefined;

  /**
   * Exact AS path values to match when filtering routing information.
   *
   * @public
   */
  ExactAsPathMatches?: string[] | undefined;

  /**
   * Multi-Exit Discriminator (MED) values to match when filtering routing information.
   *
   * @public
   */
  MedMatches?: string[] | undefined;

  /**
   * BGP community values to match when filtering routing information.
   *
   * @public
   */
  CommunityMatches?: string[] | undefined;

  /**
   * The maximum number of routing information entries to return in a single page.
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
export interface ListCoreNetworkRoutingInformationResponse {
  /**
   * The list of routing information for the core network.
   *
   * @public
   */
  CoreNetworkRoutingInformation?: CoreNetworkRoutingInformation[] | undefined;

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
export interface ListCoreNetworksRequest {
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
export interface ListCoreNetworksResponse {
  /**
   * Describes the list of core networks.
   *
   * @public
   */
  CoreNetworks?: CoreNetworkSummary[] | undefined;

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
export interface ListNetworkScopePrincipalsRequest {
  /**
   * The ID of the network scope.
   *
   * @public
   */
  NetworkScopeId: string | undefined;

  /**
   * The principals to return. Only principals that are associated with the network scope are returned, so a page can contain fewer than
   * `MaxResults` principals and still include a `NextToken`. You can specify from 1 to 100 principals.
   *
   * @public
   */
  Principals?: string[] | undefined;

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
 * Describes a principal associated with a network scope.
 *
 * @public
 */
export interface NetworkScopePrincipal {
  /**
   * The ID of the network scope.
   *
   * @public
   */
  NetworkScopeId: string | undefined;

  /**
   * The principal.
   *
   * @public
   */
  Principal: string | undefined;

  /**
   * The AWS Regions of the network scope. A principal always has all of the Regions of the network scope. If the account isn't covered in a
   * Region for a reason that you must fix, `StateReason` says so.
   *
   * @public
   */
  PrincipalRegions: string[] | undefined;

  /**
   * The state of the principal. The possible values are the following:
   *
   * - `ASSOCIATING`: The principal is being associated with the network scope.
   * - `ASSOCIATED`: The principal is associated with the network scope.
   * - `FAILED`: The principal isn't covered in any Region of the network scope. If you must fix the cause, `StateReason` describes it. The
   *   association is retried, and the principal becomes `ASSOCIATED` when it's covered in at least one Region.
   * - `DISASSOCIATING`: The principal is being disassociated from the network scope.
   * - `DISASSOCIATED`: The principal is disassociated from the network scope. The network scope then removes the principal, so
   *   `ListNetworkScopePrincipals` no longer returns it.
   * - `INACTIVE`: The principal no longer qualifies for the network scope, because the account left the organization or the network scope's
   *   owner lost its standing in the organization. The network scope keeps the principal but doesn't cover it, and `StateReason` describes
   *   the cause. The principal returns to `ASSOCIATING` when the cause is resolved. This state applies only to network scopes with the
   *   `ORGANIZATIONS` access mode.
   *
   * @public
   */
  State: NetworkScopePrincipalState | undefined;

  /**
   * The reason for the current state of the principal. A reason is always returned for a principal in the `INACTIVE` state. For a principal
   * in the `FAILED` state, or in the `ASSOCIATED` state when it covers only some of the Regions of the network scope, a reason is returned
   * when the cause is one that you must fix. A reason is also returned for a principal in the `DISASSOCIATING` state when you must complete
   * a prerequisite to finish removing it.
   *
   * @public
   */
  StateReason?: NetworkScopePrincipalStateReason | undefined;
}

/**
 * @public
 */
export interface ListNetworkScopePrincipalsResponse {
  /**
   * Information about the principals.
   *
   * @public
   */
  NetworkScopePrincipals: NetworkScopePrincipal[] | undefined;

  /**
   * The token for the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}
