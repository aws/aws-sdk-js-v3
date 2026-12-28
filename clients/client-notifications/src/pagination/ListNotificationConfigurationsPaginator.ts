// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListNotificationConfigurationsCommand,
  ListNotificationConfigurationsCommandInput,
  ListNotificationConfigurationsCommandOutput,
} from "../commands/ListNotificationConfigurationsCommand";
import { NotificationsClient } from "../NotificationsClient";
import type { NotificationsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListNotificationConfigurations: (
  config: NotificationsPaginationConfiguration,
  input: ListNotificationConfigurationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListNotificationConfigurationsCommandOutput, NonNullable<ListNotificationConfigurationsCommandOutput["notificationConfigurations"]>[number]> = createPaginator<
  NotificationsPaginationConfiguration,
  ListNotificationConfigurationsCommandInput,
  ListNotificationConfigurationsCommandOutput,
  NonNullable<ListNotificationConfigurationsCommandOutput["notificationConfigurations"]>[number]
>(NotificationsClient, ListNotificationConfigurationsCommand, "nextToken", "nextToken", "maxResults", "notificationConfigurations");
