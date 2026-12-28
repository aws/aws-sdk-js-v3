// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BillingClient } from "../BillingClient";
import {
  ListSourceViewsForBillingViewCommand,
  ListSourceViewsForBillingViewCommandInput,
  ListSourceViewsForBillingViewCommandOutput,
} from "../commands/ListSourceViewsForBillingViewCommand";
import type { BillingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSourceViewsForBillingView: (
  config: BillingPaginationConfiguration,
  input: ListSourceViewsForBillingViewCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSourceViewsForBillingViewCommandOutput, NonNullable<ListSourceViewsForBillingViewCommandOutput["sourceViews"]>[number]> = createPaginator<
  BillingPaginationConfiguration,
  ListSourceViewsForBillingViewCommandInput,
  ListSourceViewsForBillingViewCommandOutput,
  NonNullable<ListSourceViewsForBillingViewCommandOutput["sourceViews"]>[number]
>(BillingClient, ListSourceViewsForBillingViewCommand, "nextToken", "nextToken", "maxResults", "sourceViews");
