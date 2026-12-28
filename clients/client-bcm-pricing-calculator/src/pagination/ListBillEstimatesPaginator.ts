// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BCMPricingCalculatorClient } from "../BCMPricingCalculatorClient";
import {
  ListBillEstimatesCommand,
  ListBillEstimatesCommandInput,
  ListBillEstimatesCommandOutput,
} from "../commands/ListBillEstimatesCommand";
import type { BCMPricingCalculatorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBillEstimates: (
  config: BCMPricingCalculatorPaginationConfiguration,
  input: ListBillEstimatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBillEstimatesCommandOutput, NonNullable<ListBillEstimatesCommandOutput["items"]>[number]> = createPaginator<
  BCMPricingCalculatorPaginationConfiguration,
  ListBillEstimatesCommandInput,
  ListBillEstimatesCommandOutput,
  NonNullable<ListBillEstimatesCommandOutput["items"]>[number]
>(BCMPricingCalculatorClient, ListBillEstimatesCommand, "nextToken", "nextToken", "maxResults", "items");
