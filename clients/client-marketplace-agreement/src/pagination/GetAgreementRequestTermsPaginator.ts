// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetAgreementRequestTermsCommand,
  GetAgreementRequestTermsCommandInput,
  GetAgreementRequestTermsCommandOutput,
} from "../commands/GetAgreementRequestTermsCommand";
import { MarketplaceAgreementClient } from "../MarketplaceAgreementClient";
import type { MarketplaceAgreementPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetAgreementRequestTerms: (
  config: MarketplaceAgreementPaginationConfiguration,
  input: GetAgreementRequestTermsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetAgreementRequestTermsCommandOutput, NonNullable<GetAgreementRequestTermsCommandOutput["terms"]>[number]> = createPaginator<
  MarketplaceAgreementPaginationConfiguration,
  GetAgreementRequestTermsCommandInput,
  GetAgreementRequestTermsCommandOutput,
  NonNullable<GetAgreementRequestTermsCommandOutput["terms"]>[number]
>(MarketplaceAgreementClient, GetAgreementRequestTermsCommand, "nextToken", "nextToken", "maxResults", "terms");
