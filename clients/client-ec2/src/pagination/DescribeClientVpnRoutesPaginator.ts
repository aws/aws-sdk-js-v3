// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeClientVpnRoutesCommand,
  DescribeClientVpnRoutesCommandInput,
  DescribeClientVpnRoutesCommandOutput,
} from "../commands/DescribeClientVpnRoutesCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeClientVpnRoutes: (
  config: EC2PaginationConfiguration,
  input: DescribeClientVpnRoutesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeClientVpnRoutesCommandOutput, NonNullable<DescribeClientVpnRoutesCommandOutput["Routes"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeClientVpnRoutesCommandInput,
  DescribeClientVpnRoutesCommandOutput,
  NonNullable<DescribeClientVpnRoutesCommandOutput["Routes"]>[number]
>(EC2Client, DescribeClientVpnRoutesCommand, "NextToken", "NextToken", "MaxResults", "Routes");
