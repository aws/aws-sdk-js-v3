// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BCMPricingCalculatorClient } from "../BCMPricingCalculatorClient";
import {
  ListBillEstimateCommitmentsCommand,
  ListBillEstimateCommitmentsCommandInput,
  ListBillEstimateCommitmentsCommandOutput,
} from "../commands/ListBillEstimateCommitmentsCommand";
import type { BCMPricingCalculatorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBillEstimateCommitments: (
  config: BCMPricingCalculatorPaginationConfiguration,
  input: ListBillEstimateCommitmentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBillEstimateCommitmentsCommandOutput, NonNullable<ListBillEstimateCommitmentsCommandOutput["items"]>[number]> = createPaginator<
  BCMPricingCalculatorPaginationConfiguration,
  ListBillEstimateCommitmentsCommandInput,
  ListBillEstimateCommitmentsCommandOutput,
  NonNullable<ListBillEstimateCommitmentsCommandOutput["items"]>[number]
>(BCMPricingCalculatorClient, ListBillEstimateCommitmentsCommand, "nextToken", "nextToken", "maxResults", "items");
