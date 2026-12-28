// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListPartsCommand, ListPartsCommandInput, ListPartsCommandOutput } from "../commands/ListPartsCommand";
import { S3Client } from "../S3Client";
import type { S3PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListParts: (
  config: S3PaginationConfiguration,
  input: ListPartsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPartsCommandOutput, NonNullable<ListPartsCommandOutput["Parts"]>[number]> = createPaginator<
  S3PaginationConfiguration,
  ListPartsCommandInput,
  ListPartsCommandOutput,
  NonNullable<ListPartsCommandOutput["Parts"]>[number]
>(S3Client, ListPartsCommand, "PartNumberMarker", "NextPartNumberMarker", "MaxParts", "Parts");
