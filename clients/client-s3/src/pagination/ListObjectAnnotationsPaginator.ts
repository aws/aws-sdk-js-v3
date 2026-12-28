// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListObjectAnnotationsCommand,
  ListObjectAnnotationsCommandInput,
  ListObjectAnnotationsCommandOutput,
} from "../commands/ListObjectAnnotationsCommand";
import { S3Client } from "../S3Client";
import type { S3PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListObjectAnnotations: (
  config: S3PaginationConfiguration,
  input: ListObjectAnnotationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListObjectAnnotationsCommandOutput, NonNullable<ListObjectAnnotationsCommandOutput["Annotations"]>[number]> = createPaginator<
  S3PaginationConfiguration,
  ListObjectAnnotationsCommandInput,
  ListObjectAnnotationsCommandOutput,
  NonNullable<ListObjectAnnotationsCommandOutput["Annotations"]>[number]
>(S3Client, ListObjectAnnotationsCommand, "ContinuationToken", "NextContinuationToken", "MaxAnnotationResults", "Annotations");
