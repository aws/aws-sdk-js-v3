// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BillingClient } from "../BillingClient";
import {
  ListBusinessSupportSubscriptionHistoryCommand,
  ListBusinessSupportSubscriptionHistoryCommandInput,
  ListBusinessSupportSubscriptionHistoryCommandOutput,
} from "../commands/ListBusinessSupportSubscriptionHistoryCommand";
import type { BillingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBusinessSupportSubscriptionHistory: (
  config: BillingPaginationConfiguration,
  input: ListBusinessSupportSubscriptionHistoryCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBusinessSupportSubscriptionHistoryCommandOutput, NonNullable<ListBusinessSupportSubscriptionHistoryCommandOutput["subscriptionContracts"]>[number]> = createPaginator<
  BillingPaginationConfiguration,
  ListBusinessSupportSubscriptionHistoryCommandInput,
  ListBusinessSupportSubscriptionHistoryCommandOutput,
  NonNullable<ListBusinessSupportSubscriptionHistoryCommandOutput["subscriptionContracts"]>[number]
>(BillingClient, ListBusinessSupportSubscriptionHistoryCommand, "nextToken", "nextToken", "maxResults", "subscriptionContracts");
