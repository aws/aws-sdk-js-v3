// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDataCellsFilterCommand,
  ListDataCellsFilterCommandInput,
  ListDataCellsFilterCommandOutput,
} from "../commands/ListDataCellsFilterCommand";
import { LakeFormationClient } from "../LakeFormationClient";
import type { LakeFormationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDataCellsFilter: (
  config: LakeFormationPaginationConfiguration,
  input: ListDataCellsFilterCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDataCellsFilterCommandOutput, NonNullable<ListDataCellsFilterCommandOutput["DataCellsFilters"]>[number]> = createPaginator<
  LakeFormationPaginationConfiguration,
  ListDataCellsFilterCommandInput,
  ListDataCellsFilterCommandOutput,
  NonNullable<ListDataCellsFilterCommandOutput["DataCellsFilters"]>[number]
>(LakeFormationClient, ListDataCellsFilterCommand, "NextToken", "NextToken", "MaxResults", "DataCellsFilters");
