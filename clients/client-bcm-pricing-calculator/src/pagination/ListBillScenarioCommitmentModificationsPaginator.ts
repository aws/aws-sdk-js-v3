// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BCMPricingCalculatorClient } from "../BCMPricingCalculatorClient";
import {
  ListBillScenarioCommitmentModificationsCommand,
  ListBillScenarioCommitmentModificationsCommandInput,
  ListBillScenarioCommitmentModificationsCommandOutput,
} from "../commands/ListBillScenarioCommitmentModificationsCommand";
import type { BCMPricingCalculatorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBillScenarioCommitmentModifications: (
  config: BCMPricingCalculatorPaginationConfiguration,
  input: ListBillScenarioCommitmentModificationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBillScenarioCommitmentModificationsCommandOutput, NonNullable<ListBillScenarioCommitmentModificationsCommandOutput["items"]>[number]> = createPaginator<
  BCMPricingCalculatorPaginationConfiguration,
  ListBillScenarioCommitmentModificationsCommandInput,
  ListBillScenarioCommitmentModificationsCommandOutput,
  NonNullable<ListBillScenarioCommitmentModificationsCommandOutput["items"]>[number]
>(BCMPricingCalculatorClient, ListBillScenarioCommitmentModificationsCommand, "nextToken", "nextToken", "maxResults", "items");
