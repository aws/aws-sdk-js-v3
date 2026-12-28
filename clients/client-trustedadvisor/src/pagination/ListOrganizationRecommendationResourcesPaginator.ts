// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListOrganizationRecommendationResourcesCommand,
  ListOrganizationRecommendationResourcesCommandInput,
  ListOrganizationRecommendationResourcesCommandOutput,
} from "../commands/ListOrganizationRecommendationResourcesCommand";
import { TrustedAdvisorClient } from "../TrustedAdvisorClient";
import type { TrustedAdvisorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListOrganizationRecommendationResources: (
  config: TrustedAdvisorPaginationConfiguration,
  input: ListOrganizationRecommendationResourcesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListOrganizationRecommendationResourcesCommandOutput, NonNullable<ListOrganizationRecommendationResourcesCommandOutput["organizationRecommendationResourceSummaries"]>[number]> = createPaginator<
  TrustedAdvisorPaginationConfiguration,
  ListOrganizationRecommendationResourcesCommandInput,
  ListOrganizationRecommendationResourcesCommandOutput,
  NonNullable<ListOrganizationRecommendationResourcesCommandOutput["organizationRecommendationResourceSummaries"]>[number]
>(TrustedAdvisorClient, ListOrganizationRecommendationResourcesCommand, "nextToken", "nextToken", "maxResults", "organizationRecommendationResourceSummaries");
