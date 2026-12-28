// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTrainingSessionsCommand,
  ListTrainingSessionsCommandInput,
  ListTrainingSessionsCommandOutput,
} from "../commands/ListTrainingSessionsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTrainingSessions: (
  config: SageMakerPaginationConfiguration,
  input: ListTrainingSessionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTrainingSessionsCommandOutput, NonNullable<ListTrainingSessionsCommandOutput["TrainingSessionSummaries"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListTrainingSessionsCommandInput,
  ListTrainingSessionsCommandOutput,
  NonNullable<ListTrainingSessionsCommandOutput["TrainingSessionSummaries"]>[number]
>(SageMakerClient, ListTrainingSessionsCommand, "NextToken", "NextToken", "MaxResults", "TrainingSessionSummaries");
