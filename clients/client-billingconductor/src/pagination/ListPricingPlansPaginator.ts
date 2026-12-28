// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BillingconductorClient } from "../BillingconductorClient";
import {
  ListPricingPlansCommand,
  ListPricingPlansCommandInput,
  ListPricingPlansCommandOutput,
} from "../commands/ListPricingPlansCommand";
import type { BillingconductorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPricingPlans: (
  config: BillingconductorPaginationConfiguration,
  input: ListPricingPlansCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPricingPlansCommandOutput, NonNullable<ListPricingPlansCommandOutput["PricingPlans"]>[number]> = createPaginator<
  BillingconductorPaginationConfiguration,
  ListPricingPlansCommandInput,
  ListPricingPlansCommandOutput,
  NonNullable<ListPricingPlansCommandOutput["PricingPlans"]>[number]
>(BillingconductorClient, ListPricingPlansCommand, "NextToken", "NextToken", "MaxResults", "PricingPlans");
