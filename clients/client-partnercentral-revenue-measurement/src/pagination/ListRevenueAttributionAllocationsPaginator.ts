// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRevenueAttributionAllocationsCommand,
  ListRevenueAttributionAllocationsCommandInput,
  ListRevenueAttributionAllocationsCommandOutput,
} from "../commands/ListRevenueAttributionAllocationsCommand";
import { PartnerCentralRevenueMeasurementClient } from "../PartnerCentralRevenueMeasurementClient";
import type { PartnerCentralRevenueMeasurementPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRevenueAttributionAllocations: (
  config: PartnerCentralRevenueMeasurementPaginationConfiguration,
  input: ListRevenueAttributionAllocationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRevenueAttributionAllocationsCommandOutput, NonNullable<ListRevenueAttributionAllocationsCommandOutput["RevenueAttributionAllocationSummaries"]>[number]> = createPaginator<
  PartnerCentralRevenueMeasurementPaginationConfiguration,
  ListRevenueAttributionAllocationsCommandInput,
  ListRevenueAttributionAllocationsCommandOutput,
  NonNullable<ListRevenueAttributionAllocationsCommandOutput["RevenueAttributionAllocationSummaries"]>[number]
>(PartnerCentralRevenueMeasurementClient, ListRevenueAttributionAllocationsCommand, "NextToken", "NextToken", "MaxResults", "RevenueAttributionAllocationSummaries");
