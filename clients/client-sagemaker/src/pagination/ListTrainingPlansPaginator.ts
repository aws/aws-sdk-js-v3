// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTrainingPlansCommand,
  ListTrainingPlansCommandInput,
  ListTrainingPlansCommandOutput,
} from "../commands/ListTrainingPlansCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTrainingPlans: (
  config: SageMakerPaginationConfiguration,
  input: ListTrainingPlansCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTrainingPlansCommandOutput, NonNullable<ListTrainingPlansCommandOutput["TrainingPlanSummaries"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListTrainingPlansCommandInput,
  ListTrainingPlansCommandOutput,
  NonNullable<ListTrainingPlansCommandOutput["TrainingPlanSummaries"]>[number]
>(SageMakerClient, ListTrainingPlansCommand, "NextToken", "NextToken", "MaxResults", "TrainingPlanSummaries");
