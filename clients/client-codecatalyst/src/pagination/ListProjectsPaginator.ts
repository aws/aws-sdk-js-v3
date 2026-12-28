// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CodeCatalystClient } from "../CodeCatalystClient";
import {
  ListProjectsCommand,
  ListProjectsCommandInput,
  ListProjectsCommandOutput,
} from "../commands/ListProjectsCommand";
import type { CodeCatalystPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListProjects: (
  config: CodeCatalystPaginationConfiguration,
  input: ListProjectsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListProjectsCommandOutput, NonNullable<ListProjectsCommandOutput["items"]>[number]> = createPaginator<
  CodeCatalystPaginationConfiguration,
  ListProjectsCommandInput,
  ListProjectsCommandOutput,
  NonNullable<ListProjectsCommandOutput["items"]>[number]
>(CodeCatalystClient, ListProjectsCommand, "nextToken", "nextToken", "maxResults", "items");
