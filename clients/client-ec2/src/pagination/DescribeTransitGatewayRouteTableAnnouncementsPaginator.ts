// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeTransitGatewayRouteTableAnnouncementsCommand,
  DescribeTransitGatewayRouteTableAnnouncementsCommandInput,
  DescribeTransitGatewayRouteTableAnnouncementsCommandOutput,
} from "../commands/DescribeTransitGatewayRouteTableAnnouncementsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeTransitGatewayRouteTableAnnouncements: (
  config: EC2PaginationConfiguration,
  input: DescribeTransitGatewayRouteTableAnnouncementsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeTransitGatewayRouteTableAnnouncementsCommandOutput, NonNullable<DescribeTransitGatewayRouteTableAnnouncementsCommandOutput["TransitGatewayRouteTableAnnouncements"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeTransitGatewayRouteTableAnnouncementsCommandInput,
  DescribeTransitGatewayRouteTableAnnouncementsCommandOutput,
  NonNullable<DescribeTransitGatewayRouteTableAnnouncementsCommandOutput["TransitGatewayRouteTableAnnouncements"]>[number]
>(EC2Client, DescribeTransitGatewayRouteTableAnnouncementsCommand, "NextToken", "NextToken", "MaxResults", "TransitGatewayRouteTableAnnouncements");
