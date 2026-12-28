// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListContainerRecipesCommand,
  ListContainerRecipesCommandInput,
  ListContainerRecipesCommandOutput,
} from "../commands/ListContainerRecipesCommand";
import { ImagebuilderClient } from "../ImagebuilderClient";
import type { ImagebuilderPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListContainerRecipes: (
  config: ImagebuilderPaginationConfiguration,
  input: ListContainerRecipesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListContainerRecipesCommandOutput, NonNullable<ListContainerRecipesCommandOutput["containerRecipeSummaryList"]>[number]> = createPaginator<
  ImagebuilderPaginationConfiguration,
  ListContainerRecipesCommandInput,
  ListContainerRecipesCommandOutput,
  NonNullable<ListContainerRecipesCommandOutput["containerRecipeSummaryList"]>[number]
>(ImagebuilderClient, ListContainerRecipesCommand, "nextToken", "nextToken", "maxResults", "containerRecipeSummaryList");
