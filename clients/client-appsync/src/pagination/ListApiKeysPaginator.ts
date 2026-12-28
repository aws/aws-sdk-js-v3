// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AppSyncClient } from "../AppSyncClient";
import { ListApiKeysCommand, ListApiKeysCommandInput, ListApiKeysCommandOutput } from "../commands/ListApiKeysCommand";
import type { AppSyncPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListApiKeys: (
  config: AppSyncPaginationConfiguration,
  input: ListApiKeysCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListApiKeysCommandOutput, NonNullable<ListApiKeysCommandOutput["apiKeys"]>[number]> = createPaginator<
  AppSyncPaginationConfiguration,
  ListApiKeysCommandInput,
  ListApiKeysCommandOutput,
  NonNullable<ListApiKeysCommandOutput["apiKeys"]>[number]
>(AppSyncClient, ListApiKeysCommand, "nextToken", "nextToken", "maxResults", "apiKeys");
