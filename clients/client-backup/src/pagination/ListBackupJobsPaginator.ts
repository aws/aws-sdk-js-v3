// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BackupClient } from "../BackupClient";
import {
  ListBackupJobsCommand,
  ListBackupJobsCommandInput,
  ListBackupJobsCommandOutput,
} from "../commands/ListBackupJobsCommand";
import type { BackupPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBackupJobs: (
  config: BackupPaginationConfiguration,
  input: ListBackupJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBackupJobsCommandOutput, NonNullable<ListBackupJobsCommandOutput["BackupJobs"]>[number]> = createPaginator<
  BackupPaginationConfiguration,
  ListBackupJobsCommandInput,
  ListBackupJobsCommandOutput,
  NonNullable<ListBackupJobsCommandOutput["BackupJobs"]>[number]
>(BackupClient, ListBackupJobsCommand, "NextToken", "NextToken", "MaxResults", "BackupJobs");
