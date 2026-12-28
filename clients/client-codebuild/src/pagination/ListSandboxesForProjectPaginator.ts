// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CodeBuildClient } from "../CodeBuildClient";
import {
  ListSandboxesForProjectCommand,
  ListSandboxesForProjectCommandInput,
  ListSandboxesForProjectCommandOutput,
} from "../commands/ListSandboxesForProjectCommand";
import type { CodeBuildPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSandboxesForProject: (
  config: CodeBuildPaginationConfiguration,
  input: ListSandboxesForProjectCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSandboxesForProjectCommandOutput, NonNullable<ListSandboxesForProjectCommandOutput["ids"]>[number]> = createPaginator<
  CodeBuildPaginationConfiguration,
  ListSandboxesForProjectCommandInput,
  ListSandboxesForProjectCommandOutput,
  NonNullable<ListSandboxesForProjectCommandOutput["ids"]>[number]
>(CodeBuildClient, ListSandboxesForProjectCommand, "nextToken", "nextToken", "maxResults", "ids");
