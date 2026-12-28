// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeSnapshotsCommand,
  DescribeSnapshotsCommandInput,
  DescribeSnapshotsCommandOutput,
} from "../commands/DescribeSnapshotsCommand";
import { MemoryDBClient } from "../MemoryDBClient";
import type { MemoryDBPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeSnapshots: (
  config: MemoryDBPaginationConfiguration,
  input: DescribeSnapshotsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeSnapshotsCommandOutput, NonNullable<DescribeSnapshotsCommandOutput["Snapshots"]>[number]> = createPaginator<
  MemoryDBPaginationConfiguration,
  DescribeSnapshotsCommandInput,
  DescribeSnapshotsCommandOutput,
  NonNullable<DescribeSnapshotsCommandOutput["Snapshots"]>[number]
>(MemoryDBClient, DescribeSnapshotsCommand, "NextToken", "NextToken", "MaxResults", "Snapshots");
