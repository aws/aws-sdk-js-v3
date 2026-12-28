// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BCMPricingCalculatorClient } from "../BCMPricingCalculatorClient";
import {
  ListBillEstimateInputUsageModificationsCommand,
  ListBillEstimateInputUsageModificationsCommandInput,
  ListBillEstimateInputUsageModificationsCommandOutput,
} from "../commands/ListBillEstimateInputUsageModificationsCommand";
import type { BCMPricingCalculatorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBillEstimateInputUsageModifications: (
  config: BCMPricingCalculatorPaginationConfiguration,
  input: ListBillEstimateInputUsageModificationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBillEstimateInputUsageModificationsCommandOutput, NonNullable<ListBillEstimateInputUsageModificationsCommandOutput["items"]>[number]> = createPaginator<
  BCMPricingCalculatorPaginationConfiguration,
  ListBillEstimateInputUsageModificationsCommandInput,
  ListBillEstimateInputUsageModificationsCommandOutput,
  NonNullable<ListBillEstimateInputUsageModificationsCommandOutput["items"]>[number]
>(BCMPricingCalculatorClient, ListBillEstimateInputUsageModificationsCommand, "nextToken", "nextToken", "maxResults", "items");
