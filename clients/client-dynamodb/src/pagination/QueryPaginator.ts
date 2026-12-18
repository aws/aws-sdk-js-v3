// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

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
) => ItemsPaginator<QueryCommandOutput, NonNullable<QueryCommandOutput["Items"]>[number]> = createPaginator<
  DynamoDBPaginationConfiguration,
  QueryCommandInput,
  QueryCommandOutput,
  NonNullable<QueryCommandOutput["Items"]>[number]
>(DynamoDBClient, QueryCommand, "ExclusiveStartKey", "LastEvaluatedKey", "Limit", "Items");
