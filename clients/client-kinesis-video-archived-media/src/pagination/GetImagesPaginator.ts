// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { GetImagesCommand, GetImagesCommandInput, GetImagesCommandOutput } from "../commands/GetImagesCommand";
import { KinesisVideoArchivedMediaClient } from "../KinesisVideoArchivedMediaClient";
import type { KinesisVideoArchivedMediaPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetImages: (
  config: KinesisVideoArchivedMediaPaginationConfiguration,
  input: GetImagesCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetImagesCommandOutput, NonNullable<GetImagesCommandOutput["Images"]>[number]> = createPaginator<
  KinesisVideoArchivedMediaPaginationConfiguration,
  GetImagesCommandInput,
  GetImagesCommandOutput,
  NonNullable<GetImagesCommandOutput["Images"]>[number]
>(KinesisVideoArchivedMediaClient, GetImagesCommand, "NextToken", "NextToken", "MaxResults", "Images");
