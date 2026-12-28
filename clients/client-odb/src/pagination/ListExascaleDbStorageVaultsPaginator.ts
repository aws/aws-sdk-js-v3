// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListExascaleDbStorageVaultsCommand,
  ListExascaleDbStorageVaultsCommandInput,
  ListExascaleDbStorageVaultsCommandOutput,
} from "../commands/ListExascaleDbStorageVaultsCommand";
import { OdbClient } from "../OdbClient";
import type { OdbPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListExascaleDbStorageVaults: (
  config: OdbPaginationConfiguration,
  input: ListExascaleDbStorageVaultsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListExascaleDbStorageVaultsCommandOutput, NonNullable<ListExascaleDbStorageVaultsCommandOutput["exascaleDbStorageVaults"]>[number]> = createPaginator<
  OdbPaginationConfiguration,
  ListExascaleDbStorageVaultsCommandInput,
  ListExascaleDbStorageVaultsCommandOutput,
  NonNullable<ListExascaleDbStorageVaultsCommandOutput["exascaleDbStorageVaults"]>[number]
>(OdbClient, ListExascaleDbStorageVaultsCommand, "nextToken", "nextToken", "maxResults", "exascaleDbStorageVaults");
