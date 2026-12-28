// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListBacklogTasksCommand,
  ListBacklogTasksCommandInput,
  ListBacklogTasksCommandOutput,
} from "../commands/ListBacklogTasksCommand";
import { DevOpsAgentClient } from "../DevOpsAgentClient";
import type { DevOpsAgentPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBacklogTasks: (
  config: DevOpsAgentPaginationConfiguration,
  input: ListBacklogTasksCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBacklogTasksCommandOutput, NonNullable<ListBacklogTasksCommandOutput["tasks"]>[number]> = createPaginator<
  DevOpsAgentPaginationConfiguration,
  ListBacklogTasksCommandInput,
  ListBacklogTasksCommandOutput,
  NonNullable<ListBacklogTasksCommandOutput["tasks"]>[number]
>(DevOpsAgentClient, ListBacklogTasksCommand, "nextToken", "nextToken", "limit", "tasks");
