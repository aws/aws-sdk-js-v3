// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CleanRoomsMLClient } from "../CleanRoomsMLClient";
import {
  ListCollaborationTrainedModelInferenceJobsCommand,
  ListCollaborationTrainedModelInferenceJobsCommandInput,
  ListCollaborationTrainedModelInferenceJobsCommandOutput,
} from "../commands/ListCollaborationTrainedModelInferenceJobsCommand";
import type { CleanRoomsMLPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCollaborationTrainedModelInferenceJobs: (
  config: CleanRoomsMLPaginationConfiguration,
  input: ListCollaborationTrainedModelInferenceJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCollaborationTrainedModelInferenceJobsCommandOutput, NonNullable<ListCollaborationTrainedModelInferenceJobsCommandOutput["collaborationTrainedModelInferenceJobs"]>[number]> = createPaginator<
  CleanRoomsMLPaginationConfiguration,
  ListCollaborationTrainedModelInferenceJobsCommandInput,
  ListCollaborationTrainedModelInferenceJobsCommandOutput,
  NonNullable<ListCollaborationTrainedModelInferenceJobsCommandOutput["collaborationTrainedModelInferenceJobs"]>[number]
>(CleanRoomsMLClient, ListCollaborationTrainedModelInferenceJobsCommand, "nextToken", "nextToken", "maxResults", "collaborationTrainedModelInferenceJobs");
