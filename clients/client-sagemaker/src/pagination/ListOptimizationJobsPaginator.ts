// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListOptimizationJobsCommand,
  ListOptimizationJobsCommandInput,
  ListOptimizationJobsCommandOutput,
} from "../commands/ListOptimizationJobsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListOptimizationJobs: (
  config: SageMakerPaginationConfiguration,
  input: ListOptimizationJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListOptimizationJobsCommandOutput, NonNullable<ListOptimizationJobsCommandOutput["OptimizationJobSummaries"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListOptimizationJobsCommandInput,
  ListOptimizationJobsCommandOutput,
  NonNullable<ListOptimizationJobsCommandOutput["OptimizationJobSummaries"]>[number]
>(SageMakerClient, ListOptimizationJobsCommand, "NextToken", "NextToken", "MaxResults", "OptimizationJobSummaries");
