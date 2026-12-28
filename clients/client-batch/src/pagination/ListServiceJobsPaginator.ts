// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BatchClient } from "../BatchClient";
import {
  ListServiceJobsCommand,
  ListServiceJobsCommandInput,
  ListServiceJobsCommandOutput,
} from "../commands/ListServiceJobsCommand";
import type { BatchPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListServiceJobs: (
  config: BatchPaginationConfiguration,
  input: ListServiceJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListServiceJobsCommandOutput, NonNullable<ListServiceJobsCommandOutput["jobSummaryList"]>[number]> = createPaginator<
  BatchPaginationConfiguration,
  ListServiceJobsCommandInput,
  ListServiceJobsCommandOutput,
  NonNullable<ListServiceJobsCommandOutput["jobSummaryList"]>[number]
>(BatchClient, ListServiceJobsCommand, "nextToken", "nextToken", "maxResults", "jobSummaryList");
