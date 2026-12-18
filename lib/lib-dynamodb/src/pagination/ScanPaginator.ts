// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import { ItemsPaginator, Paginator } from "@smithy/types";

import { type ScanCommandInput, type ScanCommandOutput, ScanCommand } from "../commands/ScanCommand";
import { DynamoDBDocumentClient } from "../DynamoDBDocumentClient";
import type { DynamoDBDocumentPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export type { Paginator };
/**
 * @public
 */
export const paginateScan: (
  config: DynamoDBDocumentPaginationConfiguration,
  input: ScanCommandInput,
  ...additionalArguments: any
) => ItemsPaginator<ScanCommandOutput, NonNullable<ScanCommandOutput["Items"]>[number]> = createPaginator<
  DynamoDBDocumentPaginationConfiguration,
  ScanCommandInput,
  ScanCommandOutput,
  NonNullable<ScanCommandOutput["Items"]>[number]
>(DynamoDBDocumentClient, ScanCommand, "ExclusiveStartKey", "LastEvaluatedKey", "Limit", "Items");
