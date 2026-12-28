// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListLibraryItemsCommand,
  ListLibraryItemsCommandInput,
  ListLibraryItemsCommandOutput,
} from "../commands/ListLibraryItemsCommand";
import { QAppsClient } from "../QAppsClient";
import type { QAppsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListLibraryItems: (
  config: QAppsPaginationConfiguration,
  input: ListLibraryItemsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListLibraryItemsCommandOutput, NonNullable<ListLibraryItemsCommandOutput["libraryItems"]>[number]> = createPaginator<
  QAppsPaginationConfiguration,
  ListLibraryItemsCommandInput,
  ListLibraryItemsCommandOutput,
  NonNullable<ListLibraryItemsCommandOutput["libraryItems"]>[number]
>(QAppsClient, ListLibraryItemsCommand, "nextToken", "nextToken", "limit", "libraryItems");
