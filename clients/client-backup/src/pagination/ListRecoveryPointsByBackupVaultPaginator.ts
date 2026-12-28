// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BackupClient } from "../BackupClient";
import {
  ListRecoveryPointsByBackupVaultCommand,
  ListRecoveryPointsByBackupVaultCommandInput,
  ListRecoveryPointsByBackupVaultCommandOutput,
} from "../commands/ListRecoveryPointsByBackupVaultCommand";
import type { BackupPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRecoveryPointsByBackupVault: (
  config: BackupPaginationConfiguration,
  input: ListRecoveryPointsByBackupVaultCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRecoveryPointsByBackupVaultCommandOutput, NonNullable<ListRecoveryPointsByBackupVaultCommandOutput["RecoveryPoints"]>[number]> = createPaginator<
  BackupPaginationConfiguration,
  ListRecoveryPointsByBackupVaultCommandInput,
  ListRecoveryPointsByBackupVaultCommandOutput,
  NonNullable<ListRecoveryPointsByBackupVaultCommandOutput["RecoveryPoints"]>[number]
>(BackupClient, ListRecoveryPointsByBackupVaultCommand, "NextToken", "NextToken", "MaxResults", "RecoveryPoints");
