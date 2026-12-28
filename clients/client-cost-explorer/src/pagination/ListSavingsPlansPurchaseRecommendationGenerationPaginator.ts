// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSavingsPlansPurchaseRecommendationGenerationCommand,
  ListSavingsPlansPurchaseRecommendationGenerationCommandInput,
  ListSavingsPlansPurchaseRecommendationGenerationCommandOutput,
} from "../commands/ListSavingsPlansPurchaseRecommendationGenerationCommand";
import { CostExplorerClient } from "../CostExplorerClient";
import type { CostExplorerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSavingsPlansPurchaseRecommendationGeneration: (
  config: CostExplorerPaginationConfiguration,
  input: ListSavingsPlansPurchaseRecommendationGenerationCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSavingsPlansPurchaseRecommendationGenerationCommandOutput, NonNullable<ListSavingsPlansPurchaseRecommendationGenerationCommandOutput["GenerationSummaryList"]>[number]> = createPaginator<
  CostExplorerPaginationConfiguration,
  ListSavingsPlansPurchaseRecommendationGenerationCommandInput,
  ListSavingsPlansPurchaseRecommendationGenerationCommandOutput,
  NonNullable<ListSavingsPlansPurchaseRecommendationGenerationCommandOutput["GenerationSummaryList"]>[number]
>(CostExplorerClient, ListSavingsPlansPurchaseRecommendationGenerationCommand, "NextPageToken", "NextPageToken", "PageSize", "GenerationSummaryList");
