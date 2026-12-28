// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AgentDiscoveryClient } from "../AgentDiscoveryClient";
import {
  SearchPublicRecordsCommand,
  SearchPublicRecordsCommandInput,
  SearchPublicRecordsCommandOutput,
} from "../commands/SearchPublicRecordsCommand";
import type { AgentDiscoveryPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchPublicRecords: (
  config: AgentDiscoveryPaginationConfiguration,
  input: SearchPublicRecordsCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchPublicRecordsCommandOutput, NonNullable<SearchPublicRecordsCommandOutput["records"]>[number]> = createPaginator<
  AgentDiscoveryPaginationConfiguration,
  SearchPublicRecordsCommandInput,
  SearchPublicRecordsCommandOutput,
  NonNullable<SearchPublicRecordsCommandOutput["records"]>[number]
>(AgentDiscoveryClient, SearchPublicRecordsCommand, "nextToken", "nextToken", "maxResults", "records");
