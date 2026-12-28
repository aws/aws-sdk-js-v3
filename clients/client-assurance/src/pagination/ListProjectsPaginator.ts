// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AssuranceClient } from "../AssuranceClient";
import {
  ListProjectsCommand,
  ListProjectsCommandInput,
  ListProjectsCommandOutput,
} from "../commands/ListProjectsCommand";
import type { AssurancePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListProjects: (
  config: AssurancePaginationConfiguration,
  input: ListProjectsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListProjectsCommandOutput, NonNullable<ListProjectsCommandOutput["projects"]>[number]> = createPaginator<
  AssurancePaginationConfiguration,
  ListProjectsCommandInput,
  ListProjectsCommandOutput,
  NonNullable<ListProjectsCommandOutput["projects"]>[number]
>(AssuranceClient, ListProjectsCommand, "nextToken", "nextToken", "maxResults", "projects");
