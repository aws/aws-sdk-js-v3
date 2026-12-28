// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDataSetImportHistoryCommand,
  ListDataSetImportHistoryCommandInput,
  ListDataSetImportHistoryCommandOutput,
} from "../commands/ListDataSetImportHistoryCommand";
import { M2Client } from "../M2Client";
import type { M2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDataSetImportHistory: (
  config: M2PaginationConfiguration,
  input: ListDataSetImportHistoryCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDataSetImportHistoryCommandOutput, NonNullable<ListDataSetImportHistoryCommandOutput["dataSetImportTasks"]>[number]> = createPaginator<
  M2PaginationConfiguration,
  ListDataSetImportHistoryCommandInput,
  ListDataSetImportHistoryCommandOutput,
  NonNullable<ListDataSetImportHistoryCommandOutput["dataSetImportTasks"]>[number]
>(M2Client, ListDataSetImportHistoryCommand, "nextToken", "nextToken", "maxResults", "dataSetImportTasks");
