// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDataLakeNamespacesCommand,
  ListDataLakeNamespacesCommandInput,
  ListDataLakeNamespacesCommandOutput,
} from "../commands/ListDataLakeNamespacesCommand";
import { SupplyChainClient } from "../SupplyChainClient";
import type { SupplyChainPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDataLakeNamespaces: (
  config: SupplyChainPaginationConfiguration,
  input: ListDataLakeNamespacesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDataLakeNamespacesCommandOutput, NonNullable<ListDataLakeNamespacesCommandOutput["namespaces"]>[number]> = createPaginator<
  SupplyChainPaginationConfiguration,
  ListDataLakeNamespacesCommandInput,
  ListDataLakeNamespacesCommandOutput,
  NonNullable<ListDataLakeNamespacesCommandOutput["namespaces"]>[number]
>(SupplyChainClient, ListDataLakeNamespacesCommand, "nextToken", "nextToken", "maxResults", "namespaces");
