// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BillingconductorClient } from "../BillingconductorClient";
import {
  ListPricingRulesCommand,
  ListPricingRulesCommandInput,
  ListPricingRulesCommandOutput,
} from "../commands/ListPricingRulesCommand";
import type { BillingconductorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPricingRules: (
  config: BillingconductorPaginationConfiguration,
  input: ListPricingRulesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPricingRulesCommandOutput, NonNullable<ListPricingRulesCommandOutput["PricingRules"]>[number]> = createPaginator<
  BillingconductorPaginationConfiguration,
  ListPricingRulesCommandInput,
  ListPricingRulesCommandOutput,
  NonNullable<ListPricingRulesCommandOutput["PricingRules"]>[number]
>(BillingconductorClient, ListPricingRulesCommand, "NextToken", "NextToken", "MaxResults", "PricingRules");
