// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListUsersCommand, ListUsersCommandInput, ListUsersCommandOutput } from "../commands/ListUsersCommand";
import { QuickSightClient } from "../QuickSightClient";
import type { QuickSightPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListUsers: (
  config: QuickSightPaginationConfiguration,
  input: ListUsersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListUsersCommandOutput, NonNullable<ListUsersCommandOutput["UserList"]>[number]> = createPaginator<
  QuickSightPaginationConfiguration,
  ListUsersCommandInput,
  ListUsersCommandOutput,
  NonNullable<ListUsersCommandOutput["UserList"]>[number]
>(QuickSightClient, ListUsersCommand, "NextToken", "NextToken", "MaxResults", "UserList");
