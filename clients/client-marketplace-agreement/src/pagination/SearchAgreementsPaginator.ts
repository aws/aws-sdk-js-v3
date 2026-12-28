// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchAgreementsCommand,
  SearchAgreementsCommandInput,
  SearchAgreementsCommandOutput,
} from "../commands/SearchAgreementsCommand";
import { MarketplaceAgreementClient } from "../MarketplaceAgreementClient";
import type { MarketplaceAgreementPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchAgreements: (
  config: MarketplaceAgreementPaginationConfiguration,
  input: SearchAgreementsCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchAgreementsCommandOutput, NonNullable<SearchAgreementsCommandOutput["agreementViewSummaries"]>[number]> = createPaginator<
  MarketplaceAgreementPaginationConfiguration,
  SearchAgreementsCommandInput,
  SearchAgreementsCommandOutput,
  NonNullable<SearchAgreementsCommandOutput["agreementViewSummaries"]>[number]
>(MarketplaceAgreementClient, SearchAgreementsCommand, "nextToken", "nextToken", "maxResults", "agreementViewSummaries");
