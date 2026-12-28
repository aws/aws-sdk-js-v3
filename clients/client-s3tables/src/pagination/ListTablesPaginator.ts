// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListTablesCommand, ListTablesCommandInput, ListTablesCommandOutput } from "../commands/ListTablesCommand";
import { S3TablesClient } from "../S3TablesClient";
import type { S3TablesPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTables: (
  config: S3TablesPaginationConfiguration,
  input: ListTablesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTablesCommandOutput, NonNullable<ListTablesCommandOutput["tables"]>[number]> = createPaginator<
  S3TablesPaginationConfiguration,
  ListTablesCommandInput,
  ListTablesCommandOutput,
  NonNullable<ListTablesCommandOutput["tables"]>[number]
>(S3TablesClient, ListTablesCommand, "continuationToken", "continuationToken", "maxTables", "tables");
