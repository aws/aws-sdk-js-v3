// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetIpamDiscoveredResourceCidrsCommand,
  GetIpamDiscoveredResourceCidrsCommandInput,
  GetIpamDiscoveredResourceCidrsCommandOutput,
} from "../commands/GetIpamDiscoveredResourceCidrsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetIpamDiscoveredResourceCidrs: (
  config: EC2PaginationConfiguration,
  input: GetIpamDiscoveredResourceCidrsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetIpamDiscoveredResourceCidrsCommandOutput, NonNullable<GetIpamDiscoveredResourceCidrsCommandOutput["IpamDiscoveredResourceCidrs"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  GetIpamDiscoveredResourceCidrsCommandInput,
  GetIpamDiscoveredResourceCidrsCommandOutput,
  NonNullable<GetIpamDiscoveredResourceCidrsCommandOutput["IpamDiscoveredResourceCidrs"]>[number]
>(EC2Client, GetIpamDiscoveredResourceCidrsCommand, "NextToken", "NextToken", "MaxResults", "IpamDiscoveredResourceCidrs");
