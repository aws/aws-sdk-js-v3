// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPriceListsCommand,
  ListPriceListsCommandInput,
  ListPriceListsCommandOutput,
} from "../commands/ListPriceListsCommand";
import { PricingClient } from "../PricingClient";
import type { PricingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPriceLists: (
  config: PricingPaginationConfiguration,
  input: ListPriceListsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPriceListsCommandOutput, NonNullable<ListPriceListsCommandOutput["PriceLists"]>[number]> = createPaginator<
  PricingPaginationConfiguration,
  ListPriceListsCommandInput,
  ListPriceListsCommandOutput,
  NonNullable<ListPriceListsCommandOutput["PriceLists"]>[number]
>(PricingClient, ListPriceListsCommand, "NextToken", "NextToken", "MaxResults", "PriceLists");
