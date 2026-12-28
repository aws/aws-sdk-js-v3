// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AppSyncClient } from "../AppSyncClient";
import {
  ListGraphqlApisCommand,
  ListGraphqlApisCommandInput,
  ListGraphqlApisCommandOutput,
} from "../commands/ListGraphqlApisCommand";
import type { AppSyncPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListGraphqlApis: (
  config: AppSyncPaginationConfiguration,
  input: ListGraphqlApisCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListGraphqlApisCommandOutput, NonNullable<ListGraphqlApisCommandOutput["graphqlApis"]>[number]> = createPaginator<
  AppSyncPaginationConfiguration,
  ListGraphqlApisCommandInput,
  ListGraphqlApisCommandOutput,
  NonNullable<ListGraphqlApisCommandOutput["graphqlApis"]>[number]
>(AppSyncClient, ListGraphqlApisCommand, "nextToken", "nextToken", "maxResults", "graphqlApis");
