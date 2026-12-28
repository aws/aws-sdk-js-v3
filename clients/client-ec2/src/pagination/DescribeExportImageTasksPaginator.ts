// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeExportImageTasksCommand,
  DescribeExportImageTasksCommandInput,
  DescribeExportImageTasksCommandOutput,
} from "../commands/DescribeExportImageTasksCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeExportImageTasks: (
  config: EC2PaginationConfiguration,
  input: DescribeExportImageTasksCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeExportImageTasksCommandOutput, NonNullable<DescribeExportImageTasksCommandOutput["ExportImageTasks"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeExportImageTasksCommandInput,
  DescribeExportImageTasksCommandOutput,
  NonNullable<DescribeExportImageTasksCommandOutput["ExportImageTasks"]>[number]
>(EC2Client, DescribeExportImageTasksCommand, "NextToken", "NextToken", "MaxResults", "ExportImageTasks");
