// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAnalyzableServersCommand,
  ListAnalyzableServersCommandInput,
  ListAnalyzableServersCommandOutput,
} from "../commands/ListAnalyzableServersCommand";
import { MigrationHubStrategyClient } from "../MigrationHubStrategyClient";
import type { MigrationHubStrategyPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAnalyzableServers: (
  config: MigrationHubStrategyPaginationConfiguration,
  input: ListAnalyzableServersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAnalyzableServersCommandOutput, NonNullable<ListAnalyzableServersCommandOutput["analyzableServers"]>[number]> = createPaginator<
  MigrationHubStrategyPaginationConfiguration,
  ListAnalyzableServersCommandInput,
  ListAnalyzableServersCommandOutput,
  NonNullable<ListAnalyzableServersCommandOutput["analyzableServers"]>[number]
>(MigrationHubStrategyClient, ListAnalyzableServersCommand, "nextToken", "nextToken", "maxResults", "analyzableServers");
