// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BackupClient } from "../BackupClient";
import {
  ListBackupAccessPointsByRecoveryPointCommand,
  ListBackupAccessPointsByRecoveryPointCommandInput,
  ListBackupAccessPointsByRecoveryPointCommandOutput,
} from "../commands/ListBackupAccessPointsByRecoveryPointCommand";
import type { BackupPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBackupAccessPointsByRecoveryPoint: (
  config: BackupPaginationConfiguration,
  input: ListBackupAccessPointsByRecoveryPointCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBackupAccessPointsByRecoveryPointCommandOutput, NonNullable<ListBackupAccessPointsByRecoveryPointCommandOutput["BackupAccessPoints"]>[number]> = createPaginator<
  BackupPaginationConfiguration,
  ListBackupAccessPointsByRecoveryPointCommandInput,
  ListBackupAccessPointsByRecoveryPointCommandOutput,
  NonNullable<ListBackupAccessPointsByRecoveryPointCommandOutput["BackupAccessPoints"]>[number]
>(BackupClient, ListBackupAccessPointsByRecoveryPointCommand, "NextToken", "NextToken", "MaxResults", "BackupAccessPoints");
