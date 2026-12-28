// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListFirewallRulesCommand,
  ListFirewallRulesCommandInput,
  ListFirewallRulesCommandOutput,
} from "../commands/ListFirewallRulesCommand";
import { Route53ResolverClient } from "../Route53ResolverClient";
import type { Route53ResolverPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFirewallRules: (
  config: Route53ResolverPaginationConfiguration,
  input: ListFirewallRulesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFirewallRulesCommandOutput, NonNullable<ListFirewallRulesCommandOutput["FirewallRules"]>[number]> = createPaginator<
  Route53ResolverPaginationConfiguration,
  ListFirewallRulesCommandInput,
  ListFirewallRulesCommandOutput,
  NonNullable<ListFirewallRulesCommandOutput["FirewallRules"]>[number]
>(Route53ResolverClient, ListFirewallRulesCommand, "NextToken", "NextToken", "MaxResults", "FirewallRules");
