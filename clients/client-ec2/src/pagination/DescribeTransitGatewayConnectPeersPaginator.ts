// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeTransitGatewayConnectPeersCommand,
  DescribeTransitGatewayConnectPeersCommandInput,
  DescribeTransitGatewayConnectPeersCommandOutput,
} from "../commands/DescribeTransitGatewayConnectPeersCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeTransitGatewayConnectPeers: (
  config: EC2PaginationConfiguration,
  input: DescribeTransitGatewayConnectPeersCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeTransitGatewayConnectPeersCommandOutput, NonNullable<DescribeTransitGatewayConnectPeersCommandOutput["TransitGatewayConnectPeers"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeTransitGatewayConnectPeersCommandInput,
  DescribeTransitGatewayConnectPeersCommandOutput,
  NonNullable<DescribeTransitGatewayConnectPeersCommandOutput["TransitGatewayConnectPeers"]>[number]
>(EC2Client, DescribeTransitGatewayConnectPeersCommand, "NextToken", "NextToken", "MaxResults", "TransitGatewayConnectPeers");
