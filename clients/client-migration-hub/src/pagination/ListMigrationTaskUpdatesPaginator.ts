// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListMigrationTaskUpdatesCommand,
  ListMigrationTaskUpdatesCommandInput,
  ListMigrationTaskUpdatesCommandOutput,
} from "../commands/ListMigrationTaskUpdatesCommand";
import { MigrationHubClient } from "../MigrationHubClient";
import type { MigrationHubPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMigrationTaskUpdates: (
  config: MigrationHubPaginationConfiguration,
  input: ListMigrationTaskUpdatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMigrationTaskUpdatesCommandOutput, NonNullable<ListMigrationTaskUpdatesCommandOutput["MigrationTaskUpdateList"]>[number]> = createPaginator<
  MigrationHubPaginationConfiguration,
  ListMigrationTaskUpdatesCommandInput,
  ListMigrationTaskUpdatesCommandOutput,
  NonNullable<ListMigrationTaskUpdatesCommandOutput["MigrationTaskUpdateList"]>[number]
>(MigrationHubClient, ListMigrationTaskUpdatesCommand, "NextToken", "NextToken", "MaxResults", "MigrationTaskUpdateList");
