// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListUsersCommand, ListUsersCommandInput, ListUsersCommandOutput } from "../commands/ListUsersCommand";
import { WickrClient } from "../WickrClient";
import type { WickrPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListUsers: (
  config: WickrPaginationConfiguration,
  input: ListUsersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListUsersCommandOutput, NonNullable<ListUsersCommandOutput["users"]>[number]> = createPaginator<
  WickrPaginationConfiguration,
  ListUsersCommandInput,
  ListUsersCommandOutput,
  NonNullable<ListUsersCommandOutput["users"]>[number]
>(WickrClient, ListUsersCommand, "nextToken", "nextToken", "maxResults", "users");
