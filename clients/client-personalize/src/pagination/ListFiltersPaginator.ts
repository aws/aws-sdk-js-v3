// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListFiltersCommand, ListFiltersCommandInput, ListFiltersCommandOutput } from "../commands/ListFiltersCommand";
import { PersonalizeClient } from "../PersonalizeClient";
import type { PersonalizePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFilters: (
  config: PersonalizePaginationConfiguration,
  input: ListFiltersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFiltersCommandOutput, NonNullable<ListFiltersCommandOutput["Filters"]>[number]> = createPaginator<
  PersonalizePaginationConfiguration,
  ListFiltersCommandInput,
  ListFiltersCommandOutput,
  NonNullable<ListFiltersCommandOutput["Filters"]>[number]
>(PersonalizeClient, ListFiltersCommand, "nextToken", "nextToken", "maxResults", "Filters");
