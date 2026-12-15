// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import { AssuranceClient } from "../AssuranceClient";
import { ListTasksCommand, ListTasksCommandInput, ListTasksCommandOutput } from "../commands/ListTasksCommand";
import type { AssurancePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTasks: (
  config: AssurancePaginationConfiguration,
  input: ListTasksCommandInput,
  ...rest: any[]
) => Paginator<ListTasksCommandOutput> = createPaginator<
  AssurancePaginationConfiguration,
  ListTasksCommandInput,
  ListTasksCommandOutput
>(AssuranceClient, ListTasksCommand, "nextToken", "nextToken", "maxResults");
