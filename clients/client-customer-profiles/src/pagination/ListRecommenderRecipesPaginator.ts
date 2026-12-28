// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRecommenderRecipesCommand,
  ListRecommenderRecipesCommandInput,
  ListRecommenderRecipesCommandOutput,
} from "../commands/ListRecommenderRecipesCommand";
import { CustomerProfilesClient } from "../CustomerProfilesClient";
import type { CustomerProfilesPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRecommenderRecipes: (
  config: CustomerProfilesPaginationConfiguration,
  input: ListRecommenderRecipesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRecommenderRecipesCommandOutput, NonNullable<ListRecommenderRecipesCommandOutput["RecommenderRecipes"]>[number]> = createPaginator<
  CustomerProfilesPaginationConfiguration,
  ListRecommenderRecipesCommandInput,
  ListRecommenderRecipesCommandOutput,
  NonNullable<ListRecommenderRecipesCommandOutput["RecommenderRecipes"]>[number]
>(CustomerProfilesClient, ListRecommenderRecipesCommand, "NextToken", "NextToken", "MaxResults", "RecommenderRecipes");
