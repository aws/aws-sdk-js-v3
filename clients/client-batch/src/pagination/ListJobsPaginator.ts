// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BatchClient } from "../BatchClient";
import { ListJobsCommand, ListJobsCommandInput, ListJobsCommandOutput } from "../commands/ListJobsCommand";
import type { BatchPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListJobs: (
  config: BatchPaginationConfiguration,
  input: ListJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListJobsCommandOutput, NonNullable<ListJobsCommandOutput["jobSummaryList"]>[number]> = createPaginator<
  BatchPaginationConfiguration,
  ListJobsCommandInput,
  ListJobsCommandOutput,
  NonNullable<ListJobsCommandOutput["jobSummaryList"]>[number]
>(BatchClient, ListJobsCommand, "nextToken", "nextToken", "maxResults", "jobSummaryList");
