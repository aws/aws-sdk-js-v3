// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BillingClient } from "../BillingClient";
import {
  GetCreditAllocationHistoryCommand,
  GetCreditAllocationHistoryCommandInput,
  GetCreditAllocationHistoryCommandOutput,
} from "../commands/GetCreditAllocationHistoryCommand";
import type { BillingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetCreditAllocationHistory: (
  config: BillingPaginationConfiguration,
  input: GetCreditAllocationHistoryCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetCreditAllocationHistoryCommandOutput, NonNullable<GetCreditAllocationHistoryCommandOutput["creditAllocationHistoryList"]>[number]> = createPaginator<
  BillingPaginationConfiguration,
  GetCreditAllocationHistoryCommandInput,
  GetCreditAllocationHistoryCommandOutput,
  NonNullable<GetCreditAllocationHistoryCommandOutput["creditAllocationHistoryList"]>[number]
>(BillingClient, GetCreditAllocationHistoryCommand, "nextToken", "nextToken", "maxResults", "creditAllocationHistoryList");
