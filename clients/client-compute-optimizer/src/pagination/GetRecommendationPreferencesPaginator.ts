// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetRecommendationPreferencesCommand,
  GetRecommendationPreferencesCommandInput,
  GetRecommendationPreferencesCommandOutput,
} from "../commands/GetRecommendationPreferencesCommand";
import { ComputeOptimizerClient } from "../ComputeOptimizerClient";
import type { ComputeOptimizerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetRecommendationPreferences: (
  config: ComputeOptimizerPaginationConfiguration,
  input: GetRecommendationPreferencesCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetRecommendationPreferencesCommandOutput, NonNullable<GetRecommendationPreferencesCommandOutput["recommendationPreferencesDetails"]>[number]> = createPaginator<
  ComputeOptimizerPaginationConfiguration,
  GetRecommendationPreferencesCommandInput,
  GetRecommendationPreferencesCommandOutput,
  NonNullable<GetRecommendationPreferencesCommandOutput["recommendationPreferencesDetails"]>[number]
>(ComputeOptimizerClient, GetRecommendationPreferencesCommand, "nextToken", "nextToken", "maxResults", "recommendationPreferencesDetails");
