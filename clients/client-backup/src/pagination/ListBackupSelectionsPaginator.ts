// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BackupClient } from "../BackupClient";
import {
  ListBackupSelectionsCommand,
  ListBackupSelectionsCommandInput,
  ListBackupSelectionsCommandOutput,
} from "../commands/ListBackupSelectionsCommand";
import type { BackupPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBackupSelections: (
  config: BackupPaginationConfiguration,
  input: ListBackupSelectionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBackupSelectionsCommandOutput, NonNullable<ListBackupSelectionsCommandOutput["BackupSelectionsList"]>[number]> = createPaginator<
  BackupPaginationConfiguration,
  ListBackupSelectionsCommandInput,
  ListBackupSelectionsCommandOutput,
  NonNullable<ListBackupSelectionsCommandOutput["BackupSelectionsList"]>[number]
>(BackupClient, ListBackupSelectionsCommand, "NextToken", "NextToken", "MaxResults", "BackupSelectionsList");
