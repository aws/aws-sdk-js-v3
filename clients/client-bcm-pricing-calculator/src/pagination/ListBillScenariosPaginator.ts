// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BCMPricingCalculatorClient } from "../BCMPricingCalculatorClient";
import {
  ListBillScenariosCommand,
  ListBillScenariosCommandInput,
  ListBillScenariosCommandOutput,
} from "../commands/ListBillScenariosCommand";
import type { BCMPricingCalculatorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBillScenarios: (
  config: BCMPricingCalculatorPaginationConfiguration,
  input: ListBillScenariosCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBillScenariosCommandOutput, NonNullable<ListBillScenariosCommandOutput["items"]>[number]> = createPaginator<
  BCMPricingCalculatorPaginationConfiguration,
  ListBillScenariosCommandInput,
  ListBillScenariosCommandOutput,
  NonNullable<ListBillScenariosCommandOutput["items"]>[number]
>(BCMPricingCalculatorClient, ListBillScenariosCommand, "nextToken", "nextToken", "maxResults", "items");
