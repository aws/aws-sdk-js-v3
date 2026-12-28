// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeTransitGatewayRouteTablesCommand,
  DescribeTransitGatewayRouteTablesCommandInput,
  DescribeTransitGatewayRouteTablesCommandOutput,
} from "../commands/DescribeTransitGatewayRouteTablesCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeTransitGatewayRouteTables: (
  config: EC2PaginationConfiguration,
  input: DescribeTransitGatewayRouteTablesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeTransitGatewayRouteTablesCommandOutput, NonNullable<DescribeTransitGatewayRouteTablesCommandOutput["TransitGatewayRouteTables"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeTransitGatewayRouteTablesCommandInput,
  DescribeTransitGatewayRouteTablesCommandOutput,
  NonNullable<DescribeTransitGatewayRouteTablesCommandOutput["TransitGatewayRouteTables"]>[number]
>(EC2Client, DescribeTransitGatewayRouteTablesCommand, "NextToken", "NextToken", "MaxResults", "TransitGatewayRouteTables");
