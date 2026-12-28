// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeSubnetsCommand,
  DescribeSubnetsCommandInput,
  DescribeSubnetsCommandOutput,
} from "../commands/DescribeSubnetsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeSubnets: (
  config: EC2PaginationConfiguration,
  input: DescribeSubnetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeSubnetsCommandOutput, NonNullable<DescribeSubnetsCommandOutput["Subnets"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeSubnetsCommandInput,
  DescribeSubnetsCommandOutput,
  NonNullable<DescribeSubnetsCommandOutput["Subnets"]>[number]
>(EC2Client, DescribeSubnetsCommand, "NextToken", "NextToken", "MaxResults", "Subnets");
