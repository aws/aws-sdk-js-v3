// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeDBClusterSnapshotsCommand,
  DescribeDBClusterSnapshotsCommandInput,
  DescribeDBClusterSnapshotsCommandOutput,
} from "../commands/DescribeDBClusterSnapshotsCommand";
import { RDSClient } from "../RDSClient";
import type { RDSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeDBClusterSnapshots: (
  config: RDSPaginationConfiguration,
  input: DescribeDBClusterSnapshotsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeDBClusterSnapshotsCommandOutput, NonNullable<DescribeDBClusterSnapshotsCommandOutput["DBClusterSnapshots"]>[number]> = createPaginator<
  RDSPaginationConfiguration,
  DescribeDBClusterSnapshotsCommandInput,
  DescribeDBClusterSnapshotsCommandOutput,
  NonNullable<DescribeDBClusterSnapshotsCommandOutput["DBClusterSnapshots"]>[number]
>(RDSClient, DescribeDBClusterSnapshotsCommand, "Marker", "Marker", "MaxRecords", "DBClusterSnapshots");
