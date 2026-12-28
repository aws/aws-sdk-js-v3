// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeRouteTablesCommand,
  DescribeRouteTablesCommandInput,
  DescribeRouteTablesCommandOutput,
} from "../commands/DescribeRouteTablesCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeRouteTables: (
  config: EC2PaginationConfiguration,
  input: DescribeRouteTablesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeRouteTablesCommandOutput, NonNullable<DescribeRouteTablesCommandOutput["RouteTables"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeRouteTablesCommandInput,
  DescribeRouteTablesCommandOutput,
  NonNullable<DescribeRouteTablesCommandOutput["RouteTables"]>[number]
>(EC2Client, DescribeRouteTablesCommand, "NextToken", "NextToken", "MaxResults", "RouteTables");
