// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListImagesCommand, ListImagesCommandInput, ListImagesCommandOutput } from "../commands/ListImagesCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListImages: (
  config: SageMakerPaginationConfiguration,
  input: ListImagesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListImagesCommandOutput, NonNullable<ListImagesCommandOutput["Images"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListImagesCommandInput,
  ListImagesCommandOutput,
  NonNullable<ListImagesCommandOutput["Images"]>[number]
>(SageMakerClient, ListImagesCommand, "NextToken", "NextToken", "MaxResults", "Images");
