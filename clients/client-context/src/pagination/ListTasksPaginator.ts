// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListTasksCommand, ListTasksCommandInput, ListTasksCommandOutput } from "../commands/ListTasksCommand";
import { ContextClient } from "../ContextClient";
import type { ContextPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTasks: (
  config: ContextPaginationConfiguration,
  input: ListTasksCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTasksCommandOutput, NonNullable<ListTasksCommandOutput["items"]>[number]> = createPaginator<
  ContextPaginationConfiguration,
  ListTasksCommandInput,
  ListTasksCommandOutput,
  NonNullable<ListTasksCommandOutput["items"]>[number]
>(ContextClient, ListTasksCommand, "nextToken", "nextToken", "maxResults", "items");
