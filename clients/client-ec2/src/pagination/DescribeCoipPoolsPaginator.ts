// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeCoipPoolsCommand,
  DescribeCoipPoolsCommandInput,
  DescribeCoipPoolsCommandOutput,
} from "../commands/DescribeCoipPoolsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeCoipPools: (
  config: EC2PaginationConfiguration,
  input: DescribeCoipPoolsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeCoipPoolsCommandOutput, NonNullable<DescribeCoipPoolsCommandOutput["CoipPools"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeCoipPoolsCommandInput,
  DescribeCoipPoolsCommandOutput,
  NonNullable<DescribeCoipPoolsCommandOutput["CoipPools"]>[number]
>(EC2Client, DescribeCoipPoolsCommand, "NextToken", "NextToken", "MaxResults", "CoipPools");
