// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BCMPricingCalculatorClient } from "../BCMPricingCalculatorClient";
import {
  ListWorkloadEstimatesCommand,
  ListWorkloadEstimatesCommandInput,
  ListWorkloadEstimatesCommandOutput,
} from "../commands/ListWorkloadEstimatesCommand";
import type { BCMPricingCalculatorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListWorkloadEstimates: (
  config: BCMPricingCalculatorPaginationConfiguration,
  input: ListWorkloadEstimatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListWorkloadEstimatesCommandOutput, NonNullable<ListWorkloadEstimatesCommandOutput["items"]>[number]> = createPaginator<
  BCMPricingCalculatorPaginationConfiguration,
  ListWorkloadEstimatesCommandInput,
  ListWorkloadEstimatesCommandOutput,
  NonNullable<ListWorkloadEstimatesCommandOutput["items"]>[number]
>(BCMPricingCalculatorClient, ListWorkloadEstimatesCommand, "nextToken", "nextToken", "maxResults", "items");
