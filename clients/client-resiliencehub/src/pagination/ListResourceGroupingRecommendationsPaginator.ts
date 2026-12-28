// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListResourceGroupingRecommendationsCommand,
  ListResourceGroupingRecommendationsCommandInput,
  ListResourceGroupingRecommendationsCommandOutput,
} from "../commands/ListResourceGroupingRecommendationsCommand";
import { ResiliencehubClient } from "../ResiliencehubClient";
import type { ResiliencehubPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListResourceGroupingRecommendations: (
  config: ResiliencehubPaginationConfiguration,
  input: ListResourceGroupingRecommendationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListResourceGroupingRecommendationsCommandOutput, NonNullable<ListResourceGroupingRecommendationsCommandOutput["groupingRecommendations"]>[number]> = createPaginator<
  ResiliencehubPaginationConfiguration,
  ListResourceGroupingRecommendationsCommandInput,
  ListResourceGroupingRecommendationsCommandOutput,
  NonNullable<ListResourceGroupingRecommendationsCommandOutput["groupingRecommendations"]>[number]
>(ResiliencehubClient, ListResourceGroupingRecommendationsCommand, "nextToken", "nextToken", "maxResults", "groupingRecommendations");
