// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetAgreementEntitlementsCommand,
  GetAgreementEntitlementsCommandInput,
  GetAgreementEntitlementsCommandOutput,
} from "../commands/GetAgreementEntitlementsCommand";
import { MarketplaceAgreementClient } from "../MarketplaceAgreementClient";
import type { MarketplaceAgreementPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetAgreementEntitlements: (
  config: MarketplaceAgreementPaginationConfiguration,
  input: GetAgreementEntitlementsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetAgreementEntitlementsCommandOutput, NonNullable<GetAgreementEntitlementsCommandOutput["agreementEntitlements"]>[number]> = createPaginator<
  MarketplaceAgreementPaginationConfiguration,
  GetAgreementEntitlementsCommandInput,
  GetAgreementEntitlementsCommandOutput,
  NonNullable<GetAgreementEntitlementsCommandOutput["agreementEntitlements"]>[number]
>(MarketplaceAgreementClient, GetAgreementEntitlementsCommand, "nextToken", "nextToken", "maxResults", "agreementEntitlements");
