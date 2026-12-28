// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListApplicationSnapshotsCommand,
  ListApplicationSnapshotsCommandInput,
  ListApplicationSnapshotsCommandOutput,
} from "../commands/ListApplicationSnapshotsCommand";
import { KinesisAnalyticsV2Client } from "../KinesisAnalyticsV2Client";
import type { KinesisAnalyticsV2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListApplicationSnapshots: (
  config: KinesisAnalyticsV2PaginationConfiguration,
  input: ListApplicationSnapshotsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListApplicationSnapshotsCommandOutput, NonNullable<ListApplicationSnapshotsCommandOutput["SnapshotSummaries"]>[number]> = createPaginator<
  KinesisAnalyticsV2PaginationConfiguration,
  ListApplicationSnapshotsCommandInput,
  ListApplicationSnapshotsCommandOutput,
  NonNullable<ListApplicationSnapshotsCommandOutput["SnapshotSummaries"]>[number]
>(KinesisAnalyticsV2Client, ListApplicationSnapshotsCommand, "NextToken", "NextToken", "Limit", "SnapshotSummaries");
