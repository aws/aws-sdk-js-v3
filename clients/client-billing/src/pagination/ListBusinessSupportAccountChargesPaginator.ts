// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BillingClient } from "../BillingClient";
import {
  ListBusinessSupportAccountChargesCommand,
  ListBusinessSupportAccountChargesCommandInput,
  ListBusinessSupportAccountChargesCommandOutput,
} from "../commands/ListBusinessSupportAccountChargesCommand";
import type { BillingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBusinessSupportAccountCharges: (
  config: BillingPaginationConfiguration,
  input: ListBusinessSupportAccountChargesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBusinessSupportAccountChargesCommandOutput, NonNullable<ListBusinessSupportAccountChargesCommandOutput["accountCharges"]>[number]> = createPaginator<
  BillingPaginationConfiguration,
  ListBusinessSupportAccountChargesCommandInput,
  ListBusinessSupportAccountChargesCommandOutput,
  NonNullable<ListBusinessSupportAccountChargesCommandOutput["accountCharges"]>[number]
>(BillingClient, ListBusinessSupportAccountChargesCommand, "nextToken", "nextToken", "maxResults", "accountCharges");
