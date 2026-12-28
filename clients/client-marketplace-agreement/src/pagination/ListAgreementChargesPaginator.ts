// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAgreementChargesCommand,
  ListAgreementChargesCommandInput,
  ListAgreementChargesCommandOutput,
} from "../commands/ListAgreementChargesCommand";
import { MarketplaceAgreementClient } from "../MarketplaceAgreementClient";
import type { MarketplaceAgreementPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAgreementCharges: (
  config: MarketplaceAgreementPaginationConfiguration,
  input: ListAgreementChargesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAgreementChargesCommandOutput, NonNullable<ListAgreementChargesCommandOutput["items"]>[number]> = createPaginator<
  MarketplaceAgreementPaginationConfiguration,
  ListAgreementChargesCommandInput,
  ListAgreementChargesCommandOutput,
  NonNullable<ListAgreementChargesCommandOutput["items"]>[number]
>(MarketplaceAgreementClient, ListAgreementChargesCommand, "nextToken", "nextToken", "maxResults", "items");
