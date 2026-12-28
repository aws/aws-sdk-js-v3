// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { APIPortalClient } from "../APIPortalClient";
import { ListPortalsCommand, ListPortalsCommandInput, ListPortalsCommandOutput } from "../commands/ListPortalsCommand";
import type { APIPortalPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPortals: (
  config: APIPortalPaginationConfiguration,
  input: ListPortalsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPortalsCommandOutput, NonNullable<ListPortalsCommandOutput["items"]>[number]> = createPaginator<
  APIPortalPaginationConfiguration,
  ListPortalsCommandInput,
  ListPortalsCommandOutput,
  NonNullable<ListPortalsCommandOutput["items"]>[number]
>(APIPortalClient, ListPortalsCommand, "nextToken", "nextToken", "maxResults", "items");
