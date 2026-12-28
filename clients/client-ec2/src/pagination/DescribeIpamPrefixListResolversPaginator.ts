// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeIpamPrefixListResolversCommand,
  DescribeIpamPrefixListResolversCommandInput,
  DescribeIpamPrefixListResolversCommandOutput,
} from "../commands/DescribeIpamPrefixListResolversCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeIpamPrefixListResolvers: (
  config: EC2PaginationConfiguration,
  input: DescribeIpamPrefixListResolversCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeIpamPrefixListResolversCommandOutput, NonNullable<DescribeIpamPrefixListResolversCommandOutput["IpamPrefixListResolvers"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeIpamPrefixListResolversCommandInput,
  DescribeIpamPrefixListResolversCommandOutput,
  NonNullable<DescribeIpamPrefixListResolversCommandOutput["IpamPrefixListResolvers"]>[number]
>(EC2Client, DescribeIpamPrefixListResolversCommand, "NextToken", "NextToken", "MaxResults", "IpamPrefixListResolvers");
