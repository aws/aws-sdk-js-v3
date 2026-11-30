// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<DescribeVirtualEdgeNetworkGatewayRouteTableRibCommandOutput> = createPaginator<
  EC2PaginationConfiguration,
  DescribeVirtualEdgeNetworkGatewayRouteTableRibCommandInput,
  DescribeVirtualEdgeNetworkGatewayRouteTableRibCommandOutput
>(EC2Client, DescribeVirtualEdgeNetworkGatewayRouteTableRibCommand, "NextToken", "NextToken", "MaxResults");
