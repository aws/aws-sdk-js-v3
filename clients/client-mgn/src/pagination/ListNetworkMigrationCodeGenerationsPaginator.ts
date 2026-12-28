// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListNetworkMigrationCodeGenerationsCommand,
  ListNetworkMigrationCodeGenerationsCommandInput,
  ListNetworkMigrationCodeGenerationsCommandOutput,
} from "../commands/ListNetworkMigrationCodeGenerationsCommand";
import { MgnClient } from "../MgnClient";
import type { MgnPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListNetworkMigrationCodeGenerations: (
  config: MgnPaginationConfiguration,
  input: ListNetworkMigrationCodeGenerationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListNetworkMigrationCodeGenerationsCommandOutput, NonNullable<ListNetworkMigrationCodeGenerationsCommandOutput["items"]>[number]> = createPaginator<
  MgnPaginationConfiguration,
  ListNetworkMigrationCodeGenerationsCommandInput,
  ListNetworkMigrationCodeGenerationsCommandOutput,
  NonNullable<ListNetworkMigrationCodeGenerationsCommandOutput["items"]>[number]
>(MgnClient, ListNetworkMigrationCodeGenerationsCommand, "nextToken", "nextToken", "maxResults", "items");
