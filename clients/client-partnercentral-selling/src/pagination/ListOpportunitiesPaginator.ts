// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListOpportunitiesCommand,
  ListOpportunitiesCommandInput,
  ListOpportunitiesCommandOutput,
} from "../commands/ListOpportunitiesCommand";
import { PartnerCentralSellingClient } from "../PartnerCentralSellingClient";
import type { PartnerCentralSellingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListOpportunities: (
  config: PartnerCentralSellingPaginationConfiguration,
  input: ListOpportunitiesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListOpportunitiesCommandOutput, NonNullable<ListOpportunitiesCommandOutput["OpportunitySummaries"]>[number]> = createPaginator<
  PartnerCentralSellingPaginationConfiguration,
  ListOpportunitiesCommandInput,
  ListOpportunitiesCommandOutput,
  NonNullable<ListOpportunitiesCommandOutput["OpportunitySummaries"]>[number]
>(PartnerCentralSellingClient, ListOpportunitiesCommand, "NextToken", "NextToken", "MaxResults", "OpportunitySummaries");
