// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListMeteredProductsCommand,
  ListMeteredProductsCommandInput,
  ListMeteredProductsCommandOutput,
} from "../commands/ListMeteredProductsCommand";
import { DeadlineClient } from "../DeadlineClient";
import type { DeadlinePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMeteredProducts: (
  config: DeadlinePaginationConfiguration,
  input: ListMeteredProductsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMeteredProductsCommandOutput, NonNullable<ListMeteredProductsCommandOutput["meteredProducts"]>[number]> = createPaginator<
  DeadlinePaginationConfiguration,
  ListMeteredProductsCommandInput,
  ListMeteredProductsCommandOutput,
  NonNullable<ListMeteredProductsCommandOutput["meteredProducts"]>[number]
>(DeadlineClient, ListMeteredProductsCommand, "nextToken", "nextToken", "maxResults", "meteredProducts");
