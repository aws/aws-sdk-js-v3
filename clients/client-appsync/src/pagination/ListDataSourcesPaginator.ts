// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AppSyncClient } from "../AppSyncClient";
import {
  ListDataSourcesCommand,
  ListDataSourcesCommandInput,
  ListDataSourcesCommandOutput,
} from "../commands/ListDataSourcesCommand";
import type { AppSyncPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDataSources: (
  config: AppSyncPaginationConfiguration,
  input: ListDataSourcesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDataSourcesCommandOutput, NonNullable<ListDataSourcesCommandOutput["dataSources"]>[number]> = createPaginator<
  AppSyncPaginationConfiguration,
  ListDataSourcesCommandInput,
  ListDataSourcesCommandOutput,
  NonNullable<ListDataSourcesCommandOutput["dataSources"]>[number]
>(AppSyncClient, ListDataSourcesCommand, "nextToken", "nextToken", "maxResults", "dataSources");
