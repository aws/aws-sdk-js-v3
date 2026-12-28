// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetRecommendationSummariesCommand,
  GetRecommendationSummariesCommandInput,
  GetRecommendationSummariesCommandOutput,
} from "../commands/GetRecommendationSummariesCommand";
import { ComputeOptimizerClient } from "../ComputeOptimizerClient";
import type { ComputeOptimizerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetRecommendationSummaries: (
  config: ComputeOptimizerPaginationConfiguration,
  input: GetRecommendationSummariesCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetRecommendationSummariesCommandOutput, NonNullable<GetRecommendationSummariesCommandOutput["recommendationSummaries"]>[number]> = createPaginator<
  ComputeOptimizerPaginationConfiguration,
  GetRecommendationSummariesCommandInput,
  GetRecommendationSummariesCommandOutput,
  NonNullable<GetRecommendationSummariesCommandOutput["recommendationSummaries"]>[number]
>(ComputeOptimizerClient, GetRecommendationSummariesCommand, "nextToken", "nextToken", "maxResults", "recommendationSummaries");
