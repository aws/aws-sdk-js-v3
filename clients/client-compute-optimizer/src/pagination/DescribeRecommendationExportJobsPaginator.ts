// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeRecommendationExportJobsCommand,
  DescribeRecommendationExportJobsCommandInput,
  DescribeRecommendationExportJobsCommandOutput,
} from "../commands/DescribeRecommendationExportJobsCommand";
import { ComputeOptimizerClient } from "../ComputeOptimizerClient";
import type { ComputeOptimizerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeRecommendationExportJobs: (
  config: ComputeOptimizerPaginationConfiguration,
  input: DescribeRecommendationExportJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeRecommendationExportJobsCommandOutput, NonNullable<DescribeRecommendationExportJobsCommandOutput["recommendationExportJobs"]>[number]> = createPaginator<
  ComputeOptimizerPaginationConfiguration,
  DescribeRecommendationExportJobsCommandInput,
  DescribeRecommendationExportJobsCommandOutput,
  NonNullable<DescribeRecommendationExportJobsCommandOutput["recommendationExportJobs"]>[number]
>(ComputeOptimizerClient, DescribeRecommendationExportJobsCommand, "nextToken", "nextToken", "maxResults", "recommendationExportJobs");
