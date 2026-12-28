// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeSecurityGroupsCommand,
  DescribeSecurityGroupsCommandInput,
  DescribeSecurityGroupsCommandOutput,
} from "../commands/DescribeSecurityGroupsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeSecurityGroups: (
  config: EC2PaginationConfiguration,
  input: DescribeSecurityGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeSecurityGroupsCommandOutput, NonNullable<DescribeSecurityGroupsCommandOutput["SecurityGroups"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeSecurityGroupsCommandInput,
  DescribeSecurityGroupsCommandOutput,
  NonNullable<DescribeSecurityGroupsCommandOutput["SecurityGroups"]>[number]
>(EC2Client, DescribeSecurityGroupsCommand, "NextToken", "NextToken", "MaxResults", "SecurityGroups");
