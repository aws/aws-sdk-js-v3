// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDataLakeDatasetsCommand,
  ListDataLakeDatasetsCommandInput,
  ListDataLakeDatasetsCommandOutput,
} from "../commands/ListDataLakeDatasetsCommand";
import { SupplyChainClient } from "../SupplyChainClient";
import type { SupplyChainPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDataLakeDatasets: (
  config: SupplyChainPaginationConfiguration,
  input: ListDataLakeDatasetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDataLakeDatasetsCommandOutput, NonNullable<ListDataLakeDatasetsCommandOutput["datasets"]>[number]> = createPaginator<
  SupplyChainPaginationConfiguration,
  ListDataLakeDatasetsCommandInput,
  ListDataLakeDatasetsCommandOutput,
  NonNullable<ListDataLakeDatasetsCommandOutput["datasets"]>[number]
>(SupplyChainClient, ListDataLakeDatasetsCommand, "nextToken", "nextToken", "maxResults", "datasets");
