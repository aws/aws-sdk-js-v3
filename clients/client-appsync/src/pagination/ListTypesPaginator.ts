// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AppSyncClient } from "../AppSyncClient";
import { ListTypesCommand, ListTypesCommandInput, ListTypesCommandOutput } from "../commands/ListTypesCommand";
import type { AppSyncPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTypes: (
  config: AppSyncPaginationConfiguration,
  input: ListTypesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTypesCommandOutput, NonNullable<ListTypesCommandOutput["types"]>[number]> = createPaginator<
  AppSyncPaginationConfiguration,
  ListTypesCommandInput,
  ListTypesCommandOutput,
  NonNullable<ListTypesCommandOutput["types"]>[number]
>(AppSyncClient, ListTypesCommand, "nextToken", "nextToken", "maxResults", "types");
