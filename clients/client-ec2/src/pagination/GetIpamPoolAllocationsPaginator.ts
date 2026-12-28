// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetIpamPoolAllocationsCommand,
  GetIpamPoolAllocationsCommandInput,
  GetIpamPoolAllocationsCommandOutput,
} from "../commands/GetIpamPoolAllocationsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetIpamPoolAllocations: (
  config: EC2PaginationConfiguration,
  input: GetIpamPoolAllocationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetIpamPoolAllocationsCommandOutput, NonNullable<GetIpamPoolAllocationsCommandOutput["IpamPoolAllocations"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  GetIpamPoolAllocationsCommandInput,
  GetIpamPoolAllocationsCommandOutput,
  NonNullable<GetIpamPoolAllocationsCommandOutput["IpamPoolAllocations"]>[number]
>(EC2Client, GetIpamPoolAllocationsCommand, "NextToken", "NextToken", "MaxResults", "IpamPoolAllocations");
