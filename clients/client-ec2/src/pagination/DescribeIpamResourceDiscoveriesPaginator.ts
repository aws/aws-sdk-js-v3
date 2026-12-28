// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeIpamResourceDiscoveriesCommand,
  DescribeIpamResourceDiscoveriesCommandInput,
  DescribeIpamResourceDiscoveriesCommandOutput,
} from "../commands/DescribeIpamResourceDiscoveriesCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeIpamResourceDiscoveries: (
  config: EC2PaginationConfiguration,
  input: DescribeIpamResourceDiscoveriesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeIpamResourceDiscoveriesCommandOutput, NonNullable<DescribeIpamResourceDiscoveriesCommandOutput["IpamResourceDiscoveries"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeIpamResourceDiscoveriesCommandInput,
  DescribeIpamResourceDiscoveriesCommandOutput,
  NonNullable<DescribeIpamResourceDiscoveriesCommandOutput["IpamResourceDiscoveries"]>[number]
>(EC2Client, DescribeIpamResourceDiscoveriesCommand, "NextToken", "NextToken", "MaxResults", "IpamResourceDiscoveries");
