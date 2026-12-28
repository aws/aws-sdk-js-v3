// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRecommendationsForResourceCommand,
  ListRecommendationsForResourceCommandInput,
  ListRecommendationsForResourceCommandOutput,
} from "../commands/ListRecommendationsForResourceCommand";
import { TrustedAdvisorClient } from "../TrustedAdvisorClient";
import type { TrustedAdvisorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRecommendationsForResource: (
  config: TrustedAdvisorPaginationConfiguration,
  input: ListRecommendationsForResourceCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRecommendationsForResourceCommandOutput, NonNullable<ListRecommendationsForResourceCommandOutput["recommendationForResourceSummaries"]>[number]> = createPaginator<
  TrustedAdvisorPaginationConfiguration,
  ListRecommendationsForResourceCommandInput,
  ListRecommendationsForResourceCommandOutput,
  NonNullable<ListRecommendationsForResourceCommandOutput["recommendationForResourceSummaries"]>[number]
>(TrustedAdvisorClient, ListRecommendationsForResourceCommand, "nextToken", "nextToken", "maxResults", "recommendationForResourceSummaries");
