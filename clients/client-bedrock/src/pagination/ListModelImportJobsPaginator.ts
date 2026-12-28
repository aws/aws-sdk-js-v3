// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockClient } from "../BedrockClient";
import {
  ListModelImportJobsCommand,
  ListModelImportJobsCommandInput,
  ListModelImportJobsCommandOutput,
} from "../commands/ListModelImportJobsCommand";
import type { BedrockPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListModelImportJobs: (
  config: BedrockPaginationConfiguration,
  input: ListModelImportJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListModelImportJobsCommandOutput, NonNullable<ListModelImportJobsCommandOutput["modelImportJobSummaries"]>[number]> = createPaginator<
  BedrockPaginationConfiguration,
  ListModelImportJobsCommandInput,
  ListModelImportJobsCommandOutput,
  NonNullable<ListModelImportJobsCommandOutput["modelImportJobSummaries"]>[number]
>(BedrockClient, ListModelImportJobsCommand, "nextToken", "nextToken", "maxResults", "modelImportJobSummaries");
