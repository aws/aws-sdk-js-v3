// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListNetworkMigrationExecutionsCommand,
  ListNetworkMigrationExecutionsCommandInput,
  ListNetworkMigrationExecutionsCommandOutput,
} from "../commands/ListNetworkMigrationExecutionsCommand";
import { MgnClient } from "../MgnClient";
import type { MgnPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListNetworkMigrationExecutions: (
  config: MgnPaginationConfiguration,
  input: ListNetworkMigrationExecutionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListNetworkMigrationExecutionsCommandOutput, NonNullable<ListNetworkMigrationExecutionsCommandOutput["items"]>[number]> = createPaginator<
  MgnPaginationConfiguration,
  ListNetworkMigrationExecutionsCommandInput,
  ListNetworkMigrationExecutionsCommandOutput,
  NonNullable<ListNetworkMigrationExecutionsCommandOutput["items"]>[number]
>(MgnClient, ListNetworkMigrationExecutionsCommand, "nextToken", "nextToken", "maxResults", "items");
