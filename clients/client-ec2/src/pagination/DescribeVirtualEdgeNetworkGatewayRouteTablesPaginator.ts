// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeVirtualEdgeNetworkGatewayRouteTablesCommand,
  DescribeVirtualEdgeNetworkGatewayRouteTablesCommandInput,
  DescribeVirtualEdgeNetworkGatewayRouteTablesCommandOutput,
} from "../commands/DescribeVirtualEdgeNetworkGatewayRouteTablesCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeVirtualEdgeNetworkGatewayRouteTables: (
  config: EC2PaginationConfiguration,
  input: DescribeVirtualEdgeNetworkGatewayRouteTablesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeVirtualEdgeNetworkGatewayRouteTablesCommandOutput, NonNullable<DescribeVirtualEdgeNetworkGatewayRouteTablesCommandOutput["VirtualEdgeNetworkGatewayRouteTables"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeVirtualEdgeNetworkGatewayRouteTablesCommandInput,
  DescribeVirtualEdgeNetworkGatewayRouteTablesCommandOutput,
  NonNullable<DescribeVirtualEdgeNetworkGatewayRouteTablesCommandOutput["VirtualEdgeNetworkGatewayRouteTables"]>[number]
>(EC2Client, DescribeVirtualEdgeNetworkGatewayRouteTablesCommand, "NextToken", "NextToken", "MaxResults", "VirtualEdgeNetworkGatewayRouteTables");
