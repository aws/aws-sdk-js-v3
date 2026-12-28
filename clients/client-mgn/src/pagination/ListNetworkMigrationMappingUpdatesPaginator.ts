// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListNetworkMigrationMappingUpdatesCommand,
  ListNetworkMigrationMappingUpdatesCommandInput,
  ListNetworkMigrationMappingUpdatesCommandOutput,
} from "../commands/ListNetworkMigrationMappingUpdatesCommand";
import { MgnClient } from "../MgnClient";
import type { MgnPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListNetworkMigrationMappingUpdates: (
  config: MgnPaginationConfiguration,
  input: ListNetworkMigrationMappingUpdatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListNetworkMigrationMappingUpdatesCommandOutput, NonNullable<ListNetworkMigrationMappingUpdatesCommandOutput["items"]>[number]> = createPaginator<
  MgnPaginationConfiguration,
  ListNetworkMigrationMappingUpdatesCommandInput,
  ListNetworkMigrationMappingUpdatesCommandOutput,
  NonNullable<ListNetworkMigrationMappingUpdatesCommandOutput["items"]>[number]
>(MgnClient, ListNetworkMigrationMappingUpdatesCommand, "nextToken", "nextToken", "maxResults", "items");
