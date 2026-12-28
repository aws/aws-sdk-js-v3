// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListManagedNotificationChildEventsCommand,
  ListManagedNotificationChildEventsCommandInput,
  ListManagedNotificationChildEventsCommandOutput,
} from "../commands/ListManagedNotificationChildEventsCommand";
import { NotificationsClient } from "../NotificationsClient";
import type { NotificationsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListManagedNotificationChildEvents: (
  config: NotificationsPaginationConfiguration,
  input: ListManagedNotificationChildEventsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListManagedNotificationChildEventsCommandOutput, NonNullable<ListManagedNotificationChildEventsCommandOutput["managedNotificationChildEvents"]>[number]> = createPaginator<
  NotificationsPaginationConfiguration,
  ListManagedNotificationChildEventsCommandInput,
  ListManagedNotificationChildEventsCommandOutput,
  NonNullable<ListManagedNotificationChildEventsCommandOutput["managedNotificationChildEvents"]>[number]
>(NotificationsClient, ListManagedNotificationChildEventsCommand, "nextToken", "nextToken", "maxResults", "managedNotificationChildEvents");
