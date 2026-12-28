// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeRecoverySnapshotsCommand,
  DescribeRecoverySnapshotsCommandInput,
  DescribeRecoverySnapshotsCommandOutput,
} from "../commands/DescribeRecoverySnapshotsCommand";
import { DrsClient } from "../DrsClient";
import type { DrsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeRecoverySnapshots: (
  config: DrsPaginationConfiguration,
  input: DescribeRecoverySnapshotsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeRecoverySnapshotsCommandOutput, NonNullable<DescribeRecoverySnapshotsCommandOutput["items"]>[number]> = createPaginator<
  DrsPaginationConfiguration,
  DescribeRecoverySnapshotsCommandInput,
  DescribeRecoverySnapshotsCommandOutput,
  NonNullable<DescribeRecoverySnapshotsCommandOutput["items"]>[number]
>(DrsClient, DescribeRecoverySnapshotsCommand, "nextToken", "nextToken", "maxResults", "items");
