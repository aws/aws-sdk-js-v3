// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTokenBalancesCommand,
  ListTokenBalancesCommandInput,
  ListTokenBalancesCommandOutput,
} from "../commands/ListTokenBalancesCommand";
import { ManagedBlockchainQueryClient } from "../ManagedBlockchainQueryClient";
import type { ManagedBlockchainQueryPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTokenBalances: (
  config: ManagedBlockchainQueryPaginationConfiguration,
  input: ListTokenBalancesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTokenBalancesCommandOutput, NonNullable<ListTokenBalancesCommandOutput["tokenBalances"]>[number]> = createPaginator<
  ManagedBlockchainQueryPaginationConfiguration,
  ListTokenBalancesCommandInput,
  ListTokenBalancesCommandOutput,
  NonNullable<ListTokenBalancesCommandOutput["tokenBalances"]>[number]
>(ManagedBlockchainQueryClient, ListTokenBalancesCommand, "nextToken", "nextToken", "maxResults", "tokenBalances");
