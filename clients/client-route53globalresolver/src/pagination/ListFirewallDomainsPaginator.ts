// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListFirewallDomainsCommand,
  ListFirewallDomainsCommandInput,
  ListFirewallDomainsCommandOutput,
} from "../commands/ListFirewallDomainsCommand";
import { Route53GlobalResolverClient } from "../Route53GlobalResolverClient";
import type { Route53GlobalResolverPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFirewallDomains: (
  config: Route53GlobalResolverPaginationConfiguration,
  input: ListFirewallDomainsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFirewallDomainsCommandOutput, NonNullable<ListFirewallDomainsCommandOutput["domains"]>[number]> = createPaginator<
  Route53GlobalResolverPaginationConfiguration,
  ListFirewallDomainsCommandInput,
  ListFirewallDomainsCommandOutput,
  NonNullable<ListFirewallDomainsCommandOutput["domains"]>[number]
>(Route53GlobalResolverClient, ListFirewallDomainsCommand, "nextToken", "nextToken", "maxResults", "domains");
