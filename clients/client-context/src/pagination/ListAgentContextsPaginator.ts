// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListAgentContextsCommandOutput> = createPaginator<
  ContextPaginationConfiguration,
  ListAgentContextsCommandInput,
  ListAgentContextsCommandOutput
>(ContextClient, ListAgentContextsCommand, "nextToken", "nextToken", "maxResults");
