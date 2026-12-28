// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCostCategoryDefinitionsCommand,
  ListCostCategoryDefinitionsCommandInput,
  ListCostCategoryDefinitionsCommandOutput,
} from "../commands/ListCostCategoryDefinitionsCommand";
import { CostExplorerClient } from "../CostExplorerClient";
import type { CostExplorerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCostCategoryDefinitions: (
  config: CostExplorerPaginationConfiguration,
  input: ListCostCategoryDefinitionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCostCategoryDefinitionsCommandOutput, NonNullable<ListCostCategoryDefinitionsCommandOutput["CostCategoryReferences"]>[number]> = createPaginator<
  CostExplorerPaginationConfiguration,
  ListCostCategoryDefinitionsCommandInput,
  ListCostCategoryDefinitionsCommandOutput,
  NonNullable<ListCostCategoryDefinitionsCommandOutput["CostCategoryReferences"]>[number]
>(CostExplorerClient, ListCostCategoryDefinitionsCommand, "NextToken", "NextToken", "MaxResults", "CostCategoryReferences");
