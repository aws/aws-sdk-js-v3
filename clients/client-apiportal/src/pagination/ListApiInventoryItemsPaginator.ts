// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { APIPortalClient } from "../APIPortalClient";
import {
  ListApiInventoryItemsCommand,
  ListApiInventoryItemsCommandInput,
  ListApiInventoryItemsCommandOutput,
} from "../commands/ListApiInventoryItemsCommand";
import type { APIPortalPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListApiInventoryItems: (
  config: APIPortalPaginationConfiguration,
  input: ListApiInventoryItemsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListApiInventoryItemsCommandOutput, NonNullable<ListApiInventoryItemsCommandOutput["items"]>[number]> = createPaginator<
  APIPortalPaginationConfiguration,
  ListApiInventoryItemsCommandInput,
  ListApiInventoryItemsCommandOutput,
  NonNullable<ListApiInventoryItemsCommandOutput["items"]>[number]
>(APIPortalClient, ListApiInventoryItemsCommand, "nextToken", "nextToken", "maxResults", "items");
