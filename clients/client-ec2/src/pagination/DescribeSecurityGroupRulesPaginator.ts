// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeSecurityGroupRulesCommand,
  DescribeSecurityGroupRulesCommandInput,
  DescribeSecurityGroupRulesCommandOutput,
} from "../commands/DescribeSecurityGroupRulesCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeSecurityGroupRules: (
  config: EC2PaginationConfiguration,
  input: DescribeSecurityGroupRulesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeSecurityGroupRulesCommandOutput, NonNullable<DescribeSecurityGroupRulesCommandOutput["SecurityGroupRules"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeSecurityGroupRulesCommandInput,
  DescribeSecurityGroupRulesCommandOutput,
  NonNullable<DescribeSecurityGroupRulesCommandOutput["SecurityGroupRules"]>[number]
>(EC2Client, DescribeSecurityGroupRulesCommand, "NextToken", "NextToken", "MaxResults", "SecurityGroupRules");
