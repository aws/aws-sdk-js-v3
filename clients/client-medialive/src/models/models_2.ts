// smithy-typescript generated code
import type {
  NetworkState,
  NodeConnectionState,
  NodeRole,
  NodeState,
  SdiSourceMode,
  SdiSourceType,
  UpdateNodeStateShape,
} from "./enums";
import type {
  IpPool,
  IpPoolUpdateRequest,
  NodeInterfaceMapping,
  RenewalSettings,
  Reservation,
  Route,
  RouteUpdateRequest,
  SdiSourceMapping,
} from "./models_0";
import type {
  Multiplex,
  MultiplexProgram,
  MultiplexProgramPacketIdentifiersMap,
  MultiplexProgramSettings,
  MultiplexSettings,
  SdiSource,
} from "./models_1";

/**
 * A request to update a multiplex.
 * @public
 */
export interface UpdateMultiplexRequest {
  /**
   * ID of the multiplex to update.
   * @public
   */
  MultiplexId: string | undefined;

  /**
   * The new settings for a multiplex.
   * @public
   */
  MultiplexSettings?: MultiplexSettings | undefined;

  /**
   * Name of the multiplex.
   * @public
   */
  Name?: string | undefined;

  /**
   * Placeholder documentation for MultiplexPacketIdentifiersMapping
   * @public
   */
  PacketIdentifiersMapping?: Record<string, MultiplexProgramPacketIdentifiersMap> | undefined;
}

/**
 * Placeholder documentation for UpdateMultiplexResponse
 * @public
 */
export interface UpdateMultiplexResponse {
  /**
   * The updated multiplex.
   * @public
   */
  Multiplex?: Multiplex | undefined;
}

/**
 * A request to update a program in a multiplex.
 * @public
 */
export interface UpdateMultiplexProgramRequest {
  /**
   * The ID of the multiplex of the program to update.
   * @public
   */
  MultiplexId: string | undefined;

  /**
   * The new settings for a multiplex program.
   * @public
   */
  MultiplexProgramSettings?: MultiplexProgramSettings | undefined;

  /**
   * The name of the program to update.
   * @public
   */
  ProgramName: string | undefined;
}

/**
 * Placeholder documentation for UpdateMultiplexProgramResponse
 * @public
 */
export interface UpdateMultiplexProgramResponse {
  /**
   * The updated multiplex program.
   * @public
   */
  MultiplexProgram?: MultiplexProgram | undefined;
}

/**
 * A request to update the network.
 * @public
 */
export interface UpdateNetworkRequest {
  /**
   * Include this parameter only if you want to change the pool of IP addresses in the network. An array of IpPoolCreateRequests that
   * identify a collection of IP addresses in this network that you want to reserve for use in MediaLive Anywhere. MediaLive Anywhere uses
   * these IP addresses for Push inputs (in both Bridge and NAT networks) and for output destinations (only in Bridge networks). Each
   * IpPoolUpdateRequest specifies one CIDR block.
   * @public
   */
  IpPools?: IpPoolUpdateRequest[] | undefined;

  /**
   * Include this parameter only if you want to change the name of the Network. Specify a name that is unique in the AWS account. Names are
   * case-sensitive.
   * @public
   */
  Name?: string | undefined;

  /**
   * The ID of the network
   * @public
   */
  NetworkId: string | undefined;

  /**
   * Include this parameter only if you want to change or add routes in the Network. An array of Routes that MediaLive Anywhere needs to
   * know about in order to route encoding traffic.
   * @public
   */
  Routes?: RouteUpdateRequest[] | undefined;
}

/**
 * Placeholder documentation for UpdateNetworkResponse
 * @public
 */
export interface UpdateNetworkResponse {
  /**
   * The ARN of this Network. It is automatically assigned when the Network is created.
   * @public
   */
  Arn?: string | undefined;

  /**
   * Placeholder documentation for __listOf__string
   * @public
   */
  AssociatedClusterIds?: string[] | undefined;

  /**
   * The ID of the Network. Unique in the AWS account. The ID is the resource-id portion of the ARN.
   * @public
   */
  Id?: string | undefined;

  /**
   * An array of IpPools in your organization's network that identify a collection of IP addresses in this network that are reserved for use
   * in MediaLive Anywhere. MediaLive Anywhere uses these IP addresses for Push inputs (in both Bridge and NAT networks) and for output
   * destinations (only in Bridge networks). Each IpPool specifies one CIDR block.
   * @public
   */
  IpPools?: IpPool[] | undefined;

  /**
   * The name that you specified for the Network.
   * @public
   */
  Name?: string | undefined;

  /**
   * An array of Routes that MediaLive Anywhere needs to know about in order to route encoding traffic.
   * @public
   */
  Routes?: Route[] | undefined;

  /**
   * The current state of the Network. Only MediaLive Anywhere can change the state.
   * @public
   */
  State?: NetworkState | undefined;
}

/**
 * Used in SdiSourceMappingsUpdateRequest. One SDI source mapping. It connects one logical SdiSource to the physical SDI card and port
 * that the physical SDI source uses. You must specify all three parameters in this object.
 * @public
 */
export interface SdiSourceMappingUpdateRequest {
  /**
   * A number that uniquely identifies the SDI card on the node hardware. For information about how physical cards are identified on your
   * node hardware, see the documentation for your node hardware. The numbering always starts at 1.
   * @public
   */
  CardNumber?: number | undefined;

  /**
   * A number that uniquely identifies a port on the card. This must be an SDI port (not a timecode port, for example). For information
   * about how ports are identified on physical cards, see the documentation for your node hardware.
   * @public
   */
  ChannelNumber?: number | undefined;

  /**
   * The ID of a SDI source streaming on the given SDI capture card port.
   * @public
   */
  SdiSource?: string | undefined;
}

/**
 * A request to update the node.
 * @public
 */
export interface UpdateNodeRequest {
  /**
   * The ID of the cluster
   * @public
   */
  ClusterId: string | undefined;

  /**
   * Include this parameter only if you want to change the current name of the Node. Specify a name that is unique in the Cluster. You can't
   * change the name. Names are case-sensitive.
   * @public
   */
  Name?: string | undefined;

  /**
   * The ID of the node.
   * @public
   */
  NodeId: string | undefined;

  /**
   * The initial role of the Node in the Cluster. ACTIVE means the Node is available for encoding. BACKUP means the Node is a redundant Node
   * and might get used if an ACTIVE Node fails.
   * @public
   */
  Role?: NodeRole | undefined;

  /**
   * The mappings of a SDI capture card port to a logical SDI data stream
   * @public
   */
  SdiSourceMappings?: SdiSourceMappingUpdateRequest[] | undefined;
}

/**
 * Placeholder documentation for UpdateNodeResponse
 * @public
 */
export interface UpdateNodeResponse {
  /**
   * The ARN of the Node. It is automatically assigned when the Node is created.
   * @public
   */
  Arn?: string | undefined;

  /**
   * An array of IDs. Each ID is one ChannelPlacementGroup that is associated with this Node. Empty if the Node is not yet associated with
   * any groups.
   * @public
   */
  ChannelPlacementGroups?: string[] | undefined;

  /**
   * The ID of the Cluster that the Node belongs to.
   * @public
   */
  ClusterId?: string | undefined;

  /**
   * The current connection state of the Node.
   * @public
   */
  ConnectionState?: NodeConnectionState | undefined;

  /**
   * The unique ID of the Node. Unique in the Cluster. The ID is the resource-id portion of the ARN.
   * @public
   */
  Id?: string | undefined;

  /**
   * The ARN of the EC2 instance hosting the Node.
   * @public
   */
  InstanceArn?: string | undefined;

  /**
   * The name that you specified for the Node.
   * @public
   */
  Name?: string | undefined;

  /**
   * Documentation update needed
   * @public
   */
  NodeInterfaceMappings?: NodeInterfaceMapping[] | undefined;

  /**
   * The initial role current role of the Node in the Cluster. ACTIVE means the Node is available for encoding. BACKUP means the Node is a
   * redundant Node and might get used if an ACTIVE Node fails.
   * @public
   */
  Role?: NodeRole | undefined;

  /**
   * The current state of the Node.
   * @public
   */
  State?: NodeState | undefined;

  /**
   * An array of SDI source mappings. Each mapping connects one logical SdiSource to the physical SDI card and port that the physical SDI
   * source uses.
   * @public
   */
  SdiSourceMappings?: SdiSourceMapping[] | undefined;
}

/**
 * A request to update the state of a node.
 * @public
 */
export interface UpdateNodeStateRequest {
  /**
   * The ID of the cluster
   * @public
   */
  ClusterId: string | undefined;

  /**
   * The ID of the node.
   * @public
   */
  NodeId: string | undefined;

  /**
   * The state to apply to the Node. Set to ACTIVE (COMMISSIONED) to indicate that the Node is deployable. MediaLive Anywhere will consider
   * this node it needs a Node to run a Channel on, or when it needs a Node to promote from a backup node to an active node. Set to DRAINING
   * to isolate the Node so that MediaLive Anywhere won't use it.
   * @public
   */
  State?: UpdateNodeStateShape | undefined;
}

/**
 * Placeholder documentation for UpdateNodeStateResponse
 * @public
 */
export interface UpdateNodeStateResponse {
  /**
   * The ARN of the Node. It is automatically assigned when the Node is created.
   * @public
   */
  Arn?: string | undefined;

  /**
   * An array of IDs. Each ID is one ChannelPlacementGroup that is associated with this Node. Empty if the Node is not yet associated with
   * any groups.
   * @public
   */
  ChannelPlacementGroups?: string[] | undefined;

  /**
   * The ID of the Cluster that the Node belongs to.
   * @public
   */
  ClusterId?: string | undefined;

  /**
   * The current connection state of the Node.
   * @public
   */
  ConnectionState?: NodeConnectionState | undefined;

  /**
   * The unique ID of the Node. Unique in the Cluster. The ID is the resource-id portion of the ARN.
   * @public
   */
  Id?: string | undefined;

  /**
   * The ARN of the EC2 instance hosting the Node.
   * @public
   */
  InstanceArn?: string | undefined;

  /**
   * The name that you specified for the Node.
   * @public
   */
  Name?: string | undefined;

  /**
   * Documentation update needed
   * @public
   */
  NodeInterfaceMappings?: NodeInterfaceMapping[] | undefined;

  /**
   * The initial role current role of the Node in the Cluster. ACTIVE means the Node is available for encoding. BACKUP means the Node is a
   * redundant Node and might get used if an ACTIVE Node fails.
   * @public
   */
  Role?: NodeRole | undefined;

  /**
   * The current state of the Node.
   * @public
   */
  State?: NodeState | undefined;

  /**
   * An array of SDI source mappings. Each mapping connects one logical SdiSource to the physical SDI card and port that the physical SDI
   * source uses.
   * @public
   */
  SdiSourceMappings?: SdiSourceMapping[] | undefined;
}

/**
 * Request to update a reservation
 * @public
 */
export interface UpdateReservationRequest {
  /**
   * Name of the reservation
   * @public
   */
  Name?: string | undefined;

  /**
   * Renewal settings for the reservation
   * @public
   */
  RenewalSettings?: RenewalSettings | undefined;

  /**
   * Unique reservation ID, e.g. '1234567'
   * @public
   */
  ReservationId: string | undefined;
}

/**
 * Placeholder documentation for UpdateReservationResponse
 * @public
 */
export interface UpdateReservationResponse {
  /**
   * Reserved resources available to use
   * @public
   */
  Reservation?: Reservation | undefined;
}

/**
 * A request to update the SdiSource.
 * @public
 */
export interface UpdateSdiSourceRequest {
  /**
   * Include this parameter only if you want to change the name of the SdiSource. Specify a name that is unique in the AWS account. We
   * recommend you assign a name that describes the source, for example curling-cameraA. Names are case-sensitive.
   * @public
   */
  Mode?: SdiSourceMode | undefined;

  /**
   * Include this parameter only if you want to change the name of the SdiSource. Specify a name that is unique in the AWS account. We
   * recommend you assign a name that describes the source, for example curling-cameraA. Names are case-sensitive.
   * @public
   */
  Name?: string | undefined;

  /**
   * The ID of the SdiSource
   * @public
   */
  SdiSourceId: string | undefined;

  /**
   * Include this parameter only if you want to change the mode. Specify the type of the SDI source: SINGLE: The source is a single-link
   * source. QUAD: The source is one part of a quad-link source.
   * @public
   */
  Type?: SdiSourceType | undefined;
}

/**
 * Placeholder documentation for UpdateSdiSourceResponse
 * @public
 */
export interface UpdateSdiSourceResponse {
  /**
   * Settings for the SDI source.
   * @public
   */
  SdiSource?: SdiSource | undefined;
}
