// smithy-typescript generated code
import { createItemsPaginator, createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import {
  ListBulkOperationsCommand,
  ListBulkOperationsCommandInput,
  ListBulkOperationsCommandOutput,
} from "../commands/ListBulkOperationsCommand";
import { DynamoDBClient } from "../DynamoDBClient";
import type { DynamoDBPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBulkOperations: (
  config: DynamoDBPaginationConfiguration,
  input: ListBulkOperationsCommandInput,
  ...rest: any[]
) => Paginator<ListBulkOperationsCommandOutput> = createPaginator<
  DynamoDBPaginationConfiguration,
  ListBulkOperationsCommandInput,
  ListBulkOperationsCommandOutput
>(DynamoDBClient, ListBulkOperationsCommand, "NextToken", "NextToken", "MaxResults");

/**
 * @public
 */
export const paginateListBulkOperationsItems: (
  config: DynamoDBPaginationConfiguration,
  input: ListBulkOperationsCommandInput,
  ...rest: any[]
) => Paginator<NonNullable<ListBulkOperationsCommandOutput["BulkOperationsSummaryList"]>[number]> = createItemsPaginator<
  DynamoDBPaginationConfiguration,
  ListBulkOperationsCommandInput,
  NonNullable<ListBulkOperationsCommandOutput["BulkOperationsSummaryList"]>[number]
>(paginateListBulkOperations, "BulkOperationsSummaryList");
