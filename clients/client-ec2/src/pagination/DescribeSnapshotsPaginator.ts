// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeSnapshotsCommand,
  DescribeSnapshotsCommandInput,
  DescribeSnapshotsCommandOutput,
} from "../commands/DescribeSnapshotsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeSnapshots: (
  config: EC2PaginationConfiguration,
  input: DescribeSnapshotsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeSnapshotsCommandOutput, NonNullable<DescribeSnapshotsCommandOutput["Snapshots"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeSnapshotsCommandInput,
  DescribeSnapshotsCommandOutput,
  NonNullable<DescribeSnapshotsCommandOutput["Snapshots"]>[number]
>(EC2Client, DescribeSnapshotsCommand, "NextToken", "NextToken", "MaxResults", "Snapshots");
