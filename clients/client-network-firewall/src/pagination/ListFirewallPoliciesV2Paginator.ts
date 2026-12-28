// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListFirewallPoliciesV2Command,
  ListFirewallPoliciesV2CommandInput,
  ListFirewallPoliciesV2CommandOutput,
} from "../commands/ListFirewallPoliciesV2Command";
import { NetworkFirewallClient } from "../NetworkFirewallClient";
import type { NetworkFirewallPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFirewallPoliciesV2: (
  config: NetworkFirewallPaginationConfiguration,
  input: ListFirewallPoliciesV2CommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFirewallPoliciesV2CommandOutput, NonNullable<ListFirewallPoliciesV2CommandOutput["FirewallPoliciesV2"]>[number]> = createPaginator<
  NetworkFirewallPaginationConfiguration,
  ListFirewallPoliciesV2CommandInput,
  ListFirewallPoliciesV2CommandOutput,
  NonNullable<ListFirewallPoliciesV2CommandOutput["FirewallPoliciesV2"]>[number]
>(NetworkFirewallClient, ListFirewallPoliciesV2Command, "NextToken", "NextToken", "MaxResults", "FirewallPoliciesV2");
