// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListJobsCommand, ListJobsCommandInput, ListJobsCommandOutput } from "../commands/ListJobsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListJobs: (
  config: SageMakerPaginationConfiguration,
  input: ListJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListJobsCommandOutput, NonNullable<ListJobsCommandOutput["JobSummaries"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListJobsCommandInput,
  ListJobsCommandOutput,
  NonNullable<ListJobsCommandOutput["JobSummaries"]>[number]
>(SageMakerClient, ListJobsCommand, "NextToken", "NextToken", "MaxResults", "JobSummaries");
