// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeIpamsCommand,
  DescribeIpamsCommandInput,
  DescribeIpamsCommandOutput,
} from "../commands/DescribeIpamsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeIpams: (
  config: EC2PaginationConfiguration,
  input: DescribeIpamsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeIpamsCommandOutput, NonNullable<DescribeIpamsCommandOutput["Ipams"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeIpamsCommandInput,
  DescribeIpamsCommandOutput,
  NonNullable<DescribeIpamsCommandOutput["Ipams"]>[number]
>(EC2Client, DescribeIpamsCommand, "NextToken", "NextToken", "MaxResults", "Ipams");
