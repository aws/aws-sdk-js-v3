// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeVpcEndpointsCommand,
  DescribeVpcEndpointsCommandInput,
  DescribeVpcEndpointsCommandOutput,
} from "../commands/DescribeVpcEndpointsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeVpcEndpoints: (
  config: EC2PaginationConfiguration,
  input: DescribeVpcEndpointsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeVpcEndpointsCommandOutput, NonNullable<DescribeVpcEndpointsCommandOutput["VpcEndpoints"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeVpcEndpointsCommandInput,
  DescribeVpcEndpointsCommandOutput,
  NonNullable<DescribeVpcEndpointsCommandOutput["VpcEndpoints"]>[number]
>(EC2Client, DescribeVpcEndpointsCommand, "NextToken", "NextToken", "MaxResults", "VpcEndpoints");
