// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListFirewallRuleGroupsCommand,
  ListFirewallRuleGroupsCommandInput,
  ListFirewallRuleGroupsCommandOutput,
} from "../commands/ListFirewallRuleGroupsCommand";
import { Route53ResolverClient } from "../Route53ResolverClient";
import type { Route53ResolverPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFirewallRuleGroups: (
  config: Route53ResolverPaginationConfiguration,
  input: ListFirewallRuleGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFirewallRuleGroupsCommandOutput, NonNullable<ListFirewallRuleGroupsCommandOutput["FirewallRuleGroups"]>[number]> = createPaginator<
  Route53ResolverPaginationConfiguration,
  ListFirewallRuleGroupsCommandInput,
  ListFirewallRuleGroupsCommandOutput,
  NonNullable<ListFirewallRuleGroupsCommandOutput["FirewallRuleGroups"]>[number]
>(Route53ResolverClient, ListFirewallRuleGroupsCommand, "NextToken", "NextToken", "MaxResults", "FirewallRuleGroups");
