// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListLinkedAccountsCommandOutput> = createPaginator<
  CODAPaginationConfiguration,
  ListLinkedAccountsCommandInput,
  ListLinkedAccountsCommandOutput
>(CODAClient, ListLinkedAccountsCommand, "NextToken", "NextToken", "MaxResults");
