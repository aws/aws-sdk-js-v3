// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeCapacityManagerDataExportsCommand,
  DescribeCapacityManagerDataExportsCommandInput,
  DescribeCapacityManagerDataExportsCommandOutput,
} from "../commands/DescribeCapacityManagerDataExportsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeCapacityManagerDataExports: (
  config: EC2PaginationConfiguration,
  input: DescribeCapacityManagerDataExportsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeCapacityManagerDataExportsCommandOutput, NonNullable<DescribeCapacityManagerDataExportsCommandOutput["CapacityManagerDataExports"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeCapacityManagerDataExportsCommandInput,
  DescribeCapacityManagerDataExportsCommandOutput,
  NonNullable<DescribeCapacityManagerDataExportsCommandOutput["CapacityManagerDataExports"]>[number]
>(EC2Client, DescribeCapacityManagerDataExportsCommand, "NextToken", "NextToken", "MaxResults", "CapacityManagerDataExports");
