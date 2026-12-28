// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BCMDataExportsClient } from "../BCMDataExportsClient";
import { ListTablesCommand, ListTablesCommandInput, ListTablesCommandOutput } from "../commands/ListTablesCommand";
import type { BCMDataExportsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTables: (
  config: BCMDataExportsPaginationConfiguration,
  input: ListTablesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTablesCommandOutput, NonNullable<ListTablesCommandOutput["Tables"]>[number]> = createPaginator<
  BCMDataExportsPaginationConfiguration,
  ListTablesCommandInput,
  ListTablesCommandOutput,
  NonNullable<ListTablesCommandOutput["Tables"]>[number]
>(BCMDataExportsClient, ListTablesCommand, "NextToken", "NextToken", "MaxResults", "Tables");
