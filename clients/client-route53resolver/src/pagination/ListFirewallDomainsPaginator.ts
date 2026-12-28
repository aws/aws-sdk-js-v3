// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListFirewallDomainsCommand,
  ListFirewallDomainsCommandInput,
  ListFirewallDomainsCommandOutput,
} from "../commands/ListFirewallDomainsCommand";
import { Route53ResolverClient } from "../Route53ResolverClient";
import type { Route53ResolverPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFirewallDomains: (
  config: Route53ResolverPaginationConfiguration,
  input: ListFirewallDomainsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFirewallDomainsCommandOutput, NonNullable<ListFirewallDomainsCommandOutput["Domains"]>[number]> = createPaginator<
  Route53ResolverPaginationConfiguration,
  ListFirewallDomainsCommandInput,
  ListFirewallDomainsCommandOutput,
  NonNullable<ListFirewallDomainsCommandOutput["Domains"]>[number]
>(Route53ResolverClient, ListFirewallDomainsCommand, "NextToken", "NextToken", "MaxResults", "Domains");
