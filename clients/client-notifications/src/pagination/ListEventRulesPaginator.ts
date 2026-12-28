// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListEventRulesCommand,
  ListEventRulesCommandInput,
  ListEventRulesCommandOutput,
} from "../commands/ListEventRulesCommand";
import { NotificationsClient } from "../NotificationsClient";
import type { NotificationsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEventRules: (
  config: NotificationsPaginationConfiguration,
  input: ListEventRulesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEventRulesCommandOutput, NonNullable<ListEventRulesCommandOutput["eventRules"]>[number]> = createPaginator<
  NotificationsPaginationConfiguration,
  ListEventRulesCommandInput,
  ListEventRulesCommandOutput,
  NonNullable<ListEventRulesCommandOutput["eventRules"]>[number]
>(NotificationsClient, ListEventRulesCommand, "nextToken", "nextToken", "maxResults", "eventRules");
