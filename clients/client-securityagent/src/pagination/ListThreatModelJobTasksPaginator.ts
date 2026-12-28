// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListThreatModelJobTasksCommand,
  ListThreatModelJobTasksCommandInput,
  ListThreatModelJobTasksCommandOutput,
} from "../commands/ListThreatModelJobTasksCommand";
import { SecurityAgentClient } from "../SecurityAgentClient";
import type { SecurityAgentPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListThreatModelJobTasks: (
  config: SecurityAgentPaginationConfiguration,
  input: ListThreatModelJobTasksCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListThreatModelJobTasksCommandOutput, NonNullable<ListThreatModelJobTasksCommandOutput["threatModelJobTaskSummaries"]>[number]> = createPaginator<
  SecurityAgentPaginationConfiguration,
  ListThreatModelJobTasksCommandInput,
  ListThreatModelJobTasksCommandOutput,
  NonNullable<ListThreatModelJobTasksCommandOutput["threatModelJobTaskSummaries"]>[number]
>(SecurityAgentClient, ListThreatModelJobTasksCommand, "nextToken", "nextToken", "maxResults", "threatModelJobTaskSummaries");
