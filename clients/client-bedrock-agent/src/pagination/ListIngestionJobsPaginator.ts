// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentClient } from "../BedrockAgentClient";
import {
  ListIngestionJobsCommand,
  ListIngestionJobsCommandInput,
  ListIngestionJobsCommandOutput,
} from "../commands/ListIngestionJobsCommand";
import type { BedrockAgentPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListIngestionJobs: (
  config: BedrockAgentPaginationConfiguration,
  input: ListIngestionJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListIngestionJobsCommandOutput, NonNullable<ListIngestionJobsCommandOutput["ingestionJobSummaries"]>[number]> = createPaginator<
  BedrockAgentPaginationConfiguration,
  ListIngestionJobsCommandInput,
  ListIngestionJobsCommandOutput,
  NonNullable<ListIngestionJobsCommandOutput["ingestionJobSummaries"]>[number]
>(BedrockAgentClient, ListIngestionJobsCommand, "nextToken", "nextToken", "maxResults", "ingestionJobSummaries");
