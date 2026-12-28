// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListResolverQueryLogConfigsCommand,
  ListResolverQueryLogConfigsCommandInput,
  ListResolverQueryLogConfigsCommandOutput,
} from "../commands/ListResolverQueryLogConfigsCommand";
import { Route53ResolverClient } from "../Route53ResolverClient";
import type { Route53ResolverPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListResolverQueryLogConfigs: (
  config: Route53ResolverPaginationConfiguration,
  input: ListResolverQueryLogConfigsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListResolverQueryLogConfigsCommandOutput, NonNullable<ListResolverQueryLogConfigsCommandOutput["ResolverQueryLogConfigs"]>[number]> = createPaginator<
  Route53ResolverPaginationConfiguration,
  ListResolverQueryLogConfigsCommandInput,
  ListResolverQueryLogConfigsCommandOutput,
  NonNullable<ListResolverQueryLogConfigsCommandOutput["ResolverQueryLogConfigs"]>[number]
>(Route53ResolverClient, ListResolverQueryLogConfigsCommand, "NextToken", "NextToken", "MaxResults", "ResolverQueryLogConfigs");
