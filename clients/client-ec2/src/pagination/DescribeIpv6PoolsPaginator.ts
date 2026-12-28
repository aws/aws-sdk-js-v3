// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeIpv6PoolsCommand,
  DescribeIpv6PoolsCommandInput,
  DescribeIpv6PoolsCommandOutput,
} from "../commands/DescribeIpv6PoolsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeIpv6Pools: (
  config: EC2PaginationConfiguration,
  input: DescribeIpv6PoolsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeIpv6PoolsCommandOutput, NonNullable<DescribeIpv6PoolsCommandOutput["Ipv6Pools"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeIpv6PoolsCommandInput,
  DescribeIpv6PoolsCommandOutput,
  NonNullable<DescribeIpv6PoolsCommandOutput["Ipv6Pools"]>[number]
>(EC2Client, DescribeIpv6PoolsCommand, "NextToken", "NextToken", "MaxResults", "Ipv6Pools");
