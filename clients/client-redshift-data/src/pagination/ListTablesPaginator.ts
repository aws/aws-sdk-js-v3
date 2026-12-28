// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListTablesCommand, ListTablesCommandInput, ListTablesCommandOutput } from "../commands/ListTablesCommand";
import { RedshiftDataClient } from "../RedshiftDataClient";
import type { RedshiftDataPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTables: (
  config: RedshiftDataPaginationConfiguration,
  input: ListTablesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTablesCommandOutput, NonNullable<ListTablesCommandOutput["Tables"]>[number]> = createPaginator<
  RedshiftDataPaginationConfiguration,
  ListTablesCommandInput,
  ListTablesCommandOutput,
  NonNullable<ListTablesCommandOutput["Tables"]>[number]
>(RedshiftDataClient, ListTablesCommand, "NextToken", "NextToken", "MaxResults", "Tables");
