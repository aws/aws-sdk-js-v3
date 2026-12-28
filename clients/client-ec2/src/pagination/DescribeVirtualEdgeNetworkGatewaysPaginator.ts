// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeVirtualEdgeNetworkGatewaysCommand,
  DescribeVirtualEdgeNetworkGatewaysCommandInput,
  DescribeVirtualEdgeNetworkGatewaysCommandOutput,
} from "../commands/DescribeVirtualEdgeNetworkGatewaysCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeVirtualEdgeNetworkGateways: (
  config: EC2PaginationConfiguration,
  input: DescribeVirtualEdgeNetworkGatewaysCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeVirtualEdgeNetworkGatewaysCommandOutput, NonNullable<DescribeVirtualEdgeNetworkGatewaysCommandOutput["VirtualEdgeNetworkGateways"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeVirtualEdgeNetworkGatewaysCommandInput,
  DescribeVirtualEdgeNetworkGatewaysCommandOutput,
  NonNullable<DescribeVirtualEdgeNetworkGatewaysCommandOutput["VirtualEdgeNetworkGateways"]>[number]
>(EC2Client, DescribeVirtualEdgeNetworkGatewaysCommand, "NextToken", "NextToken", "MaxResults", "VirtualEdgeNetworkGateways");
