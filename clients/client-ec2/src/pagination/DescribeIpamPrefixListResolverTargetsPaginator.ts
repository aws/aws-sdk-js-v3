// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeIpamPrefixListResolverTargetsCommand,
  DescribeIpamPrefixListResolverTargetsCommandInput,
  DescribeIpamPrefixListResolverTargetsCommandOutput,
} from "../commands/DescribeIpamPrefixListResolverTargetsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeIpamPrefixListResolverTargets: (
  config: EC2PaginationConfiguration,
  input: DescribeIpamPrefixListResolverTargetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeIpamPrefixListResolverTargetsCommandOutput, NonNullable<DescribeIpamPrefixListResolverTargetsCommandOutput["IpamPrefixListResolverTargets"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeIpamPrefixListResolverTargetsCommandInput,
  DescribeIpamPrefixListResolverTargetsCommandOutput,
  NonNullable<DescribeIpamPrefixListResolverTargetsCommandOutput["IpamPrefixListResolverTargets"]>[number]
>(EC2Client, DescribeIpamPrefixListResolverTargetsCommand, "NextToken", "NextToken", "MaxResults", "IpamPrefixListResolverTargets");
