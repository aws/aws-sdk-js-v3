// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeExportTasksCommand,
  DescribeExportTasksCommandInput,
  DescribeExportTasksCommandOutput,
} from "../commands/DescribeExportTasksCommand";
import { RDSClient } from "../RDSClient";
import type { RDSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeExportTasks: (
  config: RDSPaginationConfiguration,
  input: DescribeExportTasksCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeExportTasksCommandOutput, NonNullable<DescribeExportTasksCommandOutput["ExportTasks"]>[number]> = createPaginator<
  RDSPaginationConfiguration,
  DescribeExportTasksCommandInput,
  DescribeExportTasksCommandOutput,
  NonNullable<DescribeExportTasksCommandOutput["ExportTasks"]>[number]
>(RDSClient, DescribeExportTasksCommand, "Marker", "Marker", "MaxRecords", "ExportTasks");
