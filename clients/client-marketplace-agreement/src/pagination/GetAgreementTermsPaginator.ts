// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetAgreementTermsCommand,
  GetAgreementTermsCommandInput,
  GetAgreementTermsCommandOutput,
} from "../commands/GetAgreementTermsCommand";
import { MarketplaceAgreementClient } from "../MarketplaceAgreementClient";
import type { MarketplaceAgreementPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetAgreementTerms: (
  config: MarketplaceAgreementPaginationConfiguration,
  input: GetAgreementTermsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetAgreementTermsCommandOutput, NonNullable<GetAgreementTermsCommandOutput["acceptedTerms"]>[number]> = createPaginator<
  MarketplaceAgreementPaginationConfiguration,
  GetAgreementTermsCommandInput,
  GetAgreementTermsCommandOutput,
  NonNullable<GetAgreementTermsCommandOutput["acceptedTerms"]>[number]
>(MarketplaceAgreementClient, GetAgreementTermsCommand, "nextToken", "nextToken", "maxResults", "acceptedTerms");
