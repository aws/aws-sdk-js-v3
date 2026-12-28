// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDatasetsCommand,
  ListDatasetsCommandInput,
  ListDatasetsCommandOutput,
} from "../commands/ListDatasetsCommand";
import { DataBrewClient } from "../DataBrewClient";
import type { DataBrewPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDatasets: (
  config: DataBrewPaginationConfiguration,
  input: ListDatasetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDatasetsCommandOutput, NonNullable<ListDatasetsCommandOutput["Datasets"]>[number]> = createPaginator<
  DataBrewPaginationConfiguration,
  ListDatasetsCommandInput,
  ListDatasetsCommandOutput,
  NonNullable<ListDatasetsCommandOutput["Datasets"]>[number]
>(DataBrewClient, ListDatasetsCommand, "NextToken", "NextToken", "MaxResults", "Datasets");
