// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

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
) => ItemsPaginator<ScanCommandOutput, NonNullable<ScanCommandOutput["Items"]>[number]> = createPaginator<
  DynamoDBPaginationConfiguration,
  ScanCommandInput,
  ScanCommandOutput,
  NonNullable<ScanCommandOutput["Items"]>[number]
>(DynamoDBClient, ScanCommand, "ExclusiveStartKey", "LastEvaluatedKey", "Limit", "Items");
