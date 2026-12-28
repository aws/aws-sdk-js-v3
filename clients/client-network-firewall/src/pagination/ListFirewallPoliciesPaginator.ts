// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListFirewallPoliciesCommand,
  ListFirewallPoliciesCommandInput,
  ListFirewallPoliciesCommandOutput,
} from "../commands/ListFirewallPoliciesCommand";
import { NetworkFirewallClient } from "../NetworkFirewallClient";
import type { NetworkFirewallPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFirewallPolicies: (
  config: NetworkFirewallPaginationConfiguration,
  input: ListFirewallPoliciesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFirewallPoliciesCommandOutput, NonNullable<ListFirewallPoliciesCommandOutput["FirewallPolicies"]>[number]> = createPaginator<
  NetworkFirewallPaginationConfiguration,
  ListFirewallPoliciesCommandInput,
  ListFirewallPoliciesCommandOutput,
  NonNullable<ListFirewallPoliciesCommandOutput["FirewallPolicies"]>[number]
>(NetworkFirewallClient, ListFirewallPoliciesCommand, "NextToken", "NextToken", "MaxResults", "FirewallPolicies");
