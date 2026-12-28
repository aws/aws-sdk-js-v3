// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListUsersCommand, ListUsersCommandInput, ListUsersCommandOutput } from "../commands/ListUsersCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListUsers: (
  config: ConnectPaginationConfiguration,
  input: ListUsersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListUsersCommandOutput, NonNullable<ListUsersCommandOutput["UserSummaryList"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListUsersCommandInput,
  ListUsersCommandOutput,
  NonNullable<ListUsersCommandOutput["UserSummaryList"]>[number]
>(ConnectClient, ListUsersCommand, "NextToken", "NextToken", "MaxResults", "UserSummaryList");
