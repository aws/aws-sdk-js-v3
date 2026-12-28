// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListInferenceRecommendationsJobStepsCommand,
  ListInferenceRecommendationsJobStepsCommandInput,
  ListInferenceRecommendationsJobStepsCommandOutput,
} from "../commands/ListInferenceRecommendationsJobStepsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListInferenceRecommendationsJobSteps: (
  config: SageMakerPaginationConfiguration,
  input: ListInferenceRecommendationsJobStepsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListInferenceRecommendationsJobStepsCommandOutput, NonNullable<ListInferenceRecommendationsJobStepsCommandOutput["Steps"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListInferenceRecommendationsJobStepsCommandInput,
  ListInferenceRecommendationsJobStepsCommandOutput,
  NonNullable<ListInferenceRecommendationsJobStepsCommandOutput["Steps"]>[number]
>(SageMakerClient, ListInferenceRecommendationsJobStepsCommand, "NextToken", "NextToken", "MaxResults", "Steps");
