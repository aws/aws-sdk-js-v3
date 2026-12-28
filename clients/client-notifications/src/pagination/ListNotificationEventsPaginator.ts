// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListNotificationEventsCommand,
  ListNotificationEventsCommandInput,
  ListNotificationEventsCommandOutput,
} from "../commands/ListNotificationEventsCommand";
import { NotificationsClient } from "../NotificationsClient";
import type { NotificationsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListNotificationEvents: (
  config: NotificationsPaginationConfiguration,
  input: ListNotificationEventsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListNotificationEventsCommandOutput, NonNullable<ListNotificationEventsCommandOutput["notificationEvents"]>[number]> = createPaginator<
  NotificationsPaginationConfiguration,
  ListNotificationEventsCommandInput,
  ListNotificationEventsCommandOutput,
  NonNullable<ListNotificationEventsCommandOutput["notificationEvents"]>[number]
>(NotificationsClient, ListNotificationEventsCommand, "nextToken", "nextToken", "maxResults", "notificationEvents");
