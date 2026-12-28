// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BillingconductorClient } from "../BillingconductorClient";
import {
  ListPricingPlansAssociatedWithPricingRuleCommand,
  ListPricingPlansAssociatedWithPricingRuleCommandInput,
  ListPricingPlansAssociatedWithPricingRuleCommandOutput,
} from "../commands/ListPricingPlansAssociatedWithPricingRuleCommand";
import type { BillingconductorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPricingPlansAssociatedWithPricingRule: (
  config: BillingconductorPaginationConfiguration,
  input: ListPricingPlansAssociatedWithPricingRuleCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPricingPlansAssociatedWithPricingRuleCommandOutput, NonNullable<ListPricingPlansAssociatedWithPricingRuleCommandOutput["PricingPlanArns"]>[number]> = createPaginator<
  BillingconductorPaginationConfiguration,
  ListPricingPlansAssociatedWithPricingRuleCommandInput,
  ListPricingPlansAssociatedWithPricingRuleCommandOutput,
  NonNullable<ListPricingPlansAssociatedWithPricingRuleCommandOutput["PricingPlanArns"]>[number]
>(BillingconductorClient, ListPricingPlansAssociatedWithPricingRuleCommand, "NextToken", "NextToken", "MaxResults", "PricingPlanArns");
