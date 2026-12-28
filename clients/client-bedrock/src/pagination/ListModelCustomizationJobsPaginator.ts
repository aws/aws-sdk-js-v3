// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockClient } from "../BedrockClient";
import {
  ListModelCustomizationJobsCommand,
  ListModelCustomizationJobsCommandInput,
  ListModelCustomizationJobsCommandOutput,
} from "../commands/ListModelCustomizationJobsCommand";
import type { BedrockPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListModelCustomizationJobs: (
  config: BedrockPaginationConfiguration,
  input: ListModelCustomizationJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListModelCustomizationJobsCommandOutput, NonNullable<ListModelCustomizationJobsCommandOutput["modelCustomizationJobSummaries"]>[number]> = createPaginator<
  BedrockPaginationConfiguration,
  ListModelCustomizationJobsCommandInput,
  ListModelCustomizationJobsCommandOutput,
  NonNullable<ListModelCustomizationJobsCommandOutput["modelCustomizationJobSummaries"]>[number]
>(BedrockClient, ListModelCustomizationJobsCommand, "nextToken", "nextToken", "maxResults", "modelCustomizationJobSummaries");
