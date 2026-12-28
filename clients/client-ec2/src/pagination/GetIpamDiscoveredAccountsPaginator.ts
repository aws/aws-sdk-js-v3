// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetIpamDiscoveredAccountsCommand,
  GetIpamDiscoveredAccountsCommandInput,
  GetIpamDiscoveredAccountsCommandOutput,
} from "../commands/GetIpamDiscoveredAccountsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetIpamDiscoveredAccounts: (
  config: EC2PaginationConfiguration,
  input: GetIpamDiscoveredAccountsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetIpamDiscoveredAccountsCommandOutput, NonNullable<GetIpamDiscoveredAccountsCommandOutput["IpamDiscoveredAccounts"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  GetIpamDiscoveredAccountsCommandInput,
  GetIpamDiscoveredAccountsCommandOutput,
  NonNullable<GetIpamDiscoveredAccountsCommandOutput["IpamDiscoveredAccounts"]>[number]
>(EC2Client, GetIpamDiscoveredAccountsCommand, "NextToken", "NextToken", "MaxResults", "IpamDiscoveredAccounts");
