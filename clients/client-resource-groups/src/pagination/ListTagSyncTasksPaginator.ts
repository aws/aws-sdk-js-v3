// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTagSyncTasksCommand,
  ListTagSyncTasksCommandInput,
  ListTagSyncTasksCommandOutput,
} from "../commands/ListTagSyncTasksCommand";
import { ResourceGroupsClient } from "../ResourceGroupsClient";
import type { ResourceGroupsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTagSyncTasks: (
  config: ResourceGroupsPaginationConfiguration,
  input: ListTagSyncTasksCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTagSyncTasksCommandOutput, NonNullable<ListTagSyncTasksCommandOutput["TagSyncTasks"]>[number]> = createPaginator<
  ResourceGroupsPaginationConfiguration,
  ListTagSyncTasksCommandInput,
  ListTagSyncTasksCommandOutput,
  NonNullable<ListTagSyncTasksCommandOutput["TagSyncTasks"]>[number]
>(ResourceGroupsClient, ListTagSyncTasksCommand, "NextToken", "NextToken", "MaxResults", "TagSyncTasks");
