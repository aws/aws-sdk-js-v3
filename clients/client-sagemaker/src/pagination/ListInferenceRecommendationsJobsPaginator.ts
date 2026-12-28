// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListInferenceRecommendationsJobsCommand,
  ListInferenceRecommendationsJobsCommandInput,
  ListInferenceRecommendationsJobsCommandOutput,
} from "../commands/ListInferenceRecommendationsJobsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListInferenceRecommendationsJobs: (
  config: SageMakerPaginationConfiguration,
  input: ListInferenceRecommendationsJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListInferenceRecommendationsJobsCommandOutput, NonNullable<ListInferenceRecommendationsJobsCommandOutput["InferenceRecommendationsJobs"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListInferenceRecommendationsJobsCommandInput,
  ListInferenceRecommendationsJobsCommandOutput,
  NonNullable<ListInferenceRecommendationsJobsCommandOutput["InferenceRecommendationsJobs"]>[number]
>(SageMakerClient, ListInferenceRecommendationsJobsCommand, "NextToken", "NextToken", "MaxResults", "InferenceRecommendationsJobs");
