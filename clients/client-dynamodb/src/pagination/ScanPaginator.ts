// smithy-typescript generated code
import { createItemsPaginator, createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import { ScanCommand, ScanCommandInput, ScanCommandOutput } from "../commands/ScanCommand";
import { DynamoDBClient } from "../DynamoDBClient";
import type { DynamoDBPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateScan: (
  config: DynamoDBPaginationConfiguration,
  input: ScanCommandInput,
  ...rest: any[]
) => Paginator<ScanCommandOutput> = createPaginator<
  DynamoDBPaginationConfiguration,
  ScanCommandInput,
  ScanCommandOutput
>(DynamoDBClient, ScanCommand, "ExclusiveStartKey", "LastEvaluatedKey", "Limit");

/**
 * @public
 */
export const paginateScanItems: (
  config: DynamoDBPaginationConfiguration,
  input: ScanCommandInput,
  ...rest: any[]
) => Paginator<NonNullable<ScanCommandOutput["Items"]>[number]> = createItemsPaginator<
  DynamoDBPaginationConfiguration,
  ScanCommandInput,
  NonNullable<ScanCommandOutput["Items"]>[number]
>(paginateScan, "Items");
