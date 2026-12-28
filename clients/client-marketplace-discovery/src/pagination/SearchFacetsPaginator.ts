// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchFacetsCommand,
  SearchFacetsCommandInput,
  SearchFacetsCommandOutput,
} from "../commands/SearchFacetsCommand";
import { MarketplaceDiscoveryClient } from "../MarketplaceDiscoveryClient";
import type { SearchFacetType } from "../models/enums";
import type { MarketplaceDiscoveryPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchFacets: (
  config: MarketplaceDiscoveryPaginationConfiguration,
  input: SearchFacetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchFacetsCommandOutput, [SearchFacetType, Exclude<NonNullable<SearchFacetsCommandOutput["listingFacets"]>[SearchFacetType], undefined>]> = createPaginator<
  MarketplaceDiscoveryPaginationConfiguration,
  SearchFacetsCommandInput,
  SearchFacetsCommandOutput,
  [SearchFacetType, Exclude<NonNullable<SearchFacetsCommandOutput["listingFacets"]>[SearchFacetType], undefined>]
>(MarketplaceDiscoveryClient, SearchFacetsCommand, "nextToken", "nextToken", "", "listingFacets");
