// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeCapacityBlocksCommand,
  DescribeCapacityBlocksCommandInput,
  DescribeCapacityBlocksCommandOutput,
} from "../commands/DescribeCapacityBlocksCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeCapacityBlocks: (
  config: EC2PaginationConfiguration,
  input: DescribeCapacityBlocksCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeCapacityBlocksCommandOutput, NonNullable<DescribeCapacityBlocksCommandOutput["CapacityBlocks"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeCapacityBlocksCommandInput,
  DescribeCapacityBlocksCommandOutput,
  NonNullable<DescribeCapacityBlocksCommandOutput["CapacityBlocks"]>[number]
>(EC2Client, DescribeCapacityBlocksCommand, "NextToken", "NextToken", "MaxResults", "CapacityBlocks");
