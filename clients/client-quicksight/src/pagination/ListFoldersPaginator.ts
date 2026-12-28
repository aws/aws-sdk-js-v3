// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListFoldersCommand, ListFoldersCommandInput, ListFoldersCommandOutput } from "../commands/ListFoldersCommand";
import { QuickSightClient } from "../QuickSightClient";
import type { QuickSightPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFolders: (
  config: QuickSightPaginationConfiguration,
  input: ListFoldersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFoldersCommandOutput, NonNullable<ListFoldersCommandOutput["FolderSummaryList"]>[number]> = createPaginator<
  QuickSightPaginationConfiguration,
  ListFoldersCommandInput,
  ListFoldersCommandOutput,
  NonNullable<ListFoldersCommandOutput["FolderSummaryList"]>[number]
>(QuickSightClient, ListFoldersCommand, "NextToken", "NextToken", "MaxResults", "FolderSummaryList");
