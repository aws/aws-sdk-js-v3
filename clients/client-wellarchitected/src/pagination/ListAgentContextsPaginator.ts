// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAgentContextsCommand,
  ListAgentContextsCommandInput,
  ListAgentContextsCommandOutput,
} from "../commands/ListAgentContextsCommand";
import { WellArchitectedClient } from "../WellArchitectedClient";
import type { WellArchitectedPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAgentContexts: (
  config: WellArchitectedPaginationConfiguration,
  input: ListAgentContextsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAgentContextsCommandOutput, NonNullable<ListAgentContextsCommandOutput["items"]>[number]> = createPaginator<
  WellArchitectedPaginationConfiguration,
  ListAgentContextsCommandInput,
  ListAgentContextsCommandOutput,
  NonNullable<ListAgentContextsCommandOutput["items"]>[number]
>(WellArchitectedClient, ListAgentContextsCommand, "nextToken", "nextToken", "maxResults", "items");
