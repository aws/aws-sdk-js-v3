// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BackupClient } from "../BackupClient";
import {
  ListProtectedResourcesByBackupVaultCommand,
  ListProtectedResourcesByBackupVaultCommandInput,
  ListProtectedResourcesByBackupVaultCommandOutput,
} from "../commands/ListProtectedResourcesByBackupVaultCommand";
import type { BackupPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListProtectedResourcesByBackupVault: (
  config: BackupPaginationConfiguration,
  input: ListProtectedResourcesByBackupVaultCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListProtectedResourcesByBackupVaultCommandOutput, NonNullable<ListProtectedResourcesByBackupVaultCommandOutput["Results"]>[number]> = createPaginator<
  BackupPaginationConfiguration,
  ListProtectedResourcesByBackupVaultCommandInput,
  ListProtectedResourcesByBackupVaultCommandOutput,
  NonNullable<ListProtectedResourcesByBackupVaultCommandOutput["Results"]>[number]
>(BackupClient, ListProtectedResourcesByBackupVaultCommand, "NextToken", "NextToken", "MaxResults", "Results");
