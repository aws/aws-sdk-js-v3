// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAgentRecommendationGenerationsCommand,
  ListAgentRecommendationGenerationsCommandInput,
  ListAgentRecommendationGenerationsCommandOutput,
} from "../commands/ListAgentRecommendationGenerationsCommand";
import { WellArchitectedClient } from "../WellArchitectedClient";
import type { WellArchitectedPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAgentRecommendationGenerations: (
  config: WellArchitectedPaginationConfiguration,
  input: ListAgentRecommendationGenerationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAgentRecommendationGenerationsCommandOutput, NonNullable<ListAgentRecommendationGenerationsCommandOutput["items"]>[number]> = createPaginator<
  WellArchitectedPaginationConfiguration,
  ListAgentRecommendationGenerationsCommandInput,
  ListAgentRecommendationGenerationsCommandOutput,
  NonNullable<ListAgentRecommendationGenerationsCommandOutput["items"]>[number]
>(WellArchitectedClient, ListAgentRecommendationGenerationsCommand, "nextToken", "nextToken", "maxResults", "items");
