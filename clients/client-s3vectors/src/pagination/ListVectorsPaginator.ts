// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListVectorsCommand, ListVectorsCommandInput, ListVectorsCommandOutput } from "../commands/ListVectorsCommand";
import { S3VectorsClient } from "../S3VectorsClient";
import type { S3VectorsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListVectors: (
  config: S3VectorsPaginationConfiguration,
  input: ListVectorsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListVectorsCommandOutput, NonNullable<ListVectorsCommandOutput["vectors"]>[number]> = createPaginator<
  S3VectorsPaginationConfiguration,
  ListVectorsCommandInput,
  ListVectorsCommandOutput,
  NonNullable<ListVectorsCommandOutput["vectors"]>[number]
>(S3VectorsClient, ListVectorsCommand, "nextToken", "nextToken", "maxResults", "vectors");
