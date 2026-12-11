// smithy-typescript generated code
import { createItemsPaginator, createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import { ListTablesCommand, ListTablesCommandInput, ListTablesCommandOutput } from "../commands/ListTablesCommand";
import { DynamoDBClient } from "../DynamoDBClient";
import type { DynamoDBPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTables: (
  config: DynamoDBPaginationConfiguration,
  input: ListTablesCommandInput,
  ...rest: any[]
) => Paginator<ListTablesCommandOutput> = createPaginator<
  DynamoDBPaginationConfiguration,
  ListTablesCommandInput,
  ListTablesCommandOutput
>(DynamoDBClient, ListTablesCommand, "ExclusiveStartTableName", "LastEvaluatedTableName", "Limit");

/**
 * @public
 */
export const paginateListTablesItems: (
  config: DynamoDBPaginationConfiguration,
  input: ListTablesCommandInput,
  ...rest: any[]
) => Paginator<NonNullable<ListTablesCommandOutput["TableNames"]>[number]> = createItemsPaginator<
  DynamoDBPaginationConfiguration,
  ListTablesCommandInput,
  NonNullable<ListTablesCommandOutput["TableNames"]>[number]
>(paginateListTables, "TableNames");
