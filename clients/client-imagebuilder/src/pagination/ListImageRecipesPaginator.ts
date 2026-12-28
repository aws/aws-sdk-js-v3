// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListImageRecipesCommand,
  ListImageRecipesCommandInput,
  ListImageRecipesCommandOutput,
} from "../commands/ListImageRecipesCommand";
import { ImagebuilderClient } from "../ImagebuilderClient";
import type { ImagebuilderPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListImageRecipes: (
  config: ImagebuilderPaginationConfiguration,
  input: ListImageRecipesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListImageRecipesCommandOutput, NonNullable<ListImageRecipesCommandOutput["imageRecipeSummaryList"]>[number]> = createPaginator<
  ImagebuilderPaginationConfiguration,
  ListImageRecipesCommandInput,
  ListImageRecipesCommandOutput,
  NonNullable<ListImageRecipesCommandOutput["imageRecipeSummaryList"]>[number]
>(ImagebuilderClient, ListImageRecipesCommand, "nextToken", "nextToken", "maxResults", "imageRecipeSummaryList");
