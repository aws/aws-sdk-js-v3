// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListFoldersForResourceCommand,
  ListFoldersForResourceCommandInput,
  ListFoldersForResourceCommandOutput,
} from "../commands/ListFoldersForResourceCommand";
import { QuickSightClient } from "../QuickSightClient";
import type { QuickSightPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFoldersForResource: (
  config: QuickSightPaginationConfiguration,
  input: ListFoldersForResourceCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFoldersForResourceCommandOutput, NonNullable<ListFoldersForResourceCommandOutput["Folders"]>[number]> = createPaginator<
  QuickSightPaginationConfiguration,
  ListFoldersForResourceCommandInput,
  ListFoldersForResourceCommandOutput,
  NonNullable<ListFoldersForResourceCommandOutput["Folders"]>[number]
>(QuickSightClient, ListFoldersForResourceCommand, "NextToken", "NextToken", "MaxResults", "Folders");
