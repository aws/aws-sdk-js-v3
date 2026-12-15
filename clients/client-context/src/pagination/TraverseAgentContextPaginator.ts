// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import {
  TraverseAgentContextCommand,
  TraverseAgentContextCommandInput,
  TraverseAgentContextCommandOutput,
} from "../commands/TraverseAgentContextCommand";
import { ContextClient } from "../ContextClient";
import type { ContextPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateTraverseAgentContext: (
  config: ContextPaginationConfiguration,
  input: TraverseAgentContextCommandInput,
  ...rest: any[]
) => Paginator<TraverseAgentContextCommandOutput> = createPaginator<
  ContextPaginationConfiguration,
  TraverseAgentContextCommandInput,
  TraverseAgentContextCommandOutput
>(ContextClient, TraverseAgentContextCommand, "nextToken", "nextToken", "maxResults");
