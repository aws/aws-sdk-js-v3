// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchDataTablesCommand,
  SearchDataTablesCommandInput,
  SearchDataTablesCommandOutput,
} from "../commands/SearchDataTablesCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchDataTables: (
  config: ConnectPaginationConfiguration,
  input: SearchDataTablesCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchDataTablesCommandOutput, NonNullable<SearchDataTablesCommandOutput["DataTables"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  SearchDataTablesCommandInput,
  SearchDataTablesCommandOutput,
  NonNullable<SearchDataTablesCommandOutput["DataTables"]>[number]
>(ConnectClient, SearchDataTablesCommand, "NextToken", "NextToken", "MaxResults", "DataTables");
