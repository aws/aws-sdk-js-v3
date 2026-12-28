// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSecurityGroupUsersCommand,
  ListSecurityGroupUsersCommandInput,
  ListSecurityGroupUsersCommandOutput,
} from "../commands/ListSecurityGroupUsersCommand";
import { WickrClient } from "../WickrClient";
import type { WickrPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSecurityGroupUsers: (
  config: WickrPaginationConfiguration,
  input: ListSecurityGroupUsersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSecurityGroupUsersCommandOutput, NonNullable<ListSecurityGroupUsersCommandOutput["users"]>[number]> = createPaginator<
  WickrPaginationConfiguration,
  ListSecurityGroupUsersCommandInput,
  ListSecurityGroupUsersCommandOutput,
  NonNullable<ListSecurityGroupUsersCommandOutput["users"]>[number]
>(WickrClient, ListSecurityGroupUsersCommand, "nextToken", "nextToken", "maxResults", "users");
