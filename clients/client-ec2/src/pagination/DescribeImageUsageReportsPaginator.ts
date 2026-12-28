// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeImageUsageReportsCommand,
  DescribeImageUsageReportsCommandInput,
  DescribeImageUsageReportsCommandOutput,
} from "../commands/DescribeImageUsageReportsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeImageUsageReports: (
  config: EC2PaginationConfiguration,
  input: DescribeImageUsageReportsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeImageUsageReportsCommandOutput, NonNullable<DescribeImageUsageReportsCommandOutput["ImageUsageReports"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeImageUsageReportsCommandInput,
  DescribeImageUsageReportsCommandOutput,
  NonNullable<DescribeImageUsageReportsCommandOutput["ImageUsageReports"]>[number]
>(EC2Client, DescribeImageUsageReportsCommand, "NextToken", "NextToken", "MaxResults", "ImageUsageReports");
