// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAIRecommendationJobsCommand,
  ListAIRecommendationJobsCommandInput,
  ListAIRecommendationJobsCommandOutput,
} from "../commands/ListAIRecommendationJobsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAIRecommendationJobs: (
  config: SageMakerPaginationConfiguration,
  input: ListAIRecommendationJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAIRecommendationJobsCommandOutput, NonNullable<ListAIRecommendationJobsCommandOutput["AIRecommendationJobs"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListAIRecommendationJobsCommandInput,
  ListAIRecommendationJobsCommandOutput,
  NonNullable<ListAIRecommendationJobsCommandOutput["AIRecommendationJobs"]>[number]
>(SageMakerClient, ListAIRecommendationJobsCommand, "NextToken", "NextToken", "MaxResults", "AIRecommendationJobs");
