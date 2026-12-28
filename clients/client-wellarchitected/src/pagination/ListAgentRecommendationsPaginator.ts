// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAgentRecommendationsCommand,
  ListAgentRecommendationsCommandInput,
  ListAgentRecommendationsCommandOutput,
} from "../commands/ListAgentRecommendationsCommand";
import { WellArchitectedClient } from "../WellArchitectedClient";
import type { WellArchitectedPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAgentRecommendations: (
  config: WellArchitectedPaginationConfiguration,
  input: ListAgentRecommendationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAgentRecommendationsCommandOutput, NonNullable<ListAgentRecommendationsCommandOutput["items"]>[number]> = createPaginator<
  WellArchitectedPaginationConfiguration,
  ListAgentRecommendationsCommandInput,
  ListAgentRecommendationsCommandOutput,
  NonNullable<ListAgentRecommendationsCommandOutput["items"]>[number]
>(WellArchitectedClient, ListAgentRecommendationsCommand, "nextToken", "nextToken", "maxResults", "items");
