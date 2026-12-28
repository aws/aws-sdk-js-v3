// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRecipeVersionsCommand,
  ListRecipeVersionsCommandInput,
  ListRecipeVersionsCommandOutput,
} from "../commands/ListRecipeVersionsCommand";
import { DataBrewClient } from "../DataBrewClient";
import type { DataBrewPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRecipeVersions: (
  config: DataBrewPaginationConfiguration,
  input: ListRecipeVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRecipeVersionsCommandOutput, NonNullable<ListRecipeVersionsCommandOutput["Recipes"]>[number]> = createPaginator<
  DataBrewPaginationConfiguration,
  ListRecipeVersionsCommandInput,
  ListRecipeVersionsCommandOutput,
  NonNullable<ListRecipeVersionsCommandOutput["Recipes"]>[number]
>(DataBrewClient, ListRecipeVersionsCommand, "NextToken", "NextToken", "MaxResults", "Recipes");
