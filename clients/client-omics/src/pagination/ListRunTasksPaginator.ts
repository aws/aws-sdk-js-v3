// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRunTasksCommand,
  ListRunTasksCommandInput,
  ListRunTasksCommandOutput,
} from "../commands/ListRunTasksCommand";
import { OmicsClient } from "../OmicsClient";
import type { OmicsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRunTasks: (
  config: OmicsPaginationConfiguration,
  input: ListRunTasksCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRunTasksCommandOutput, NonNullable<ListRunTasksCommandOutput["items"]>[number]> = createPaginator<
  OmicsPaginationConfiguration,
  ListRunTasksCommandInput,
  ListRunTasksCommandOutput,
  NonNullable<ListRunTasksCommandOutput["items"]>[number]
>(OmicsClient, ListRunTasksCommand, "startingToken", "nextToken", "maxResults", "items");
