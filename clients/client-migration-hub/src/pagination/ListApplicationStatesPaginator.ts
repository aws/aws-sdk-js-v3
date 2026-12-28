// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListApplicationStatesCommand,
  ListApplicationStatesCommandInput,
  ListApplicationStatesCommandOutput,
} from "../commands/ListApplicationStatesCommand";
import { MigrationHubClient } from "../MigrationHubClient";
import type { MigrationHubPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListApplicationStates: (
  config: MigrationHubPaginationConfiguration,
  input: ListApplicationStatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListApplicationStatesCommandOutput, NonNullable<ListApplicationStatesCommandOutput["ApplicationStateList"]>[number]> = createPaginator<
  MigrationHubPaginationConfiguration,
  ListApplicationStatesCommandInput,
  ListApplicationStatesCommandOutput,
  NonNullable<ListApplicationStatesCommandOutput["ApplicationStateList"]>[number]
>(MigrationHubClient, ListApplicationStatesCommand, "NextToken", "NextToken", "MaxResults", "ApplicationStateList");
