// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAssetContractsCommand,
  ListAssetContractsCommandInput,
  ListAssetContractsCommandOutput,
} from "../commands/ListAssetContractsCommand";
import { ManagedBlockchainQueryClient } from "../ManagedBlockchainQueryClient";
import type { ManagedBlockchainQueryPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAssetContracts: (
  config: ManagedBlockchainQueryPaginationConfiguration,
  input: ListAssetContractsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAssetContractsCommandOutput, NonNullable<ListAssetContractsCommandOutput["contracts"]>[number]> = createPaginator<
  ManagedBlockchainQueryPaginationConfiguration,
  ListAssetContractsCommandInput,
  ListAssetContractsCommandOutput,
  NonNullable<ListAssetContractsCommandOutput["contracts"]>[number]
>(ManagedBlockchainQueryClient, ListAssetContractsCommand, "nextToken", "nextToken", "maxResults", "contracts");
