// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BackupClient } from "../BackupClient";
import {
  ListCopyJobsCommand,
  ListCopyJobsCommandInput,
  ListCopyJobsCommandOutput,
} from "../commands/ListCopyJobsCommand";
import type { BackupPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCopyJobs: (
  config: BackupPaginationConfiguration,
  input: ListCopyJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCopyJobsCommandOutput, NonNullable<ListCopyJobsCommandOutput["CopyJobs"]>[number]> = createPaginator<
  BackupPaginationConfiguration,
  ListCopyJobsCommandInput,
  ListCopyJobsCommandOutput,
  NonNullable<ListCopyJobsCommandOutput["CopyJobs"]>[number]
>(BackupClient, ListCopyJobsCommand, "NextToken", "NextToken", "MaxResults", "CopyJobs");
