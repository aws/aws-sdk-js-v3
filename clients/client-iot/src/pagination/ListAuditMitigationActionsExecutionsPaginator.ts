// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAuditMitigationActionsExecutionsCommand,
  ListAuditMitigationActionsExecutionsCommandInput,
  ListAuditMitigationActionsExecutionsCommandOutput,
} from "../commands/ListAuditMitigationActionsExecutionsCommand";
import { IoTClient } from "../IoTClient";
import type { IoTPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAuditMitigationActionsExecutions: (
  config: IoTPaginationConfiguration,
  input: ListAuditMitigationActionsExecutionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAuditMitigationActionsExecutionsCommandOutput, NonNullable<ListAuditMitigationActionsExecutionsCommandOutput["actionsExecutions"]>[number]> = createPaginator<
  IoTPaginationConfiguration,
  ListAuditMitigationActionsExecutionsCommandInput,
  ListAuditMitigationActionsExecutionsCommandOutput,
  NonNullable<ListAuditMitigationActionsExecutionsCommandOutput["actionsExecutions"]>[number]
>(IoTClient, ListAuditMitigationActionsExecutionsCommand, "nextToken", "nextToken", "maxResults", "actionsExecutions");
