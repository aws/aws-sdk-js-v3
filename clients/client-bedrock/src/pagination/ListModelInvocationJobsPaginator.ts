// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockClient } from "../BedrockClient";
import {
  ListModelInvocationJobsCommand,
  ListModelInvocationJobsCommandInput,
  ListModelInvocationJobsCommandOutput,
} from "../commands/ListModelInvocationJobsCommand";
import type { BedrockPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListModelInvocationJobs: (
  config: BedrockPaginationConfiguration,
  input: ListModelInvocationJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListModelInvocationJobsCommandOutput, NonNullable<ListModelInvocationJobsCommandOutput["invocationJobSummaries"]>[number]> = createPaginator<
  BedrockPaginationConfiguration,
  ListModelInvocationJobsCommandInput,
  ListModelInvocationJobsCommandOutput,
  NonNullable<ListModelInvocationJobsCommandOutput["invocationJobSummaries"]>[number]
>(BedrockClient, ListModelInvocationJobsCommand, "nextToken", "nextToken", "maxResults", "invocationJobSummaries");
