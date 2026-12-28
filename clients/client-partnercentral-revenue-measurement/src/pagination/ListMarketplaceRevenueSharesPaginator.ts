// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListMarketplaceRevenueSharesCommand,
  ListMarketplaceRevenueSharesCommandInput,
  ListMarketplaceRevenueSharesCommandOutput,
} from "../commands/ListMarketplaceRevenueSharesCommand";
import { PartnerCentralRevenueMeasurementClient } from "../PartnerCentralRevenueMeasurementClient";
import type { PartnerCentralRevenueMeasurementPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMarketplaceRevenueShares: (
  config: PartnerCentralRevenueMeasurementPaginationConfiguration,
  input: ListMarketplaceRevenueSharesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMarketplaceRevenueSharesCommandOutput, NonNullable<ListMarketplaceRevenueSharesCommandOutput["MarketplaceRevenueShareSummaries"]>[number]> = createPaginator<
  PartnerCentralRevenueMeasurementPaginationConfiguration,
  ListMarketplaceRevenueSharesCommandInput,
  ListMarketplaceRevenueSharesCommandOutput,
  NonNullable<ListMarketplaceRevenueSharesCommandOutput["MarketplaceRevenueShareSummaries"]>[number]
>(PartnerCentralRevenueMeasurementClient, ListMarketplaceRevenueSharesCommand, "NextToken", "NextToken", "MaxResults", "MarketplaceRevenueShareSummaries");
