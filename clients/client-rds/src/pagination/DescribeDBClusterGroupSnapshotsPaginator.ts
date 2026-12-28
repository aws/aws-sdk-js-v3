// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeDBClusterGroupSnapshotsCommand,
  DescribeDBClusterGroupSnapshotsCommandInput,
  DescribeDBClusterGroupSnapshotsCommandOutput,
} from "../commands/DescribeDBClusterGroupSnapshotsCommand";
import { RDSClient } from "../RDSClient";
import type { RDSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeDBClusterGroupSnapshots: (
  config: RDSPaginationConfiguration,
  input: DescribeDBClusterGroupSnapshotsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeDBClusterGroupSnapshotsCommandOutput, NonNullable<DescribeDBClusterGroupSnapshotsCommandOutput["DBClusterGroupSnapshots"]>[number]> = createPaginator<
  RDSPaginationConfiguration,
  DescribeDBClusterGroupSnapshotsCommandInput,
  DescribeDBClusterGroupSnapshotsCommandOutput,
  NonNullable<DescribeDBClusterGroupSnapshotsCommandOutput["DBClusterGroupSnapshots"]>[number]
>(RDSClient, DescribeDBClusterGroupSnapshotsCommand, "Marker", "Marker", "MaxRecords", "DBClusterGroupSnapshots");
