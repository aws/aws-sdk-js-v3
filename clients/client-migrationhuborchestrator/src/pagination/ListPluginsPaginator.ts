// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListPluginsCommand, ListPluginsCommandInput, ListPluginsCommandOutput } from "../commands/ListPluginsCommand";
import { MigrationHubOrchestratorClient } from "../MigrationHubOrchestratorClient";
import type { MigrationHubOrchestratorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPlugins: (
  config: MigrationHubOrchestratorPaginationConfiguration,
  input: ListPluginsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPluginsCommandOutput, NonNullable<ListPluginsCommandOutput["plugins"]>[number]> = createPaginator<
  MigrationHubOrchestratorPaginationConfiguration,
  ListPluginsCommandInput,
  ListPluginsCommandOutput,
  NonNullable<ListPluginsCommandOutput["plugins"]>[number]
>(MigrationHubOrchestratorClient, ListPluginsCommand, "nextToken", "nextToken", "maxResults", "plugins");
