// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeDBClusterSnapshotsCommand,
  DescribeDBClusterSnapshotsCommandInput,
  DescribeDBClusterSnapshotsCommandOutput,
} from "../commands/DescribeDBClusterSnapshotsCommand";
import { NeptuneClient } from "../NeptuneClient";
import type { NeptunePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeDBClusterSnapshots: (
  config: NeptunePaginationConfiguration,
  input: DescribeDBClusterSnapshotsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeDBClusterSnapshotsCommandOutput, NonNullable<DescribeDBClusterSnapshotsCommandOutput["DBClusterSnapshots"]>[number]> = createPaginator<
  NeptunePaginationConfiguration,
  DescribeDBClusterSnapshotsCommandInput,
  DescribeDBClusterSnapshotsCommandOutput,
  NonNullable<DescribeDBClusterSnapshotsCommandOutput["DBClusterSnapshots"]>[number]
>(NeptuneClient, DescribeDBClusterSnapshotsCommand, "Marker", "Marker", "MaxRecords", "DBClusterSnapshots");
