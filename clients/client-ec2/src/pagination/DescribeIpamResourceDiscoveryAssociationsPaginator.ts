// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeIpamResourceDiscoveryAssociationsCommand,
  DescribeIpamResourceDiscoveryAssociationsCommandInput,
  DescribeIpamResourceDiscoveryAssociationsCommandOutput,
} from "../commands/DescribeIpamResourceDiscoveryAssociationsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeIpamResourceDiscoveryAssociations: (
  config: EC2PaginationConfiguration,
  input: DescribeIpamResourceDiscoveryAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeIpamResourceDiscoveryAssociationsCommandOutput, NonNullable<DescribeIpamResourceDiscoveryAssociationsCommandOutput["IpamResourceDiscoveryAssociations"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeIpamResourceDiscoveryAssociationsCommandInput,
  DescribeIpamResourceDiscoveryAssociationsCommandOutput,
  NonNullable<DescribeIpamResourceDiscoveryAssociationsCommandOutput["IpamResourceDiscoveryAssociations"]>[number]
>(EC2Client, DescribeIpamResourceDiscoveryAssociationsCommand, "NextToken", "NextToken", "MaxResults", "IpamResourceDiscoveryAssociations");
