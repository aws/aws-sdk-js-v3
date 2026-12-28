// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListModelsCommand, ListModelsCommandInput, ListModelsCommandOutput } from "../commands/ListModelsCommand";
import { QConnectClient } from "../QConnectClient";
import type { QConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListModels: (
  config: QConnectPaginationConfiguration,
  input: ListModelsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListModelsCommandOutput, NonNullable<ListModelsCommandOutput["modelSummaries"]>[number]> = createPaginator<
  QConnectPaginationConfiguration,
  ListModelsCommandInput,
  ListModelsCommandOutput,
  NonNullable<ListModelsCommandOutput["modelSummaries"]>[number]
>(QConnectClient, ListModelsCommand, "nextToken", "nextToken", "maxResults", "modelSummaries");
