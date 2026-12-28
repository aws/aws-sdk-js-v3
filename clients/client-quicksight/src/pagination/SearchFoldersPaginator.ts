// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchFoldersCommand,
  SearchFoldersCommandInput,
  SearchFoldersCommandOutput,
} from "../commands/SearchFoldersCommand";
import { QuickSightClient } from "../QuickSightClient";
import type { QuickSightPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchFolders: (
  config: QuickSightPaginationConfiguration,
  input: SearchFoldersCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchFoldersCommandOutput, NonNullable<SearchFoldersCommandOutput["FolderSummaryList"]>[number]> = createPaginator<
  QuickSightPaginationConfiguration,
  SearchFoldersCommandInput,
  SearchFoldersCommandOutput,
  NonNullable<SearchFoldersCommandOutput["FolderSummaryList"]>[number]
>(QuickSightClient, SearchFoldersCommand, "NextToken", "NextToken", "MaxResults", "FolderSummaryList");
