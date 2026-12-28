// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListNetworkMigrationMappingsCommand,
  ListNetworkMigrationMappingsCommandInput,
  ListNetworkMigrationMappingsCommandOutput,
} from "../commands/ListNetworkMigrationMappingsCommand";
import { MgnClient } from "../MgnClient";
import type { MgnPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListNetworkMigrationMappings: (
  config: MgnPaginationConfiguration,
  input: ListNetworkMigrationMappingsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListNetworkMigrationMappingsCommandOutput, NonNullable<ListNetworkMigrationMappingsCommandOutput["items"]>[number]> = createPaginator<
  MgnPaginationConfiguration,
  ListNetworkMigrationMappingsCommandInput,
  ListNetworkMigrationMappingsCommandOutput,
  NonNullable<ListNetworkMigrationMappingsCommandOutput["items"]>[number]
>(MgnClient, ListNetworkMigrationMappingsCommand, "nextToken", "nextToken", "maxResults", "items");
