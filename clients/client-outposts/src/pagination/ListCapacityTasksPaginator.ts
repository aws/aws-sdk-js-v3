// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCapacityTasksCommand,
  ListCapacityTasksCommandInput,
  ListCapacityTasksCommandOutput,
} from "../commands/ListCapacityTasksCommand";
import { OutpostsClient } from "../OutpostsClient";
import type { OutpostsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCapacityTasks: (
  config: OutpostsPaginationConfiguration,
  input: ListCapacityTasksCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCapacityTasksCommandOutput, NonNullable<ListCapacityTasksCommandOutput["CapacityTasks"]>[number]> = createPaginator<
  OutpostsPaginationConfiguration,
  ListCapacityTasksCommandInput,
  ListCapacityTasksCommandOutput,
  NonNullable<ListCapacityTasksCommandOutput["CapacityTasks"]>[number]
>(OutpostsClient, ListCapacityTasksCommand, "NextToken", "NextToken", "MaxResults", "CapacityTasks");
