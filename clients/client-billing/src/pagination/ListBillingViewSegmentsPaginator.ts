// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BillingClient } from "../BillingClient";
import {
  ListBillingViewSegmentsCommand,
  ListBillingViewSegmentsCommandInput,
  ListBillingViewSegmentsCommandOutput,
} from "../commands/ListBillingViewSegmentsCommand";
import type { BillingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBillingViewSegments: (
  config: BillingPaginationConfiguration,
  input: ListBillingViewSegmentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBillingViewSegmentsCommandOutput, NonNullable<ListBillingViewSegmentsCommandOutput["items"]>[number]> = createPaginator<
  BillingPaginationConfiguration,
  ListBillingViewSegmentsCommandInput,
  ListBillingViewSegmentsCommandOutput,
  NonNullable<ListBillingViewSegmentsCommandOutput["items"]>[number]
>(BillingClient, ListBillingViewSegmentsCommand, "nextToken", "nextToken", "maxResults", "items");
