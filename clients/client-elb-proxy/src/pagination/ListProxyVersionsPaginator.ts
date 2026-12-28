// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListProxyVersionsCommand,
  ListProxyVersionsCommandInput,
  ListProxyVersionsCommandOutput,
} from "../commands/ListProxyVersionsCommand";
import { ELBProxyClient } from "../ELBProxyClient";
import type { ELBProxyPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListProxyVersions: (
  config: ELBProxyPaginationConfiguration,
  input: ListProxyVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListProxyVersionsCommandOutput, NonNullable<ListProxyVersionsCommandOutput["items"]>[number]> = createPaginator<
  ELBProxyPaginationConfiguration,
  ListProxyVersionsCommandInput,
  ListProxyVersionsCommandOutput,
  NonNullable<ListProxyVersionsCommandOutput["items"]>[number]
>(ELBProxyClient, ListProxyVersionsCommand, "nextToken", "nextToken", "maxResults", "items");
