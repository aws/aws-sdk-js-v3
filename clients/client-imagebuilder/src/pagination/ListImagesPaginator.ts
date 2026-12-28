// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListImagesCommand, ListImagesCommandInput, ListImagesCommandOutput } from "../commands/ListImagesCommand";
import { ImagebuilderClient } from "../ImagebuilderClient";
import type { ImagebuilderPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListImages: (
  config: ImagebuilderPaginationConfiguration,
  input: ListImagesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListImagesCommandOutput, NonNullable<ListImagesCommandOutput["imageVersionList"]>[number]> = createPaginator<
  ImagebuilderPaginationConfiguration,
  ListImagesCommandInput,
  ListImagesCommandOutput,
  NonNullable<ListImagesCommandOutput["imageVersionList"]>[number]
>(ImagebuilderClient, ListImagesCommand, "nextToken", "nextToken", "maxResults", "imageVersionList");
