// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchListingsCommand,
  SearchListingsCommandInput,
  SearchListingsCommandOutput,
} from "../commands/SearchListingsCommand";
import { MarketplaceDiscoveryClient } from "../MarketplaceDiscoveryClient";
import type { MarketplaceDiscoveryPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchListings: (
  config: MarketplaceDiscoveryPaginationConfiguration,
  input: SearchListingsCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchListingsCommandOutput, NonNullable<SearchListingsCommandOutput["listingSummaries"]>[number]> = createPaginator<
  MarketplaceDiscoveryPaginationConfiguration,
  SearchListingsCommandInput,
  SearchListingsCommandOutput,
  NonNullable<SearchListingsCommandOutput["listingSummaries"]>[number]
>(MarketplaceDiscoveryClient, SearchListingsCommand, "nextToken", "nextToken", "maxResults", "listingSummaries");
