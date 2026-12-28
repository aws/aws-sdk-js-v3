// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeRouteServerEndpointsCommand,
  DescribeRouteServerEndpointsCommandInput,
  DescribeRouteServerEndpointsCommandOutput,
} from "../commands/DescribeRouteServerEndpointsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeRouteServerEndpoints: (
  config: EC2PaginationConfiguration,
  input: DescribeRouteServerEndpointsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeRouteServerEndpointsCommandOutput, NonNullable<DescribeRouteServerEndpointsCommandOutput["RouteServerEndpoints"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeRouteServerEndpointsCommandInput,
  DescribeRouteServerEndpointsCommandOutput,
  NonNullable<DescribeRouteServerEndpointsCommandOutput["RouteServerEndpoints"]>[number]
>(EC2Client, DescribeRouteServerEndpointsCommand, "NextToken", "NextToken", "MaxResults", "RouteServerEndpoints");
