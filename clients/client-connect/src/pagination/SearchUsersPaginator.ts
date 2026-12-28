// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { SearchUsersCommand, SearchUsersCommandInput, SearchUsersCommandOutput } from "../commands/SearchUsersCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchUsers: (
  config: ConnectPaginationConfiguration,
  input: SearchUsersCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchUsersCommandOutput, NonNullable<SearchUsersCommandOutput["Users"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  SearchUsersCommandInput,
  SearchUsersCommandOutput,
  NonNullable<SearchUsersCommandOutput["Users"]>[number]
>(ConnectClient, SearchUsersCommand, "NextToken", "NextToken", "MaxResults", "Users");
