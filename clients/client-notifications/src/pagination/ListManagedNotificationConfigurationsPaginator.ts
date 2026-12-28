// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListManagedNotificationConfigurationsCommand,
  ListManagedNotificationConfigurationsCommandInput,
  ListManagedNotificationConfigurationsCommandOutput,
} from "../commands/ListManagedNotificationConfigurationsCommand";
import { NotificationsClient } from "../NotificationsClient";
import type { NotificationsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListManagedNotificationConfigurations: (
  config: NotificationsPaginationConfiguration,
  input: ListManagedNotificationConfigurationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListManagedNotificationConfigurationsCommandOutput, NonNullable<ListManagedNotificationConfigurationsCommandOutput["managedNotificationConfigurations"]>[number]> = createPaginator<
  NotificationsPaginationConfiguration,
  ListManagedNotificationConfigurationsCommandInput,
  ListManagedNotificationConfigurationsCommandOutput,
  NonNullable<ListManagedNotificationConfigurationsCommandOutput["managedNotificationConfigurations"]>[number]
>(NotificationsClient, ListManagedNotificationConfigurationsCommand, "nextToken", "nextToken", "maxResults", "managedNotificationConfigurations");
