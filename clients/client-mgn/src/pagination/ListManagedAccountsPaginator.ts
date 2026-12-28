// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListManagedAccountsCommand,
  ListManagedAccountsCommandInput,
  ListManagedAccountsCommandOutput,
} from "../commands/ListManagedAccountsCommand";
import { MgnClient } from "../MgnClient";
import type { MgnPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListManagedAccounts: (
  config: MgnPaginationConfiguration,
  input: ListManagedAccountsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListManagedAccountsCommandOutput, NonNullable<ListManagedAccountsCommandOutput["items"]>[number]> = createPaginator<
  MgnPaginationConfiguration,
  ListManagedAccountsCommandInput,
  ListManagedAccountsCommandOutput,
  NonNullable<ListManagedAccountsCommandOutput["items"]>[number]
>(MgnClient, ListManagedAccountsCommand, "nextToken", "nextToken", "maxResults", "items");
