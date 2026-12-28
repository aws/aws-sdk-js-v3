// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAgreementPaymentRequestsCommand,
  ListAgreementPaymentRequestsCommandInput,
  ListAgreementPaymentRequestsCommandOutput,
} from "../commands/ListAgreementPaymentRequestsCommand";
import { MarketplaceAgreementClient } from "../MarketplaceAgreementClient";
import type { MarketplaceAgreementPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAgreementPaymentRequests: (
  config: MarketplaceAgreementPaginationConfiguration,
  input: ListAgreementPaymentRequestsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAgreementPaymentRequestsCommandOutput, NonNullable<ListAgreementPaymentRequestsCommandOutput["items"]>[number]> = createPaginator<
  MarketplaceAgreementPaginationConfiguration,
  ListAgreementPaymentRequestsCommandInput,
  ListAgreementPaymentRequestsCommandOutput,
  NonNullable<ListAgreementPaymentRequestsCommandOutput["items"]>[number]
>(MarketplaceAgreementClient, ListAgreementPaymentRequestsCommand, "nextToken", "nextToken", "maxResults", "items");
