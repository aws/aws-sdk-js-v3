// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BillingconductorClient } from "../BillingconductorClient";
import {
  ListPricingRulesAssociatedToPricingPlanCommand,
  ListPricingRulesAssociatedToPricingPlanCommandInput,
  ListPricingRulesAssociatedToPricingPlanCommandOutput,
} from "../commands/ListPricingRulesAssociatedToPricingPlanCommand";
import type { BillingconductorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPricingRulesAssociatedToPricingPlan: (
  config: BillingconductorPaginationConfiguration,
  input: ListPricingRulesAssociatedToPricingPlanCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPricingRulesAssociatedToPricingPlanCommandOutput, NonNullable<ListPricingRulesAssociatedToPricingPlanCommandOutput["PricingRuleArns"]>[number]> = createPaginator<
  BillingconductorPaginationConfiguration,
  ListPricingRulesAssociatedToPricingPlanCommandInput,
  ListPricingRulesAssociatedToPricingPlanCommandOutput,
  NonNullable<ListPricingRulesAssociatedToPricingPlanCommandOutput["PricingRuleArns"]>[number]
>(BillingconductorClient, ListPricingRulesAssociatedToPricingPlanCommand, "NextToken", "NextToken", "MaxResults", "PricingRuleArns");
