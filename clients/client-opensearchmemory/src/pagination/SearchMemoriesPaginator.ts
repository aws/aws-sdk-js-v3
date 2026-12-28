// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchMemoriesCommand,
  SearchMemoriesCommandInput,
  SearchMemoriesCommandOutput,
} from "../commands/SearchMemoriesCommand";
import { OpenSearchMemoryClient } from "../OpenSearchMemoryClient";
import type { OpenSearchMemoryPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchMemories: (
  config: OpenSearchMemoryPaginationConfiguration,
  input: SearchMemoriesCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchMemoriesCommandOutput, NonNullable<SearchMemoriesCommandOutput["memories"]>[number]> = createPaginator<
  OpenSearchMemoryPaginationConfiguration,
  SearchMemoriesCommandInput,
  SearchMemoriesCommandOutput,
  NonNullable<SearchMemoriesCommandOutput["memories"]>[number]
>(OpenSearchMemoryClient, SearchMemoriesCommand, "nextToken", "nextToken", "maxResults", "memories");
