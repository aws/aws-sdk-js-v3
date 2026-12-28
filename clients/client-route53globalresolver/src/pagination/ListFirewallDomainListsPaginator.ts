// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListFirewallDomainListsCommand,
  ListFirewallDomainListsCommandInput,
  ListFirewallDomainListsCommandOutput,
} from "../commands/ListFirewallDomainListsCommand";
import { Route53GlobalResolverClient } from "../Route53GlobalResolverClient";
import type { Route53GlobalResolverPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFirewallDomainLists: (
  config: Route53GlobalResolverPaginationConfiguration,
  input: ListFirewallDomainListsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFirewallDomainListsCommandOutput, NonNullable<ListFirewallDomainListsCommandOutput["firewallDomainLists"]>[number]> = createPaginator<
  Route53GlobalResolverPaginationConfiguration,
  ListFirewallDomainListsCommandInput,
  ListFirewallDomainListsCommandOutput,
  NonNullable<ListFirewallDomainListsCommandOutput["firewallDomainLists"]>[number]
>(Route53GlobalResolverClient, ListFirewallDomainListsCommand, "nextToken", "nextToken", "maxResults", "firewallDomainLists");
