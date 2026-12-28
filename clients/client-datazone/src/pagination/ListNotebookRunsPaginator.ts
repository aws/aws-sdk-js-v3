// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListNotebookRunsCommand,
  ListNotebookRunsCommandInput,
  ListNotebookRunsCommandOutput,
} from "../commands/ListNotebookRunsCommand";
import { DataZoneClient } from "../DataZoneClient";
import type { DataZonePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListNotebookRuns: (
  config: DataZonePaginationConfiguration,
  input: ListNotebookRunsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListNotebookRunsCommandOutput, NonNullable<ListNotebookRunsCommandOutput["items"]>[number]> = createPaginator<
  DataZonePaginationConfiguration,
  ListNotebookRunsCommandInput,
  ListNotebookRunsCommandOutput,
  NonNullable<ListNotebookRunsCommandOutput["items"]>[number]
>(DataZoneClient, ListNotebookRunsCommand, "nextToken", "nextToken", "maxResults", "items");
