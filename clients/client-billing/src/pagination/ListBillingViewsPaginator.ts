// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BillingClient } from "../BillingClient";
import {
  ListBillingViewsCommand,
  ListBillingViewsCommandInput,
  ListBillingViewsCommandOutput,
} from "../commands/ListBillingViewsCommand";
import type { BillingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBillingViews: (
  config: BillingPaginationConfiguration,
  input: ListBillingViewsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBillingViewsCommandOutput, NonNullable<ListBillingViewsCommandOutput["billingViews"]>[number]> = createPaginator<
  BillingPaginationConfiguration,
  ListBillingViewsCommandInput,
  ListBillingViewsCommandOutput,
  NonNullable<ListBillingViewsCommandOutput["billingViews"]>[number]
>(BillingClient, ListBillingViewsCommand, "nextToken", "nextToken", "maxResults", "billingViews");
