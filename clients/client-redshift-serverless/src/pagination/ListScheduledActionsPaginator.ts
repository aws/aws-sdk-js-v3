// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListScheduledActionsCommand,
  ListScheduledActionsCommandInput,
  ListScheduledActionsCommandOutput,
} from "../commands/ListScheduledActionsCommand";
import { RedshiftServerlessClient } from "../RedshiftServerlessClient";
import type { RedshiftServerlessPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListScheduledActions: (
  config: RedshiftServerlessPaginationConfiguration,
  input: ListScheduledActionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListScheduledActionsCommandOutput, NonNullable<ListScheduledActionsCommandOutput["scheduledActions"]>[number]> = createPaginator<
  RedshiftServerlessPaginationConfiguration,
  ListScheduledActionsCommandInput,
  ListScheduledActionsCommandOutput,
  NonNullable<ListScheduledActionsCommandOutput["scheduledActions"]>[number]
>(RedshiftServerlessClient, ListScheduledActionsCommand, "nextToken", "nextToken", "maxResults", "scheduledActions");
