// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRevenueAttributionsCommand,
  ListRevenueAttributionsCommandInput,
  ListRevenueAttributionsCommandOutput,
} from "../commands/ListRevenueAttributionsCommand";
import { PartnerCentralRevenueMeasurementClient } from "../PartnerCentralRevenueMeasurementClient";
import type { PartnerCentralRevenueMeasurementPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRevenueAttributions: (
  config: PartnerCentralRevenueMeasurementPaginationConfiguration,
  input: ListRevenueAttributionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRevenueAttributionsCommandOutput, NonNullable<ListRevenueAttributionsCommandOutput["RevenueAttributionSummaries"]>[number]> = createPaginator<
  PartnerCentralRevenueMeasurementPaginationConfiguration,
  ListRevenueAttributionsCommandInput,
  ListRevenueAttributionsCommandOutput,
  NonNullable<ListRevenueAttributionsCommandOutput["RevenueAttributionSummaries"]>[number]
>(PartnerCentralRevenueMeasurementClient, ListRevenueAttributionsCommand, "NextToken", "NextToken", "MaxResults", "RevenueAttributionSummaries");
