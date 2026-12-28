// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CleanRoomsMLClient } from "../CleanRoomsMLClient";
import {
  ListCollaborationTrainedModelsCommand,
  ListCollaborationTrainedModelsCommandInput,
  ListCollaborationTrainedModelsCommandOutput,
} from "../commands/ListCollaborationTrainedModelsCommand";
import type { CleanRoomsMLPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCollaborationTrainedModels: (
  config: CleanRoomsMLPaginationConfiguration,
  input: ListCollaborationTrainedModelsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCollaborationTrainedModelsCommandOutput, NonNullable<ListCollaborationTrainedModelsCommandOutput["collaborationTrainedModels"]>[number]> = createPaginator<
  CleanRoomsMLPaginationConfiguration,
  ListCollaborationTrainedModelsCommandInput,
  ListCollaborationTrainedModelsCommandOutput,
  NonNullable<ListCollaborationTrainedModelsCommandOutput["collaborationTrainedModels"]>[number]
>(CleanRoomsMLClient, ListCollaborationTrainedModelsCommand, "nextToken", "nextToken", "maxResults", "collaborationTrainedModels");
