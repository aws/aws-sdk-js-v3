// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchEventsCommand,
  SearchEventsCommandInput,
  SearchEventsCommandOutput,
} from "../commands/SearchEventsCommand";
import { OpenSearchMemoryClient } from "../OpenSearchMemoryClient";
import type { OpenSearchMemoryPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchEvents: (
  config: OpenSearchMemoryPaginationConfiguration,
  input: SearchEventsCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchEventsCommandOutput, NonNullable<SearchEventsCommandOutput["events"]>[number]> = createPaginator<
  OpenSearchMemoryPaginationConfiguration,
  SearchEventsCommandInput,
  SearchEventsCommandOutput,
  NonNullable<SearchEventsCommandOutput["events"]>[number]
>(OpenSearchMemoryClient, SearchEventsCommand, "nextToken", "nextToken", "maxResults", "events");
