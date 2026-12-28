// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetIpamPoolCidrsCommand,
  GetIpamPoolCidrsCommandInput,
  GetIpamPoolCidrsCommandOutput,
} from "../commands/GetIpamPoolCidrsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetIpamPoolCidrs: (
  config: EC2PaginationConfiguration,
  input: GetIpamPoolCidrsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetIpamPoolCidrsCommandOutput, NonNullable<GetIpamPoolCidrsCommandOutput["IpamPoolCidrs"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  GetIpamPoolCidrsCommandInput,
  GetIpamPoolCidrsCommandOutput,
  NonNullable<GetIpamPoolCidrsCommandOutput["IpamPoolCidrs"]>[number]
>(EC2Client, GetIpamPoolCidrsCommand, "NextToken", "NextToken", "MaxResults", "IpamPoolCidrs");
