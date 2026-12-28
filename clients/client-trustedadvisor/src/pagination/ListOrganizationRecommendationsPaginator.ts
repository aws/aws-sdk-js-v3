// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListOrganizationRecommendationsCommand,
  ListOrganizationRecommendationsCommandInput,
  ListOrganizationRecommendationsCommandOutput,
} from "../commands/ListOrganizationRecommendationsCommand";
import { TrustedAdvisorClient } from "../TrustedAdvisorClient";
import type { TrustedAdvisorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListOrganizationRecommendations: (
  config: TrustedAdvisorPaginationConfiguration,
  input: ListOrganizationRecommendationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListOrganizationRecommendationsCommandOutput, NonNullable<ListOrganizationRecommendationsCommandOutput["organizationRecommendationSummaries"]>[number]> = createPaginator<
  TrustedAdvisorPaginationConfiguration,
  ListOrganizationRecommendationsCommandInput,
  ListOrganizationRecommendationsCommandOutput,
  NonNullable<ListOrganizationRecommendationsCommandOutput["organizationRecommendationSummaries"]>[number]
>(TrustedAdvisorClient, ListOrganizationRecommendationsCommand, "nextToken", "nextToken", "maxResults", "organizationRecommendationSummaries");
