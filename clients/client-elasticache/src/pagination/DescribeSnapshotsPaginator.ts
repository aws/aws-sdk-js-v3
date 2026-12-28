// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeSnapshotsCommand,
  DescribeSnapshotsCommandInput,
  DescribeSnapshotsCommandOutput,
} from "../commands/DescribeSnapshotsCommand";
import { ElastiCacheClient } from "../ElastiCacheClient";
import type { ElastiCachePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeSnapshots: (
  config: ElastiCachePaginationConfiguration,
  input: DescribeSnapshotsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeSnapshotsCommandOutput, NonNullable<DescribeSnapshotsCommandOutput["Snapshots"]>[number]> = createPaginator<
  ElastiCachePaginationConfiguration,
  DescribeSnapshotsCommandInput,
  DescribeSnapshotsCommandOutput,
  NonNullable<DescribeSnapshotsCommandOutput["Snapshots"]>[number]
>(ElastiCacheClient, DescribeSnapshotsCommand, "Marker", "Marker", "MaxRecords", "Snapshots");
