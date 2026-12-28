// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListApplicationComponentsCommand,
  ListApplicationComponentsCommandInput,
  ListApplicationComponentsCommandOutput,
} from "../commands/ListApplicationComponentsCommand";
import { MigrationHubStrategyClient } from "../MigrationHubStrategyClient";
import type { MigrationHubStrategyPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListApplicationComponents: (
  config: MigrationHubStrategyPaginationConfiguration,
  input: ListApplicationComponentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListApplicationComponentsCommandOutput, NonNullable<ListApplicationComponentsCommandOutput["applicationComponentInfos"]>[number]> = createPaginator<
  MigrationHubStrategyPaginationConfiguration,
  ListApplicationComponentsCommandInput,
  ListApplicationComponentsCommandOutput,
  NonNullable<ListApplicationComponentsCommandOutput["applicationComponentInfos"]>[number]
>(MigrationHubStrategyClient, ListApplicationComponentsCommand, "nextToken", "nextToken", "maxResults", "applicationComponentInfos");
