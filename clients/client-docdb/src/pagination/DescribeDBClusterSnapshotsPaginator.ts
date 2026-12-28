// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeDBClusterSnapshotsCommand,
  DescribeDBClusterSnapshotsCommandInput,
  DescribeDBClusterSnapshotsCommandOutput,
} from "../commands/DescribeDBClusterSnapshotsCommand";
import { DocDBClient } from "../DocDBClient";
import type { DocDBPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeDBClusterSnapshots: (
  config: DocDBPaginationConfiguration,
  input: DescribeDBClusterSnapshotsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeDBClusterSnapshotsCommandOutput, NonNullable<DescribeDBClusterSnapshotsCommandOutput["DBClusterSnapshots"]>[number]> = createPaginator<
  DocDBPaginationConfiguration,
  DescribeDBClusterSnapshotsCommandInput,
  DescribeDBClusterSnapshotsCommandOutput,
  NonNullable<DescribeDBClusterSnapshotsCommandOutput["DBClusterSnapshots"]>[number]
>(DocDBClient, DescribeDBClusterSnapshotsCommand, "Marker", "Marker", "MaxRecords", "DBClusterSnapshots");
