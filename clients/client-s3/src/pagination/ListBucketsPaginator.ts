// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListBucketsCommand, ListBucketsCommandInput, ListBucketsCommandOutput } from "../commands/ListBucketsCommand";
import { S3Client } from "../S3Client";
import type { S3PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBuckets: (
  config: S3PaginationConfiguration,
  input: ListBucketsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBucketsCommandOutput, NonNullable<ListBucketsCommandOutput["Buckets"]>[number]> = createPaginator<
  S3PaginationConfiguration,
  ListBucketsCommandInput,
  ListBucketsCommandOutput,
  NonNullable<ListBucketsCommandOutput["Buckets"]>[number]
>(S3Client, ListBucketsCommand, "ContinuationToken", "ContinuationToken", "MaxBuckets", "Buckets");
