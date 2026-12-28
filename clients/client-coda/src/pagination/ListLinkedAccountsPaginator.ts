// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CODAClient } from "../CODAClient";
import {
  ListLinkedAccountsCommand,
  ListLinkedAccountsCommandInput,
  ListLinkedAccountsCommandOutput,
} from "../commands/ListLinkedAccountsCommand";
import type { CODAPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListLinkedAccounts: (
  config: CODAPaginationConfiguration,
  input: ListLinkedAccountsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListLinkedAccountsCommandOutput, NonNullable<ListLinkedAccountsCommandOutput["LinkedAccounts"]>[number]> = createPaginator<
  CODAPaginationConfiguration,
  ListLinkedAccountsCommandInput,
  ListLinkedAccountsCommandOutput,
  NonNullable<ListLinkedAccountsCommandOutput["LinkedAccounts"]>[number]
>(CODAClient, ListLinkedAccountsCommand, "NextToken", "NextToken", "MaxResults", "LinkedAccounts");
