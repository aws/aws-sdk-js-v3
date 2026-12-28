// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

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
) => ItemsPaginator<ListBulkOperationsCommandOutput, NonNullable<ListBulkOperationsCommandOutput["BulkOperationsSummaryList"]>[number]> = createPaginator<
  DynamoDBPaginationConfiguration,
  ListBulkOperationsCommandInput,
  ListBulkOperationsCommandOutput,
  NonNullable<ListBulkOperationsCommandOutput["BulkOperationsSummaryList"]>[number]
>(DynamoDBClient, ListBulkOperationsCommand, "NextToken", "NextToken", "MaxResults", "BulkOperationsSummaryList");
