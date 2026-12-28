// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAccountsInAccountPoolCommand,
  ListAccountsInAccountPoolCommandInput,
  ListAccountsInAccountPoolCommandOutput,
} from "../commands/ListAccountsInAccountPoolCommand";
import { DataZoneClient } from "../DataZoneClient";
import type { DataZonePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAccountsInAccountPool: (
  config: DataZonePaginationConfiguration,
  input: ListAccountsInAccountPoolCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAccountsInAccountPoolCommandOutput, NonNullable<ListAccountsInAccountPoolCommandOutput["items"]>[number]> = createPaginator<
  DataZonePaginationConfiguration,
  ListAccountsInAccountPoolCommandInput,
  ListAccountsInAccountPoolCommandOutput,
  NonNullable<ListAccountsInAccountPoolCommandOutput["items"]>[number]
>(DataZoneClient, ListAccountsInAccountPoolCommand, "nextToken", "nextToken", "maxResults", "items");
