// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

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
) => ItemsPaginator<ListTablesCommandOutput, NonNullable<ListTablesCommandOutput["TableNames"]>[number]> = createPaginator<
  DynamoDBPaginationConfiguration,
  ListTablesCommandInput,
  ListTablesCommandOutput,
  NonNullable<ListTablesCommandOutput["TableNames"]>[number]
>(DynamoDBClient, ListTablesCommand, "ExclusiveStartTableName", "LastEvaluatedTableName", "Limit", "TableNames");
