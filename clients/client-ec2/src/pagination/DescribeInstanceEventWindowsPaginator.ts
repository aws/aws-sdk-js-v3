// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeInstanceEventWindowsCommand,
  DescribeInstanceEventWindowsCommandInput,
  DescribeInstanceEventWindowsCommandOutput,
} from "../commands/DescribeInstanceEventWindowsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeInstanceEventWindows: (
  config: EC2PaginationConfiguration,
  input: DescribeInstanceEventWindowsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeInstanceEventWindowsCommandOutput, NonNullable<DescribeInstanceEventWindowsCommandOutput["InstanceEventWindows"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeInstanceEventWindowsCommandInput,
  DescribeInstanceEventWindowsCommandOutput,
  NonNullable<DescribeInstanceEventWindowsCommandOutput["InstanceEventWindows"]>[number]
>(EC2Client, DescribeInstanceEventWindowsCommand, "NextToken", "NextToken", "MaxResults", "InstanceEventWindows");
