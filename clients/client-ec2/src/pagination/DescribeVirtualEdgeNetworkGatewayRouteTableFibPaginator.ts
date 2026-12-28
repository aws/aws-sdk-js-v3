// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeVirtualEdgeNetworkGatewayRouteTableFibCommand,
  DescribeVirtualEdgeNetworkGatewayRouteTableFibCommandInput,
  DescribeVirtualEdgeNetworkGatewayRouteTableFibCommandOutput,
} from "../commands/DescribeVirtualEdgeNetworkGatewayRouteTableFibCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeVirtualEdgeNetworkGatewayRouteTableFib: (
  config: EC2PaginationConfiguration,
  input: DescribeVirtualEdgeNetworkGatewayRouteTableFibCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeVirtualEdgeNetworkGatewayRouteTableFibCommandOutput, NonNullable<DescribeVirtualEdgeNetworkGatewayRouteTableFibCommandOutput["VirtualEdgeNetworkGatewayRoutes"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeVirtualEdgeNetworkGatewayRouteTableFibCommandInput,
  DescribeVirtualEdgeNetworkGatewayRouteTableFibCommandOutput,
  NonNullable<DescribeVirtualEdgeNetworkGatewayRouteTableFibCommandOutput["VirtualEdgeNetworkGatewayRoutes"]>[number]
>(EC2Client, DescribeVirtualEdgeNetworkGatewayRouteTableFibCommand, "NextToken", "NextToken", "MaxResults", "VirtualEdgeNetworkGatewayRoutes");
