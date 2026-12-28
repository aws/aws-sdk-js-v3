// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListManagedNotificationChannelAssociationsCommand,
  ListManagedNotificationChannelAssociationsCommandInput,
  ListManagedNotificationChannelAssociationsCommandOutput,
} from "../commands/ListManagedNotificationChannelAssociationsCommand";
import { NotificationsClient } from "../NotificationsClient";
import type { NotificationsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListManagedNotificationChannelAssociations: (
  config: NotificationsPaginationConfiguration,
  input: ListManagedNotificationChannelAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListManagedNotificationChannelAssociationsCommandOutput, NonNullable<ListManagedNotificationChannelAssociationsCommandOutput["channelAssociations"]>[number]> = createPaginator<
  NotificationsPaginationConfiguration,
  ListManagedNotificationChannelAssociationsCommandInput,
  ListManagedNotificationChannelAssociationsCommandOutput,
  NonNullable<ListManagedNotificationChannelAssociationsCommandOutput["channelAssociations"]>[number]
>(NotificationsClient, ListManagedNotificationChannelAssociationsCommand, "nextToken", "nextToken", "maxResults", "channelAssociations");
