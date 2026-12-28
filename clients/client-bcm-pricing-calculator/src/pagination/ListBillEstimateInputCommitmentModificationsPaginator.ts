// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BCMPricingCalculatorClient } from "../BCMPricingCalculatorClient";
import {
  ListBillEstimateInputCommitmentModificationsCommand,
  ListBillEstimateInputCommitmentModificationsCommandInput,
  ListBillEstimateInputCommitmentModificationsCommandOutput,
} from "../commands/ListBillEstimateInputCommitmentModificationsCommand";
import type { BCMPricingCalculatorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBillEstimateInputCommitmentModifications: (
  config: BCMPricingCalculatorPaginationConfiguration,
  input: ListBillEstimateInputCommitmentModificationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBillEstimateInputCommitmentModificationsCommandOutput, NonNullable<ListBillEstimateInputCommitmentModificationsCommandOutput["items"]>[number]> = createPaginator<
  BCMPricingCalculatorPaginationConfiguration,
  ListBillEstimateInputCommitmentModificationsCommandInput,
  ListBillEstimateInputCommitmentModificationsCommandOutput,
  NonNullable<ListBillEstimateInputCommitmentModificationsCommandOutput["items"]>[number]
>(BCMPricingCalculatorClient, ListBillEstimateInputCommitmentModificationsCommand, "nextToken", "nextToken", "maxResults", "items");
