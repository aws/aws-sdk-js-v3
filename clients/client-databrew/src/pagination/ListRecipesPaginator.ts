// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListRecipesCommand, ListRecipesCommandInput, ListRecipesCommandOutput } from "../commands/ListRecipesCommand";
import { DataBrewClient } from "../DataBrewClient";
import type { DataBrewPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRecipes: (
  config: DataBrewPaginationConfiguration,
  input: ListRecipesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRecipesCommandOutput, NonNullable<ListRecipesCommandOutput["Recipes"]>[number]> = createPaginator<
  DataBrewPaginationConfiguration,
  ListRecipesCommandInput,
  ListRecipesCommandOutput,
  NonNullable<ListRecipesCommandOutput["Recipes"]>[number]
>(DataBrewClient, ListRecipesCommand, "NextToken", "NextToken", "MaxResults", "Recipes");
