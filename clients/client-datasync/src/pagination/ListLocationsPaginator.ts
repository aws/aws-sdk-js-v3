// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListLocationsCommand,
  ListLocationsCommandInput,
  ListLocationsCommandOutput,
} from "../commands/ListLocationsCommand";
import { DataSyncClient } from "../DataSyncClient";
import type { DataSyncPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListLocations: (
  config: DataSyncPaginationConfiguration,
  input: ListLocationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListLocationsCommandOutput, NonNullable<ListLocationsCommandOutput["Locations"]>[number]> = createPaginator<
  DataSyncPaginationConfiguration,
  ListLocationsCommandInput,
  ListLocationsCommandOutput,
  NonNullable<ListLocationsCommandOutput["Locations"]>[number]
>(DataSyncClient, ListLocationsCommand, "NextToken", "NextToken", "MaxResults", "Locations");
