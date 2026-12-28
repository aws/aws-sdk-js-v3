// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSnapshotsInRecycleBinCommand,
  ListSnapshotsInRecycleBinCommandInput,
  ListSnapshotsInRecycleBinCommandOutput,
} from "../commands/ListSnapshotsInRecycleBinCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSnapshotsInRecycleBin: (
  config: EC2PaginationConfiguration,
  input: ListSnapshotsInRecycleBinCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSnapshotsInRecycleBinCommandOutput, NonNullable<ListSnapshotsInRecycleBinCommandOutput["Snapshots"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  ListSnapshotsInRecycleBinCommandInput,
  ListSnapshotsInRecycleBinCommandOutput,
  NonNullable<ListSnapshotsInRecycleBinCommandOutput["Snapshots"]>[number]
>(EC2Client, ListSnapshotsInRecycleBinCommand, "NextToken", "NextToken", "MaxResults", "Snapshots");
