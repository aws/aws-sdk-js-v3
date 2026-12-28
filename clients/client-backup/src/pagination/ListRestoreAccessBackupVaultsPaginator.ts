// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BackupClient } from "../BackupClient";
import {
  ListRestoreAccessBackupVaultsCommand,
  ListRestoreAccessBackupVaultsCommandInput,
  ListRestoreAccessBackupVaultsCommandOutput,
} from "../commands/ListRestoreAccessBackupVaultsCommand";
import type { BackupPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRestoreAccessBackupVaults: (
  config: BackupPaginationConfiguration,
  input: ListRestoreAccessBackupVaultsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRestoreAccessBackupVaultsCommandOutput, NonNullable<ListRestoreAccessBackupVaultsCommandOutput["RestoreAccessBackupVaults"]>[number]> = createPaginator<
  BackupPaginationConfiguration,
  ListRestoreAccessBackupVaultsCommandInput,
  ListRestoreAccessBackupVaultsCommandOutput,
  NonNullable<ListRestoreAccessBackupVaultsCommandOutput["RestoreAccessBackupVaults"]>[number]
>(BackupClient, ListRestoreAccessBackupVaultsCommand, "NextToken", "NextToken", "MaxResults", "RestoreAccessBackupVaults");
