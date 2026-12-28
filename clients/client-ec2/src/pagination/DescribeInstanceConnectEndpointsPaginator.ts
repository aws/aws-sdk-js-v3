// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeInstanceConnectEndpointsCommand,
  DescribeInstanceConnectEndpointsCommandInput,
  DescribeInstanceConnectEndpointsCommandOutput,
} from "../commands/DescribeInstanceConnectEndpointsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeInstanceConnectEndpoints: (
  config: EC2PaginationConfiguration,
  input: DescribeInstanceConnectEndpointsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeInstanceConnectEndpointsCommandOutput, NonNullable<DescribeInstanceConnectEndpointsCommandOutput["InstanceConnectEndpoints"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeInstanceConnectEndpointsCommandInput,
  DescribeInstanceConnectEndpointsCommandOutput,
  NonNullable<DescribeInstanceConnectEndpointsCommandOutput["InstanceConnectEndpoints"]>[number]
>(EC2Client, DescribeInstanceConnectEndpointsCommand, "NextToken", "NextToken", "MaxResults", "InstanceConnectEndpoints");
