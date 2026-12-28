// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeVirtualEdgeNetworkGatewayRouteTableRibCommand,
  DescribeVirtualEdgeNetworkGatewayRouteTableRibCommandInput,
  DescribeVirtualEdgeNetworkGatewayRouteTableRibCommandOutput,
} from "../commands/DescribeVirtualEdgeNetworkGatewayRouteTableRibCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeVirtualEdgeNetworkGatewayRouteTableRib: (
  config: EC2PaginationConfiguration,
  input: DescribeVirtualEdgeNetworkGatewayRouteTableRibCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeVirtualEdgeNetworkGatewayRouteTableRibCommandOutput, NonNullable<DescribeVirtualEdgeNetworkGatewayRouteTableRibCommandOutput["VirtualEdgeNetworkGatewayRoutes"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeVirtualEdgeNetworkGatewayRouteTableRibCommandInput,
  DescribeVirtualEdgeNetworkGatewayRouteTableRibCommandOutput,
  NonNullable<DescribeVirtualEdgeNetworkGatewayRouteTableRibCommandOutput["VirtualEdgeNetworkGatewayRoutes"]>[number]
>(EC2Client, DescribeVirtualEdgeNetworkGatewayRouteTableRibCommand, "NextToken", "NextToken", "MaxResults", "VirtualEdgeNetworkGatewayRoutes");
