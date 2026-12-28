// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDataTablesCommand,
  ListDataTablesCommandInput,
  ListDataTablesCommandOutput,
} from "../commands/ListDataTablesCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDataTables: (
  config: ConnectPaginationConfiguration,
  input: ListDataTablesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDataTablesCommandOutput, NonNullable<ListDataTablesCommandOutput["DataTableSummaryList"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListDataTablesCommandInput,
  ListDataTablesCommandOutput,
  NonNullable<ListDataTablesCommandOutput["DataTableSummaryList"]>[number]
>(ConnectClient, ListDataTablesCommand, "NextToken", "NextToken", "MaxResults", "DataTableSummaryList");
