// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListServersCommand, ListServersCommandInput, ListServersCommandOutput } from "../commands/ListServersCommand";
import { MigrationHubStrategyClient } from "../MigrationHubStrategyClient";
import type { MigrationHubStrategyPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListServers: (
  config: MigrationHubStrategyPaginationConfiguration,
  input: ListServersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListServersCommandOutput, NonNullable<ListServersCommandOutput["serverInfos"]>[number]> = createPaginator<
  MigrationHubStrategyPaginationConfiguration,
  ListServersCommandInput,
  ListServersCommandOutput,
  NonNullable<ListServersCommandOutput["serverInfos"]>[number]
>(MigrationHubStrategyClient, ListServersCommand, "nextToken", "nextToken", "maxResults", "serverInfos");
