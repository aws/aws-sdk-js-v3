// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeVpcsCommand,
  DescribeVpcsCommandInput,
  DescribeVpcsCommandOutput,
} from "../commands/DescribeVpcsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeVpcs: (
  config: EC2PaginationConfiguration,
  input: DescribeVpcsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeVpcsCommandOutput, NonNullable<DescribeVpcsCommandOutput["Vpcs"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeVpcsCommandInput,
  DescribeVpcsCommandOutput,
  NonNullable<DescribeVpcsCommandOutput["Vpcs"]>[number]
>(EC2Client, DescribeVpcsCommand, "NextToken", "NextToken", "MaxResults", "Vpcs");
