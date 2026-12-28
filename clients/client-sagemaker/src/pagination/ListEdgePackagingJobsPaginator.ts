// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListEdgePackagingJobsCommand,
  ListEdgePackagingJobsCommandInput,
  ListEdgePackagingJobsCommandOutput,
} from "../commands/ListEdgePackagingJobsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEdgePackagingJobs: (
  config: SageMakerPaginationConfiguration,
  input: ListEdgePackagingJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEdgePackagingJobsCommandOutput, NonNullable<ListEdgePackagingJobsCommandOutput["EdgePackagingJobSummaries"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListEdgePackagingJobsCommandInput,
  ListEdgePackagingJobsCommandOutput,
  NonNullable<ListEdgePackagingJobsCommandOutput["EdgePackagingJobSummaries"]>[number]
>(SageMakerClient, ListEdgePackagingJobsCommand, "NextToken", "NextToken", "MaxResults", "EdgePackagingJobSummaries");
