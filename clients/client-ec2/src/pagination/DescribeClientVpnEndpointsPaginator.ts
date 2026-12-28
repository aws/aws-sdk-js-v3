// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeClientVpnEndpointsCommand,
  DescribeClientVpnEndpointsCommandInput,
  DescribeClientVpnEndpointsCommandOutput,
} from "../commands/DescribeClientVpnEndpointsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeClientVpnEndpoints: (
  config: EC2PaginationConfiguration,
  input: DescribeClientVpnEndpointsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeClientVpnEndpointsCommandOutput, NonNullable<DescribeClientVpnEndpointsCommandOutput["ClientVpnEndpoints"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeClientVpnEndpointsCommandInput,
  DescribeClientVpnEndpointsCommandOutput,
  NonNullable<DescribeClientVpnEndpointsCommandOutput["ClientVpnEndpoints"]>[number]
>(EC2Client, DescribeClientVpnEndpointsCommand, "NextToken", "NextToken", "MaxResults", "ClientVpnEndpoints");
