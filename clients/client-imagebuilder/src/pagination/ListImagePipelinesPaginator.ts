// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListImagePipelinesCommand,
  ListImagePipelinesCommandInput,
  ListImagePipelinesCommandOutput,
} from "../commands/ListImagePipelinesCommand";
import { ImagebuilderClient } from "../ImagebuilderClient";
import type { ImagebuilderPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListImagePipelines: (
  config: ImagebuilderPaginationConfiguration,
  input: ListImagePipelinesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListImagePipelinesCommandOutput, NonNullable<ListImagePipelinesCommandOutput["imagePipelineList"]>[number]> = createPaginator<
  ImagebuilderPaginationConfiguration,
  ListImagePipelinesCommandInput,
  ListImagePipelinesCommandOutput,
  NonNullable<ListImagePipelinesCommandOutput["imagePipelineList"]>[number]
>(ImagebuilderClient, ListImagePipelinesCommand, "nextToken", "nextToken", "maxResults", "imagePipelineList");
