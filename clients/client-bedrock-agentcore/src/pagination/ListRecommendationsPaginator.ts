// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentCoreClient } from "../BedrockAgentCoreClient";
import {
  ListRecommendationsCommand,
  ListRecommendationsCommandInput,
  ListRecommendationsCommandOutput,
} from "../commands/ListRecommendationsCommand";
import type { BedrockAgentCorePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRecommendations: (
  config: BedrockAgentCorePaginationConfiguration,
  input: ListRecommendationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRecommendationsCommandOutput, NonNullable<ListRecommendationsCommandOutput["recommendationSummaries"]>[number]> = createPaginator<
  BedrockAgentCorePaginationConfiguration,
  ListRecommendationsCommandInput,
  ListRecommendationsCommandOutput,
  NonNullable<ListRecommendationsCommandOutput["recommendationSummaries"]>[number]
>(BedrockAgentCoreClient, ListRecommendationsCommand, "nextToken", "nextToken", "maxResults", "recommendationSummaries");
