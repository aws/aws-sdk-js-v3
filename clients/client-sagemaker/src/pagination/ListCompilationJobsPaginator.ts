// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCompilationJobsCommand,
  ListCompilationJobsCommandInput,
  ListCompilationJobsCommandOutput,
} from "../commands/ListCompilationJobsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCompilationJobs: (
  config: SageMakerPaginationConfiguration,
  input: ListCompilationJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCompilationJobsCommandOutput, NonNullable<ListCompilationJobsCommandOutput["CompilationJobSummaries"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListCompilationJobsCommandInput,
  ListCompilationJobsCommandOutput,
  NonNullable<ListCompilationJobsCommandOutput["CompilationJobSummaries"]>[number]
>(SageMakerClient, ListCompilationJobsCommand, "NextToken", "NextToken", "MaxResults", "CompilationJobSummaries");
