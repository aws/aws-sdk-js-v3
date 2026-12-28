// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeClusterSnapshotsCommand,
  DescribeClusterSnapshotsCommandInput,
  DescribeClusterSnapshotsCommandOutput,
} from "../commands/DescribeClusterSnapshotsCommand";
import { RedshiftClient } from "../RedshiftClient";
import type { RedshiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeClusterSnapshots: (
  config: RedshiftPaginationConfiguration,
  input: DescribeClusterSnapshotsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeClusterSnapshotsCommandOutput, NonNullable<DescribeClusterSnapshotsCommandOutput["Snapshots"]>[number]> = createPaginator<
  RedshiftPaginationConfiguration,
  DescribeClusterSnapshotsCommandInput,
  DescribeClusterSnapshotsCommandOutput,
  NonNullable<DescribeClusterSnapshotsCommandOutput["Snapshots"]>[number]
>(RedshiftClient, DescribeClusterSnapshotsCommand, "Marker", "Marker", "MaxRecords", "Snapshots");
