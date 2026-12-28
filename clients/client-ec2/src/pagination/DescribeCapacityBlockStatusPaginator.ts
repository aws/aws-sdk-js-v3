// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeCapacityBlockStatusCommand,
  DescribeCapacityBlockStatusCommandInput,
  DescribeCapacityBlockStatusCommandOutput,
} from "../commands/DescribeCapacityBlockStatusCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeCapacityBlockStatus: (
  config: EC2PaginationConfiguration,
  input: DescribeCapacityBlockStatusCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeCapacityBlockStatusCommandOutput, NonNullable<DescribeCapacityBlockStatusCommandOutput["CapacityBlockStatuses"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeCapacityBlockStatusCommandInput,
  DescribeCapacityBlockStatusCommandOutput,
  NonNullable<DescribeCapacityBlockStatusCommandOutput["CapacityBlockStatuses"]>[number]
>(EC2Client, DescribeCapacityBlockStatusCommand, "NextToken", "NextToken", "MaxResults", "CapacityBlockStatuses");
