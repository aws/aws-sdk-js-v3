// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAgentRecommendationItemsCommand,
  ListAgentRecommendationItemsCommandInput,
  ListAgentRecommendationItemsCommandOutput,
} from "../commands/ListAgentRecommendationItemsCommand";
import { WellArchitectedClient } from "../WellArchitectedClient";
import type { WellArchitectedPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAgentRecommendationItems: (
  config: WellArchitectedPaginationConfiguration,
  input: ListAgentRecommendationItemsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAgentRecommendationItemsCommandOutput, NonNullable<ListAgentRecommendationItemsCommandOutput["items"]>[number]> = createPaginator<
  WellArchitectedPaginationConfiguration,
  ListAgentRecommendationItemsCommandInput,
  ListAgentRecommendationItemsCommandOutput,
  NonNullable<ListAgentRecommendationItemsCommandOutput["items"]>[number]
>(WellArchitectedClient, ListAgentRecommendationItemsCommand, "nextToken", "nextToken", "maxResults", "items");
