// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAgentContextsCommand,
  ListAgentContextsCommandInput,
  ListAgentContextsCommandOutput,
} from "../commands/ListAgentContextsCommand";
import { ContextClient } from "../ContextClient";
import type { ContextPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAgentContexts: (
  config: ContextPaginationConfiguration,
  input: ListAgentContextsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAgentContextsCommandOutput, NonNullable<ListAgentContextsCommandOutput["items"]>[number]> = createPaginator<
  ContextPaginationConfiguration,
  ListAgentContextsCommandInput,
  ListAgentContextsCommandOutput,
  NonNullable<ListAgentContextsCommandOutput["items"]>[number]
>(ContextClient, ListAgentContextsCommand, "nextToken", "nextToken", "maxResults", "items");
