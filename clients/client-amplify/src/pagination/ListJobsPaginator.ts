// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AmplifyClient } from "../AmplifyClient";
import { ListJobsCommand, ListJobsCommandInput, ListJobsCommandOutput } from "../commands/ListJobsCommand";
import type { AmplifyPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListJobs: (
  config: AmplifyPaginationConfiguration,
  input: ListJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListJobsCommandOutput, NonNullable<ListJobsCommandOutput["jobSummaries"]>[number]> = createPaginator<
  AmplifyPaginationConfiguration,
  ListJobsCommandInput,
  ListJobsCommandOutput,
  NonNullable<ListJobsCommandOutput["jobSummaries"]>[number]
>(AmplifyClient, ListJobsCommand, "nextToken", "nextToken", "maxResults", "jobSummaries");
