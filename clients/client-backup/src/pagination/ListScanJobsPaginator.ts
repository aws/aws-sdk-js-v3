// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BackupClient } from "../BackupClient";
import {
  ListScanJobsCommand,
  ListScanJobsCommandInput,
  ListScanJobsCommandOutput,
} from "../commands/ListScanJobsCommand";
import type { BackupPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListScanJobs: (
  config: BackupPaginationConfiguration,
  input: ListScanJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListScanJobsCommandOutput, NonNullable<ListScanJobsCommandOutput["ScanJobs"]>[number]> = createPaginator<
  BackupPaginationConfiguration,
  ListScanJobsCommandInput,
  ListScanJobsCommandOutput,
  NonNullable<ListScanJobsCommandOutput["ScanJobs"]>[number]
>(BackupClient, ListScanJobsCommand, "NextToken", "NextToken", "MaxResults", "ScanJobs");
