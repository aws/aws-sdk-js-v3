// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListResolverEndpointsCommand,
  ListResolverEndpointsCommandInput,
  ListResolverEndpointsCommandOutput,
} from "../commands/ListResolverEndpointsCommand";
import { Route53ResolverClient } from "../Route53ResolverClient";
import type { Route53ResolverPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListResolverEndpoints: (
  config: Route53ResolverPaginationConfiguration,
  input: ListResolverEndpointsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListResolverEndpointsCommandOutput, NonNullable<ListResolverEndpointsCommandOutput["ResolverEndpoints"]>[number]> = createPaginator<
  Route53ResolverPaginationConfiguration,
  ListResolverEndpointsCommandInput,
  ListResolverEndpointsCommandOutput,
  NonNullable<ListResolverEndpointsCommandOutput["ResolverEndpoints"]>[number]
>(Route53ResolverClient, ListResolverEndpointsCommand, "NextToken", "NextToken", "MaxResults", "ResolverEndpoints");
