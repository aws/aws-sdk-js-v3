// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AppMonetizationClient } from "../AppMonetizationClient";
import {
  ListOneTimePricesCommand,
  ListOneTimePricesCommandInput,
  ListOneTimePricesCommandOutput,
} from "../commands/ListOneTimePricesCommand";
import type { AppMonetizationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListOneTimePrices: (
  config: AppMonetizationPaginationConfiguration,
  input: ListOneTimePricesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListOneTimePricesCommandOutput, NonNullable<ListOneTimePricesCommandOutput["oneTimePrices"]>[number]> = createPaginator<
  AppMonetizationPaginationConfiguration,
  ListOneTimePricesCommandInput,
  ListOneTimePricesCommandOutput,
  NonNullable<ListOneTimePricesCommandOutput["oneTimePrices"]>[number]
>(AppMonetizationClient, ListOneTimePricesCommand, "nextToken", "nextToken", "maxResults", "oneTimePrices");
