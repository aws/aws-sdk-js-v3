// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeImageUsageReportEntriesCommand,
  DescribeImageUsageReportEntriesCommandInput,
  DescribeImageUsageReportEntriesCommandOutput,
} from "../commands/DescribeImageUsageReportEntriesCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeImageUsageReportEntries: (
  config: EC2PaginationConfiguration,
  input: DescribeImageUsageReportEntriesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeImageUsageReportEntriesCommandOutput, NonNullable<DescribeImageUsageReportEntriesCommandOutput["ImageUsageReportEntries"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeImageUsageReportEntriesCommandInput,
  DescribeImageUsageReportEntriesCommandOutput,
  NonNullable<DescribeImageUsageReportEntriesCommandOutput["ImageUsageReportEntries"]>[number]
>(EC2Client, DescribeImageUsageReportEntriesCommand, "NextToken", "NextToken", "MaxResults", "ImageUsageReportEntries");
