// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CodeBuildClient } from "../CodeBuildClient";
import {
  ListSharedProjectsCommand,
  ListSharedProjectsCommandInput,
  ListSharedProjectsCommandOutput,
} from "../commands/ListSharedProjectsCommand";
import type { CodeBuildPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSharedProjects: (
  config: CodeBuildPaginationConfiguration,
  input: ListSharedProjectsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSharedProjectsCommandOutput, NonNullable<ListSharedProjectsCommandOutput["projects"]>[number]> = createPaginator<
  CodeBuildPaginationConfiguration,
  ListSharedProjectsCommandInput,
  ListSharedProjectsCommandOutput,
  NonNullable<ListSharedProjectsCommandOutput["projects"]>[number]
>(CodeBuildClient, ListSharedProjectsCommand, "nextToken", "nextToken", "maxResults", "projects");
