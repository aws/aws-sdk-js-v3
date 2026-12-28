// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeInstanceTopologyCommand,
  DescribeInstanceTopologyCommandInput,
  DescribeInstanceTopologyCommandOutput,
} from "../commands/DescribeInstanceTopologyCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeInstanceTopology: (
  config: EC2PaginationConfiguration,
  input: DescribeInstanceTopologyCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeInstanceTopologyCommandOutput, NonNullable<DescribeInstanceTopologyCommandOutput["Instances"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeInstanceTopologyCommandInput,
  DescribeInstanceTopologyCommandOutput,
  NonNullable<DescribeInstanceTopologyCommandOutput["Instances"]>[number]
>(EC2Client, DescribeInstanceTopologyCommand, "NextToken", "NextToken", "MaxResults", "Instances");
