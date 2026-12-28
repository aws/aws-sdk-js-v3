// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeIpamPoolsCommand,
  DescribeIpamPoolsCommandInput,
  DescribeIpamPoolsCommandOutput,
} from "../commands/DescribeIpamPoolsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeIpamPools: (
  config: EC2PaginationConfiguration,
  input: DescribeIpamPoolsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeIpamPoolsCommandOutput, NonNullable<DescribeIpamPoolsCommandOutput["IpamPools"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeIpamPoolsCommandInput,
  DescribeIpamPoolsCommandOutput,
  NonNullable<DescribeIpamPoolsCommandOutput["IpamPools"]>[number]
>(EC2Client, DescribeIpamPoolsCommand, "NextToken", "NextToken", "MaxResults", "IpamPools");
