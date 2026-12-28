// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListTasksCommand, ListTasksCommandInput, ListTasksCommandOutput } from "../commands/ListTasksCommand";
import { SnowDeviceManagementClient } from "../SnowDeviceManagementClient";
import type { SnowDeviceManagementPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTasks: (
  config: SnowDeviceManagementPaginationConfiguration,
  input: ListTasksCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTasksCommandOutput, NonNullable<ListTasksCommandOutput["tasks"]>[number]> = createPaginator<
  SnowDeviceManagementPaginationConfiguration,
  ListTasksCommandInput,
  ListTasksCommandOutput,
  NonNullable<ListTasksCommandOutput["tasks"]>[number]
>(SnowDeviceManagementClient, ListTasksCommand, "nextToken", "nextToken", "maxResults", "tasks");
