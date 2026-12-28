// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListMigrationTasksCommand,
  ListMigrationTasksCommandInput,
  ListMigrationTasksCommandOutput,
} from "../commands/ListMigrationTasksCommand";
import { MigrationHubClient } from "../MigrationHubClient";
import type { MigrationHubPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMigrationTasks: (
  config: MigrationHubPaginationConfiguration,
  input: ListMigrationTasksCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMigrationTasksCommandOutput, NonNullable<ListMigrationTasksCommandOutput["MigrationTaskSummaryList"]>[number]> = createPaginator<
  MigrationHubPaginationConfiguration,
  ListMigrationTasksCommandInput,
  ListMigrationTasksCommandOutput,
  NonNullable<ListMigrationTasksCommandOutput["MigrationTaskSummaryList"]>[number]
>(MigrationHubClient, ListMigrationTasksCommand, "NextToken", "NextToken", "MaxResults", "MigrationTaskSummaryList");
