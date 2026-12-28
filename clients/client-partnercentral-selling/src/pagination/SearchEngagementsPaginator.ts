// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchEngagementsCommand,
  SearchEngagementsCommandInput,
  SearchEngagementsCommandOutput,
} from "../commands/SearchEngagementsCommand";
import { PartnerCentralSellingClient } from "../PartnerCentralSellingClient";
import type { PartnerCentralSellingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchEngagements: (
  config: PartnerCentralSellingPaginationConfiguration,
  input: SearchEngagementsCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchEngagementsCommandOutput, NonNullable<SearchEngagementsCommandOutput["EngagementSearchSummaries"]>[number]> = createPaginator<
  PartnerCentralSellingPaginationConfiguration,
  SearchEngagementsCommandInput,
  SearchEngagementsCommandOutput,
  NonNullable<SearchEngagementsCommandOutput["EngagementSearchSummaries"]>[number]
>(PartnerCentralSellingClient, SearchEngagementsCommand, "NextToken", "NextToken", "MaxResults", "EngagementSearchSummaries");
