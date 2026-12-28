// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAccessTokensCommand,
  ListAccessTokensCommandInput,
  ListAccessTokensCommandOutput,
} from "../commands/ListAccessTokensCommand";
import { Route53GlobalResolverClient } from "../Route53GlobalResolverClient";
import type { Route53GlobalResolverPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAccessTokens: (
  config: Route53GlobalResolverPaginationConfiguration,
  input: ListAccessTokensCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAccessTokensCommandOutput, NonNullable<ListAccessTokensCommandOutput["accessTokens"]>[number]> = createPaginator<
  Route53GlobalResolverPaginationConfiguration,
  ListAccessTokensCommandInput,
  ListAccessTokensCommandOutput,
  NonNullable<ListAccessTokensCommandOutput["accessTokens"]>[number]
>(Route53GlobalResolverClient, ListAccessTokensCommand, "nextToken", "nextToken", "maxResults", "accessTokens");
