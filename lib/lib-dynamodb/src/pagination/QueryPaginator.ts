// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import { ItemsPaginator, Paginator } from "@smithy/types";

import { type QueryCommandInput, type QueryCommandOutput, QueryCommand } from "../commands/QueryCommand";
import { DynamoDBDocumentClient } from "../DynamoDBDocumentClient";
import type { DynamoDBDocumentPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export type { Paginator };
/**
 * @public
 */
export const paginateQuery: (
  config: DynamoDBDocumentPaginationConfiguration,
  input: QueryCommandInput,
  ...additionalArguments: any
) => ItemsPaginator<QueryCommandOutput, NonNullable<QueryCommandOutput["Items"]>[number]> = createPaginator<
  DynamoDBDocumentPaginationConfiguration,
  QueryCommandInput,
  QueryCommandOutput,
  NonNullable<QueryCommandOutput["Items"]>[number]
>(DynamoDBDocumentClient, QueryCommand, "ExclusiveStartKey", "LastEvaluatedKey", "Limit", "Items");
