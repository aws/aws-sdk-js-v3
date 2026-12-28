// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetOfferTermsCommand,
  GetOfferTermsCommandInput,
  GetOfferTermsCommandOutput,
} from "../commands/GetOfferTermsCommand";
import { MarketplaceDiscoveryClient } from "../MarketplaceDiscoveryClient";
import type { MarketplaceDiscoveryPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetOfferTerms: (
  config: MarketplaceDiscoveryPaginationConfiguration,
  input: GetOfferTermsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetOfferTermsCommandOutput, NonNullable<GetOfferTermsCommandOutput["offerTerms"]>[number]> = createPaginator<
  MarketplaceDiscoveryPaginationConfiguration,
  GetOfferTermsCommandInput,
  GetOfferTermsCommandOutput,
  NonNullable<GetOfferTermsCommandOutput["offerTerms"]>[number]
>(MarketplaceDiscoveryClient, GetOfferTermsCommand, "nextToken", "nextToken", "maxResults", "offerTerms");
