// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAuditMitigationActionsTasksCommand,
  ListAuditMitigationActionsTasksCommandInput,
  ListAuditMitigationActionsTasksCommandOutput,
} from "../commands/ListAuditMitigationActionsTasksCommand";
import { IoTClient } from "../IoTClient";
import type { IoTPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAuditMitigationActionsTasks: (
  config: IoTPaginationConfiguration,
  input: ListAuditMitigationActionsTasksCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAuditMitigationActionsTasksCommandOutput, NonNullable<ListAuditMitigationActionsTasksCommandOutput["tasks"]>[number]> = createPaginator<
  IoTPaginationConfiguration,
  ListAuditMitigationActionsTasksCommandInput,
  ListAuditMitigationActionsTasksCommandOutput,
  NonNullable<ListAuditMitigationActionsTasksCommandOutput["tasks"]>[number]
>(IoTClient, ListAuditMitigationActionsTasksCommand, "nextToken", "nextToken", "maxResults", "tasks");
