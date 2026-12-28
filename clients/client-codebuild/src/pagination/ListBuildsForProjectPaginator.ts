// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CodeBuildClient } from "../CodeBuildClient";
import {
  ListBuildsForProjectCommand,
  ListBuildsForProjectCommandInput,
  ListBuildsForProjectCommandOutput,
} from "../commands/ListBuildsForProjectCommand";
import type { CodeBuildPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBuildsForProject: (
  config: CodeBuildPaginationConfiguration,
  input: ListBuildsForProjectCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBuildsForProjectCommandOutput, NonNullable<ListBuildsForProjectCommandOutput["ids"]>[number]> = createPaginator<
  CodeBuildPaginationConfiguration,
  ListBuildsForProjectCommandInput,
  ListBuildsForProjectCommandOutput,
  NonNullable<ListBuildsForProjectCommandOutput["ids"]>[number]
>(CodeBuildClient, ListBuildsForProjectCommand, "nextToken", "nextToken", "", "ids");
