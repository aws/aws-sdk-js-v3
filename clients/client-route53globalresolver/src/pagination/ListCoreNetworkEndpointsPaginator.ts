// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCoreNetworkEndpointsCommand,
  ListCoreNetworkEndpointsCommandInput,
  ListCoreNetworkEndpointsCommandOutput,
} from "../commands/ListCoreNetworkEndpointsCommand";
import { Route53GlobalResolverClient } from "../Route53GlobalResolverClient";
import type { Route53GlobalResolverPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCoreNetworkEndpoints: (
  config: Route53GlobalResolverPaginationConfiguration,
  input: ListCoreNetworkEndpointsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCoreNetworkEndpointsCommandOutput, NonNullable<ListCoreNetworkEndpointsCommandOutput["coreNetworkEndpoints"]>[number]> = createPaginator<
  Route53GlobalResolverPaginationConfiguration,
  ListCoreNetworkEndpointsCommandInput,
  ListCoreNetworkEndpointsCommandOutput,
  NonNullable<ListCoreNetworkEndpointsCommandOutput["coreNetworkEndpoints"]>[number]
>(Route53GlobalResolverClient, ListCoreNetworkEndpointsCommand, "nextToken", "nextToken", "maxResults", "coreNetworkEndpoints");
