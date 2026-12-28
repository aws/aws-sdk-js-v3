// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDatasetsCommand,
  ListDatasetsCommandInput,
  ListDatasetsCommandOutput,
} from "../commands/ListDatasetsCommand";
import { ConnectHealthClient } from "../ConnectHealthClient";
import type { ConnectHealthPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDatasets: (
  config: ConnectHealthPaginationConfiguration,
  input: ListDatasetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDatasetsCommandOutput, NonNullable<ListDatasetsCommandOutput["items"]>[number]> = createPaginator<
  ConnectHealthPaginationConfiguration,
  ListDatasetsCommandInput,
  ListDatasetsCommandOutput,
  NonNullable<ListDatasetsCommandOutput["items"]>[number]
>(ConnectHealthClient, ListDatasetsCommand, "nextToken", "nextToken", "maxResults", "items");
