// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CleanRoomsMLClient } from "../CleanRoomsMLClient";
import {
  ListTrainedModelInferenceJobsCommand,
  ListTrainedModelInferenceJobsCommandInput,
  ListTrainedModelInferenceJobsCommandOutput,
} from "../commands/ListTrainedModelInferenceJobsCommand";
import type { CleanRoomsMLPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTrainedModelInferenceJobs: (
  config: CleanRoomsMLPaginationConfiguration,
  input: ListTrainedModelInferenceJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTrainedModelInferenceJobsCommandOutput, NonNullable<ListTrainedModelInferenceJobsCommandOutput["trainedModelInferenceJobs"]>[number]> = createPaginator<
  CleanRoomsMLPaginationConfiguration,
  ListTrainedModelInferenceJobsCommandInput,
  ListTrainedModelInferenceJobsCommandOutput,
  NonNullable<ListTrainedModelInferenceJobsCommandOutput["trainedModelInferenceJobs"]>[number]
>(CleanRoomsMLClient, ListTrainedModelInferenceJobsCommand, "nextToken", "nextToken", "maxResults", "trainedModelInferenceJobs");
