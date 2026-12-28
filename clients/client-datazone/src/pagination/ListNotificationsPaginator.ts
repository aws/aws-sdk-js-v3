// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListNotificationsCommand,
  ListNotificationsCommandInput,
  ListNotificationsCommandOutput,
} from "../commands/ListNotificationsCommand";
import { DataZoneClient } from "../DataZoneClient";
import type { DataZonePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListNotifications: (
  config: DataZonePaginationConfiguration,
  input: ListNotificationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListNotificationsCommandOutput, NonNullable<ListNotificationsCommandOutput["notifications"]>[number]> = createPaginator<
  DataZonePaginationConfiguration,
  ListNotificationsCommandInput,
  ListNotificationsCommandOutput,
  NonNullable<ListNotificationsCommandOutput["notifications"]>[number]
>(DataZoneClient, ListNotificationsCommand, "nextToken", "nextToken", "maxResults", "notifications");
