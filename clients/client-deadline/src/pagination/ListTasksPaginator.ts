// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListTasksCommand, ListTasksCommandInput, ListTasksCommandOutput } from "../commands/ListTasksCommand";
import { DeadlineClient } from "../DeadlineClient";
import type { DeadlinePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTasks: (
  config: DeadlinePaginationConfiguration,
  input: ListTasksCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTasksCommandOutput, NonNullable<ListTasksCommandOutput["tasks"]>[number]> = createPaginator<
  DeadlinePaginationConfiguration,
  ListTasksCommandInput,
  ListTasksCommandOutput,
  NonNullable<ListTasksCommandOutput["tasks"]>[number]
>(DeadlineClient, ListTasksCommand, "nextToken", "nextToken", "maxResults", "tasks");
