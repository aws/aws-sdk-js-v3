// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetAssociatedIpv6PoolCidrsCommand,
  GetAssociatedIpv6PoolCidrsCommandInput,
  GetAssociatedIpv6PoolCidrsCommandOutput,
} from "../commands/GetAssociatedIpv6PoolCidrsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetAssociatedIpv6PoolCidrs: (
  config: EC2PaginationConfiguration,
  input: GetAssociatedIpv6PoolCidrsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetAssociatedIpv6PoolCidrsCommandOutput, NonNullable<GetAssociatedIpv6PoolCidrsCommandOutput["Ipv6CidrAssociations"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  GetAssociatedIpv6PoolCidrsCommandInput,
  GetAssociatedIpv6PoolCidrsCommandOutput,
  NonNullable<GetAssociatedIpv6PoolCidrsCommandOutput["Ipv6CidrAssociations"]>[number]
>(EC2Client, GetAssociatedIpv6PoolCidrsCommand, "NextToken", "NextToken", "MaxResults", "Ipv6CidrAssociations");
