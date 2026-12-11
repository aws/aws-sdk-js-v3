// smithy-typescript generated code
import { createItemsPaginator, createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import { QueryCommand, QueryCommandInput, QueryCommandOutput } from "../commands/QueryCommand";
import { DynamoDBClient } from "../DynamoDBClient";
import type { DynamoDBPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateQuery: (
  config: DynamoDBPaginationConfiguration,
  input: QueryCommandInput,
  ...rest: any[]
) => Paginator<QueryCommandOutput> = createPaginator<
  DynamoDBPaginationConfiguration,
  QueryCommandInput,
  QueryCommandOutput
>(DynamoDBClient, QueryCommand, "ExclusiveStartKey", "LastEvaluatedKey", "Limit");

/**
 * @public
 */
export const paginateQueryItems: (
  config: DynamoDBPaginationConfiguration,
  input: QueryCommandInput,
  ...rest: any[]
) => Paginator<NonNullable<QueryCommandOutput["Items"]>[number]> = createItemsPaginator<
  DynamoDBPaginationConfiguration,
  QueryCommandInput,
  NonNullable<QueryCommandOutput["Items"]>[number]
>(paginateQuery, "Items");
