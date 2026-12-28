// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { APIPortalClient } from "../APIPortalClient";
import {
  ListProductApiPagesCommand,
  ListProductApiPagesCommandInput,
  ListProductApiPagesCommandOutput,
} from "../commands/ListProductApiPagesCommand";
import type { APIPortalPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListProductApiPages: (
  config: APIPortalPaginationConfiguration,
  input: ListProductApiPagesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListProductApiPagesCommandOutput, NonNullable<ListProductApiPagesCommandOutput["items"]>[number]> = createPaginator<
  APIPortalPaginationConfiguration,
  ListProductApiPagesCommandInput,
  ListProductApiPagesCommandOutput,
  NonNullable<ListProductApiPagesCommandOutput["items"]>[number]
>(APIPortalClient, ListProductApiPagesCommand, "nextToken", "nextToken", "maxResults", "items");
