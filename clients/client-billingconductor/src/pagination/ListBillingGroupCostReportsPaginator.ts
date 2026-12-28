// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BillingconductorClient } from "../BillingconductorClient";
import {
  ListBillingGroupCostReportsCommand,
  ListBillingGroupCostReportsCommandInput,
  ListBillingGroupCostReportsCommandOutput,
} from "../commands/ListBillingGroupCostReportsCommand";
import type { BillingconductorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBillingGroupCostReports: (
  config: BillingconductorPaginationConfiguration,
  input: ListBillingGroupCostReportsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBillingGroupCostReportsCommandOutput, NonNullable<ListBillingGroupCostReportsCommandOutput["BillingGroupCostReports"]>[number]> = createPaginator<
  BillingconductorPaginationConfiguration,
  ListBillingGroupCostReportsCommandInput,
  ListBillingGroupCostReportsCommandOutput,
  NonNullable<ListBillingGroupCostReportsCommandOutput["BillingGroupCostReports"]>[number]
>(BillingconductorClient, ListBillingGroupCostReportsCommand, "NextToken", "NextToken", "MaxResults", "BillingGroupCostReports");
