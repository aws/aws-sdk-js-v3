// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListBillingAdjustmentRequestsCommand,
  ListBillingAdjustmentRequestsCommandInput,
  ListBillingAdjustmentRequestsCommandOutput,
} from "../commands/ListBillingAdjustmentRequestsCommand";
import { MarketplaceAgreementClient } from "../MarketplaceAgreementClient";
import type { MarketplaceAgreementPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBillingAdjustmentRequests: (
  config: MarketplaceAgreementPaginationConfiguration,
  input: ListBillingAdjustmentRequestsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBillingAdjustmentRequestsCommandOutput, NonNullable<ListBillingAdjustmentRequestsCommandOutput["items"]>[number]> = createPaginator<
  MarketplaceAgreementPaginationConfiguration,
  ListBillingAdjustmentRequestsCommandInput,
  ListBillingAdjustmentRequestsCommandOutput,
  NonNullable<ListBillingAdjustmentRequestsCommandOutput["items"]>[number]
>(MarketplaceAgreementClient, ListBillingAdjustmentRequestsCommand, "nextToken", "nextToken", "maxResults", "items");
