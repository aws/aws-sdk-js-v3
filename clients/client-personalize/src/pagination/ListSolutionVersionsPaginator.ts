// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSolutionVersionsCommand,
  ListSolutionVersionsCommandInput,
  ListSolutionVersionsCommandOutput,
} from "../commands/ListSolutionVersionsCommand";
import { PersonalizeClient } from "../PersonalizeClient";
import type { PersonalizePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSolutionVersions: (
  config: PersonalizePaginationConfiguration,
  input: ListSolutionVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSolutionVersionsCommandOutput, NonNullable<ListSolutionVersionsCommandOutput["solutionVersions"]>[number]> = createPaginator<
  PersonalizePaginationConfiguration,
  ListSolutionVersionsCommandInput,
  ListSolutionVersionsCommandOutput,
  NonNullable<ListSolutionVersionsCommandOutput["solutionVersions"]>[number]
>(PersonalizeClient, ListSolutionVersionsCommand, "nextToken", "nextToken", "maxResults", "solutionVersions");
