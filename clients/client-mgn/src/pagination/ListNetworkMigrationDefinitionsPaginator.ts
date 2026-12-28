// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListNetworkMigrationDefinitionsCommand,
  ListNetworkMigrationDefinitionsCommandInput,
  ListNetworkMigrationDefinitionsCommandOutput,
} from "../commands/ListNetworkMigrationDefinitionsCommand";
import { MgnClient } from "../MgnClient";
import type { MgnPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListNetworkMigrationDefinitions: (
  config: MgnPaginationConfiguration,
  input: ListNetworkMigrationDefinitionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListNetworkMigrationDefinitionsCommandOutput, NonNullable<ListNetworkMigrationDefinitionsCommandOutput["items"]>[number]> = createPaginator<
  MgnPaginationConfiguration,
  ListNetworkMigrationDefinitionsCommandInput,
  ListNetworkMigrationDefinitionsCommandOutput,
  NonNullable<ListNetworkMigrationDefinitionsCommandOutput["items"]>[number]
>(MgnClient, ListNetworkMigrationDefinitionsCommand, "nextToken", "nextToken", "maxResults", "items");
