// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListFirewallsCommand,
  ListFirewallsCommandInput,
  ListFirewallsCommandOutput,
} from "../commands/ListFirewallsCommand";
import { NetworkFirewallClient } from "../NetworkFirewallClient";
import type { NetworkFirewallPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFirewalls: (
  config: NetworkFirewallPaginationConfiguration,
  input: ListFirewallsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFirewallsCommandOutput, NonNullable<ListFirewallsCommandOutput["Firewalls"]>[number]> = createPaginator<
  NetworkFirewallPaginationConfiguration,
  ListFirewallsCommandInput,
  ListFirewallsCommandOutput,
  NonNullable<ListFirewallsCommandOutput["Firewalls"]>[number]
>(NetworkFirewallClient, ListFirewallsCommand, "NextToken", "NextToken", "MaxResults", "Firewalls");
