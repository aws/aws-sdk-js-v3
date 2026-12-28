// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsCommand,
  DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsCommandInput,
  DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsCommandOutput,
} from "../commands/DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeVirtualEdgeNetworkGatewayAllowedAdvertisements: (
  config: EC2PaginationConfiguration,
  input: DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsCommandOutput, NonNullable<DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsCommandOutput["VirtualEdgeNetworkGatewayAllowedAdvertisements"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsCommandInput,
  DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsCommandOutput,
  NonNullable<DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsCommandOutput["VirtualEdgeNetworkGatewayAllowedAdvertisements"]>[number]
>(EC2Client, DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsCommand, "NextToken", "NextToken", "MaxResults", "VirtualEdgeNetworkGatewayAllowedAdvertisements");
