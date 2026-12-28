// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockClient } from "../BedrockClient";
import {
  ListModelCopyJobsCommand,
  ListModelCopyJobsCommandInput,
  ListModelCopyJobsCommandOutput,
} from "../commands/ListModelCopyJobsCommand";
import type { BedrockPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListModelCopyJobs: (
  config: BedrockPaginationConfiguration,
  input: ListModelCopyJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListModelCopyJobsCommandOutput, NonNullable<ListModelCopyJobsCommandOutput["modelCopyJobSummaries"]>[number]> = createPaginator<
  BedrockPaginationConfiguration,
  ListModelCopyJobsCommandInput,
  ListModelCopyJobsCommandOutput,
  NonNullable<ListModelCopyJobsCommandOutput["modelCopyJobSummaries"]>[number]
>(BedrockClient, ListModelCopyJobsCommand, "nextToken", "nextToken", "maxResults", "modelCopyJobSummaries");
