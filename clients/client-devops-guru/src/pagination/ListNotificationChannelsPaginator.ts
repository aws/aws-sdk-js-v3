// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListNotificationChannelsCommand,
  ListNotificationChannelsCommandInput,
  ListNotificationChannelsCommandOutput,
} from "../commands/ListNotificationChannelsCommand";
import { DevOpsGuruClient } from "../DevOpsGuruClient";
import type { DevOpsGuruPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListNotificationChannels: (
  config: DevOpsGuruPaginationConfiguration,
  input: ListNotificationChannelsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListNotificationChannelsCommandOutput, NonNullable<ListNotificationChannelsCommandOutput["Channels"]>[number]> = createPaginator<
  DevOpsGuruPaginationConfiguration,
  ListNotificationChannelsCommandInput,
  ListNotificationChannelsCommandOutput,
  NonNullable<ListNotificationChannelsCommandOutput["Channels"]>[number]
>(DevOpsGuruClient, ListNotificationChannelsCommand, "NextToken", "NextToken", "", "Channels");
