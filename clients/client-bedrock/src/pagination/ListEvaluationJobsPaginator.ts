// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockClient } from "../BedrockClient";
import {
  ListEvaluationJobsCommand,
  ListEvaluationJobsCommandInput,
  ListEvaluationJobsCommandOutput,
} from "../commands/ListEvaluationJobsCommand";
import type { BedrockPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEvaluationJobs: (
  config: BedrockPaginationConfiguration,
  input: ListEvaluationJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEvaluationJobsCommandOutput, NonNullable<ListEvaluationJobsCommandOutput["jobSummaries"]>[number]> = createPaginator<
  BedrockPaginationConfiguration,
  ListEvaluationJobsCommandInput,
  ListEvaluationJobsCommandOutput,
  NonNullable<ListEvaluationJobsCommandOutput["jobSummaries"]>[number]
>(BedrockClient, ListEvaluationJobsCommand, "nextToken", "nextToken", "maxResults", "jobSummaries");
