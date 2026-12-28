// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCollectorsCommand,
  ListCollectorsCommandInput,
  ListCollectorsCommandOutput,
} from "../commands/ListCollectorsCommand";
import { MigrationHubStrategyClient } from "../MigrationHubStrategyClient";
import type { MigrationHubStrategyPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCollectors: (
  config: MigrationHubStrategyPaginationConfiguration,
  input: ListCollectorsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCollectorsCommandOutput, NonNullable<ListCollectorsCommandOutput["Collectors"]>[number]> = createPaginator<
  MigrationHubStrategyPaginationConfiguration,
  ListCollectorsCommandInput,
  ListCollectorsCommandOutput,
  NonNullable<ListCollectorsCommandOutput["Collectors"]>[number]
>(MigrationHubStrategyClient, ListCollectorsCommand, "nextToken", "nextToken", "maxResults", "Collectors");
