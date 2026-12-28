// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListVectorBucketsCommand,
  ListVectorBucketsCommandInput,
  ListVectorBucketsCommandOutput,
} from "../commands/ListVectorBucketsCommand";
import { S3VectorsClient } from "../S3VectorsClient";
import type { S3VectorsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListVectorBuckets: (
  config: S3VectorsPaginationConfiguration,
  input: ListVectorBucketsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListVectorBucketsCommandOutput, NonNullable<ListVectorBucketsCommandOutput["vectorBuckets"]>[number]> = createPaginator<
  S3VectorsPaginationConfiguration,
  ListVectorBucketsCommandInput,
  ListVectorBucketsCommandOutput,
  NonNullable<ListVectorBucketsCommandOutput["vectorBuckets"]>[number]
>(S3VectorsClient, ListVectorBucketsCommand, "nextToken", "nextToken", "maxResults", "vectorBuckets");
