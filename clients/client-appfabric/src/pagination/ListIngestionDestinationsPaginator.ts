// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AppFabricClient } from "../AppFabricClient";
import {
  ListIngestionDestinationsCommand,
  ListIngestionDestinationsCommandInput,
  ListIngestionDestinationsCommandOutput,
} from "../commands/ListIngestionDestinationsCommand";
import type { AppFabricPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListIngestionDestinations: (
  config: AppFabricPaginationConfiguration,
  input: ListIngestionDestinationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListIngestionDestinationsCommandOutput, NonNullable<ListIngestionDestinationsCommandOutput["ingestionDestinations"]>[number]> = createPaginator<
  AppFabricPaginationConfiguration,
  ListIngestionDestinationsCommandInput,
  ListIngestionDestinationsCommandOutput,
  NonNullable<ListIngestionDestinationsCommandOutput["ingestionDestinations"]>[number]
>(AppFabricClient, ListIngestionDestinationsCommand, "nextToken", "nextToken", "maxResults", "ingestionDestinations");
