// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AppSyncClient } from "../AppSyncClient";
import { ListApisCommand, ListApisCommandInput, ListApisCommandOutput } from "../commands/ListApisCommand";
import type { AppSyncPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListApis: (
  config: AppSyncPaginationConfiguration,
  input: ListApisCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListApisCommandOutput, NonNullable<ListApisCommandOutput["apis"]>[number]> = createPaginator<
  AppSyncPaginationConfiguration,
  ListApisCommandInput,
  ListApisCommandOutput,
  NonNullable<ListApisCommandOutput["apis"]>[number]
>(AppSyncClient, ListApisCommand, "nextToken", "nextToken", "maxResults", "apis");
