// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BCMPricingCalculatorClient } from "../BCMPricingCalculatorClient";
import {
  ListBillEstimateLineItemsCommand,
  ListBillEstimateLineItemsCommandInput,
  ListBillEstimateLineItemsCommandOutput,
} from "../commands/ListBillEstimateLineItemsCommand";
import type { BCMPricingCalculatorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBillEstimateLineItems: (
  config: BCMPricingCalculatorPaginationConfiguration,
  input: ListBillEstimateLineItemsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBillEstimateLineItemsCommandOutput, NonNullable<ListBillEstimateLineItemsCommandOutput["items"]>[number]> = createPaginator<
  BCMPricingCalculatorPaginationConfiguration,
  ListBillEstimateLineItemsCommandInput,
  ListBillEstimateLineItemsCommandOutput,
  NonNullable<ListBillEstimateLineItemsCommandOutput["items"]>[number]
>(BCMPricingCalculatorClient, ListBillEstimateLineItemsCommand, "nextToken", "nextToken", "maxResults", "items");
