// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPurchaseOptionsCommand,
  ListPurchaseOptionsCommandInput,
  ListPurchaseOptionsCommandOutput,
} from "../commands/ListPurchaseOptionsCommand";
import { MarketplaceDiscoveryClient } from "../MarketplaceDiscoveryClient";
import type { MarketplaceDiscoveryPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPurchaseOptions: (
  config: MarketplaceDiscoveryPaginationConfiguration,
  input: ListPurchaseOptionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPurchaseOptionsCommandOutput, NonNullable<ListPurchaseOptionsCommandOutput["purchaseOptions"]>[number]> = createPaginator<
  MarketplaceDiscoveryPaginationConfiguration,
  ListPurchaseOptionsCommandInput,
  ListPurchaseOptionsCommandOutput,
  NonNullable<ListPurchaseOptionsCommandOutput["purchaseOptions"]>[number]
>(MarketplaceDiscoveryClient, ListPurchaseOptionsCommand, "nextToken", "nextToken", "", "purchaseOptions");
