// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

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
) => ItemsPaginator<TraverseAgentContextCommandOutput, NonNullable<TraverseAgentContextCommandOutput["items"]>[number]> = createPaginator<
  ContextPaginationConfiguration,
  TraverseAgentContextCommandInput,
  TraverseAgentContextCommandOutput,
  NonNullable<TraverseAgentContextCommandOutput["items"]>[number]
>(ContextClient, TraverseAgentContextCommand, "nextToken", "nextToken", "maxResults", "items");
