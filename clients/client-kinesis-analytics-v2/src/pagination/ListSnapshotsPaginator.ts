// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSnapshotsCommand,
  ListSnapshotsCommandInput,
  ListSnapshotsCommandOutput,
} from "../commands/ListSnapshotsCommand";
import { KinesisAnalyticsV2Client } from "../KinesisAnalyticsV2Client";
import type { KinesisAnalyticsV2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSnapshots: (
  config: KinesisAnalyticsV2PaginationConfiguration,
  input: ListSnapshotsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSnapshotsCommandOutput, NonNullable<ListSnapshotsCommandOutput["SnapshotInfoList"]>[number]> = createPaginator<
  KinesisAnalyticsV2PaginationConfiguration,
  ListSnapshotsCommandInput,
  ListSnapshotsCommandOutput,
  NonNullable<ListSnapshotsCommandOutput["SnapshotInfoList"]>[number]
>(KinesisAnalyticsV2Client, ListSnapshotsCommand, "NextToken", "NextToken", "Limit", "SnapshotInfoList");
