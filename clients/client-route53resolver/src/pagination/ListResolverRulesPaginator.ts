// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListResolverRulesCommand,
  ListResolverRulesCommandInput,
  ListResolverRulesCommandOutput,
} from "../commands/ListResolverRulesCommand";
import { Route53ResolverClient } from "../Route53ResolverClient";
import type { Route53ResolverPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListResolverRules: (
  config: Route53ResolverPaginationConfiguration,
  input: ListResolverRulesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListResolverRulesCommandOutput, NonNullable<ListResolverRulesCommandOutput["ResolverRules"]>[number]> = createPaginator<
  Route53ResolverPaginationConfiguration,
  ListResolverRulesCommandInput,
  ListResolverRulesCommandOutput,
  NonNullable<ListResolverRulesCommandOutput["ResolverRules"]>[number]
>(Route53ResolverClient, ListResolverRulesCommand, "NextToken", "NextToken", "MaxResults", "ResolverRules");
