// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListFirewallRuleGroupAssociationsCommand,
  ListFirewallRuleGroupAssociationsCommandInput,
  ListFirewallRuleGroupAssociationsCommandOutput,
} from "../commands/ListFirewallRuleGroupAssociationsCommand";
import { Route53ResolverClient } from "../Route53ResolverClient";
import type { Route53ResolverPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFirewallRuleGroupAssociations: (
  config: Route53ResolverPaginationConfiguration,
  input: ListFirewallRuleGroupAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFirewallRuleGroupAssociationsCommandOutput, NonNullable<ListFirewallRuleGroupAssociationsCommandOutput["FirewallRuleGroupAssociations"]>[number]> = createPaginator<
  Route53ResolverPaginationConfiguration,
  ListFirewallRuleGroupAssociationsCommandInput,
  ListFirewallRuleGroupAssociationsCommandOutput,
  NonNullable<ListFirewallRuleGroupAssociationsCommandOutput["FirewallRuleGroupAssociations"]>[number]
>(Route53ResolverClient, ListFirewallRuleGroupAssociationsCommand, "NextToken", "NextToken", "MaxResults", "FirewallRuleGroupAssociations");
