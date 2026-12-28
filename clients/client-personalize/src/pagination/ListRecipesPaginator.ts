// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListRecipesCommand, ListRecipesCommandInput, ListRecipesCommandOutput } from "../commands/ListRecipesCommand";
import { PersonalizeClient } from "../PersonalizeClient";
import type { PersonalizePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRecipes: (
  config: PersonalizePaginationConfiguration,
  input: ListRecipesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRecipesCommandOutput, NonNullable<ListRecipesCommandOutput["recipes"]>[number]> = createPaginator<
  PersonalizePaginationConfiguration,
  ListRecipesCommandInput,
  ListRecipesCommandOutput,
  NonNullable<ListRecipesCommandOutput["recipes"]>[number]
>(PersonalizeClient, ListRecipesCommand, "nextToken", "nextToken", "maxResults", "recipes");
