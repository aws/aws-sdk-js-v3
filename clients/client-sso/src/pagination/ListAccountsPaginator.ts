// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAccountsCommand,
  ListAccountsCommandInput,
  ListAccountsCommandOutput,
} from "../commands/ListAccountsCommand";
import { SSOClient } from "../SSOClient";
import type { SSOPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAccounts: (
  config: SSOPaginationConfiguration,
  input: ListAccountsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAccountsCommandOutput, NonNullable<ListAccountsCommandOutput["accountList"]>[number]> = createPaginator<
  SSOPaginationConfiguration,
  ListAccountsCommandInput,
  ListAccountsCommandOutput,
  NonNullable<ListAccountsCommandOutput["accountList"]>[number]
>(SSOClient, ListAccountsCommand, "nextToken", "nextToken", "maxResults", "accountList");
