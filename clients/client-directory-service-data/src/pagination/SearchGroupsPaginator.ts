// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchGroupsCommand,
  SearchGroupsCommandInput,
  SearchGroupsCommandOutput,
} from "../commands/SearchGroupsCommand";
import { DirectoryServiceDataClient } from "../DirectoryServiceDataClient";
import type { DirectoryServiceDataPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchGroups: (
  config: DirectoryServiceDataPaginationConfiguration,
  input: SearchGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchGroupsCommandOutput, NonNullable<SearchGroupsCommandOutput["Groups"]>[number]> = createPaginator<
  DirectoryServiceDataPaginationConfiguration,
  SearchGroupsCommandInput,
  SearchGroupsCommandOutput,
  NonNullable<SearchGroupsCommandOutput["Groups"]>[number]
>(DirectoryServiceDataClient, SearchGroupsCommand, "NextToken", "NextToken", "MaxResults", "Groups");
