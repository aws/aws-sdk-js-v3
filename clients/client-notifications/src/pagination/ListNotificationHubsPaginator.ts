// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListNotificationHubsCommand,
  ListNotificationHubsCommandInput,
  ListNotificationHubsCommandOutput,
} from "../commands/ListNotificationHubsCommand";
import { NotificationsClient } from "../NotificationsClient";
import type { NotificationsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListNotificationHubs: (
  config: NotificationsPaginationConfiguration,
  input: ListNotificationHubsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListNotificationHubsCommandOutput, NonNullable<ListNotificationHubsCommandOutput["notificationHubs"]>[number]> = createPaginator<
  NotificationsPaginationConfiguration,
  ListNotificationHubsCommandInput,
  ListNotificationHubsCommandOutput,
  NonNullable<ListNotificationHubsCommandOutput["notificationHubs"]>[number]
>(NotificationsClient, ListNotificationHubsCommand, "nextToken", "nextToken", "maxResults", "notificationHubs");
