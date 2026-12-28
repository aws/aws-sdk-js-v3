// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListImportTasksCommand,
  ListImportTasksCommandInput,
  ListImportTasksCommandOutput,
} from "../commands/ListImportTasksCommand";
import { NeptuneGraphClient } from "../NeptuneGraphClient";
import type { NeptuneGraphPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListImportTasks: (
  config: NeptuneGraphPaginationConfiguration,
  input: ListImportTasksCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListImportTasksCommandOutput, NonNullable<ListImportTasksCommandOutput["tasks"]>[number]> = createPaginator<
  NeptuneGraphPaginationConfiguration,
  ListImportTasksCommandInput,
  ListImportTasksCommandOutput,
  NonNullable<ListImportTasksCommandOutput["tasks"]>[number]
>(NeptuneGraphClient, ListImportTasksCommand, "nextToken", "nextToken", "maxResults", "tasks");
