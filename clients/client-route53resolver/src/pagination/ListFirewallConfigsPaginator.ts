// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListFirewallConfigsCommand,
  ListFirewallConfigsCommandInput,
  ListFirewallConfigsCommandOutput,
} from "../commands/ListFirewallConfigsCommand";
import { Route53ResolverClient } from "../Route53ResolverClient";
import type { Route53ResolverPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFirewallConfigs: (
  config: Route53ResolverPaginationConfiguration,
  input: ListFirewallConfigsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFirewallConfigsCommandOutput, NonNullable<ListFirewallConfigsCommandOutput["FirewallConfigs"]>[number]> = createPaginator<
  Route53ResolverPaginationConfiguration,
  ListFirewallConfigsCommandInput,
  ListFirewallConfigsCommandOutput,
  NonNullable<ListFirewallConfigsCommandOutput["FirewallConfigs"]>[number]
>(Route53ResolverClient, ListFirewallConfigsCommand, "NextToken", "NextToken", "MaxResults", "FirewallConfigs");
