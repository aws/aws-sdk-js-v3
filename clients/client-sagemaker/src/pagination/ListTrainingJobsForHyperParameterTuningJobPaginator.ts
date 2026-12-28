// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTrainingJobsForHyperParameterTuningJobCommand,
  ListTrainingJobsForHyperParameterTuningJobCommandInput,
  ListTrainingJobsForHyperParameterTuningJobCommandOutput,
} from "../commands/ListTrainingJobsForHyperParameterTuningJobCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTrainingJobsForHyperParameterTuningJob: (
  config: SageMakerPaginationConfiguration,
  input: ListTrainingJobsForHyperParameterTuningJobCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTrainingJobsForHyperParameterTuningJobCommandOutput, NonNullable<ListTrainingJobsForHyperParameterTuningJobCommandOutput["TrainingJobSummaries"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListTrainingJobsForHyperParameterTuningJobCommandInput,
  ListTrainingJobsForHyperParameterTuningJobCommandOutput,
  NonNullable<ListTrainingJobsForHyperParameterTuningJobCommandOutput["TrainingJobSummaries"]>[number]
>(SageMakerClient, ListTrainingJobsForHyperParameterTuningJobCommand, "NextToken", "NextToken", "MaxResults", "TrainingJobSummaries");
