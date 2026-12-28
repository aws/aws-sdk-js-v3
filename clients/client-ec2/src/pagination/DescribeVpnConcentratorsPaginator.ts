// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeVpnConcentratorsCommand,
  DescribeVpnConcentratorsCommandInput,
  DescribeVpnConcentratorsCommandOutput,
} from "../commands/DescribeVpnConcentratorsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeVpnConcentrators: (
  config: EC2PaginationConfiguration,
  input: DescribeVpnConcentratorsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeVpnConcentratorsCommandOutput, NonNullable<DescribeVpnConcentratorsCommandOutput["VpnConcentrators"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeVpnConcentratorsCommandInput,
  DescribeVpnConcentratorsCommandOutput,
  NonNullable<DescribeVpnConcentratorsCommandOutput["VpnConcentrators"]>[number]
>(EC2Client, DescribeVpnConcentratorsCommand, "NextToken", "NextToken", "MaxResults", "VpnConcentrators");
