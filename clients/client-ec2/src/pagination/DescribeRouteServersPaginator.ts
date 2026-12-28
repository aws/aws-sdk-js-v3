// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeRouteServersCommand,
  DescribeRouteServersCommandInput,
  DescribeRouteServersCommandOutput,
} from "../commands/DescribeRouteServersCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeRouteServers: (
  config: EC2PaginationConfiguration,
  input: DescribeRouteServersCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeRouteServersCommandOutput, NonNullable<DescribeRouteServersCommandOutput["RouteServers"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeRouteServersCommandInput,
  DescribeRouteServersCommandOutput,
  NonNullable<DescribeRouteServersCommandOutput["RouteServers"]>[number]
>(EC2Client, DescribeRouteServersCommand, "NextToken", "NextToken", "MaxResults", "RouteServers");
