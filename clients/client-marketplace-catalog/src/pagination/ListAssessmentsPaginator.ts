// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAssessmentsCommand,
  ListAssessmentsCommandInput,
  ListAssessmentsCommandOutput,
} from "../commands/ListAssessmentsCommand";
import { MarketplaceCatalogClient } from "../MarketplaceCatalogClient";
import type { MarketplaceCatalogPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAssessments: (
  config: MarketplaceCatalogPaginationConfiguration,
  input: ListAssessmentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAssessmentsCommandOutput, NonNullable<ListAssessmentsCommandOutput["AssessmentSummaryList"]>[number]> = createPaginator<
  MarketplaceCatalogPaginationConfiguration,
  ListAssessmentsCommandInput,
  ListAssessmentsCommandOutput,
  NonNullable<ListAssessmentsCommandOutput["AssessmentSummaryList"]>[number]
>(MarketplaceCatalogClient, ListAssessmentsCommand, "NextToken", "NextToken", "MaxResults", "AssessmentSummaryList");
