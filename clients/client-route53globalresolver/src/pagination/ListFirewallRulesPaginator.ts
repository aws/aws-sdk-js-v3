// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListFirewallRulesCommand,
  ListFirewallRulesCommandInput,
  ListFirewallRulesCommandOutput,
} from "../commands/ListFirewallRulesCommand";
import { Route53GlobalResolverClient } from "../Route53GlobalResolverClient";
import type { Route53GlobalResolverPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFirewallRules: (
  config: Route53GlobalResolverPaginationConfiguration,
  input: ListFirewallRulesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFirewallRulesCommandOutput, NonNullable<ListFirewallRulesCommandOutput["firewallRules"]>[number]> = createPaginator<
  Route53GlobalResolverPaginationConfiguration,
  ListFirewallRulesCommandInput,
  ListFirewallRulesCommandOutput,
  NonNullable<ListFirewallRulesCommandOutput["firewallRules"]>[number]
>(Route53GlobalResolverClient, ListFirewallRulesCommand, "nextToken", "nextToken", "maxResults", "firewallRules");
