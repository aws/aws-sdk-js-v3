// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<DescribeVirtualEdgeNetworkGatewayRouteTableFibCommandOutput> = createPaginator<
  EC2PaginationConfiguration,
  DescribeVirtualEdgeNetworkGatewayRouteTableFibCommandInput,
  DescribeVirtualEdgeNetworkGatewayRouteTableFibCommandOutput
>(EC2Client, DescribeVirtualEdgeNetworkGatewayRouteTableFibCommand, "NextToken", "NextToken", "MaxResults");
