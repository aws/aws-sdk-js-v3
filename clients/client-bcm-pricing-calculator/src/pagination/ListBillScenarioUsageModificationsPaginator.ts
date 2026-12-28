// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BCMPricingCalculatorClient } from "../BCMPricingCalculatorClient";
import {
  ListBillScenarioUsageModificationsCommand,
  ListBillScenarioUsageModificationsCommandInput,
  ListBillScenarioUsageModificationsCommandOutput,
} from "../commands/ListBillScenarioUsageModificationsCommand";
import type { BCMPricingCalculatorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBillScenarioUsageModifications: (
  config: BCMPricingCalculatorPaginationConfiguration,
  input: ListBillScenarioUsageModificationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBillScenarioUsageModificationsCommandOutput, NonNullable<ListBillScenarioUsageModificationsCommandOutput["items"]>[number]> = createPaginator<
  BCMPricingCalculatorPaginationConfiguration,
  ListBillScenarioUsageModificationsCommandInput,
  ListBillScenarioUsageModificationsCommandOutput,
  NonNullable<ListBillScenarioUsageModificationsCommandOutput["items"]>[number]
>(BCMPricingCalculatorClient, ListBillScenarioUsageModificationsCommand, "nextToken", "nextToken", "maxResults", "items");
