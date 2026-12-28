// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AgentRegistryClient } from "../AgentRegistryClient";
import {
  SearchDiscoverableRegistryRecordsCommand,
  SearchDiscoverableRegistryRecordsCommandInput,
  SearchDiscoverableRegistryRecordsCommandOutput,
} from "../commands/SearchDiscoverableRegistryRecordsCommand";
import type { AgentRegistryPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchDiscoverableRegistryRecords: (
  config: AgentRegistryPaginationConfiguration,
  input: SearchDiscoverableRegistryRecordsCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchDiscoverableRegistryRecordsCommandOutput, NonNullable<SearchDiscoverableRegistryRecordsCommandOutput["registryRecords"]>[number]> = createPaginator<
  AgentRegistryPaginationConfiguration,
  SearchDiscoverableRegistryRecordsCommandInput,
  SearchDiscoverableRegistryRecordsCommandOutput,
  NonNullable<SearchDiscoverableRegistryRecordsCommandOutput["registryRecords"]>[number]
>(AgentRegistryClient, SearchDiscoverableRegistryRecordsCommand, "nextToken", "nextToken", "maxResults", "registryRecords");
