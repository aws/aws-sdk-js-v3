// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CodeCatalystClient } from "../CodeCatalystClient";
import {
  ListAccessTokensCommand,
  ListAccessTokensCommandInput,
  ListAccessTokensCommandOutput,
} from "../commands/ListAccessTokensCommand";
import type { CodeCatalystPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAccessTokens: (
  config: CodeCatalystPaginationConfiguration,
  input: ListAccessTokensCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAccessTokensCommandOutput, NonNullable<ListAccessTokensCommandOutput["items"]>[number]> = createPaginator<
  CodeCatalystPaginationConfiguration,
  ListAccessTokensCommandInput,
  ListAccessTokensCommandOutput,
  NonNullable<ListAccessTokensCommandOutput["items"]>[number]
>(CodeCatalystClient, ListAccessTokensCommand, "nextToken", "nextToken", "maxResults", "items");
