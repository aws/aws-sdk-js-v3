// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CognitoIdentityProviderClient } from "../CognitoIdentityProviderClient";
import { ListUsersCommand, ListUsersCommandInput, ListUsersCommandOutput } from "../commands/ListUsersCommand";
import type { CognitoIdentityProviderPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListUsers: (
  config: CognitoIdentityProviderPaginationConfiguration,
  input: ListUsersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListUsersCommandOutput, NonNullable<ListUsersCommandOutput["Users"]>[number]> = createPaginator<
  CognitoIdentityProviderPaginationConfiguration,
  ListUsersCommandInput,
  ListUsersCommandOutput,
  NonNullable<ListUsersCommandOutput["Users"]>[number]
>(CognitoIdentityProviderClient, ListUsersCommand, "PaginationToken", "PaginationToken", "Limit", "Users");
