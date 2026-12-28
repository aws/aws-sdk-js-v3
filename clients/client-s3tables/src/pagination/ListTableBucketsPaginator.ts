// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTableBucketsCommand,
  ListTableBucketsCommandInput,
  ListTableBucketsCommandOutput,
} from "../commands/ListTableBucketsCommand";
import { S3TablesClient } from "../S3TablesClient";
import type { S3TablesPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTableBuckets: (
  config: S3TablesPaginationConfiguration,
  input: ListTableBucketsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTableBucketsCommandOutput, NonNullable<ListTableBucketsCommandOutput["tableBuckets"]>[number]> = createPaginator<
  S3TablesPaginationConfiguration,
  ListTableBucketsCommandInput,
  ListTableBucketsCommandOutput,
  NonNullable<ListTableBucketsCommandOutput["tableBuckets"]>[number]
>(S3TablesClient, ListTableBucketsCommand, "continuationToken", "continuationToken", "maxBuckets", "tableBuckets");
