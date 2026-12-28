// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListProjectsCommand,
  ListProjectsCommandInput,
  ListProjectsCommandOutput,
} from "../commands/ListProjectsCommand";
import { DeviceFarmClient } from "../DeviceFarmClient";
import type { DeviceFarmPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListProjects: (
  config: DeviceFarmPaginationConfiguration,
  input: ListProjectsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListProjectsCommandOutput, NonNullable<ListProjectsCommandOutput["projects"]>[number]> = createPaginator<
  DeviceFarmPaginationConfiguration,
  ListProjectsCommandInput,
  ListProjectsCommandOutput,
  NonNullable<ListProjectsCommandOutput["projects"]>[number]
>(DeviceFarmClient, ListProjectsCommand, "nextToken", "nextToken", "", "projects");
