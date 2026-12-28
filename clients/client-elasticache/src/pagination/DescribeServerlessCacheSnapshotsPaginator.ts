// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeServerlessCacheSnapshotsCommand,
  DescribeServerlessCacheSnapshotsCommandInput,
  DescribeServerlessCacheSnapshotsCommandOutput,
} from "../commands/DescribeServerlessCacheSnapshotsCommand";
import { ElastiCacheClient } from "../ElastiCacheClient";
import type { ElastiCachePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeServerlessCacheSnapshots: (
  config: ElastiCachePaginationConfiguration,
  input: DescribeServerlessCacheSnapshotsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeServerlessCacheSnapshotsCommandOutput, NonNullable<DescribeServerlessCacheSnapshotsCommandOutput["ServerlessCacheSnapshots"]>[number]> = createPaginator<
  ElastiCachePaginationConfiguration,
  DescribeServerlessCacheSnapshotsCommandInput,
  DescribeServerlessCacheSnapshotsCommandOutput,
  NonNullable<DescribeServerlessCacheSnapshotsCommandOutput["ServerlessCacheSnapshots"]>[number]
>(ElastiCacheClient, DescribeServerlessCacheSnapshotsCommand, "NextToken", "NextToken", "MaxResults", "ServerlessCacheSnapshots");
