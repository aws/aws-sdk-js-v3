// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeImportSnapshotTasksCommand,
  DescribeImportSnapshotTasksCommandInput,
  DescribeImportSnapshotTasksCommandOutput,
} from "../commands/DescribeImportSnapshotTasksCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeImportSnapshotTasks: (
  config: EC2PaginationConfiguration,
  input: DescribeImportSnapshotTasksCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeImportSnapshotTasksCommandOutput, NonNullable<DescribeImportSnapshotTasksCommandOutput["ImportSnapshotTasks"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeImportSnapshotTasksCommandInput,
  DescribeImportSnapshotTasksCommandOutput,
  NonNullable<DescribeImportSnapshotTasksCommandOutput["ImportSnapshotTasks"]>[number]
>(EC2Client, DescribeImportSnapshotTasksCommand, "NextToken", "NextToken", "MaxResults", "ImportSnapshotTasks");
