// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListProxyUpdatesCommand,
  ListProxyUpdatesCommandInput,
  ListProxyUpdatesCommandOutput,
} from "../commands/ListProxyUpdatesCommand";
import { ELBProxyClient } from "../ELBProxyClient";
import type { ELBProxyPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListProxyUpdates: (
  config: ELBProxyPaginationConfiguration,
  input: ListProxyUpdatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListProxyUpdatesCommandOutput, NonNullable<ListProxyUpdatesCommandOutput["items"]>[number]> = createPaginator<
  ELBProxyPaginationConfiguration,
  ListProxyUpdatesCommandInput,
  ListProxyUpdatesCommandOutput,
  NonNullable<ListProxyUpdatesCommandOutput["items"]>[number]
>(ELBProxyClient, ListProxyUpdatesCommand, "nextToken", "nextToken", "maxResults", "items");
