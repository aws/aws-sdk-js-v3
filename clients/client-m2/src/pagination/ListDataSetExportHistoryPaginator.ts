// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDataSetExportHistoryCommand,
  ListDataSetExportHistoryCommandInput,
  ListDataSetExportHistoryCommandOutput,
} from "../commands/ListDataSetExportHistoryCommand";
import { M2Client } from "../M2Client";
import type { M2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDataSetExportHistory: (
  config: M2PaginationConfiguration,
  input: ListDataSetExportHistoryCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDataSetExportHistoryCommandOutput, NonNullable<ListDataSetExportHistoryCommandOutput["dataSetExportTasks"]>[number]> = createPaginator<
  M2PaginationConfiguration,
  ListDataSetExportHistoryCommandInput,
  ListDataSetExportHistoryCommandOutput,
  NonNullable<ListDataSetExportHistoryCommandOutput["dataSetExportTasks"]>[number]
>(M2Client, ListDataSetExportHistoryCommand, "nextToken", "nextToken", "maxResults", "dataSetExportTasks");
