// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRecommendationsCommand,
  ListRecommendationsCommandInput,
  ListRecommendationsCommandOutput,
} from "../commands/ListRecommendationsCommand";
import { TrustedAdvisorClient } from "../TrustedAdvisorClient";
import type { TrustedAdvisorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRecommendations: (
  config: TrustedAdvisorPaginationConfiguration,
  input: ListRecommendationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRecommendationsCommandOutput, NonNullable<ListRecommendationsCommandOutput["recommendationSummaries"]>[number]> = createPaginator<
  TrustedAdvisorPaginationConfiguration,
  ListRecommendationsCommandInput,
  ListRecommendationsCommandOutput,
  NonNullable<ListRecommendationsCommandOutput["recommendationSummaries"]>[number]
>(TrustedAdvisorClient, ListRecommendationsCommand, "nextToken", "nextToken", "maxResults", "recommendationSummaries");
