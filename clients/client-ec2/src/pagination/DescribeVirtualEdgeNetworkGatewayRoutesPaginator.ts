// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeVirtualEdgeNetworkGatewayRoutesCommand,
  DescribeVirtualEdgeNetworkGatewayRoutesCommandInput,
  DescribeVirtualEdgeNetworkGatewayRoutesCommandOutput,
} from "../commands/DescribeVirtualEdgeNetworkGatewayRoutesCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeVirtualEdgeNetworkGatewayRoutes: (
  config: EC2PaginationConfiguration,
  input: DescribeVirtualEdgeNetworkGatewayRoutesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeVirtualEdgeNetworkGatewayRoutesCommandOutput, NonNullable<DescribeVirtualEdgeNetworkGatewayRoutesCommandOutput["VirtualEdgeNetworkGatewayRoutes"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeVirtualEdgeNetworkGatewayRoutesCommandInput,
  DescribeVirtualEdgeNetworkGatewayRoutesCommandOutput,
  NonNullable<DescribeVirtualEdgeNetworkGatewayRoutesCommandOutput["VirtualEdgeNetworkGatewayRoutes"]>[number]
>(EC2Client, DescribeVirtualEdgeNetworkGatewayRoutesCommand, "NextToken", "NextToken", "MaxResults", "VirtualEdgeNetworkGatewayRoutes");
