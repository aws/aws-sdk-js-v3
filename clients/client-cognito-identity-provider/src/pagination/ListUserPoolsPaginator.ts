// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CognitoIdentityProviderClient } from "../CognitoIdentityProviderClient";
import {
  ListUserPoolsCommand,
  ListUserPoolsCommandInput,
  ListUserPoolsCommandOutput,
} from "../commands/ListUserPoolsCommand";
import type { CognitoIdentityProviderPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListUserPools: (
  config: CognitoIdentityProviderPaginationConfiguration,
  input: ListUserPoolsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListUserPoolsCommandOutput, NonNullable<ListUserPoolsCommandOutput["UserPools"]>[number]> = createPaginator<
  CognitoIdentityProviderPaginationConfiguration,
  ListUserPoolsCommandInput,
  ListUserPoolsCommandOutput,
  NonNullable<ListUserPoolsCommandOutput["UserPools"]>[number]
>(CognitoIdentityProviderClient, ListUserPoolsCommand, "NextToken", "NextToken", "MaxResults", "UserPools");
