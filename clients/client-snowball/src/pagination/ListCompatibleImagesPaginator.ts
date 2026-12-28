// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCompatibleImagesCommand,
  ListCompatibleImagesCommandInput,
  ListCompatibleImagesCommandOutput,
} from "../commands/ListCompatibleImagesCommand";
import { SnowballClient } from "../SnowballClient";
import type { SnowballPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCompatibleImages: (
  config: SnowballPaginationConfiguration,
  input: ListCompatibleImagesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCompatibleImagesCommandOutput, NonNullable<ListCompatibleImagesCommandOutput["CompatibleImages"]>[number]> = createPaginator<
  SnowballPaginationConfiguration,
  ListCompatibleImagesCommandInput,
  ListCompatibleImagesCommandOutput,
  NonNullable<ListCompatibleImagesCommandOutput["CompatibleImages"]>[number]
>(SnowballClient, ListCompatibleImagesCommand, "NextToken", "NextToken", "MaxResults", "CompatibleImages");
