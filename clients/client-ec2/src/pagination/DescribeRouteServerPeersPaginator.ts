// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeRouteServerPeersCommand,
  DescribeRouteServerPeersCommandInput,
  DescribeRouteServerPeersCommandOutput,
} from "../commands/DescribeRouteServerPeersCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeRouteServerPeers: (
  config: EC2PaginationConfiguration,
  input: DescribeRouteServerPeersCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeRouteServerPeersCommandOutput, NonNullable<DescribeRouteServerPeersCommandOutput["RouteServerPeers"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeRouteServerPeersCommandInput,
  DescribeRouteServerPeersCommandOutput,
  NonNullable<DescribeRouteServerPeersCommandOutput["RouteServerPeers"]>[number]
>(EC2Client, DescribeRouteServerPeersCommand, "NextToken", "NextToken", "MaxResults", "RouteServerPeers");
