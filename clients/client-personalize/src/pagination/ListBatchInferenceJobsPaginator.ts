// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListBatchInferenceJobsCommand,
  ListBatchInferenceJobsCommandInput,
  ListBatchInferenceJobsCommandOutput,
} from "../commands/ListBatchInferenceJobsCommand";
import { PersonalizeClient } from "../PersonalizeClient";
import type { PersonalizePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBatchInferenceJobs: (
  config: PersonalizePaginationConfiguration,
  input: ListBatchInferenceJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBatchInferenceJobsCommandOutput, NonNullable<ListBatchInferenceJobsCommandOutput["batchInferenceJobs"]>[number]> = createPaginator<
  PersonalizePaginationConfiguration,
  ListBatchInferenceJobsCommandInput,
  ListBatchInferenceJobsCommandOutput,
  NonNullable<ListBatchInferenceJobsCommandOutput["batchInferenceJobs"]>[number]
>(PersonalizeClient, ListBatchInferenceJobsCommand, "nextToken", "nextToken", "maxResults", "batchInferenceJobs");
