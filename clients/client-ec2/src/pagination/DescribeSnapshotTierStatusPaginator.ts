// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeSnapshotTierStatusCommand,
  DescribeSnapshotTierStatusCommandInput,
  DescribeSnapshotTierStatusCommandOutput,
} from "../commands/DescribeSnapshotTierStatusCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeSnapshotTierStatus: (
  config: EC2PaginationConfiguration,
  input: DescribeSnapshotTierStatusCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeSnapshotTierStatusCommandOutput, NonNullable<DescribeSnapshotTierStatusCommandOutput["SnapshotTierStatuses"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeSnapshotTierStatusCommandInput,
  DescribeSnapshotTierStatusCommandOutput,
  NonNullable<DescribeSnapshotTierStatusCommandOutput["SnapshotTierStatuses"]>[number]
>(EC2Client, DescribeSnapshotTierStatusCommand, "NextToken", "NextToken", "MaxResults", "SnapshotTierStatuses");
