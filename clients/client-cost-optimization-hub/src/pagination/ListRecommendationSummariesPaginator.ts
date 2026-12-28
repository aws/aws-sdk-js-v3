// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRecommendationSummariesCommand,
  ListRecommendationSummariesCommandInput,
  ListRecommendationSummariesCommandOutput,
} from "../commands/ListRecommendationSummariesCommand";
import { CostOptimizationHubClient } from "../CostOptimizationHubClient";
import type { CostOptimizationHubPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRecommendationSummaries: (
  config: CostOptimizationHubPaginationConfiguration,
  input: ListRecommendationSummariesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRecommendationSummariesCommandOutput, NonNullable<ListRecommendationSummariesCommandOutput["items"]>[number]> = createPaginator<
  CostOptimizationHubPaginationConfiguration,
  ListRecommendationSummariesCommandInput,
  ListRecommendationSummariesCommandOutput,
  NonNullable<ListRecommendationSummariesCommandOutput["items"]>[number]
>(CostOptimizationHubClient, ListRecommendationSummariesCommand, "nextToken", "nextToken", "maxResults", "items");
