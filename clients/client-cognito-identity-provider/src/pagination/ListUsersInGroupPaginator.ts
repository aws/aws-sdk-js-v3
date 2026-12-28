// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CognitoIdentityProviderClient } from "../CognitoIdentityProviderClient";
import {
  ListUsersInGroupCommand,
  ListUsersInGroupCommandInput,
  ListUsersInGroupCommandOutput,
} from "../commands/ListUsersInGroupCommand";
import type { CognitoIdentityProviderPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListUsersInGroup: (
  config: CognitoIdentityProviderPaginationConfiguration,
  input: ListUsersInGroupCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListUsersInGroupCommandOutput, NonNullable<ListUsersInGroupCommandOutput["Users"]>[number]> = createPaginator<
  CognitoIdentityProviderPaginationConfiguration,
  ListUsersInGroupCommandInput,
  ListUsersInGroupCommandOutput,
  NonNullable<ListUsersInGroupCommandOutput["Users"]>[number]
>(CognitoIdentityProviderClient, ListUsersInGroupCommand, "NextToken", "NextToken", "Limit", "Users");
