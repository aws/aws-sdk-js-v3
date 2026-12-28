// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListMemoriesCommand,
  ListMemoriesCommandInput,
  ListMemoriesCommandOutput,
} from "../commands/ListMemoriesCommand";
import { OpenSearchMemoryClient } from "../OpenSearchMemoryClient";
import type { OpenSearchMemoryPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMemories: (
  config: OpenSearchMemoryPaginationConfiguration,
  input: ListMemoriesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMemoriesCommandOutput, NonNullable<ListMemoriesCommandOutput["memories"]>[number]> = createPaginator<
  OpenSearchMemoryPaginationConfiguration,
  ListMemoriesCommandInput,
  ListMemoriesCommandOutput,
  NonNullable<ListMemoriesCommandOutput["memories"]>[number]
>(OpenSearchMemoryClient, ListMemoriesCommand, "nextToken", "nextToken", "maxResults", "memories");
