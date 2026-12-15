// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<SearchAgentContextCommandOutput> = createPaginator<
  ContextPaginationConfiguration,
  SearchAgentContextCommandInput,
  SearchAgentContextCommandOutput
>(ContextClient, SearchAgentContextCommand, "nextToken", "nextToken", "maxResults");
