// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListManagedNotificationEventsCommand,
  ListManagedNotificationEventsCommandInput,
  ListManagedNotificationEventsCommandOutput,
} from "../commands/ListManagedNotificationEventsCommand";
import { NotificationsClient } from "../NotificationsClient";
import type { NotificationsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListManagedNotificationEvents: (
  config: NotificationsPaginationConfiguration,
  input: ListManagedNotificationEventsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListManagedNotificationEventsCommandOutput, NonNullable<ListManagedNotificationEventsCommandOutput["managedNotificationEvents"]>[number]> = createPaginator<
  NotificationsPaginationConfiguration,
  ListManagedNotificationEventsCommandInput,
  ListManagedNotificationEventsCommandOutput,
  NonNullable<ListManagedNotificationEventsCommandOutput["managedNotificationEvents"]>[number]
>(NotificationsClient, ListManagedNotificationEventsCommand, "nextToken", "nextToken", "maxResults", "managedNotificationEvents");
