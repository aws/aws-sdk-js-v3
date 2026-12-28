// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentCoreClient } from "../BedrockAgentCoreClient";
import {
  ListAgentInsightsCommand,
  ListAgentInsightsCommandInput,
  ListAgentInsightsCommandOutput,
} from "../commands/ListAgentInsightsCommand";
import type { BedrockAgentCorePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAgentInsights: (
  config: BedrockAgentCorePaginationConfiguration,
  input: ListAgentInsightsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAgentInsightsCommandOutput, NonNullable<ListAgentInsightsCommandOutput["agentInsights"]>[number]> = createPaginator<
  BedrockAgentCorePaginationConfiguration,
  ListAgentInsightsCommandInput,
  ListAgentInsightsCommandOutput,
  NonNullable<ListAgentInsightsCommandOutput["agentInsights"]>[number]
>(BedrockAgentCoreClient, ListAgentInsightsCommand, "nextToken", "nextToken", "maxResults", "agentInsights");
