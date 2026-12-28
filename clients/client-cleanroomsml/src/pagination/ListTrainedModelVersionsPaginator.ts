// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CleanRoomsMLClient } from "../CleanRoomsMLClient";
import {
  ListTrainedModelVersionsCommand,
  ListTrainedModelVersionsCommandInput,
  ListTrainedModelVersionsCommandOutput,
} from "../commands/ListTrainedModelVersionsCommand";
import type { CleanRoomsMLPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTrainedModelVersions: (
  config: CleanRoomsMLPaginationConfiguration,
  input: ListTrainedModelVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTrainedModelVersionsCommandOutput, NonNullable<ListTrainedModelVersionsCommandOutput["trainedModels"]>[number]> = createPaginator<
  CleanRoomsMLPaginationConfiguration,
  ListTrainedModelVersionsCommandInput,
  ListTrainedModelVersionsCommandOutput,
  NonNullable<ListTrainedModelVersionsCommandOutput["trainedModels"]>[number]
>(CleanRoomsMLClient, ListTrainedModelVersionsCommand, "nextToken", "nextToken", "maxResults", "trainedModels");
