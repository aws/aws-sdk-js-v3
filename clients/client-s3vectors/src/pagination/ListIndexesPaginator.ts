// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListIndexesCommand, ListIndexesCommandInput, ListIndexesCommandOutput } from "../commands/ListIndexesCommand";
import { S3VectorsClient } from "../S3VectorsClient";
import type { S3VectorsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListIndexes: (
  config: S3VectorsPaginationConfiguration,
  input: ListIndexesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListIndexesCommandOutput, NonNullable<ListIndexesCommandOutput["indexes"]>[number]> = createPaginator<
  S3VectorsPaginationConfiguration,
  ListIndexesCommandInput,
  ListIndexesCommandOutput,
  NonNullable<ListIndexesCommandOutput["indexes"]>[number]
>(S3VectorsClient, ListIndexesCommand, "nextToken", "nextToken", "maxResults", "indexes");
