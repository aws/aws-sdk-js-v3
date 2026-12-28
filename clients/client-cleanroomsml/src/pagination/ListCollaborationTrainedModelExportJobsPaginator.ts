// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CleanRoomsMLClient } from "../CleanRoomsMLClient";
import {
  ListCollaborationTrainedModelExportJobsCommand,
  ListCollaborationTrainedModelExportJobsCommandInput,
  ListCollaborationTrainedModelExportJobsCommandOutput,
} from "../commands/ListCollaborationTrainedModelExportJobsCommand";
import type { CleanRoomsMLPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCollaborationTrainedModelExportJobs: (
  config: CleanRoomsMLPaginationConfiguration,
  input: ListCollaborationTrainedModelExportJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCollaborationTrainedModelExportJobsCommandOutput, NonNullable<ListCollaborationTrainedModelExportJobsCommandOutput["collaborationTrainedModelExportJobs"]>[number]> = createPaginator<
  CleanRoomsMLPaginationConfiguration,
  ListCollaborationTrainedModelExportJobsCommandInput,
  ListCollaborationTrainedModelExportJobsCommandOutput,
  NonNullable<ListCollaborationTrainedModelExportJobsCommandOutput["collaborationTrainedModelExportJobs"]>[number]
>(CleanRoomsMLClient, ListCollaborationTrainedModelExportJobsCommand, "nextToken", "nextToken", "maxResults", "collaborationTrainedModelExportJobs");
