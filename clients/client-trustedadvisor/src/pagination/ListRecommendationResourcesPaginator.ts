// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRecommendationResourcesCommand,
  ListRecommendationResourcesCommandInput,
  ListRecommendationResourcesCommandOutput,
} from "../commands/ListRecommendationResourcesCommand";
import { TrustedAdvisorClient } from "../TrustedAdvisorClient";
import type { TrustedAdvisorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRecommendationResources: (
  config: TrustedAdvisorPaginationConfiguration,
  input: ListRecommendationResourcesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRecommendationResourcesCommandOutput, NonNullable<ListRecommendationResourcesCommandOutput["recommendationResourceSummaries"]>[number]> = createPaginator<
  TrustedAdvisorPaginationConfiguration,
  ListRecommendationResourcesCommandInput,
  ListRecommendationResourcesCommandOutput,
  NonNullable<ListRecommendationResourcesCommandOutput["recommendationResourceSummaries"]>[number]
>(TrustedAdvisorClient, ListRecommendationResourcesCommand, "nextToken", "nextToken", "maxResults", "recommendationResourceSummaries");
