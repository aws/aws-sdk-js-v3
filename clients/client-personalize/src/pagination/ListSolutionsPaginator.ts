// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSolutionsCommand,
  ListSolutionsCommandInput,
  ListSolutionsCommandOutput,
} from "../commands/ListSolutionsCommand";
import { PersonalizeClient } from "../PersonalizeClient";
import type { PersonalizePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSolutions: (
  config: PersonalizePaginationConfiguration,
  input: ListSolutionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSolutionsCommandOutput, NonNullable<ListSolutionsCommandOutput["solutions"]>[number]> = createPaginator<
  PersonalizePaginationConfiguration,
  ListSolutionsCommandInput,
  ListSolutionsCommandOutput,
  NonNullable<ListSolutionsCommandOutput["solutions"]>[number]
>(PersonalizeClient, ListSolutionsCommand, "nextToken", "nextToken", "maxResults", "solutions");
