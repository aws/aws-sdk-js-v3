// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeVolumeStatusCommand,
  DescribeVolumeStatusCommandInput,
  DescribeVolumeStatusCommandOutput,
} from "../commands/DescribeVolumeStatusCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeVolumeStatus: (
  config: EC2PaginationConfiguration,
  input: DescribeVolumeStatusCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeVolumeStatusCommandOutput, NonNullable<DescribeVolumeStatusCommandOutput["VolumeStatuses"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeVolumeStatusCommandInput,
  DescribeVolumeStatusCommandOutput,
  NonNullable<DescribeVolumeStatusCommandOutput["VolumeStatuses"]>[number]
>(EC2Client, DescribeVolumeStatusCommand, "NextToken", "NextToken", "MaxResults", "VolumeStatuses");
