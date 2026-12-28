// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BackupClient } from "../BackupClient";
import {
  ListBackupVaultsCommand,
  ListBackupVaultsCommandInput,
  ListBackupVaultsCommandOutput,
} from "../commands/ListBackupVaultsCommand";
import type { BackupPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBackupVaults: (
  config: BackupPaginationConfiguration,
  input: ListBackupVaultsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBackupVaultsCommandOutput, NonNullable<ListBackupVaultsCommandOutput["BackupVaultList"]>[number]> = createPaginator<
  BackupPaginationConfiguration,
  ListBackupVaultsCommandInput,
  ListBackupVaultsCommandOutput,
  NonNullable<ListBackupVaultsCommandOutput["BackupVaultList"]>[number]
>(BackupClient, ListBackupVaultsCommand, "NextToken", "NextToken", "MaxResults", "BackupVaultList");
