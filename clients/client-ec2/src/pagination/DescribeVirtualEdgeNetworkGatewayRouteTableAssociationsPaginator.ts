// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsCommandOutput> = createPaginator<
  EC2PaginationConfiguration,
  DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsCommandInput,
  DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsCommandOutput
>(EC2Client, DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsCommand, "NextToken", "NextToken", "MaxResults");
