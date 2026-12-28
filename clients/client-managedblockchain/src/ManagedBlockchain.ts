// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
  Paginator,
} from "@smithy/types";

import {
  type CreateAccessorCommandInput,
  type CreateAccessorCommandOutput,
  CreateAccessorCommand,
} from "./commands/CreateAccessorCommand";
import {
  type CreateMemberCommandInput,
  type CreateMemberCommandOutput,
  CreateMemberCommand,
} from "./commands/CreateMemberCommand";
import {
  type CreateNetworkCommandInput,
  type CreateNetworkCommandOutput,
  CreateNetworkCommand,
} from "./commands/CreateNetworkCommand";
import {
  type CreateNodeCommandInput,
  type CreateNodeCommandOutput,
  CreateNodeCommand,
} from "./commands/CreateNodeCommand";
import {
  type CreateProposalCommandInput,
  type CreateProposalCommandOutput,
  CreateProposalCommand,
} from "./commands/CreateProposalCommand";
import {
  type DeleteAccessorCommandInput,
  type DeleteAccessorCommandOutput,
  DeleteAccessorCommand,
} from "./commands/DeleteAccessorCommand";
import {
  type DeleteMemberCommandInput,
  type DeleteMemberCommandOutput,
  DeleteMemberCommand,
} from "./commands/DeleteMemberCommand";
import {
  type DeleteNodeCommandInput,
  type DeleteNodeCommandOutput,
  DeleteNodeCommand,
} from "./commands/DeleteNodeCommand";
import {
  type GetAccessorCommandInput,
  type GetAccessorCommandOutput,
  GetAccessorCommand,
} from "./commands/GetAccessorCommand";
import { type GetMemberCommandInput, type GetMemberCommandOutput, GetMemberCommand } from "./commands/GetMemberCommand";
import {
  type GetNetworkCommandInput,
  type GetNetworkCommandOutput,
  GetNetworkCommand,
} from "./commands/GetNetworkCommand";
import { type GetNodeCommandInput, type GetNodeCommandOutput, GetNodeCommand } from "./commands/GetNodeCommand";
import {
  type GetProposalCommandInput,
  type GetProposalCommandOutput,
  GetProposalCommand,
} from "./commands/GetProposalCommand";
import {
  type ListAccessorsCommandInput,
  type ListAccessorsCommandOutput,
  ListAccessorsCommand,
} from "./commands/ListAccessorsCommand";
import {
  type ListInvitationsCommandInput,
  type ListInvitationsCommandOutput,
  ListInvitationsCommand,
} from "./commands/ListInvitationsCommand";
import {
  type ListMembersCommandInput,
  type ListMembersCommandOutput,
  ListMembersCommand,
} from "./commands/ListMembersCommand";
import {
  type ListNetworksCommandInput,
  type ListNetworksCommandOutput,
  ListNetworksCommand,
} from "./commands/ListNetworksCommand";
import { type ListNodesCommandInput, type ListNodesCommandOutput, ListNodesCommand } from "./commands/ListNodesCommand";
import {
  type ListProposalsCommandInput,
  type ListProposalsCommandOutput,
  ListProposalsCommand,
} from "./commands/ListProposalsCommand";
import {
  type ListProposalVotesCommandInput,
  type ListProposalVotesCommandOutput,
  ListProposalVotesCommand,
} from "./commands/ListProposalVotesCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
import {
  type RejectInvitationCommandInput,
  type RejectInvitationCommandOutput,
  RejectInvitationCommand,
} from "./commands/RejectInvitationCommand";
import {
  type TagResourceCommandInput,
  type TagResourceCommandOutput,
  TagResourceCommand,
} from "./commands/TagResourceCommand";
import {
  type UntagResourceCommandInput,
  type UntagResourceCommandOutput,
  UntagResourceCommand,
} from "./commands/UntagResourceCommand";
import {
  type UpdateMemberCommandInput,
  type UpdateMemberCommandOutput,
  UpdateMemberCommand,
} from "./commands/UpdateMemberCommand";
import {
  type UpdateNodeCommandInput,
  type UpdateNodeCommandOutput,
  UpdateNodeCommand,
} from "./commands/UpdateNodeCommand";
import {
  type VoteOnProposalCommandInput,
  type VoteOnProposalCommandOutput,
  VoteOnProposalCommand,
} from "./commands/VoteOnProposalCommand";
import { ManagedBlockchainClient } from "./ManagedBlockchainClient";
import { paginateListAccessors } from "./pagination/ListAccessorsPaginator";
import { paginateListInvitations } from "./pagination/ListInvitationsPaginator";
import { paginateListMembers } from "./pagination/ListMembersPaginator";
import { paginateListNetworks } from "./pagination/ListNetworksPaginator";
import { paginateListNodes } from "./pagination/ListNodesPaginator";
import { paginateListProposals } from "./pagination/ListProposalsPaginator";
import { paginateListProposalVotes } from "./pagination/ListProposalVotesPaginator";

const commands = {
  CreateAccessorCommand,
  CreateMemberCommand,
  CreateNetworkCommand,
  CreateNodeCommand,
  CreateProposalCommand,
  DeleteAccessorCommand,
  DeleteMemberCommand,
  DeleteNodeCommand,
  GetAccessorCommand,
  GetMemberCommand,
  GetNetworkCommand,
  GetNodeCommand,
  GetProposalCommand,
  ListAccessorsCommand,
  ListInvitationsCommand,
  ListMembersCommand,
  ListNetworksCommand,
  ListNodesCommand,
  ListProposalsCommand,
  ListProposalVotesCommand,
  ListTagsForResourceCommand,
  RejectInvitationCommand,
  TagResourceCommand,
  UntagResourceCommand,
  UpdateMemberCommand,
  UpdateNodeCommand,
  VoteOnProposalCommand,
};
const paginators = {
  paginateListAccessors,
  paginateListInvitations,
  paginateListMembers,
  paginateListNetworks,
  paginateListNodes,
  paginateListProposals,
  paginateListProposalVotes,
};

/**
 * @public
 */
export interface ManagedBlockchainRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface ManagedBlockchain {
  /**
   * @see {@link CreateAccessorCommand}
   */
  createAccessor(
    args: CreateAccessorCommandInput,
    options?: ManagedBlockchainRequestOptions
  ): Promise<CreateAccessorCommandOutput>;
  createAccessor(
    args: CreateAccessorCommandInput,
    cb: (err: any, data?: CreateAccessorCommandOutput) => void
  ): void;
  createAccessor(
    args: CreateAccessorCommandInput,
    options: ManagedBlockchainRequestOptions,
    cb: (err: any, data?: CreateAccessorCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateMemberCommand}
   */
  createMember(
    args: CreateMemberCommandInput,
    options?: ManagedBlockchainRequestOptions
  ): Promise<CreateMemberCommandOutput>;
  createMember(
    args: CreateMemberCommandInput,
    cb: (err: any, data?: CreateMemberCommandOutput) => void
  ): void;
  createMember(
    args: CreateMemberCommandInput,
    options: ManagedBlockchainRequestOptions,
    cb: (err: any, data?: CreateMemberCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateNetworkCommand}
   */
  createNetwork(
    args: CreateNetworkCommandInput,
    options?: ManagedBlockchainRequestOptions
  ): Promise<CreateNetworkCommandOutput>;
  createNetwork(
    args: CreateNetworkCommandInput,
    cb: (err: any, data?: CreateNetworkCommandOutput) => void
  ): void;
  createNetwork(
    args: CreateNetworkCommandInput,
    options: ManagedBlockchainRequestOptions,
    cb: (err: any, data?: CreateNetworkCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateNodeCommand}
   */
  createNode(
    args: CreateNodeCommandInput,
    options?: ManagedBlockchainRequestOptions
  ): Promise<CreateNodeCommandOutput>;
  createNode(
    args: CreateNodeCommandInput,
    cb: (err: any, data?: CreateNodeCommandOutput) => void
  ): void;
  createNode(
    args: CreateNodeCommandInput,
    options: ManagedBlockchainRequestOptions,
    cb: (err: any, data?: CreateNodeCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateProposalCommand}
   */
  createProposal(
    args: CreateProposalCommandInput,
    options?: ManagedBlockchainRequestOptions
  ): Promise<CreateProposalCommandOutput>;
  createProposal(
    args: CreateProposalCommandInput,
    cb: (err: any, data?: CreateProposalCommandOutput) => void
  ): void;
  createProposal(
    args: CreateProposalCommandInput,
    options: ManagedBlockchainRequestOptions,
    cb: (err: any, data?: CreateProposalCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAccessorCommand}
   */
  deleteAccessor(
    args: DeleteAccessorCommandInput,
    options?: ManagedBlockchainRequestOptions
  ): Promise<DeleteAccessorCommandOutput>;
  deleteAccessor(
    args: DeleteAccessorCommandInput,
    cb: (err: any, data?: DeleteAccessorCommandOutput) => void
  ): void;
  deleteAccessor(
    args: DeleteAccessorCommandInput,
    options: ManagedBlockchainRequestOptions,
    cb: (err: any, data?: DeleteAccessorCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteMemberCommand}
   */
  deleteMember(
    args: DeleteMemberCommandInput,
    options?: ManagedBlockchainRequestOptions
  ): Promise<DeleteMemberCommandOutput>;
  deleteMember(
    args: DeleteMemberCommandInput,
    cb: (err: any, data?: DeleteMemberCommandOutput) => void
  ): void;
  deleteMember(
    args: DeleteMemberCommandInput,
    options: ManagedBlockchainRequestOptions,
    cb: (err: any, data?: DeleteMemberCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteNodeCommand}
   */
  deleteNode(
    args: DeleteNodeCommandInput,
    options?: ManagedBlockchainRequestOptions
  ): Promise<DeleteNodeCommandOutput>;
  deleteNode(
    args: DeleteNodeCommandInput,
    cb: (err: any, data?: DeleteNodeCommandOutput) => void
  ): void;
  deleteNode(
    args: DeleteNodeCommandInput,
    options: ManagedBlockchainRequestOptions,
    cb: (err: any, data?: DeleteNodeCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAccessorCommand}
   */
  getAccessor(
    args: GetAccessorCommandInput,
    options?: ManagedBlockchainRequestOptions
  ): Promise<GetAccessorCommandOutput>;
  getAccessor(
    args: GetAccessorCommandInput,
    cb: (err: any, data?: GetAccessorCommandOutput) => void
  ): void;
  getAccessor(
    args: GetAccessorCommandInput,
    options: ManagedBlockchainRequestOptions,
    cb: (err: any, data?: GetAccessorCommandOutput) => void
  ): void;

  /**
   * @see {@link GetMemberCommand}
   */
  getMember(
    args: GetMemberCommandInput,
    options?: ManagedBlockchainRequestOptions
  ): Promise<GetMemberCommandOutput>;
  getMember(
    args: GetMemberCommandInput,
    cb: (err: any, data?: GetMemberCommandOutput) => void
  ): void;
  getMember(
    args: GetMemberCommandInput,
    options: ManagedBlockchainRequestOptions,
    cb: (err: any, data?: GetMemberCommandOutput) => void
  ): void;

  /**
   * @see {@link GetNetworkCommand}
   */
  getNetwork(
    args: GetNetworkCommandInput,
    options?: ManagedBlockchainRequestOptions
  ): Promise<GetNetworkCommandOutput>;
  getNetwork(
    args: GetNetworkCommandInput,
    cb: (err: any, data?: GetNetworkCommandOutput) => void
  ): void;
  getNetwork(
    args: GetNetworkCommandInput,
    options: ManagedBlockchainRequestOptions,
    cb: (err: any, data?: GetNetworkCommandOutput) => void
  ): void;

  /**
   * @see {@link GetNodeCommand}
   */
  getNode(
    args: GetNodeCommandInput,
    options?: ManagedBlockchainRequestOptions
  ): Promise<GetNodeCommandOutput>;
  getNode(
    args: GetNodeCommandInput,
    cb: (err: any, data?: GetNodeCommandOutput) => void
  ): void;
  getNode(
    args: GetNodeCommandInput,
    options: ManagedBlockchainRequestOptions,
    cb: (err: any, data?: GetNodeCommandOutput) => void
  ): void;

  /**
   * @see {@link GetProposalCommand}
   */
  getProposal(
    args: GetProposalCommandInput,
    options?: ManagedBlockchainRequestOptions
  ): Promise<GetProposalCommandOutput>;
  getProposal(
    args: GetProposalCommandInput,
    cb: (err: any, data?: GetProposalCommandOutput) => void
  ): void;
  getProposal(
    args: GetProposalCommandInput,
    options: ManagedBlockchainRequestOptions,
    cb: (err: any, data?: GetProposalCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAccessorsCommand}
   */
  listAccessors(): Promise<ListAccessorsCommandOutput>;
  listAccessors(
    args: ListAccessorsCommandInput,
    options?: ManagedBlockchainRequestOptions
  ): Promise<ListAccessorsCommandOutput>;
  listAccessors(
    args: ListAccessorsCommandInput,
    cb: (err: any, data?: ListAccessorsCommandOutput) => void
  ): void;
  listAccessors(
    args: ListAccessorsCommandInput,
    options: ManagedBlockchainRequestOptions,
    cb: (err: any, data?: ListAccessorsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListInvitationsCommand}
   */
  listInvitations(): Promise<ListInvitationsCommandOutput>;
  listInvitations(
    args: ListInvitationsCommandInput,
    options?: ManagedBlockchainRequestOptions
  ): Promise<ListInvitationsCommandOutput>;
  listInvitations(
    args: ListInvitationsCommandInput,
    cb: (err: any, data?: ListInvitationsCommandOutput) => void
  ): void;
  listInvitations(
    args: ListInvitationsCommandInput,
    options: ManagedBlockchainRequestOptions,
    cb: (err: any, data?: ListInvitationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListMembersCommand}
   */
  listMembers(
    args: ListMembersCommandInput,
    options?: ManagedBlockchainRequestOptions
  ): Promise<ListMembersCommandOutput>;
  listMembers(
    args: ListMembersCommandInput,
    cb: (err: any, data?: ListMembersCommandOutput) => void
  ): void;
  listMembers(
    args: ListMembersCommandInput,
    options: ManagedBlockchainRequestOptions,
    cb: (err: any, data?: ListMembersCommandOutput) => void
  ): void;

  /**
   * @see {@link ListNetworksCommand}
   */
  listNetworks(): Promise<ListNetworksCommandOutput>;
  listNetworks(
    args: ListNetworksCommandInput,
    options?: ManagedBlockchainRequestOptions
  ): Promise<ListNetworksCommandOutput>;
  listNetworks(
    args: ListNetworksCommandInput,
    cb: (err: any, data?: ListNetworksCommandOutput) => void
  ): void;
  listNetworks(
    args: ListNetworksCommandInput,
    options: ManagedBlockchainRequestOptions,
    cb: (err: any, data?: ListNetworksCommandOutput) => void
  ): void;

  /**
   * @see {@link ListNodesCommand}
   */
  listNodes(
    args: ListNodesCommandInput,
    options?: ManagedBlockchainRequestOptions
  ): Promise<ListNodesCommandOutput>;
  listNodes(
    args: ListNodesCommandInput,
    cb: (err: any, data?: ListNodesCommandOutput) => void
  ): void;
  listNodes(
    args: ListNodesCommandInput,
    options: ManagedBlockchainRequestOptions,
    cb: (err: any, data?: ListNodesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListProposalsCommand}
   */
  listProposals(
    args: ListProposalsCommandInput,
    options?: ManagedBlockchainRequestOptions
  ): Promise<ListProposalsCommandOutput>;
  listProposals(
    args: ListProposalsCommandInput,
    cb: (err: any, data?: ListProposalsCommandOutput) => void
  ): void;
  listProposals(
    args: ListProposalsCommandInput,
    options: ManagedBlockchainRequestOptions,
    cb: (err: any, data?: ListProposalsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListProposalVotesCommand}
   */
  listProposalVotes(
    args: ListProposalVotesCommandInput,
    options?: ManagedBlockchainRequestOptions
  ): Promise<ListProposalVotesCommandOutput>;
  listProposalVotes(
    args: ListProposalVotesCommandInput,
    cb: (err: any, data?: ListProposalVotesCommandOutput) => void
  ): void;
  listProposalVotes(
    args: ListProposalVotesCommandInput,
    options: ManagedBlockchainRequestOptions,
    cb: (err: any, data?: ListProposalVotesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: ManagedBlockchainRequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: ManagedBlockchainRequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link RejectInvitationCommand}
   */
  rejectInvitation(
    args: RejectInvitationCommandInput,
    options?: ManagedBlockchainRequestOptions
  ): Promise<RejectInvitationCommandOutput>;
  rejectInvitation(
    args: RejectInvitationCommandInput,
    cb: (err: any, data?: RejectInvitationCommandOutput) => void
  ): void;
  rejectInvitation(
    args: RejectInvitationCommandInput,
    options: ManagedBlockchainRequestOptions,
    cb: (err: any, data?: RejectInvitationCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: ManagedBlockchainRequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: ManagedBlockchainRequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: ManagedBlockchainRequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: ManagedBlockchainRequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateMemberCommand}
   */
  updateMember(
    args: UpdateMemberCommandInput,
    options?: ManagedBlockchainRequestOptions
  ): Promise<UpdateMemberCommandOutput>;
  updateMember(
    args: UpdateMemberCommandInput,
    cb: (err: any, data?: UpdateMemberCommandOutput) => void
  ): void;
  updateMember(
    args: UpdateMemberCommandInput,
    options: ManagedBlockchainRequestOptions,
    cb: (err: any, data?: UpdateMemberCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateNodeCommand}
   */
  updateNode(
    args: UpdateNodeCommandInput,
    options?: ManagedBlockchainRequestOptions
  ): Promise<UpdateNodeCommandOutput>;
  updateNode(
    args: UpdateNodeCommandInput,
    cb: (err: any, data?: UpdateNodeCommandOutput) => void
  ): void;
  updateNode(
    args: UpdateNodeCommandInput,
    options: ManagedBlockchainRequestOptions,
    cb: (err: any, data?: UpdateNodeCommandOutput) => void
  ): void;

  /**
   * @see {@link VoteOnProposalCommand}
   */
  voteOnProposal(
    args: VoteOnProposalCommandInput,
    options?: ManagedBlockchainRequestOptions
  ): Promise<VoteOnProposalCommandOutput>;
  voteOnProposal(
    args: VoteOnProposalCommandInput,
    cb: (err: any, data?: VoteOnProposalCommandOutput) => void
  ): void;
  voteOnProposal(
    args: VoteOnProposalCommandInput,
    options: ManagedBlockchainRequestOptions,
    cb: (err: any, data?: VoteOnProposalCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAccessorsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAccessorsCommandOutput}.
   */
  paginateListAccessors(
    args?: ListAccessorsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAccessorsCommandOutput, NonNullable<ListAccessorsCommandOutput["Accessors"]>[number]>;

  /**
   * @see {@link ListInvitationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListInvitationsCommandOutput}.
   */
  paginateListInvitations(
    args?: ListInvitationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListInvitationsCommandOutput>;

  /**
   * @see {@link ListMembersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListMembersCommandOutput}.
   */
  paginateListMembers(
    args: ListMembersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListMembersCommandOutput>;

  /**
   * @see {@link ListNetworksCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListNetworksCommandOutput}.
   */
  paginateListNetworks(
    args?: ListNetworksCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListNetworksCommandOutput>;

  /**
   * @see {@link ListNodesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListNodesCommandOutput}.
   */
  paginateListNodes(
    args: ListNodesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListNodesCommandOutput>;

  /**
   * @see {@link ListProposalsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListProposalsCommandOutput}.
   */
  paginateListProposals(
    args: ListProposalsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListProposalsCommandOutput>;

  /**
   * @see {@link ListProposalVotesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListProposalVotesCommandOutput}.
   */
  paginateListProposalVotes(
    args: ListProposalVotesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListProposalVotesCommandOutput>;
}

/**
 * Amazon Managed Blockchain is a fully managed service for creating and managing blockchain networks using open-source frameworks.
 * Blockchain allows you to build applications where multiple parties can securely and transparently run transactions and share data
 * without the need for a trusted, central authority.
 *
 * Managed Blockchain supports the Hyperledger Fabric and Ethereum open-source frameworks. Because of fundamental differences between the
 * frameworks, some API actions or data types may only apply in the context of one framework and not the other. For example, actions
 * related to Hyperledger Fabric network members such as `CreateMember` and `DeleteMember` don't apply to Ethereum.
 *
 * The description for each action indicates the framework or frameworks to which it applies. Data types and properties that apply only in
 * the context of a particular framework are similarly indicated.
 *
 * @public
 */
export class ManagedBlockchain extends ManagedBlockchainClient implements ManagedBlockchain {}
createAggregatedClient(commands, ManagedBlockchain, { paginators });
