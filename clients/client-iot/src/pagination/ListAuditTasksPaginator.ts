// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAuditTasksCommand,
  ListAuditTasksCommandInput,
  ListAuditTasksCommandOutput,
} from "../commands/ListAuditTasksCommand";
import { IoTClient } from "../IoTClient";
import type { IoTPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAuditTasks: (
  config: IoTPaginationConfiguration,
  input: ListAuditTasksCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAuditTasksCommandOutput, NonNullable<ListAuditTasksCommandOutput["tasks"]>[number]> = createPaginator<
  IoTPaginationConfiguration,
  ListAuditTasksCommandInput,
  ListAuditTasksCommandOutput,
  NonNullable<ListAuditTasksCommandOutput["tasks"]>[number]
>(IoTClient, ListAuditTasksCommand, "nextToken", "nextToken", "maxResults", "tasks");
