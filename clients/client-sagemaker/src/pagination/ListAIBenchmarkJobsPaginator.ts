// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAIBenchmarkJobsCommand,
  ListAIBenchmarkJobsCommandInput,
  ListAIBenchmarkJobsCommandOutput,
} from "../commands/ListAIBenchmarkJobsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAIBenchmarkJobs: (
  config: SageMakerPaginationConfiguration,
  input: ListAIBenchmarkJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAIBenchmarkJobsCommandOutput, NonNullable<ListAIBenchmarkJobsCommandOutput["AIBenchmarkJobs"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListAIBenchmarkJobsCommandInput,
  ListAIBenchmarkJobsCommandOutput,
  NonNullable<ListAIBenchmarkJobsCommandOutput["AIBenchmarkJobs"]>[number]
>(SageMakerClient, ListAIBenchmarkJobsCommand, "NextToken", "NextToken", "MaxResults", "AIBenchmarkJobs");
