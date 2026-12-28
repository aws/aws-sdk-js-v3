// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AppSyncClient } from "../AppSyncClient";
import {
  ListResolversByFunctionCommand,
  ListResolversByFunctionCommandInput,
  ListResolversByFunctionCommandOutput,
} from "../commands/ListResolversByFunctionCommand";
import type { AppSyncPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListResolversByFunction: (
  config: AppSyncPaginationConfiguration,
  input: ListResolversByFunctionCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListResolversByFunctionCommandOutput, NonNullable<ListResolversByFunctionCommandOutput["resolvers"]>[number]> = createPaginator<
  AppSyncPaginationConfiguration,
  ListResolversByFunctionCommandInput,
  ListResolversByFunctionCommandOutput,
  NonNullable<ListResolversByFunctionCommandOutput["resolvers"]>[number]
>(AppSyncClient, ListResolversByFunctionCommand, "nextToken", "nextToken", "maxResults", "resolvers");
