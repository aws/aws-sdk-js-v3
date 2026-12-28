// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListFulfillmentOptionsCommand,
  ListFulfillmentOptionsCommandInput,
  ListFulfillmentOptionsCommandOutput,
} from "../commands/ListFulfillmentOptionsCommand";
import { MarketplaceDiscoveryClient } from "../MarketplaceDiscoveryClient";
import type { MarketplaceDiscoveryPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFulfillmentOptions: (
  config: MarketplaceDiscoveryPaginationConfiguration,
  input: ListFulfillmentOptionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFulfillmentOptionsCommandOutput, NonNullable<ListFulfillmentOptionsCommandOutput["fulfillmentOptions"]>[number]> = createPaginator<
  MarketplaceDiscoveryPaginationConfiguration,
  ListFulfillmentOptionsCommandInput,
  ListFulfillmentOptionsCommandOutput,
  NonNullable<ListFulfillmentOptionsCommandOutput["fulfillmentOptions"]>[number]
>(MarketplaceDiscoveryClient, ListFulfillmentOptionsCommand, "nextToken", "nextToken", "maxResults", "fulfillmentOptions");
