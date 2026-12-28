// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDNSViewsCommand,
  ListDNSViewsCommandInput,
  ListDNSViewsCommandOutput,
} from "../commands/ListDNSViewsCommand";
import { Route53GlobalResolverClient } from "../Route53GlobalResolverClient";
import type { Route53GlobalResolverPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDNSViews: (
  config: Route53GlobalResolverPaginationConfiguration,
  input: ListDNSViewsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDNSViewsCommandOutput, NonNullable<ListDNSViewsCommandOutput["dnsViews"]>[number]> = createPaginator<
  Route53GlobalResolverPaginationConfiguration,
  ListDNSViewsCommandInput,
  ListDNSViewsCommandOutput,
  NonNullable<ListDNSViewsCommandOutput["dnsViews"]>[number]
>(Route53GlobalResolverClient, ListDNSViewsCommand, "nextToken", "nextToken", "maxResults", "dnsViews");
