// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentCoreClient } from "../BedrockAgentCoreClient";
import {
  ListMemoryExtractionJobsCommand,
  ListMemoryExtractionJobsCommandInput,
  ListMemoryExtractionJobsCommandOutput,
} from "../commands/ListMemoryExtractionJobsCommand";
import type { BedrockAgentCorePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMemoryExtractionJobs: (
  config: BedrockAgentCorePaginationConfiguration,
  input: ListMemoryExtractionJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMemoryExtractionJobsCommandOutput, NonNullable<ListMemoryExtractionJobsCommandOutput["jobs"]>[number]> = createPaginator<
  BedrockAgentCorePaginationConfiguration,
  ListMemoryExtractionJobsCommandInput,
  ListMemoryExtractionJobsCommandOutput,
  NonNullable<ListMemoryExtractionJobsCommandOutput["jobs"]>[number]
>(BedrockAgentCoreClient, ListMemoryExtractionJobsCommand, "nextToken", "nextToken", "maxResults", "jobs");
