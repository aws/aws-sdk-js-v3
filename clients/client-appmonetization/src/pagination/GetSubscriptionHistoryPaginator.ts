// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AppMonetizationClient } from "../AppMonetizationClient";
import {
  GetSubscriptionHistoryCommand,
  GetSubscriptionHistoryCommandInput,
  GetSubscriptionHistoryCommandOutput,
} from "../commands/GetSubscriptionHistoryCommand";
import type { AppMonetizationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetSubscriptionHistory: (
  config: AppMonetizationPaginationConfiguration,
  input: GetSubscriptionHistoryCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetSubscriptionHistoryCommandOutput, NonNullable<GetSubscriptionHistoryCommandOutput["items"]>[number]> = createPaginator<
  AppMonetizationPaginationConfiguration,
  GetSubscriptionHistoryCommandInput,
  GetSubscriptionHistoryCommandOutput,
  NonNullable<GetSubscriptionHistoryCommandOutput["items"]>[number]
>(AppMonetizationClient, GetSubscriptionHistoryCommand, "nextToken", "nextToken", "maxResults", "items");
