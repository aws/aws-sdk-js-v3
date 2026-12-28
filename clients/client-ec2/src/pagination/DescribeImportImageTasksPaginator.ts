// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeImportImageTasksCommand,
  DescribeImportImageTasksCommandInput,
  DescribeImportImageTasksCommandOutput,
} from "../commands/DescribeImportImageTasksCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeImportImageTasks: (
  config: EC2PaginationConfiguration,
  input: DescribeImportImageTasksCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeImportImageTasksCommandOutput, NonNullable<DescribeImportImageTasksCommandOutput["ImportImageTasks"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeImportImageTasksCommandInput,
  DescribeImportImageTasksCommandOutput,
  NonNullable<DescribeImportImageTasksCommandOutput["ImportImageTasks"]>[number]
>(EC2Client, DescribeImportImageTasksCommand, "NextToken", "NextToken", "MaxResults", "ImportImageTasks");
