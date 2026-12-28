// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCostAllocationTagsCommand,
  ListCostAllocationTagsCommandInput,
  ListCostAllocationTagsCommandOutput,
} from "../commands/ListCostAllocationTagsCommand";
import { CostExplorerClient } from "../CostExplorerClient";
import type { CostExplorerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCostAllocationTags: (
  config: CostExplorerPaginationConfiguration,
  input: ListCostAllocationTagsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCostAllocationTagsCommandOutput, NonNullable<ListCostAllocationTagsCommandOutput["CostAllocationTags"]>[number]> = createPaginator<
  CostExplorerPaginationConfiguration,
  ListCostAllocationTagsCommandInput,
  ListCostAllocationTagsCommandOutput,
  NonNullable<ListCostAllocationTagsCommandOutput["CostAllocationTags"]>[number]
>(CostExplorerClient, ListCostAllocationTagsCommand, "NextToken", "NextToken", "MaxResults", "CostAllocationTags");
