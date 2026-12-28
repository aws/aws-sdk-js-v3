// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListImagePipelineImagesCommand,
  ListImagePipelineImagesCommandInput,
  ListImagePipelineImagesCommandOutput,
} from "../commands/ListImagePipelineImagesCommand";
import { ImagebuilderClient } from "../ImagebuilderClient";
import type { ImagebuilderPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListImagePipelineImages: (
  config: ImagebuilderPaginationConfiguration,
  input: ListImagePipelineImagesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListImagePipelineImagesCommandOutput, NonNullable<ListImagePipelineImagesCommandOutput["imageSummaryList"]>[number]> = createPaginator<
  ImagebuilderPaginationConfiguration,
  ListImagePipelineImagesCommandInput,
  ListImagePipelineImagesCommandOutput,
  NonNullable<ListImagePipelineImagesCommandOutput["imageSummaryList"]>[number]
>(ImagebuilderClient, ListImagePipelineImagesCommand, "nextToken", "nextToken", "maxResults", "imageSummaryList");
