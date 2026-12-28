// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CleanRoomsMLClient } from "../CleanRoomsMLClient";
import {
  ListTrainingDatasetsCommand,
  ListTrainingDatasetsCommandInput,
  ListTrainingDatasetsCommandOutput,
} from "../commands/ListTrainingDatasetsCommand";
import type { CleanRoomsMLPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTrainingDatasets: (
  config: CleanRoomsMLPaginationConfiguration,
  input: ListTrainingDatasetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTrainingDatasetsCommandOutput, NonNullable<ListTrainingDatasetsCommandOutput["trainingDatasets"]>[number]> = createPaginator<
  CleanRoomsMLPaginationConfiguration,
  ListTrainingDatasetsCommandInput,
  ListTrainingDatasetsCommandOutput,
  NonNullable<ListTrainingDatasetsCommandOutput["trainingDatasets"]>[number]
>(CleanRoomsMLClient, ListTrainingDatasetsCommand, "nextToken", "nextToken", "maxResults", "trainingDatasets");
