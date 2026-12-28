// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeSnapshotsCommand,
  DescribeSnapshotsCommandInput,
  DescribeSnapshotsCommandOutput,
} from "../commands/DescribeSnapshotsCommand";
import { FSxClient } from "../FSxClient";
import type { FSxPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeSnapshots: (
  config: FSxPaginationConfiguration,
  input: DescribeSnapshotsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeSnapshotsCommandOutput, NonNullable<DescribeSnapshotsCommandOutput["Snapshots"]>[number]> = createPaginator<
  FSxPaginationConfiguration,
  DescribeSnapshotsCommandInput,
  DescribeSnapshotsCommandOutput,
  NonNullable<DescribeSnapshotsCommandOutput["Snapshots"]>[number]
>(FSxClient, DescribeSnapshotsCommand, "NextToken", "NextToken", "MaxResults", "Snapshots");
