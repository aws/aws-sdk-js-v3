// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BackupClient } from "../BackupClient";
import {
  ListRestoreJobsCommand,
  ListRestoreJobsCommandInput,
  ListRestoreJobsCommandOutput,
} from "../commands/ListRestoreJobsCommand";
import type { BackupPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRestoreJobs: (
  config: BackupPaginationConfiguration,
  input: ListRestoreJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRestoreJobsCommandOutput, NonNullable<ListRestoreJobsCommandOutput["RestoreJobs"]>[number]> = createPaginator<
  BackupPaginationConfiguration,
  ListRestoreJobsCommandInput,
  ListRestoreJobsCommandOutput,
  NonNullable<ListRestoreJobsCommandOutput["RestoreJobs"]>[number]
>(BackupClient, ListRestoreJobsCommand, "NextToken", "NextToken", "MaxResults", "RestoreJobs");
