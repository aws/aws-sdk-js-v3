// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRecommendedActionSummariesCommand,
  ListRecommendedActionSummariesCommandInput,
  ListRecommendedActionSummariesCommandOutput,
} from "../commands/ListRecommendedActionSummariesCommand";
import { ComputeOptimizerAutomationClient } from "../ComputeOptimizerAutomationClient";
import type { ComputeOptimizerAutomationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRecommendedActionSummaries: (
  config: ComputeOptimizerAutomationPaginationConfiguration,
  input: ListRecommendedActionSummariesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRecommendedActionSummariesCommandOutput, NonNullable<ListRecommendedActionSummariesCommandOutput["recommendedActionSummaries"]>[number]> = createPaginator<
  ComputeOptimizerAutomationPaginationConfiguration,
  ListRecommendedActionSummariesCommandInput,
  ListRecommendedActionSummariesCommandOutput,
  NonNullable<ListRecommendedActionSummariesCommandOutput["recommendedActionSummaries"]>[number]
>(ComputeOptimizerAutomationClient, ListRecommendedActionSummariesCommand, "nextToken", "nextToken", "maxResults", "recommendedActionSummaries");
