// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListMarketplaceRevenueShareAllocationsCommand,
  ListMarketplaceRevenueShareAllocationsCommandInput,
  ListMarketplaceRevenueShareAllocationsCommandOutput,
} from "../commands/ListMarketplaceRevenueShareAllocationsCommand";
import { PartnerCentralRevenueMeasurementClient } from "../PartnerCentralRevenueMeasurementClient";
import type { PartnerCentralRevenueMeasurementPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMarketplaceRevenueShareAllocations: (
  config: PartnerCentralRevenueMeasurementPaginationConfiguration,
  input: ListMarketplaceRevenueShareAllocationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMarketplaceRevenueShareAllocationsCommandOutput, NonNullable<ListMarketplaceRevenueShareAllocationsCommandOutput["MarketplaceRevenueShareAllocationSummaries"]>[number]> = createPaginator<
  PartnerCentralRevenueMeasurementPaginationConfiguration,
  ListMarketplaceRevenueShareAllocationsCommandInput,
  ListMarketplaceRevenueShareAllocationsCommandOutput,
  NonNullable<ListMarketplaceRevenueShareAllocationsCommandOutput["MarketplaceRevenueShareAllocationSummaries"]>[number]
>(PartnerCentralRevenueMeasurementClient, ListMarketplaceRevenueShareAllocationsCommand, "NextToken", "NextToken", "MaxResults", "MarketplaceRevenueShareAllocationSummaries");
