// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListProxiesCommand, ListProxiesCommandInput, ListProxiesCommandOutput } from "../commands/ListProxiesCommand";
import { ELBProxyClient } from "../ELBProxyClient";
import type { ELBProxyPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListProxies: (
  config: ELBProxyPaginationConfiguration,
  input: ListProxiesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListProxiesCommandOutput, NonNullable<ListProxiesCommandOutput["items"]>[number]> = createPaginator<
  ELBProxyPaginationConfiguration,
  ListProxiesCommandInput,
  ListProxiesCommandOutput,
  NonNullable<ListProxiesCommandOutput["items"]>[number]
>(ELBProxyClient, ListProxiesCommand, "nextToken", "nextToken", "maxResults", "items");
