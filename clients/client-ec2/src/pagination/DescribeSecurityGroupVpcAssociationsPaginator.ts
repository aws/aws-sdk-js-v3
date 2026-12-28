// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeSecurityGroupVpcAssociationsCommand,
  DescribeSecurityGroupVpcAssociationsCommandInput,
  DescribeSecurityGroupVpcAssociationsCommandOutput,
} from "../commands/DescribeSecurityGroupVpcAssociationsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeSecurityGroupVpcAssociations: (
  config: EC2PaginationConfiguration,
  input: DescribeSecurityGroupVpcAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeSecurityGroupVpcAssociationsCommandOutput, NonNullable<DescribeSecurityGroupVpcAssociationsCommandOutput["SecurityGroupVpcAssociations"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeSecurityGroupVpcAssociationsCommandInput,
  DescribeSecurityGroupVpcAssociationsCommandOutput,
  NonNullable<DescribeSecurityGroupVpcAssociationsCommandOutput["SecurityGroupVpcAssociations"]>[number]
>(EC2Client, DescribeSecurityGroupVpcAssociationsCommand, "NextToken", "NextToken", "MaxResults", "SecurityGroupVpcAssociations");
