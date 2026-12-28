// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRecommendationsCommand,
  ListRecommendationsCommandInput,
  ListRecommendationsCommandOutput,
} from "../commands/ListRecommendationsCommand";
import { CostOptimizationHubClient } from "../CostOptimizationHubClient";
import type { CostOptimizationHubPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRecommendations: (
  config: CostOptimizationHubPaginationConfiguration,
  input: ListRecommendationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRecommendationsCommandOutput, NonNullable<ListRecommendationsCommandOutput["items"]>[number]> = createPaginator<
  CostOptimizationHubPaginationConfiguration,
  ListRecommendationsCommandInput,
  ListRecommendationsCommandOutput,
  NonNullable<ListRecommendationsCommandOutput["items"]>[number]
>(CostOptimizationHubClient, ListRecommendationsCommand, "nextToken", "nextToken", "maxResults", "items");
