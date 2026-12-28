// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeSecondaryNetworkAclsCommand,
  DescribeSecondaryNetworkAclsCommandInput,
  DescribeSecondaryNetworkAclsCommandOutput,
} from "../commands/DescribeSecondaryNetworkAclsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeSecondaryNetworkAcls: (
  config: EC2PaginationConfiguration,
  input: DescribeSecondaryNetworkAclsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeSecondaryNetworkAclsCommandOutput, NonNullable<DescribeSecondaryNetworkAclsCommandOutput["SecondaryNetworkAcls"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeSecondaryNetworkAclsCommandInput,
  DescribeSecondaryNetworkAclsCommandOutput,
  NonNullable<DescribeSecondaryNetworkAclsCommandOutput["SecondaryNetworkAcls"]>[number]
>(EC2Client, DescribeSecondaryNetworkAclsCommand, "NextToken", "NextToken", "MaxResults", "SecondaryNetworkAcls");
