// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListUsersCommand, ListUsersCommandInput, ListUsersCommandOutput } from "../commands/ListUsersCommand";
import { DirectoryServiceDataClient } from "../DirectoryServiceDataClient";
import type { DirectoryServiceDataPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListUsers: (
  config: DirectoryServiceDataPaginationConfiguration,
  input: ListUsersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListUsersCommandOutput, NonNullable<ListUsersCommandOutput["Users"]>[number]> = createPaginator<
  DirectoryServiceDataPaginationConfiguration,
  ListUsersCommandInput,
  ListUsersCommandOutput,
  NonNullable<ListUsersCommandOutput["Users"]>[number]
>(DirectoryServiceDataClient, ListUsersCommand, "NextToken", "NextToken", "MaxResults", "Users");
