// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetCostAndUsageComparisonsCommand,
  GetCostAndUsageComparisonsCommandInput,
  GetCostAndUsageComparisonsCommandOutput,
} from "../commands/GetCostAndUsageComparisonsCommand";
import { CostExplorerClient } from "../CostExplorerClient";
import type { CostExplorerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetCostAndUsageComparisons: (
  config: CostExplorerPaginationConfiguration,
  input: GetCostAndUsageComparisonsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetCostAndUsageComparisonsCommandOutput, NonNullable<GetCostAndUsageComparisonsCommandOutput["CostAndUsageComparisons"]>[number]> = createPaginator<
  CostExplorerPaginationConfiguration,
  GetCostAndUsageComparisonsCommandInput,
  GetCostAndUsageComparisonsCommandOutput,
  NonNullable<GetCostAndUsageComparisonsCommandOutput["CostAndUsageComparisons"]>[number]
>(CostExplorerClient, GetCostAndUsageComparisonsCommand, "NextPageToken", "NextPageToken", "MaxResults", "CostAndUsageComparisons");
