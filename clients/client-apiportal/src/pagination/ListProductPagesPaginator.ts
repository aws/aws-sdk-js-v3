// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { APIPortalClient } from "../APIPortalClient";
import {
  ListProductPagesCommand,
  ListProductPagesCommandInput,
  ListProductPagesCommandOutput,
} from "../commands/ListProductPagesCommand";
import type { APIPortalPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListProductPages: (
  config: APIPortalPaginationConfiguration,
  input: ListProductPagesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListProductPagesCommandOutput, NonNullable<ListProductPagesCommandOutput["items"]>[number]> = createPaginator<
  APIPortalPaginationConfiguration,
  ListProductPagesCommandInput,
  ListProductPagesCommandOutput,
  NonNullable<ListProductPagesCommandOutput["items"]>[number]
>(APIPortalClient, ListProductPagesCommand, "nextToken", "nextToken", "maxResults", "items");
