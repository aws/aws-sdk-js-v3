// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListFirewallDomainListsCommand,
  ListFirewallDomainListsCommandInput,
  ListFirewallDomainListsCommandOutput,
} from "../commands/ListFirewallDomainListsCommand";
import { Route53ResolverClient } from "../Route53ResolverClient";
import type { Route53ResolverPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFirewallDomainLists: (
  config: Route53ResolverPaginationConfiguration,
  input: ListFirewallDomainListsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFirewallDomainListsCommandOutput, NonNullable<ListFirewallDomainListsCommandOutput["FirewallDomainLists"]>[number]> = createPaginator<
  Route53ResolverPaginationConfiguration,
  ListFirewallDomainListsCommandInput,
  ListFirewallDomainListsCommandOutput,
  NonNullable<ListFirewallDomainListsCommandOutput["FirewallDomainLists"]>[number]
>(Route53ResolverClient, ListFirewallDomainListsCommand, "NextToken", "NextToken", "MaxResults", "FirewallDomainLists");
