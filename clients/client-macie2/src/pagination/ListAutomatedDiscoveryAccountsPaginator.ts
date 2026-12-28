// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAutomatedDiscoveryAccountsCommand,
  ListAutomatedDiscoveryAccountsCommandInput,
  ListAutomatedDiscoveryAccountsCommandOutput,
} from "../commands/ListAutomatedDiscoveryAccountsCommand";
import { Macie2Client } from "../Macie2Client";
import type { Macie2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAutomatedDiscoveryAccounts: (
  config: Macie2PaginationConfiguration,
  input: ListAutomatedDiscoveryAccountsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAutomatedDiscoveryAccountsCommandOutput, NonNullable<ListAutomatedDiscoveryAccountsCommandOutput["items"]>[number]> = createPaginator<
  Macie2PaginationConfiguration,
  ListAutomatedDiscoveryAccountsCommandInput,
  ListAutomatedDiscoveryAccountsCommandOutput,
  NonNullable<ListAutomatedDiscoveryAccountsCommandOutput["items"]>[number]
>(Macie2Client, ListAutomatedDiscoveryAccountsCommand, "nextToken", "nextToken", "maxResults", "items");
