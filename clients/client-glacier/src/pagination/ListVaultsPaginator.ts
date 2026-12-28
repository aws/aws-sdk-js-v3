// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListVaultsCommand, ListVaultsCommandInput, ListVaultsCommandOutput } from "../commands/ListVaultsCommand";
import { GlacierClient } from "../GlacierClient";
import type { GlacierPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListVaults: (
  config: GlacierPaginationConfiguration,
  input: ListVaultsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListVaultsCommandOutput, NonNullable<ListVaultsCommandOutput["VaultList"]>[number]> = createPaginator<
  GlacierPaginationConfiguration,
  ListVaultsCommandInput,
  ListVaultsCommandOutput,
  NonNullable<ListVaultsCommandOutput["VaultList"]>[number]
>(GlacierClient, ListVaultsCommand, "marker", "Marker", "limit", "VaultList");
