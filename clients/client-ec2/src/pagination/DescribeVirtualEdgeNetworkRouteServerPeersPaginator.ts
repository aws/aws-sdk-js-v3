// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import {
  DescribeVirtualEdgeNetworkRouteServerPeersCommand,
  DescribeVirtualEdgeNetworkRouteServerPeersCommandInput,
  DescribeVirtualEdgeNetworkRouteServerPeersCommandOutput,
} from "../commands/DescribeVirtualEdgeNetworkRouteServerPeersCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeVirtualEdgeNetworkRouteServerPeers: (
  config: EC2PaginationConfiguration,
  input: DescribeVirtualEdgeNetworkRouteServerPeersCommandInput,
  ...rest: any[]
) => Paginator<DescribeVirtualEdgeNetworkRouteServerPeersCommandOutput> = createPaginator<
  EC2PaginationConfiguration,
  DescribeVirtualEdgeNetworkRouteServerPeersCommandInput,
  DescribeVirtualEdgeNetworkRouteServerPeersCommandOutput
>(EC2Client, DescribeVirtualEdgeNetworkRouteServerPeersCommand, "NextToken", "NextToken", "MaxResults");
