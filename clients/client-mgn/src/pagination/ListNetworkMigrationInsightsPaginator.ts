// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListNetworkMigrationInsightsCommand,
  ListNetworkMigrationInsightsCommandInput,
  ListNetworkMigrationInsightsCommandOutput,
} from "../commands/ListNetworkMigrationInsightsCommand";
import { MgnClient } from "../MgnClient";
import type { MgnPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListNetworkMigrationInsights: (
  config: MgnPaginationConfiguration,
  input: ListNetworkMigrationInsightsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListNetworkMigrationInsightsCommandOutput, NonNullable<ListNetworkMigrationInsightsCommandOutput["items"]>[number]> = createPaginator<
  MgnPaginationConfiguration,
  ListNetworkMigrationInsightsCommandInput,
  ListNetworkMigrationInsightsCommandOutput,
  NonNullable<ListNetworkMigrationInsightsCommandOutput["items"]>[number]
>(MgnClient, ListNetworkMigrationInsightsCommand, "nextToken", "nextToken", "maxResults", "items");
