// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockDataAutomationClient } from "../BedrockDataAutomationClient";
import {
  ListDataAutomationLibraryIngestionJobsCommand,
  ListDataAutomationLibraryIngestionJobsCommandInput,
  ListDataAutomationLibraryIngestionJobsCommandOutput,
} from "../commands/ListDataAutomationLibraryIngestionJobsCommand";
import type { BedrockDataAutomationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDataAutomationLibraryIngestionJobs: (
  config: BedrockDataAutomationPaginationConfiguration,
  input: ListDataAutomationLibraryIngestionJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDataAutomationLibraryIngestionJobsCommandOutput, NonNullable<ListDataAutomationLibraryIngestionJobsCommandOutput["jobs"]>[number]> = createPaginator<
  BedrockDataAutomationPaginationConfiguration,
  ListDataAutomationLibraryIngestionJobsCommandInput,
  ListDataAutomationLibraryIngestionJobsCommandOutput,
  NonNullable<ListDataAutomationLibraryIngestionJobsCommandOutput["jobs"]>[number]
>(BedrockDataAutomationClient, ListDataAutomationLibraryIngestionJobsCommand, "nextToken", "nextToken", "maxResults", "jobs");
