// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BackupSearchClient } from "../BackupSearchClient";
import {
  ListSearchJobsCommand,
  ListSearchJobsCommandInput,
  ListSearchJobsCommandOutput,
} from "../commands/ListSearchJobsCommand";
import type { BackupSearchPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSearchJobs: (
  config: BackupSearchPaginationConfiguration,
  input: ListSearchJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSearchJobsCommandOutput, NonNullable<ListSearchJobsCommandOutput["SearchJobs"]>[number]> = createPaginator<
  BackupSearchPaginationConfiguration,
  ListSearchJobsCommandInput,
  ListSearchJobsCommandOutput,
  NonNullable<ListSearchJobsCommandOutput["SearchJobs"]>[number]
>(BackupSearchClient, ListSearchJobsCommand, "NextToken", "NextToken", "MaxResults", "SearchJobs");
