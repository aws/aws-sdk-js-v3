// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListListingAttributesCommand,
  ListListingAttributesCommandInput,
  ListListingAttributesCommandOutput,
} from "../commands/ListListingAttributesCommand";
import { MarketplaceDiscoveryClient } from "../MarketplaceDiscoveryClient";
import type { MarketplaceDiscoveryPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListListingAttributes: (
  config: MarketplaceDiscoveryPaginationConfiguration,
  input: ListListingAttributesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListListingAttributesCommandOutput, NonNullable<ListListingAttributesCommandOutput["listingAttributes"]>[number]> = createPaginator<
  MarketplaceDiscoveryPaginationConfiguration,
  ListListingAttributesCommandInput,
  ListListingAttributesCommandOutput,
  NonNullable<ListListingAttributesCommandOutput["listingAttributes"]>[number]
>(MarketplaceDiscoveryClient, ListListingAttributesCommand, "nextToken", "nextToken", "maxResults", "listingAttributes");
