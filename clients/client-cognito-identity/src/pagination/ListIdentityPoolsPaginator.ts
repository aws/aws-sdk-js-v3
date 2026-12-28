// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CognitoIdentityClient } from "../CognitoIdentityClient";
import {
  ListIdentityPoolsCommand,
  ListIdentityPoolsCommandInput,
  ListIdentityPoolsCommandOutput,
} from "../commands/ListIdentityPoolsCommand";
import type { CognitoIdentityPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListIdentityPools: (
  config: CognitoIdentityPaginationConfiguration,
  input: ListIdentityPoolsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListIdentityPoolsCommandOutput, NonNullable<ListIdentityPoolsCommandOutput["IdentityPools"]>[number]> = createPaginator<
  CognitoIdentityPaginationConfiguration,
  ListIdentityPoolsCommandInput,
  ListIdentityPoolsCommandOutput,
  NonNullable<ListIdentityPoolsCommandOutput["IdentityPools"]>[number]
>(CognitoIdentityClient, ListIdentityPoolsCommand, "NextToken", "NextToken", "MaxResults", "IdentityPools");
