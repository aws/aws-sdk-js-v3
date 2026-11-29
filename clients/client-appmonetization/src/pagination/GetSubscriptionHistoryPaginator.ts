// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<GetSubscriptionHistoryCommandOutput> = createPaginator<
  AppMonetizationPaginationConfiguration,
  GetSubscriptionHistoryCommandInput,
  GetSubscriptionHistoryCommandOutput
>(AppMonetizationClient, GetSubscriptionHistoryCommand, "nextToken", "nextToken", "maxResults");
