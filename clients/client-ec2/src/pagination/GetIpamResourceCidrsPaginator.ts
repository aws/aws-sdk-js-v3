// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetIpamResourceCidrsCommand,
  GetIpamResourceCidrsCommandInput,
  GetIpamResourceCidrsCommandOutput,
} from "../commands/GetIpamResourceCidrsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetIpamResourceCidrs: (
  config: EC2PaginationConfiguration,
  input: GetIpamResourceCidrsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetIpamResourceCidrsCommandOutput, NonNullable<GetIpamResourceCidrsCommandOutput["IpamResourceCidrs"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  GetIpamResourceCidrsCommandInput,
  GetIpamResourceCidrsCommandOutput,
  NonNullable<GetIpamResourceCidrsCommandOutput["IpamResourceCidrs"]>[number]
>(EC2Client, GetIpamResourceCidrsCommand, "NextToken", "NextToken", "MaxResults", "IpamResourceCidrs");
