// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCostAllocationTagBackfillHistoryCommand,
  ListCostAllocationTagBackfillHistoryCommandInput,
  ListCostAllocationTagBackfillHistoryCommandOutput,
} from "../commands/ListCostAllocationTagBackfillHistoryCommand";
import { CostExplorerClient } from "../CostExplorerClient";
import type { CostExplorerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCostAllocationTagBackfillHistory: (
  config: CostExplorerPaginationConfiguration,
  input: ListCostAllocationTagBackfillHistoryCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCostAllocationTagBackfillHistoryCommandOutput, NonNullable<ListCostAllocationTagBackfillHistoryCommandOutput["BackfillRequests"]>[number]> = createPaginator<
  CostExplorerPaginationConfiguration,
  ListCostAllocationTagBackfillHistoryCommandInput,
  ListCostAllocationTagBackfillHistoryCommandOutput,
  NonNullable<ListCostAllocationTagBackfillHistoryCommandOutput["BackfillRequests"]>[number]
>(CostExplorerClient, ListCostAllocationTagBackfillHistoryCommand, "NextToken", "NextToken", "MaxResults", "BackfillRequests");
