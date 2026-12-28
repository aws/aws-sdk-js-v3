// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchOpportunitiesCommand,
  SearchOpportunitiesCommandInput,
  SearchOpportunitiesCommandOutput,
} from "../commands/SearchOpportunitiesCommand";
import { PartnerCentralSellingClient } from "../PartnerCentralSellingClient";
import type { PartnerCentralSellingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchOpportunities: (
  config: PartnerCentralSellingPaginationConfiguration,
  input: SearchOpportunitiesCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchOpportunitiesCommandOutput, NonNullable<SearchOpportunitiesCommandOutput["OpportunitySearchSummaries"]>[number]> = createPaginator<
  PartnerCentralSellingPaginationConfiguration,
  SearchOpportunitiesCommandInput,
  SearchOpportunitiesCommandOutput,
  NonNullable<SearchOpportunitiesCommandOutput["OpportunitySearchSummaries"]>[number]
>(PartnerCentralSellingClient, SearchOpportunitiesCommand, "NextToken", "NextToken", "MaxResults", "OpportunitySearchSummaries");
