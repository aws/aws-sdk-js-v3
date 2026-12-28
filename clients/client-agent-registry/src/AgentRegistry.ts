// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
} from "@smithy/types";

import { AgentRegistryClient } from "./AgentRegistryClient";
import {
  type BatchGetDiscoverableRegistryRecordCommandInput,
  type BatchGetDiscoverableRegistryRecordCommandOutput,
  BatchGetDiscoverableRegistryRecordCommand,
} from "./commands/BatchGetDiscoverableRegistryRecordCommand";
import {
  type ListDiscoverableRegistryRecordsCommandInput,
  type ListDiscoverableRegistryRecordsCommandOutput,
  ListDiscoverableRegistryRecordsCommand,
} from "./commands/ListDiscoverableRegistryRecordsCommand";
import {
  type SearchDiscoverableRegistryRecordsCommandInput,
  type SearchDiscoverableRegistryRecordsCommandOutput,
  SearchDiscoverableRegistryRecordsCommand,
} from "./commands/SearchDiscoverableRegistryRecordsCommand";
import { paginateListDiscoverableRegistryRecords } from "./pagination/ListDiscoverableRegistryRecordsPaginator";
import { paginateSearchDiscoverableRegistryRecords } from "./pagination/SearchDiscoverableRegistryRecordsPaginator";

const commands = {
  BatchGetDiscoverableRegistryRecordCommand,
  ListDiscoverableRegistryRecordsCommand,
  SearchDiscoverableRegistryRecordsCommand,
};
const paginators = {
  paginateListDiscoverableRegistryRecords,
  paginateSearchDiscoverableRegistryRecords,
};

/**
 * @public
 */
export interface AgentRegistryRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface AgentRegistry {
  /**
   * @see {@link BatchGetDiscoverableRegistryRecordCommand}
   */
  batchGetDiscoverableRegistryRecord(
    args: BatchGetDiscoverableRegistryRecordCommandInput,
    options?: AgentRegistryRequestOptions
  ): Promise<BatchGetDiscoverableRegistryRecordCommandOutput>;
  batchGetDiscoverableRegistryRecord(
    args: BatchGetDiscoverableRegistryRecordCommandInput,
    cb: (err: any, data?: BatchGetDiscoverableRegistryRecordCommandOutput) => void
  ): void;
  batchGetDiscoverableRegistryRecord(
    args: BatchGetDiscoverableRegistryRecordCommandInput,
    options: AgentRegistryRequestOptions,
    cb: (err: any, data?: BatchGetDiscoverableRegistryRecordCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDiscoverableRegistryRecordsCommand}
   */
  listDiscoverableRegistryRecords(
    args: ListDiscoverableRegistryRecordsCommandInput,
    options?: AgentRegistryRequestOptions
  ): Promise<ListDiscoverableRegistryRecordsCommandOutput>;
  listDiscoverableRegistryRecords(
    args: ListDiscoverableRegistryRecordsCommandInput,
    cb: (err: any, data?: ListDiscoverableRegistryRecordsCommandOutput) => void
  ): void;
  listDiscoverableRegistryRecords(
    args: ListDiscoverableRegistryRecordsCommandInput,
    options: AgentRegistryRequestOptions,
    cb: (err: any, data?: ListDiscoverableRegistryRecordsCommandOutput) => void
  ): void;

  /**
   * @see {@link SearchDiscoverableRegistryRecordsCommand}
   */
  searchDiscoverableRegistryRecords(
    args: SearchDiscoverableRegistryRecordsCommandInput,
    options?: AgentRegistryRequestOptions
  ): Promise<SearchDiscoverableRegistryRecordsCommandOutput>;
  searchDiscoverableRegistryRecords(
    args: SearchDiscoverableRegistryRecordsCommandInput,
    cb: (err: any, data?: SearchDiscoverableRegistryRecordsCommandOutput) => void
  ): void;
  searchDiscoverableRegistryRecords(
    args: SearchDiscoverableRegistryRecordsCommandInput,
    options: AgentRegistryRequestOptions,
    cb: (err: any, data?: SearchDiscoverableRegistryRecordsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDiscoverableRegistryRecordsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDiscoverableRegistryRecordsCommandOutput}.
   */
  paginateListDiscoverableRegistryRecords(
    args: ListDiscoverableRegistryRecordsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDiscoverableRegistryRecordsCommandOutput, NonNullable<ListDiscoverableRegistryRecordsCommandOutput["registryRecords"]>[number]>;

  /**
   * @see {@link SearchDiscoverableRegistryRecordsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link SearchDiscoverableRegistryRecordsCommandOutput}.
   */
  paginateSearchDiscoverableRegistryRecords(
    args: SearchDiscoverableRegistryRecordsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<SearchDiscoverableRegistryRecordsCommandOutput, NonNullable<SearchDiscoverableRegistryRecordsCommandOutput["registryRecords"]>[number]>;
}

/**
 * Agent Registry lets callers discover, list, and retrieve approved records published to a registry.
 * @public
 */
export class AgentRegistry extends AgentRegistryClient implements AgentRegistry {}
createAggregatedClient(commands, AgentRegistry, { paginators });
