// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsCommand,
  DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsCommandInput,
  DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsCommandOutput,
} from "../commands/DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeVirtualEdgeNetworkGatewayRouteTableAssociations: (
  config: EC2PaginationConfiguration,
  input: DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsCommandOutput, NonNullable<DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsCommandOutput["VirtualEdgeNetworkGatewayRouteTableAssociations"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsCommandInput,
  DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsCommandOutput,
  NonNullable<DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsCommandOutput["VirtualEdgeNetworkGatewayRouteTableAssociations"]>[number]
>(EC2Client, DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsCommand, "NextToken", "NextToken", "MaxResults", "VirtualEdgeNetworkGatewayRouteTableAssociations");
