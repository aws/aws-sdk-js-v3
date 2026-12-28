// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentClient } from "../BedrockAgentClient";
import { ListPromptsCommand, ListPromptsCommandInput, ListPromptsCommandOutput } from "../commands/ListPromptsCommand";
import type { BedrockAgentPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPrompts: (
  config: BedrockAgentPaginationConfiguration,
  input: ListPromptsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPromptsCommandOutput, NonNullable<ListPromptsCommandOutput["promptSummaries"]>[number]> = createPaginator<
  BedrockAgentPaginationConfiguration,
  ListPromptsCommandInput,
  ListPromptsCommandOutput,
  NonNullable<ListPromptsCommandOutput["promptSummaries"]>[number]
>(BedrockAgentClient, ListPromptsCommand, "nextToken", "nextToken", "maxResults", "promptSummaries");
