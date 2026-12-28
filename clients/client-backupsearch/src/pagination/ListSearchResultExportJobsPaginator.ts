// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BackupSearchClient } from "../BackupSearchClient";
import {
  ListSearchResultExportJobsCommand,
  ListSearchResultExportJobsCommandInput,
  ListSearchResultExportJobsCommandOutput,
} from "../commands/ListSearchResultExportJobsCommand";
import type { BackupSearchPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSearchResultExportJobs: (
  config: BackupSearchPaginationConfiguration,
  input: ListSearchResultExportJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSearchResultExportJobsCommandOutput, NonNullable<ListSearchResultExportJobsCommandOutput["ExportJobs"]>[number]> = createPaginator<
  BackupSearchPaginationConfiguration,
  ListSearchResultExportJobsCommandInput,
  ListSearchResultExportJobsCommandOutput,
  NonNullable<ListSearchResultExportJobsCommandOutput["ExportJobs"]>[number]
>(BackupSearchClient, ListSearchResultExportJobsCommand, "NextToken", "NextToken", "MaxResults", "ExportJobs");
