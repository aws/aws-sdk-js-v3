// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AppSyncClient } from "../AppSyncClient";
import {
  ListChannelNamespacesCommand,
  ListChannelNamespacesCommandInput,
  ListChannelNamespacesCommandOutput,
} from "../commands/ListChannelNamespacesCommand";
import type { AppSyncPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListChannelNamespaces: (
  config: AppSyncPaginationConfiguration,
  input: ListChannelNamespacesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListChannelNamespacesCommandOutput, NonNullable<ListChannelNamespacesCommandOutput["channelNamespaces"]>[number]> = createPaginator<
  AppSyncPaginationConfiguration,
  ListChannelNamespacesCommandInput,
  ListChannelNamespacesCommandOutput,
  NonNullable<ListChannelNamespacesCommandOutput["channelNamespaces"]>[number]
>(AppSyncClient, ListChannelNamespacesCommand, "nextToken", "nextToken", "maxResults", "channelNamespaces");
