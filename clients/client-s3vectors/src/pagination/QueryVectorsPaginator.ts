// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  QueryVectorsCommand,
  QueryVectorsCommandInput,
  QueryVectorsCommandOutput,
} from "../commands/QueryVectorsCommand";
import { S3VectorsClient } from "../S3VectorsClient";
import type { S3VectorsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateQueryVectors: (
  config: S3VectorsPaginationConfiguration,
  input: QueryVectorsCommandInput,
  ...rest: any[]
) => ItemsPaginator<QueryVectorsCommandOutput, NonNullable<QueryVectorsCommandOutput["vectors"]>[number]> = createPaginator<
  S3VectorsPaginationConfiguration,
  QueryVectorsCommandInput,
  QueryVectorsCommandOutput,
  NonNullable<QueryVectorsCommandOutput["vectors"]>[number]
>(S3VectorsClient, QueryVectorsCommand, "nextToken", "nextToken", "", "vectors");
