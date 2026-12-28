// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAgreementInvoiceLineItemsCommand,
  ListAgreementInvoiceLineItemsCommandInput,
  ListAgreementInvoiceLineItemsCommandOutput,
} from "../commands/ListAgreementInvoiceLineItemsCommand";
import { MarketplaceAgreementClient } from "../MarketplaceAgreementClient";
import type { MarketplaceAgreementPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAgreementInvoiceLineItems: (
  config: MarketplaceAgreementPaginationConfiguration,
  input: ListAgreementInvoiceLineItemsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAgreementInvoiceLineItemsCommandOutput, NonNullable<ListAgreementInvoiceLineItemsCommandOutput["agreementInvoiceLineItemGroupSummaries"]>[number]> = createPaginator<
  MarketplaceAgreementPaginationConfiguration,
  ListAgreementInvoiceLineItemsCommandInput,
  ListAgreementInvoiceLineItemsCommandOutput,
  NonNullable<ListAgreementInvoiceLineItemsCommandOutput["agreementInvoiceLineItemGroupSummaries"]>[number]
>(MarketplaceAgreementClient, ListAgreementInvoiceLineItemsCommand, "nextToken", "nextToken", "maxResults", "agreementInvoiceLineItemGroupSummaries");
