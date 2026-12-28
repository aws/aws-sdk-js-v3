// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AppSyncClient } from "../AppSyncClient";
import {
  ListResolversCommand,
  ListResolversCommandInput,
  ListResolversCommandOutput,
} from "../commands/ListResolversCommand";
import type { AppSyncPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListResolvers: (
  config: AppSyncPaginationConfiguration,
  input: ListResolversCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListResolversCommandOutput, NonNullable<ListResolversCommandOutput["resolvers"]>[number]> = createPaginator<
  AppSyncPaginationConfiguration,
  ListResolversCommandInput,
  ListResolversCommandOutput,
  NonNullable<ListResolversCommandOutput["resolvers"]>[number]
>(AppSyncClient, ListResolversCommand, "nextToken", "nextToken", "maxResults", "resolvers");
