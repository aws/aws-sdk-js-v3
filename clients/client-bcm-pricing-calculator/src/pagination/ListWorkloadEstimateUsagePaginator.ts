// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BCMPricingCalculatorClient } from "../BCMPricingCalculatorClient";
import {
  ListWorkloadEstimateUsageCommand,
  ListWorkloadEstimateUsageCommandInput,
  ListWorkloadEstimateUsageCommandOutput,
} from "../commands/ListWorkloadEstimateUsageCommand";
import type { BCMPricingCalculatorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListWorkloadEstimateUsage: (
  config: BCMPricingCalculatorPaginationConfiguration,
  input: ListWorkloadEstimateUsageCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListWorkloadEstimateUsageCommandOutput, NonNullable<ListWorkloadEstimateUsageCommandOutput["items"]>[number]> = createPaginator<
  BCMPricingCalculatorPaginationConfiguration,
  ListWorkloadEstimateUsageCommandInput,
  ListWorkloadEstimateUsageCommandOutput,
  NonNullable<ListWorkloadEstimateUsageCommandOutput["items"]>[number]
>(BCMPricingCalculatorClient, ListWorkloadEstimateUsageCommand, "nextToken", "nextToken", "maxResults", "items");
