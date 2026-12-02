// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<DescribeDBClusterGroupSnapshotsCommandOutput> = createPaginator<
  RDSPaginationConfiguration,
  DescribeDBClusterGroupSnapshotsCommandInput,
  DescribeDBClusterGroupSnapshotsCommandOutput
>(RDSClient, DescribeDBClusterGroupSnapshotsCommand, "Marker", "Marker", "MaxRecords");
