// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSnapshotOperationsCommand,
  ListSnapshotOperationsCommandInput,
  ListSnapshotOperationsCommandOutput,
} from "../commands/ListSnapshotOperationsCommand";
import { KinesisAnalyticsV2Client } from "../KinesisAnalyticsV2Client";
import type { KinesisAnalyticsV2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSnapshotOperations: (
  config: KinesisAnalyticsV2PaginationConfiguration,
  input: ListSnapshotOperationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSnapshotOperationsCommandOutput, NonNullable<ListSnapshotOperationsCommandOutput["SnapshotOperationInfoList"]>[number]> = createPaginator<
  KinesisAnalyticsV2PaginationConfiguration,
  ListSnapshotOperationsCommandInput,
  ListSnapshotOperationsCommandOutput,
  NonNullable<ListSnapshotOperationsCommandOutput["SnapshotOperationInfoList"]>[number]
>(KinesisAnalyticsV2Client, ListSnapshotOperationsCommand, "NextToken", "NextToken", "Limit", "SnapshotOperationInfoList");
