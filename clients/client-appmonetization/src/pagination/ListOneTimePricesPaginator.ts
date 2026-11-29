// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListOneTimePricesCommandOutput> = createPaginator<
  AppMonetizationPaginationConfiguration,
  ListOneTimePricesCommandInput,
  ListOneTimePricesCommandOutput
>(AppMonetizationClient, ListOneTimePricesCommand, "nextToken", "nextToken", "maxResults");
