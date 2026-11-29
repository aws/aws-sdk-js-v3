// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<DescribeVirtualEdgeNetworkGatewaysCommandOutput> = createPaginator<
  EC2PaginationConfiguration,
  DescribeVirtualEdgeNetworkGatewaysCommandInput,
  DescribeVirtualEdgeNetworkGatewaysCommandOutput
>(EC2Client, DescribeVirtualEdgeNetworkGatewaysCommand, "NextToken", "NextToken", "MaxResults");
