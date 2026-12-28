// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockClient } from "../BedrockClient";
import {
  ListAdvancedPromptOptimizationJobsCommand,
  ListAdvancedPromptOptimizationJobsCommandInput,
  ListAdvancedPromptOptimizationJobsCommandOutput,
} from "../commands/ListAdvancedPromptOptimizationJobsCommand";
import type { BedrockPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAdvancedPromptOptimizationJobs: (
  config: BedrockPaginationConfiguration,
  input: ListAdvancedPromptOptimizationJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAdvancedPromptOptimizationJobsCommandOutput, NonNullable<ListAdvancedPromptOptimizationJobsCommandOutput["jobSummaries"]>[number]> = createPaginator<
  BedrockPaginationConfiguration,
  ListAdvancedPromptOptimizationJobsCommandInput,
  ListAdvancedPromptOptimizationJobsCommandOutput,
  NonNullable<ListAdvancedPromptOptimizationJobsCommandOutput["jobSummaries"]>[number]
>(BedrockClient, ListAdvancedPromptOptimizationJobsCommand, "nextToken", "nextToken", "maxResults", "jobSummaries");
