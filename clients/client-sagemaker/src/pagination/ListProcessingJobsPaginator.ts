// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListProcessingJobsCommand,
  ListProcessingJobsCommandInput,
  ListProcessingJobsCommandOutput,
} from "../commands/ListProcessingJobsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListProcessingJobs: (
  config: SageMakerPaginationConfiguration,
  input: ListProcessingJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListProcessingJobsCommandOutput, NonNullable<ListProcessingJobsCommandOutput["ProcessingJobSummaries"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListProcessingJobsCommandInput,
  ListProcessingJobsCommandOutput,
  NonNullable<ListProcessingJobsCommandOutput["ProcessingJobSummaries"]>[number]
>(SageMakerClient, ListProcessingJobsCommand, "NextToken", "NextToken", "MaxResults", "ProcessingJobSummaries");
