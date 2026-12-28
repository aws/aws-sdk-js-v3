// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeSnapshotsCommand,
  DescribeSnapshotsCommandInput,
  DescribeSnapshotsCommandOutput,
} from "../commands/DescribeSnapshotsCommand";
import { DirectoryServiceClient } from "../DirectoryServiceClient";
import type { DirectoryServicePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeSnapshots: (
  config: DirectoryServicePaginationConfiguration,
  input: DescribeSnapshotsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeSnapshotsCommandOutput, NonNullable<DescribeSnapshotsCommandOutput["Snapshots"]>[number]> = createPaginator<
  DirectoryServicePaginationConfiguration,
  DescribeSnapshotsCommandInput,
  DescribeSnapshotsCommandOutput,
  NonNullable<DescribeSnapshotsCommandOutput["Snapshots"]>[number]
>(DirectoryServiceClient, DescribeSnapshotsCommand, "NextToken", "NextToken", "Limit", "Snapshots");
