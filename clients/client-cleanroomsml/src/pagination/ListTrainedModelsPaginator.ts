// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CleanRoomsMLClient } from "../CleanRoomsMLClient";
import {
  ListTrainedModelsCommand,
  ListTrainedModelsCommandInput,
  ListTrainedModelsCommandOutput,
} from "../commands/ListTrainedModelsCommand";
import type { CleanRoomsMLPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTrainedModels: (
  config: CleanRoomsMLPaginationConfiguration,
  input: ListTrainedModelsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTrainedModelsCommandOutput, NonNullable<ListTrainedModelsCommandOutput["trainedModels"]>[number]> = createPaginator<
  CleanRoomsMLPaginationConfiguration,
  ListTrainedModelsCommandInput,
  ListTrainedModelsCommandOutput,
  NonNullable<ListTrainedModelsCommandOutput["trainedModels"]>[number]
>(CleanRoomsMLClient, ListTrainedModelsCommand, "nextToken", "nextToken", "maxResults", "trainedModels");
