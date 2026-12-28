// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeStaleSecurityGroupsCommand,
  DescribeStaleSecurityGroupsCommandInput,
  DescribeStaleSecurityGroupsCommandOutput,
} from "../commands/DescribeStaleSecurityGroupsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeStaleSecurityGroups: (
  config: EC2PaginationConfiguration,
  input: DescribeStaleSecurityGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeStaleSecurityGroupsCommandOutput, NonNullable<DescribeStaleSecurityGroupsCommandOutput["StaleSecurityGroupSet"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeStaleSecurityGroupsCommandInput,
  DescribeStaleSecurityGroupsCommandOutput,
  NonNullable<DescribeStaleSecurityGroupsCommandOutput["StaleSecurityGroupSet"]>[number]
>(EC2Client, DescribeStaleSecurityGroupsCommand, "NextToken", "NextToken", "MaxResults", "StaleSecurityGroupSet");
