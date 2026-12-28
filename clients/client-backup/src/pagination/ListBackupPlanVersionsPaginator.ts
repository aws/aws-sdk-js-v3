// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BackupClient } from "../BackupClient";
import {
  ListBackupPlanVersionsCommand,
  ListBackupPlanVersionsCommandInput,
  ListBackupPlanVersionsCommandOutput,
} from "../commands/ListBackupPlanVersionsCommand";
import type { BackupPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBackupPlanVersions: (
  config: BackupPaginationConfiguration,
  input: ListBackupPlanVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBackupPlanVersionsCommandOutput, NonNullable<ListBackupPlanVersionsCommandOutput["BackupPlanVersionsList"]>[number]> = createPaginator<
  BackupPaginationConfiguration,
  ListBackupPlanVersionsCommandInput,
  ListBackupPlanVersionsCommandOutput,
  NonNullable<ListBackupPlanVersionsCommandOutput["BackupPlanVersionsList"]>[number]
>(BackupClient, ListBackupPlanVersionsCommand, "NextToken", "NextToken", "MaxResults", "BackupPlanVersionsList");
