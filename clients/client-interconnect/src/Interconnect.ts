// smithy-typescript generated code
import { type WaiterResult, createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
  WaiterConfiguration,
} from "@smithy/types";

import {
  type AcceptConnectionProposalCommandInput,
  type AcceptConnectionProposalCommandOutput,
  AcceptConnectionProposalCommand,
} from "./commands/AcceptConnectionProposalCommand";
import {
  type CreateConnectionCommandInput,
  type CreateConnectionCommandOutput,
  CreateConnectionCommand,
} from "./commands/CreateConnectionCommand";
import {
  type DeleteConnectionCommandInput,
  type DeleteConnectionCommandOutput,
  DeleteConnectionCommand,
} from "./commands/DeleteConnectionCommand";
import {
  type DescribeConnectionProposalCommandInput,
  type DescribeConnectionProposalCommandOutput,
  DescribeConnectionProposalCommand,
} from "./commands/DescribeConnectionProposalCommand";
import {
  type GetConnectionCommandInput,
  type GetConnectionCommandOutput,
  GetConnectionCommand,
} from "./commands/GetConnectionCommand";
import {
  type GetEnvironmentCommandInput,
  type GetEnvironmentCommandOutput,
  GetEnvironmentCommand,
} from "./commands/GetEnvironmentCommand";
import {
  type GetPartnerAvailabilitySearchCommandInput,
  type GetPartnerAvailabilitySearchCommandOutput,
  GetPartnerAvailabilitySearchCommand,
} from "./commands/GetPartnerAvailabilitySearchCommand";
import {
  type ListAttachPointsCommandInput,
  type ListAttachPointsCommandOutput,
  ListAttachPointsCommand,
} from "./commands/ListAttachPointsCommand";
import {
  type ListConnectionsCommandInput,
  type ListConnectionsCommandOutput,
  ListConnectionsCommand,
} from "./commands/ListConnectionsCommand";
import {
  type ListEnvironmentsCommandInput,
  type ListEnvironmentsCommandOutput,
  ListEnvironmentsCommand,
} from "./commands/ListEnvironmentsCommand";
import {
  type ListPartnerAvailabilitySearchesCommandInput,
  type ListPartnerAvailabilitySearchesCommandOutput,
  ListPartnerAvailabilitySearchesCommand,
} from "./commands/ListPartnerAvailabilitySearchesCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
import {
  type StartPartnerAvailabilitySearchCommandInput,
  type StartPartnerAvailabilitySearchCommandOutput,
  StartPartnerAvailabilitySearchCommand,
} from "./commands/StartPartnerAvailabilitySearchCommand";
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
  type UpdateConnectionCommandInput,
  type UpdateConnectionCommandOutput,
  UpdateConnectionCommand,
} from "./commands/UpdateConnectionCommand";
import { InterconnectClient } from "./InterconnectClient";
import type { InterconnectServiceException } from "./models/InterconnectServiceException";
import { paginateListAttachPoints } from "./pagination/ListAttachPointsPaginator";
import { paginateListConnections } from "./pagination/ListConnectionsPaginator";
import { paginateListEnvironments } from "./pagination/ListEnvironmentsPaginator";
import { paginateListPartnerAvailabilitySearches } from "./pagination/ListPartnerAvailabilitySearchesPaginator";
import { waitUntilConnectionAvailable } from "./waiters/waitForConnectionAvailable";
import { waitUntilConnectionDeleted } from "./waiters/waitForConnectionDeleted";

const commands = {
  AcceptConnectionProposalCommand,
  CreateConnectionCommand,
  DeleteConnectionCommand,
  DescribeConnectionProposalCommand,
  GetConnectionCommand,
  GetEnvironmentCommand,
  GetPartnerAvailabilitySearchCommand,
  ListAttachPointsCommand,
  ListConnectionsCommand,
  ListEnvironmentsCommand,
  ListPartnerAvailabilitySearchesCommand,
  ListTagsForResourceCommand,
  StartPartnerAvailabilitySearchCommand,
  TagResourceCommand,
  UntagResourceCommand,
  UpdateConnectionCommand,
};
const paginators = {
  paginateListAttachPoints,
  paginateListConnections,
  paginateListEnvironments,
  paginateListPartnerAvailabilitySearches,
};
const waiters = {
  waitUntilConnectionAvailable,
  waitUntilConnectionDeleted,
};

/**
 * @public
 */
export interface InterconnectRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface Interconnect {
  /**
   * @see {@link AcceptConnectionProposalCommand}
   */
  acceptConnectionProposal(
    args: AcceptConnectionProposalCommandInput,
    options?: InterconnectRequestOptions
  ): Promise<AcceptConnectionProposalCommandOutput>;
  acceptConnectionProposal(
    args: AcceptConnectionProposalCommandInput,
    cb: (err: any, data?: AcceptConnectionProposalCommandOutput) => void
  ): void;
  acceptConnectionProposal(
    args: AcceptConnectionProposalCommandInput,
    options: InterconnectRequestOptions,
    cb: (err: any, data?: AcceptConnectionProposalCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateConnectionCommand}
   */
  createConnection(
    args: CreateConnectionCommandInput,
    options?: InterconnectRequestOptions
  ): Promise<CreateConnectionCommandOutput>;
  createConnection(
    args: CreateConnectionCommandInput,
    cb: (err: any, data?: CreateConnectionCommandOutput) => void
  ): void;
  createConnection(
    args: CreateConnectionCommandInput,
    options: InterconnectRequestOptions,
    cb: (err: any, data?: CreateConnectionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteConnectionCommand}
   */
  deleteConnection(
    args: DeleteConnectionCommandInput,
    options?: InterconnectRequestOptions
  ): Promise<DeleteConnectionCommandOutput>;
  deleteConnection(
    args: DeleteConnectionCommandInput,
    cb: (err: any, data?: DeleteConnectionCommandOutput) => void
  ): void;
  deleteConnection(
    args: DeleteConnectionCommandInput,
    options: InterconnectRequestOptions,
    cb: (err: any, data?: DeleteConnectionCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeConnectionProposalCommand}
   */
  describeConnectionProposal(
    args: DescribeConnectionProposalCommandInput,
    options?: InterconnectRequestOptions
  ): Promise<DescribeConnectionProposalCommandOutput>;
  describeConnectionProposal(
    args: DescribeConnectionProposalCommandInput,
    cb: (err: any, data?: DescribeConnectionProposalCommandOutput) => void
  ): void;
  describeConnectionProposal(
    args: DescribeConnectionProposalCommandInput,
    options: InterconnectRequestOptions,
    cb: (err: any, data?: DescribeConnectionProposalCommandOutput) => void
  ): void;

  /**
   * @see {@link GetConnectionCommand}
   */
  getConnection(
    args: GetConnectionCommandInput,
    options?: InterconnectRequestOptions
  ): Promise<GetConnectionCommandOutput>;
  getConnection(
    args: GetConnectionCommandInput,
    cb: (err: any, data?: GetConnectionCommandOutput) => void
  ): void;
  getConnection(
    args: GetConnectionCommandInput,
    options: InterconnectRequestOptions,
    cb: (err: any, data?: GetConnectionCommandOutput) => void
  ): void;

  /**
   * @see {@link GetEnvironmentCommand}
   */
  getEnvironment(
    args: GetEnvironmentCommandInput,
    options?: InterconnectRequestOptions
  ): Promise<GetEnvironmentCommandOutput>;
  getEnvironment(
    args: GetEnvironmentCommandInput,
    cb: (err: any, data?: GetEnvironmentCommandOutput) => void
  ): void;
  getEnvironment(
    args: GetEnvironmentCommandInput,
    options: InterconnectRequestOptions,
    cb: (err: any, data?: GetEnvironmentCommandOutput) => void
  ): void;

  /**
   * @see {@link GetPartnerAvailabilitySearchCommand}
   */
  getPartnerAvailabilitySearch(
    args: GetPartnerAvailabilitySearchCommandInput,
    options?: InterconnectRequestOptions
  ): Promise<GetPartnerAvailabilitySearchCommandOutput>;
  getPartnerAvailabilitySearch(
    args: GetPartnerAvailabilitySearchCommandInput,
    cb: (err: any, data?: GetPartnerAvailabilitySearchCommandOutput) => void
  ): void;
  getPartnerAvailabilitySearch(
    args: GetPartnerAvailabilitySearchCommandInput,
    options: InterconnectRequestOptions,
    cb: (err: any, data?: GetPartnerAvailabilitySearchCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAttachPointsCommand}
   */
  listAttachPoints(
    args: ListAttachPointsCommandInput,
    options?: InterconnectRequestOptions
  ): Promise<ListAttachPointsCommandOutput>;
  listAttachPoints(
    args: ListAttachPointsCommandInput,
    cb: (err: any, data?: ListAttachPointsCommandOutput) => void
  ): void;
  listAttachPoints(
    args: ListAttachPointsCommandInput,
    options: InterconnectRequestOptions,
    cb: (err: any, data?: ListAttachPointsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListConnectionsCommand}
   */
  listConnections(): Promise<ListConnectionsCommandOutput>;
  listConnections(
    args: ListConnectionsCommandInput,
    options?: InterconnectRequestOptions
  ): Promise<ListConnectionsCommandOutput>;
  listConnections(
    args: ListConnectionsCommandInput,
    cb: (err: any, data?: ListConnectionsCommandOutput) => void
  ): void;
  listConnections(
    args: ListConnectionsCommandInput,
    options: InterconnectRequestOptions,
    cb: (err: any, data?: ListConnectionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListEnvironmentsCommand}
   */
  listEnvironments(): Promise<ListEnvironmentsCommandOutput>;
  listEnvironments(
    args: ListEnvironmentsCommandInput,
    options?: InterconnectRequestOptions
  ): Promise<ListEnvironmentsCommandOutput>;
  listEnvironments(
    args: ListEnvironmentsCommandInput,
    cb: (err: any, data?: ListEnvironmentsCommandOutput) => void
  ): void;
  listEnvironments(
    args: ListEnvironmentsCommandInput,
    options: InterconnectRequestOptions,
    cb: (err: any, data?: ListEnvironmentsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPartnerAvailabilitySearchesCommand}
   */
  listPartnerAvailabilitySearches(): Promise<ListPartnerAvailabilitySearchesCommandOutput>;
  listPartnerAvailabilitySearches(
    args: ListPartnerAvailabilitySearchesCommandInput,
    options?: InterconnectRequestOptions
  ): Promise<ListPartnerAvailabilitySearchesCommandOutput>;
  listPartnerAvailabilitySearches(
    args: ListPartnerAvailabilitySearchesCommandInput,
    cb: (err: any, data?: ListPartnerAvailabilitySearchesCommandOutput) => void
  ): void;
  listPartnerAvailabilitySearches(
    args: ListPartnerAvailabilitySearchesCommandInput,
    options: InterconnectRequestOptions,
    cb: (err: any, data?: ListPartnerAvailabilitySearchesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: InterconnectRequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: InterconnectRequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link StartPartnerAvailabilitySearchCommand}
   */
  startPartnerAvailabilitySearch(
    args: StartPartnerAvailabilitySearchCommandInput,
    options?: InterconnectRequestOptions
  ): Promise<StartPartnerAvailabilitySearchCommandOutput>;
  startPartnerAvailabilitySearch(
    args: StartPartnerAvailabilitySearchCommandInput,
    cb: (err: any, data?: StartPartnerAvailabilitySearchCommandOutput) => void
  ): void;
  startPartnerAvailabilitySearch(
    args: StartPartnerAvailabilitySearchCommandInput,
    options: InterconnectRequestOptions,
    cb: (err: any, data?: StartPartnerAvailabilitySearchCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: InterconnectRequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: InterconnectRequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: InterconnectRequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: InterconnectRequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateConnectionCommand}
   */
  updateConnection(
    args: UpdateConnectionCommandInput,
    options?: InterconnectRequestOptions
  ): Promise<UpdateConnectionCommandOutput>;
  updateConnection(
    args: UpdateConnectionCommandInput,
    cb: (err: any, data?: UpdateConnectionCommandOutput) => void
  ): void;
  updateConnection(
    args: UpdateConnectionCommandInput,
    options: InterconnectRequestOptions,
    cb: (err: any, data?: UpdateConnectionCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAttachPointsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAttachPointsCommandOutput}.
   */
  paginateListAttachPoints(
    args: ListAttachPointsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAttachPointsCommandOutput, NonNullable<ListAttachPointsCommandOutput["attachPoints"]>[number]>;

  /**
   * @see {@link ListConnectionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListConnectionsCommandOutput}.
   */
  paginateListConnections(
    args?: ListConnectionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListConnectionsCommandOutput, NonNullable<ListConnectionsCommandOutput["connections"]>[number]>;

  /**
   * @see {@link ListEnvironmentsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListEnvironmentsCommandOutput}.
   */
  paginateListEnvironments(
    args?: ListEnvironmentsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListEnvironmentsCommandOutput, NonNullable<ListEnvironmentsCommandOutput["environments"]>[number]>;

  /**
   * @see {@link ListPartnerAvailabilitySearchesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPartnerAvailabilitySearchesCommandOutput}.
   */
  paginateListPartnerAvailabilitySearches(
    args?: ListPartnerAvailabilitySearchesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPartnerAvailabilitySearchesCommandOutput, NonNullable<ListPartnerAvailabilitySearchesCommandOutput["items"]>[number]>;

  /**
   * @see {@link GetConnectionCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilConnectionAvailable(
    args: GetConnectionCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<Interconnect>, "client">
  ): Promise<WaiterResult<GetConnectionCommandOutput>>;

  /**
   * @see {@link GetConnectionCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilConnectionDeleted(
    args: GetConnectionCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<Interconnect>, "client">
  ): Promise<WaiterResult<GetConnectionCommandOutput>>;
}

/**
 * Provides managed connections between your Amazon Web Services network resources and select partner network resources.
 *
 * @public
 */
export class Interconnect extends InterconnectClient implements Interconnect {}
createAggregatedClient(commands, Interconnect, { paginators, waiters });
