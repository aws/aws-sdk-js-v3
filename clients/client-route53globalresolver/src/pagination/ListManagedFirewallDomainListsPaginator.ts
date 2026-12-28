// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListManagedFirewallDomainListsCommand,
  ListManagedFirewallDomainListsCommandInput,
  ListManagedFirewallDomainListsCommandOutput,
} from "../commands/ListManagedFirewallDomainListsCommand";
import { Route53GlobalResolverClient } from "../Route53GlobalResolverClient";
import type { Route53GlobalResolverPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListManagedFirewallDomainLists: (
  config: Route53GlobalResolverPaginationConfiguration,
  input: ListManagedFirewallDomainListsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListManagedFirewallDomainListsCommandOutput, NonNullable<ListManagedFirewallDomainListsCommandOutput["managedFirewallDomainLists"]>[number]> = createPaginator<
  Route53GlobalResolverPaginationConfiguration,
  ListManagedFirewallDomainListsCommandInput,
  ListManagedFirewallDomainListsCommandOutput,
  NonNullable<ListManagedFirewallDomainListsCommandOutput["managedFirewallDomainLists"]>[number]
>(Route53GlobalResolverClient, ListManagedFirewallDomainListsCommand, "nextToken", "nextToken", "maxResults", "managedFirewallDomainLists");
