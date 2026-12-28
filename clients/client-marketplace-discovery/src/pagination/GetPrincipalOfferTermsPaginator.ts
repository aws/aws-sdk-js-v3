// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetPrincipalOfferTermsCommand,
  GetPrincipalOfferTermsCommandInput,
  GetPrincipalOfferTermsCommandOutput,
} from "../commands/GetPrincipalOfferTermsCommand";
import { MarketplaceDiscoveryClient } from "../MarketplaceDiscoveryClient";
import type { MarketplaceDiscoveryPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetPrincipalOfferTerms: (
  config: MarketplaceDiscoveryPaginationConfiguration,
  input: GetPrincipalOfferTermsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetPrincipalOfferTermsCommandOutput, NonNullable<GetPrincipalOfferTermsCommandOutput["terms"]>[number]> = createPaginator<
  MarketplaceDiscoveryPaginationConfiguration,
  GetPrincipalOfferTermsCommandInput,
  GetPrincipalOfferTermsCommandOutput,
  NonNullable<GetPrincipalOfferTermsCommandOutput["terms"]>[number]
>(MarketplaceDiscoveryClient, GetPrincipalOfferTermsCommand, "nextToken", "nextToken", "maxResults", "terms");
