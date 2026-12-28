// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCostCategoryResourceAssociationsCommand,
  ListCostCategoryResourceAssociationsCommandInput,
  ListCostCategoryResourceAssociationsCommandOutput,
} from "../commands/ListCostCategoryResourceAssociationsCommand";
import { CostExplorerClient } from "../CostExplorerClient";
import type { CostExplorerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCostCategoryResourceAssociations: (
  config: CostExplorerPaginationConfiguration,
  input: ListCostCategoryResourceAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCostCategoryResourceAssociationsCommandOutput, NonNullable<ListCostCategoryResourceAssociationsCommandOutput["CostCategoryResourceAssociations"]>[number]> = createPaginator<
  CostExplorerPaginationConfiguration,
  ListCostCategoryResourceAssociationsCommandInput,
  ListCostCategoryResourceAssociationsCommandOutput,
  NonNullable<ListCostCategoryResourceAssociationsCommandOutput["CostCategoryResourceAssociations"]>[number]
>(CostExplorerClient, ListCostCategoryResourceAssociationsCommand, "NextToken", "NextToken", "MaxResults", "CostCategoryResourceAssociations");
