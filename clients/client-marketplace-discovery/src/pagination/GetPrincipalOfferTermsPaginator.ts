// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<GetPrincipalOfferTermsCommandOutput> = createPaginator<
  MarketplaceDiscoveryPaginationConfiguration,
  GetPrincipalOfferTermsCommandInput,
  GetPrincipalOfferTermsCommandOutput
>(MarketplaceDiscoveryClient, GetPrincipalOfferTermsCommand, "nextToken", "nextToken", "maxResults");
