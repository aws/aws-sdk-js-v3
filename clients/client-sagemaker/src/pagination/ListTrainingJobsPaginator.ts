// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTrainingJobsCommand,
  ListTrainingJobsCommandInput,
  ListTrainingJobsCommandOutput,
} from "../commands/ListTrainingJobsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTrainingJobs: (
  config: SageMakerPaginationConfiguration,
  input: ListTrainingJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTrainingJobsCommandOutput, NonNullable<ListTrainingJobsCommandOutput["TrainingJobSummaries"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListTrainingJobsCommandInput,
  ListTrainingJobsCommandOutput,
  NonNullable<ListTrainingJobsCommandOutput["TrainingJobSummaries"]>[number]
>(SageMakerClient, ListTrainingJobsCommand, "NextToken", "NextToken", "MaxResults", "TrainingJobSummaries");
