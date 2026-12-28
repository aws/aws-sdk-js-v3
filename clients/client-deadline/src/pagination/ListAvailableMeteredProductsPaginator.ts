// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAvailableMeteredProductsCommand,
  ListAvailableMeteredProductsCommandInput,
  ListAvailableMeteredProductsCommandOutput,
} from "../commands/ListAvailableMeteredProductsCommand";
import { DeadlineClient } from "../DeadlineClient";
import type { DeadlinePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAvailableMeteredProducts: (
  config: DeadlinePaginationConfiguration,
  input: ListAvailableMeteredProductsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAvailableMeteredProductsCommandOutput, NonNullable<ListAvailableMeteredProductsCommandOutput["meteredProducts"]>[number]> = createPaginator<
  DeadlinePaginationConfiguration,
  ListAvailableMeteredProductsCommandInput,
  ListAvailableMeteredProductsCommandOutput,
  NonNullable<ListAvailableMeteredProductsCommandOutput["meteredProducts"]>[number]
>(DeadlineClient, ListAvailableMeteredProductsCommand, "nextToken", "nextToken", "maxResults", "meteredProducts");
