// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CodestarNotificationsClient } from "../CodestarNotificationsClient";
import {
  ListNotificationRulesCommand,
  ListNotificationRulesCommandInput,
  ListNotificationRulesCommandOutput,
} from "../commands/ListNotificationRulesCommand";
import type { CodestarNotificationsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListNotificationRules: (
  config: CodestarNotificationsPaginationConfiguration,
  input: ListNotificationRulesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListNotificationRulesCommandOutput, NonNullable<ListNotificationRulesCommandOutput["NotificationRules"]>[number]> = createPaginator<
  CodestarNotificationsPaginationConfiguration,
  ListNotificationRulesCommandInput,
  ListNotificationRulesCommandOutput,
  NonNullable<ListNotificationRulesCommandOutput["NotificationRules"]>[number]
>(CodestarNotificationsClient, ListNotificationRulesCommand, "NextToken", "NextToken", "MaxResults", "NotificationRules");
