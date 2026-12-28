// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListResolverConfigsCommand,
  ListResolverConfigsCommandInput,
  ListResolverConfigsCommandOutput,
} from "../commands/ListResolverConfigsCommand";
import { Route53ResolverClient } from "../Route53ResolverClient";
import type { Route53ResolverPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListResolverConfigs: (
  config: Route53ResolverPaginationConfiguration,
  input: ListResolverConfigsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListResolverConfigsCommandOutput, NonNullable<ListResolverConfigsCommandOutput["ResolverConfigs"]>[number]> = createPaginator<
  Route53ResolverPaginationConfiguration,
  ListResolverConfigsCommandInput,
  ListResolverConfigsCommandOutput,
  NonNullable<ListResolverConfigsCommandOutput["ResolverConfigs"]>[number]
>(Route53ResolverClient, ListResolverConfigsCommand, "NextToken", "NextToken", "MaxResults", "ResolverConfigs");
