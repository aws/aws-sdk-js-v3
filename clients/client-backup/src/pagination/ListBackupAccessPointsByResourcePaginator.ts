// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BackupClient } from "../BackupClient";
import {
  ListBackupAccessPointsByResourceCommand,
  ListBackupAccessPointsByResourceCommandInput,
  ListBackupAccessPointsByResourceCommandOutput,
} from "../commands/ListBackupAccessPointsByResourceCommand";
import type { BackupPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBackupAccessPointsByResource: (
  config: BackupPaginationConfiguration,
  input: ListBackupAccessPointsByResourceCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBackupAccessPointsByResourceCommandOutput, NonNullable<ListBackupAccessPointsByResourceCommandOutput["BackupAccessPoints"]>[number]> = createPaginator<
  BackupPaginationConfiguration,
  ListBackupAccessPointsByResourceCommandInput,
  ListBackupAccessPointsByResourceCommandOutput,
  NonNullable<ListBackupAccessPointsByResourceCommandOutput["BackupAccessPoints"]>[number]
>(BackupClient, ListBackupAccessPointsByResourceCommand, "NextToken", "NextToken", "MaxResults", "BackupAccessPoints");
