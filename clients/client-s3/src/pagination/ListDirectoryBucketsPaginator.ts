// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDirectoryBucketsCommand,
  ListDirectoryBucketsCommandInput,
  ListDirectoryBucketsCommandOutput,
} from "../commands/ListDirectoryBucketsCommand";
import { S3Client } from "../S3Client";
import type { S3PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDirectoryBuckets: (
  config: S3PaginationConfiguration,
  input: ListDirectoryBucketsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDirectoryBucketsCommandOutput, NonNullable<ListDirectoryBucketsCommandOutput["Buckets"]>[number]> = createPaginator<
  S3PaginationConfiguration,
  ListDirectoryBucketsCommandInput,
  ListDirectoryBucketsCommandOutput,
  NonNullable<ListDirectoryBucketsCommandOutput["Buckets"]>[number]
>(S3Client, ListDirectoryBucketsCommand, "ContinuationToken", "ContinuationToken", "MaxDirectoryBuckets", "Buckets");
