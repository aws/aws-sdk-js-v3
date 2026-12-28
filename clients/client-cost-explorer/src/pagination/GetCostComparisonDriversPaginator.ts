// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetCostComparisonDriversCommand,
  GetCostComparisonDriversCommandInput,
  GetCostComparisonDriversCommandOutput,
} from "../commands/GetCostComparisonDriversCommand";
import { CostExplorerClient } from "../CostExplorerClient";
import type { CostExplorerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetCostComparisonDrivers: (
  config: CostExplorerPaginationConfiguration,
  input: GetCostComparisonDriversCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetCostComparisonDriversCommandOutput, NonNullable<GetCostComparisonDriversCommandOutput["CostComparisonDrivers"]>[number]> = createPaginator<
  CostExplorerPaginationConfiguration,
  GetCostComparisonDriversCommandInput,
  GetCostComparisonDriversCommandOutput,
  NonNullable<GetCostComparisonDriversCommandOutput["CostComparisonDrivers"]>[number]
>(CostExplorerClient, GetCostComparisonDriversCommand, "NextPageToken", "NextPageToken", "MaxResults", "CostComparisonDrivers");
