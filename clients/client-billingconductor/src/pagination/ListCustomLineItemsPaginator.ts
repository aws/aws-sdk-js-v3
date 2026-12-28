// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BillingconductorClient } from "../BillingconductorClient";
import {
  ListCustomLineItemsCommand,
  ListCustomLineItemsCommandInput,
  ListCustomLineItemsCommandOutput,
} from "../commands/ListCustomLineItemsCommand";
import type { BillingconductorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCustomLineItems: (
  config: BillingconductorPaginationConfiguration,
  input: ListCustomLineItemsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCustomLineItemsCommandOutput, NonNullable<ListCustomLineItemsCommandOutput["CustomLineItems"]>[number]> = createPaginator<
  BillingconductorPaginationConfiguration,
  ListCustomLineItemsCommandInput,
  ListCustomLineItemsCommandOutput,
  NonNullable<ListCustomLineItemsCommandOutput["CustomLineItems"]>[number]
>(BillingconductorClient, ListCustomLineItemsCommand, "NextToken", "NextToken", "MaxResults", "CustomLineItems");
