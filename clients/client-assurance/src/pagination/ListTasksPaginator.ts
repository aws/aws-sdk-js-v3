// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AssuranceClient } from "../AssuranceClient";
import { ListTasksCommand, ListTasksCommandInput, ListTasksCommandOutput } from "../commands/ListTasksCommand";
import type { AssurancePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTasks: (
  config: AssurancePaginationConfiguration,
  input: ListTasksCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTasksCommandOutput, NonNullable<ListTasksCommandOutput["tasks"]>[number]> = createPaginator<
  AssurancePaginationConfiguration,
  ListTasksCommandInput,
  ListTasksCommandOutput,
  NonNullable<ListTasksCommandOutput["tasks"]>[number]
>(AssuranceClient, ListTasksCommand, "nextToken", "nextToken", "maxResults", "tasks");
