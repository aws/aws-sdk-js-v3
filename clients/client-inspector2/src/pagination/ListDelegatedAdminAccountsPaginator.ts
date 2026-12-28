// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDelegatedAdminAccountsCommand,
  ListDelegatedAdminAccountsCommandInput,
  ListDelegatedAdminAccountsCommandOutput,
} from "../commands/ListDelegatedAdminAccountsCommand";
import { Inspector2Client } from "../Inspector2Client";
import type { Inspector2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDelegatedAdminAccounts: (
  config: Inspector2PaginationConfiguration,
  input: ListDelegatedAdminAccountsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDelegatedAdminAccountsCommandOutput, NonNullable<ListDelegatedAdminAccountsCommandOutput["delegatedAdminAccounts"]>[number]> = createPaginator<
  Inspector2PaginationConfiguration,
  ListDelegatedAdminAccountsCommandInput,
  ListDelegatedAdminAccountsCommandOutput,
  NonNullable<ListDelegatedAdminAccountsCommandOutput["delegatedAdminAccounts"]>[number]
>(Inspector2Client, ListDelegatedAdminAccountsCommand, "nextToken", "nextToken", "maxResults", "delegatedAdminAccounts");
