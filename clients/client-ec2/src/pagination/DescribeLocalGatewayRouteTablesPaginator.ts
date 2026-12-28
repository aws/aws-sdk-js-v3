// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeLocalGatewayRouteTablesCommand,
  DescribeLocalGatewayRouteTablesCommandInput,
  DescribeLocalGatewayRouteTablesCommandOutput,
} from "../commands/DescribeLocalGatewayRouteTablesCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeLocalGatewayRouteTables: (
  config: EC2PaginationConfiguration,
  input: DescribeLocalGatewayRouteTablesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeLocalGatewayRouteTablesCommandOutput, NonNullable<DescribeLocalGatewayRouteTablesCommandOutput["LocalGatewayRouteTables"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeLocalGatewayRouteTablesCommandInput,
  DescribeLocalGatewayRouteTablesCommandOutput,
  NonNullable<DescribeLocalGatewayRouteTablesCommandOutput["LocalGatewayRouteTables"]>[number]
>(EC2Client, DescribeLocalGatewayRouteTablesCommand, "NextToken", "NextToken", "MaxResults", "LocalGatewayRouteTables");
