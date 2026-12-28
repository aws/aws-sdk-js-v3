// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AgentRegistryClient } from "../AgentRegistryClient";
import {
  ListDiscoverableRegistryRecordsCommand,
  ListDiscoverableRegistryRecordsCommandInput,
  ListDiscoverableRegistryRecordsCommandOutput,
} from "../commands/ListDiscoverableRegistryRecordsCommand";
import type { AgentRegistryPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDiscoverableRegistryRecords: (
  config: AgentRegistryPaginationConfiguration,
  input: ListDiscoverableRegistryRecordsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDiscoverableRegistryRecordsCommandOutput, NonNullable<ListDiscoverableRegistryRecordsCommandOutput["registryRecords"]>[number]> = createPaginator<
  AgentRegistryPaginationConfiguration,
  ListDiscoverableRegistryRecordsCommandInput,
  ListDiscoverableRegistryRecordsCommandOutput,
  NonNullable<ListDiscoverableRegistryRecordsCommandOutput["registryRecords"]>[number]
>(AgentRegistryClient, ListDiscoverableRegistryRecordsCommand, "nextToken", "nextToken", "maxResults", "registryRecords");
