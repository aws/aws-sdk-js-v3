// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BackupClient } from "../BackupClient";
import {
  ListBackupAccessPointsCommand,
  ListBackupAccessPointsCommandInput,
  ListBackupAccessPointsCommandOutput,
} from "../commands/ListBackupAccessPointsCommand";
import type { BackupPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBackupAccessPoints: (
  config: BackupPaginationConfiguration,
  input: ListBackupAccessPointsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBackupAccessPointsCommandOutput, NonNullable<ListBackupAccessPointsCommandOutput["BackupAccessPoints"]>[number]> = createPaginator<
  BackupPaginationConfiguration,
  ListBackupAccessPointsCommandInput,
  ListBackupAccessPointsCommandOutput,
  NonNullable<ListBackupAccessPointsCommandOutput["BackupAccessPoints"]>[number]
>(BackupClient, ListBackupAccessPointsCommand, "NextToken", "NextToken", "MaxResults", "BackupAccessPoints");
