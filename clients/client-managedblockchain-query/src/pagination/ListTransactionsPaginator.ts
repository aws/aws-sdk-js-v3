// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTransactionsCommand,
  ListTransactionsCommandInput,
  ListTransactionsCommandOutput,
} from "../commands/ListTransactionsCommand";
import { ManagedBlockchainQueryClient } from "../ManagedBlockchainQueryClient";
import type { ManagedBlockchainQueryPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTransactions: (
  config: ManagedBlockchainQueryPaginationConfiguration,
  input: ListTransactionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTransactionsCommandOutput, NonNullable<ListTransactionsCommandOutput["transactions"]>[number]> = createPaginator<
  ManagedBlockchainQueryPaginationConfiguration,
  ListTransactionsCommandInput,
  ListTransactionsCommandOutput,
  NonNullable<ListTransactionsCommandOutput["transactions"]>[number]
>(ManagedBlockchainQueryClient, ListTransactionsCommand, "nextToken", "nextToken", "maxResults", "transactions");
