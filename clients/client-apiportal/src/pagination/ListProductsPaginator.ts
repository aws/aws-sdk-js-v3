// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { APIPortalClient } from "../APIPortalClient";
import {
  ListProductsCommand,
  ListProductsCommandInput,
  ListProductsCommandOutput,
} from "../commands/ListProductsCommand";
import type { APIPortalPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListProducts: (
  config: APIPortalPaginationConfiguration,
  input: ListProductsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListProductsCommandOutput, NonNullable<ListProductsCommandOutput["items"]>[number]> = createPaginator<
  APIPortalPaginationConfiguration,
  ListProductsCommandInput,
  ListProductsCommandOutput,
  NonNullable<ListProductsCommandOutput["items"]>[number]
>(APIPortalClient, ListProductsCommand, "nextToken", "nextToken", "maxResults", "items");
