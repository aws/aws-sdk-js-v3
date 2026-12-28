// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListExportTasksCommand,
  ListExportTasksCommandInput,
  ListExportTasksCommandOutput,
} from "../commands/ListExportTasksCommand";
import { NeptuneGraphClient } from "../NeptuneGraphClient";
import type { NeptuneGraphPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListExportTasks: (
  config: NeptuneGraphPaginationConfiguration,
  input: ListExportTasksCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListExportTasksCommandOutput, NonNullable<ListExportTasksCommandOutput["tasks"]>[number]> = createPaginator<
  NeptuneGraphPaginationConfiguration,
  ListExportTasksCommandInput,
  ListExportTasksCommandOutput,
  NonNullable<ListExportTasksCommandOutput["tasks"]>[number]
>(NeptuneGraphClient, ListExportTasksCommand, "nextToken", "nextToken", "maxResults", "tasks");
