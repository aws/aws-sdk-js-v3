// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListImagesCommand, ListImagesCommandInput, ListImagesCommandOutput } from "../commands/ListImagesCommand";
import { ECRClient } from "../ECRClient";
import type { ECRPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListImages: (
  config: ECRPaginationConfiguration,
  input: ListImagesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListImagesCommandOutput, NonNullable<ListImagesCommandOutput["imageIds"]>[number]> = createPaginator<
  ECRPaginationConfiguration,
  ListImagesCommandInput,
  ListImagesCommandOutput,
  NonNullable<ListImagesCommandOutput["imageIds"]>[number]
>(ECRClient, ListImagesCommand, "nextToken", "nextToken", "maxResults", "imageIds");
