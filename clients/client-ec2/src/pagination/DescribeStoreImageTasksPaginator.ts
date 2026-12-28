// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeStoreImageTasksCommand,
  DescribeStoreImageTasksCommandInput,
  DescribeStoreImageTasksCommandOutput,
} from "../commands/DescribeStoreImageTasksCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeStoreImageTasks: (
  config: EC2PaginationConfiguration,
  input: DescribeStoreImageTasksCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeStoreImageTasksCommandOutput, NonNullable<DescribeStoreImageTasksCommandOutput["StoreImageTaskResults"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeStoreImageTasksCommandInput,
  DescribeStoreImageTasksCommandOutput,
  NonNullable<DescribeStoreImageTasksCommandOutput["StoreImageTaskResults"]>[number]
>(EC2Client, DescribeStoreImageTasksCommand, "NextToken", "NextToken", "MaxResults", "StoreImageTaskResults");
