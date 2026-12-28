// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { GetProductsCommand, GetProductsCommandInput, GetProductsCommandOutput } from "../commands/GetProductsCommand";
import { PricingClient } from "../PricingClient";
import type { PricingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetProducts: (
  config: PricingPaginationConfiguration,
  input: GetProductsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetProductsCommandOutput, NonNullable<GetProductsCommandOutput["PriceList"]>[number]> = createPaginator<
  PricingPaginationConfiguration,
  GetProductsCommandInput,
  GetProductsCommandOutput,
  NonNullable<GetProductsCommandOutput["PriceList"]>[number]
>(PricingClient, GetProductsCommand, "NextToken", "NextToken", "MaxResults", "PriceList");
