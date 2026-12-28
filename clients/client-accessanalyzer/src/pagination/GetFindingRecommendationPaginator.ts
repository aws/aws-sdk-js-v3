// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AccessAnalyzerClient } from "../AccessAnalyzerClient";
import {
  GetFindingRecommendationCommand,
  GetFindingRecommendationCommandInput,
  GetFindingRecommendationCommandOutput,
} from "../commands/GetFindingRecommendationCommand";
import type { AccessAnalyzerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetFindingRecommendation: (
  config: AccessAnalyzerPaginationConfiguration,
  input: GetFindingRecommendationCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetFindingRecommendationCommandOutput, NonNullable<GetFindingRecommendationCommandOutput["recommendedSteps"]>[number]> = createPaginator<
  AccessAnalyzerPaginationConfiguration,
  GetFindingRecommendationCommandInput,
  GetFindingRecommendationCommandOutput,
  NonNullable<GetFindingRecommendationCommandOutput["recommendedSteps"]>[number]
>(AccessAnalyzerClient, GetFindingRecommendationCommand, "nextToken", "nextToken", "maxResults", "recommendedSteps");
