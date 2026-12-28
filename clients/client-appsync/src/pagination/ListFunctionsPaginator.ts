// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AppSyncClient } from "../AppSyncClient";
import {
  ListFunctionsCommand,
  ListFunctionsCommandInput,
  ListFunctionsCommandOutput,
} from "../commands/ListFunctionsCommand";
import type { AppSyncPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFunctions: (
  config: AppSyncPaginationConfiguration,
  input: ListFunctionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFunctionsCommandOutput, NonNullable<ListFunctionsCommandOutput["functions"]>[number]> = createPaginator<
  AppSyncPaginationConfiguration,
  ListFunctionsCommandInput,
  ListFunctionsCommandOutput,
  NonNullable<ListFunctionsCommandOutput["functions"]>[number]
>(AppSyncClient, ListFunctionsCommand, "nextToken", "nextToken", "maxResults", "functions");
