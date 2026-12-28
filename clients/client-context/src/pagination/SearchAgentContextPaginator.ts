// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchAgentContextCommand,
  SearchAgentContextCommandInput,
  SearchAgentContextCommandOutput,
} from "../commands/SearchAgentContextCommand";
import { ContextClient } from "../ContextClient";
import type { ContextPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchAgentContext: (
  config: ContextPaginationConfiguration,
  input: SearchAgentContextCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchAgentContextCommandOutput, NonNullable<SearchAgentContextCommandOutput["items"]>[number]> = createPaginator<
  ContextPaginationConfiguration,
  SearchAgentContextCommandInput,
  SearchAgentContextCommandOutput,
  NonNullable<SearchAgentContextCommandOutput["items"]>[number]
>(ContextClient, SearchAgentContextCommand, "nextToken", "nextToken", "maxResults", "items");
