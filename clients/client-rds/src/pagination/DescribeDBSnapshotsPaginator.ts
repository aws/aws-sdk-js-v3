// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeDBSnapshotsCommand,
  DescribeDBSnapshotsCommandInput,
  DescribeDBSnapshotsCommandOutput,
} from "../commands/DescribeDBSnapshotsCommand";
import { RDSClient } from "../RDSClient";
import type { RDSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeDBSnapshots: (
  config: RDSPaginationConfiguration,
  input: DescribeDBSnapshotsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeDBSnapshotsCommandOutput, NonNullable<DescribeDBSnapshotsCommandOutput["DBSnapshots"]>[number]> = createPaginator<
  RDSPaginationConfiguration,
  DescribeDBSnapshotsCommandInput,
  DescribeDBSnapshotsCommandOutput,
  NonNullable<DescribeDBSnapshotsCommandOutput["DBSnapshots"]>[number]
>(RDSClient, DescribeDBSnapshotsCommand, "Marker", "Marker", "MaxRecords", "DBSnapshots");
