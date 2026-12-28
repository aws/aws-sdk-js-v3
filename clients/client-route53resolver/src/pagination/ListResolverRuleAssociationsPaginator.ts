// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListResolverRuleAssociationsCommand,
  ListResolverRuleAssociationsCommandInput,
  ListResolverRuleAssociationsCommandOutput,
} from "../commands/ListResolverRuleAssociationsCommand";
import { Route53ResolverClient } from "../Route53ResolverClient";
import type { Route53ResolverPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListResolverRuleAssociations: (
  config: Route53ResolverPaginationConfiguration,
  input: ListResolverRuleAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListResolverRuleAssociationsCommandOutput, NonNullable<ListResolverRuleAssociationsCommandOutput["ResolverRuleAssociations"]>[number]> = createPaginator<
  Route53ResolverPaginationConfiguration,
  ListResolverRuleAssociationsCommandInput,
  ListResolverRuleAssociationsCommandOutput,
  NonNullable<ListResolverRuleAssociationsCommandOutput["ResolverRuleAssociations"]>[number]
>(Route53ResolverClient, ListResolverRuleAssociationsCommand, "NextToken", "NextToken", "MaxResults", "ResolverRuleAssociations");
