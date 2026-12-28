// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { SearchUsersCommand, SearchUsersCommandInput, SearchUsersCommandOutput } from "../commands/SearchUsersCommand";
import { DirectoryServiceDataClient } from "../DirectoryServiceDataClient";
import type { DirectoryServiceDataPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchUsers: (
  config: DirectoryServiceDataPaginationConfiguration,
  input: SearchUsersCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchUsersCommandOutput, NonNullable<SearchUsersCommandOutput["Users"]>[number]> = createPaginator<
  DirectoryServiceDataPaginationConfiguration,
  SearchUsersCommandInput,
  SearchUsersCommandOutput,
  NonNullable<SearchUsersCommandOutput["Users"]>[number]
>(DirectoryServiceDataClient, SearchUsersCommand, "NextToken", "NextToken", "MaxResults", "Users");
