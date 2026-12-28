// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeReplaceRootVolumeTasksCommand,
  DescribeReplaceRootVolumeTasksCommandInput,
  DescribeReplaceRootVolumeTasksCommandOutput,
} from "../commands/DescribeReplaceRootVolumeTasksCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeReplaceRootVolumeTasks: (
  config: EC2PaginationConfiguration,
  input: DescribeReplaceRootVolumeTasksCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeReplaceRootVolumeTasksCommandOutput, NonNullable<DescribeReplaceRootVolumeTasksCommandOutput["ReplaceRootVolumeTasks"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeReplaceRootVolumeTasksCommandInput,
  DescribeReplaceRootVolumeTasksCommandOutput,
  NonNullable<DescribeReplaceRootVolumeTasksCommandOutput["ReplaceRootVolumeTasks"]>[number]
>(EC2Client, DescribeReplaceRootVolumeTasksCommand, "NextToken", "NextToken", "MaxResults", "ReplaceRootVolumeTasks");
