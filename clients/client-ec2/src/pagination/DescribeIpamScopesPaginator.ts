// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeIpamScopesCommand,
  DescribeIpamScopesCommandInput,
  DescribeIpamScopesCommandOutput,
} from "../commands/DescribeIpamScopesCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeIpamScopes: (
  config: EC2PaginationConfiguration,
  input: DescribeIpamScopesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeIpamScopesCommandOutput, NonNullable<DescribeIpamScopesCommandOutput["IpamScopes"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeIpamScopesCommandInput,
  DescribeIpamScopesCommandOutput,
  NonNullable<DescribeIpamScopesCommandOutput["IpamScopes"]>[number]
>(EC2Client, DescribeIpamScopesCommand, "NextToken", "NextToken", "MaxResults", "IpamScopes");
