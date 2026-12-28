// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListOrganizationRecommendationAccountsCommand,
  ListOrganizationRecommendationAccountsCommandInput,
  ListOrganizationRecommendationAccountsCommandOutput,
} from "../commands/ListOrganizationRecommendationAccountsCommand";
import { TrustedAdvisorClient } from "../TrustedAdvisorClient";
import type { TrustedAdvisorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListOrganizationRecommendationAccounts: (
  config: TrustedAdvisorPaginationConfiguration,
  input: ListOrganizationRecommendationAccountsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListOrganizationRecommendationAccountsCommandOutput, NonNullable<ListOrganizationRecommendationAccountsCommandOutput["accountRecommendationLifecycleSummaries"]>[number]> = createPaginator<
  TrustedAdvisorPaginationConfiguration,
  ListOrganizationRecommendationAccountsCommandInput,
  ListOrganizationRecommendationAccountsCommandOutput,
  NonNullable<ListOrganizationRecommendationAccountsCommandOutput["accountRecommendationLifecycleSummaries"]>[number]
>(TrustedAdvisorClient, ListOrganizationRecommendationAccountsCommand, "nextToken", "nextToken", "maxResults", "accountRecommendationLifecycleSummaries");
