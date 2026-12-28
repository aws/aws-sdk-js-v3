// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDatasetsCommand,
  ListDatasetsCommandInput,
  ListDatasetsCommandOutput,
} from "../commands/ListDatasetsCommand";
import { ForecastClient } from "../ForecastClient";
import type { ForecastPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDatasets: (
  config: ForecastPaginationConfiguration,
  input: ListDatasetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDatasetsCommandOutput, NonNullable<ListDatasetsCommandOutput["Datasets"]>[number]> = createPaginator<
  ForecastPaginationConfiguration,
  ListDatasetsCommandInput,
  ListDatasetsCommandOutput,
  NonNullable<ListDatasetsCommandOutput["Datasets"]>[number]
>(ForecastClient, ListDatasetsCommand, "NextToken", "NextToken", "MaxResults", "Datasets");
