// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BackupClient } from "../BackupClient";
import {
  ListBackupPlansCommand,
  ListBackupPlansCommandInput,
  ListBackupPlansCommandOutput,
} from "../commands/ListBackupPlansCommand";
import type { BackupPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBackupPlans: (
  config: BackupPaginationConfiguration,
  input: ListBackupPlansCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBackupPlansCommandOutput, NonNullable<ListBackupPlansCommandOutput["BackupPlansList"]>[number]> = createPaginator<
  BackupPaginationConfiguration,
  ListBackupPlansCommandInput,
  ListBackupPlansCommandOutput,
  NonNullable<ListBackupPlansCommandOutput["BackupPlansList"]>[number]
>(BackupClient, ListBackupPlansCommand, "NextToken", "NextToken", "MaxResults", "BackupPlansList");
